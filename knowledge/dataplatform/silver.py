"""SILVER: cleaned, conformed tables with full history.

Each run loads the pipeline's outputs into staging tables (from files in gs://LAKE/silver/runs/<run>/, so
BigQuery lineage links them to the lake), then merges them into history tables:

* scd2 entities (sources, schemes, documents, offices, glossary_terms): a new row when the content changes;
  the old row gets valid_to and is_current = FALSE. Nothing is deleted, so "what did the rule say in March"
  is a query on valid_from/valid_to.
* versioned text (pages, chunks, links, media): keyed by the source version (sha256); a new source version
  adds new rows, old versions stay. last_seen_run marks what the latest run produced.
"""
from __future__ import annotations

import hashlib
import json
from datetime import datetime

from google.cloud import bigquery

from . import config, quality
from .gcp import bq, gcs
from .schemas import ENTITIES, stage_schema

VOLATILE = {"fetched_at", "refresh_note"}


def _read_jsonl(rel: str) -> list[dict]:
    p = config.KNOWLEDGE / rel
    if not p.is_file():
        return []
    return [json.loads(line) for line in p.read_text(encoding="utf-8").splitlines() if line.strip()]


def _row_hash(rec: dict) -> str:
    stable = {k: v for k, v in rec.items() if k not in VOLATILE}
    return hashlib.sha1(json.dumps(stable, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def _bool(v):
    if isinstance(v, bool):
        return v
    if isinstance(v, dict):  # e.g. machine_translated {"hi": true}
        return any(bool(x) for x in v.values())
    return None if v is None else str(v).lower() == "true"


def _num(v, kind):
    try:
        return None if v is None or v == "" else kind(v)
    except (TypeError, ValueError):
        return None


def _ts(v):
    if not v:
        return None
    try:
        return datetime.fromisoformat(str(v).replace("Z", "+00:00")).isoformat()
    except ValueError:
        return None


def _name(v):
    return v.get("en") if isinstance(v, dict) else v


def _conform(entity: str, rec: dict, sources: dict[str, dict], run_id: str) -> dict:
    """Pick the typed columns out of one pipeline record; the whole record goes into `record`."""
    src = sources.get(rec.get("source_id"), {})
    out = {}
    for field in ENTITIES[entity]["cols"]:
        n, kind = field.name, field.field_type
        if n == "domain":
            v = rec.get("domain") or src.get("domain")
        elif n == "sha256":
            v = rec.get("sha256") or src.get("sha256")
        elif n == "name_en":
            v = _name(rec.get("name"))
        elif n == "link_key":
            v = hashlib.sha1("|".join(str(rec.get(k)) for k in ("source_id", "page_id", "target_url", "label")).encode()).hexdigest()
        elif n == "serving_quality":
            v = quality.usable(rec)
        else:
            v = rec.get(n)
        if field.mode == "REPEATED":
            v = [str(x) for x in v] if isinstance(v, list) else []
        elif kind == "BOOL":
            v = _bool(v)
        elif kind == "INT64":
            v = _num(v, int)
        elif kind == "FLOAT64":
            v = _num(v, float)
        elif kind == "TIMESTAMP":
            v = _ts(v)
        elif v is not None and not isinstance(v, str):
            v = json.dumps(v, ensure_ascii=False) if isinstance(v, (dict, list)) else str(v)
        out[n] = v
    out["record"] = rec
    out["row_hash"] = _row_hash(rec)
    out["run_id"] = run_id
    return out


def load_stage(run_id: str) -> dict:
    """Write every entity to the lake and load it into sahayak_silver._stage_<entity>."""
    sources = {s["source_id"]: s for s in _read_jsonl("sources.jsonl")}
    bucket = gcs().bucket(config.LAKE_BUCKET)
    counts = {}
    for entity, spec in ENTITIES.items():
        rows = [_conform(entity, r, sources, run_id) for r in _read_jsonl(spec["file"])]
        uri = f"silver/runs/{run_id}/{entity}.jsonl"
        bucket.blob(uri).upload_from_string(
            "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows), content_type="application/x-ndjson")
        job = bq().load_table_from_uri(
            f"gs://{config.LAKE_BUCKET}/{uri}", f"{config.PROJECT}.{config.SILVER}._stage_{entity}",
            job_config=bigquery.LoadJobConfig(
                schema=stage_schema(entity), source_format=bigquery.SourceFormat.NEWLINE_DELIMITED_JSON,
                write_disposition="WRITE_TRUNCATE", ignore_unknown_values=False))
        job.result()
        counts[entity] = len(rows)
    return counts


def previous_versions() -> dict[str, str]:
    """source_id → sha256 of the current version before this run (for the fetch log)."""
    rows = bq().query(f"SELECT source_id, sha256 FROM `{config.PROJECT}.{config.SILVER}.sources_history` WHERE is_current").result()
    return {r.source_id: r.sha256 for r in rows}


def _cols(entity: str) -> list[str]:
    return [f.name for f in stage_schema(entity)]


def merge(run_id: str) -> dict:
    """Merge every staged entity into its history table. Returns new/expired row counts per entity."""
    counts = {}
    for entity, spec in ENTITIES.items():
        hist = f"`{config.PROJECT}.{config.SILVER}.{entity}{'_history' if spec['kind'] == 'scd2' else ''}`"
        stage = f"`{config.PROJECT}.{config.SILVER}._stage_{entity}`"
        # Versioned text is keyed by content too: re-extracting the same source version with better OCR adds
        # rows instead of overwriting, and last_seen_run says which rows the latest run produced.
        keys = spec["key"] + (["row_hash"] if spec["kind"] == "versioned" else [])
        on = " AND ".join(f"h.{k} = s.{k}" for k in keys)
        cols = _cols(entity)
        col_list = ", ".join(cols)
        s_cols = ", ".join(f"s.{c}" for c in cols)
        dedup = f"(SELECT * FROM {stage} WHERE {' AND '.join(f'{k} IS NOT NULL' for k in keys)} " \
                f"QUALIFY ROW_NUMBER() OVER (PARTITION BY {', '.join(keys)} ORDER BY row_hash) = 1)"
        if spec["kind"] == "scd2":
            script = f"""
DECLARE now TIMESTAMP DEFAULT CURRENT_TIMESTAMP();
DECLARE expired INT64 DEFAULT 0;
DECLARE added INT64 DEFAULT 0;
BEGIN TRANSACTION;
CREATE TEMP TABLE s AS SELECT * FROM {dedup};
UPDATE {hist} h SET valid_to = now, is_current = FALSE
  FROM s WHERE h.is_current AND {on} AND h.row_hash != s.row_hash;
SET expired = @@row_count;
INSERT INTO {hist} ({col_list}, valid_from, valid_to, is_current, first_seen_run, last_seen_run, last_seen_at)
  SELECT {s_cols}, now, NULL, TRUE, @run, @run, now FROM s
  WHERE NOT EXISTS (SELECT 1 FROM {hist} h WHERE h.is_current AND {on});
SET added = @@row_count;
UPDATE {hist} h SET last_seen_run = @run, last_seen_at = now
  FROM s WHERE h.is_current AND {on} AND h.row_hash = s.row_hash;
COMMIT TRANSACTION;
SELECT added, expired;"""
        else:
            script = f"""
DECLARE added INT64 DEFAULT 0;
MERGE {hist} h USING {dedup} s ON {on}
WHEN MATCHED THEN UPDATE SET last_seen_run = @run, last_seen_at = CURRENT_TIMESTAMP(){", serving_quality = s.serving_quality" if entity == "chunks" else ""}
WHEN NOT MATCHED THEN INSERT ({col_list}, first_seen_run, first_seen_at, last_seen_run, last_seen_at)
  VALUES ({s_cols}, @run, CURRENT_TIMESTAMP(), @run, CURRENT_TIMESTAMP());
SELECT COUNTIF(first_seen_run = @run) AS added, 0 AS expired FROM {hist};"""
        job = bq().query(script, job_config=bigquery.QueryJobConfig(
            query_parameters=[bigquery.ScalarQueryParameter("run", "STRING", run_id)]))
        row = list(job.result())[0]
        counts[entity] = {"new_versions": row["added"], "replaced": row["expired"]}
    return counts
