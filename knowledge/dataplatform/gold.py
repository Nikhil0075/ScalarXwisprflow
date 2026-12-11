"""GOLD: the trusted, served layer — built as candidates, checked by quality gates, then promoted.

If any blocking gate fails, the current gold tables stay as they are (the app and the Vertex AI search keep
serving the last good data) and the run is marked `blocked` in sahayak_ops.runs.
"""
from __future__ import annotations

import json
from datetime import datetime, timezone

from google.cloud import bigquery

from . import config
from .gcp import bq
from .schemas import GOLD_DESCRIPTIONS

P = config.PROJECT
SV, GD, BZ = f"`{P}.{config.SILVER}", f"`{P}.{config.GOLD}", f"`{P}.{config.BRONZE}"


def _sector_schedule_sql() -> str:
    from pipeline.common import sectors

    rows = " UNION ALL ".join(
        f"SELECT '{s['id']}' AS domain, '{s.get('schedule', 'weekly')}' AS schedule, "
        f"{json.dumps(s.get('name', s['id']))} AS sector_name" for s in sectors())
    return f"sector_registry AS ({rows})"


def candidate_sql() -> dict[str, str]:
    cur_sources = f"(SELECT * FROM {SV}.sources_history` WHERE is_current)"
    return {
        "passages": f"""
SELECT c.chunk_id AS passage_id, c.domain, c.source_id, COALESCE(s.title, c.title) AS title, c.url AS source_url,
       s.publisher, c.lang, c.scheme_ids, c.text, c.level, c.page_id, c.policy_state, c.effective_date,
       c.ocr, c.reviewed, c.sha256, s.fetched_at,
       c.jurisdiction, COALESCE(c.state, s.state, 'IN') AS state, c.audience, c.minor_likely
FROM {SV}.chunks` c
JOIN {cur_sources} s ON c.source_id = s.source_id AND c.sha256 = s.sha256 AND c.last_seen_run = s.last_seen_run
WHERE c.serving_quality""",
        "schemes": f"""
SELECT h.scheme_id, h.domain, h.name_en,
       JSON_VALUE(h.record, '$.name.hi') AS name_hi, JSON_VALUE(h.record, '$.name.or') AS name_or,
       h.status, h.portal, JSON_VALUE(h.record, '$.benefit_summary.en') AS benefit_en,
       JSON_VALUE(h.record, '$.where_to_apply.en') AS where_to_apply_en,
       JSON_VALUE_ARRAY(h.record, '$.documents') AS documents, h.last_verified, h.url AS source_url,
       (SELECT COUNT(*) FROM {SV}.schemes_history` v WHERE v.scheme_id = h.scheme_id) AS version_count, h.valid_from,
       h.jurisdiction, COALESCE(h.state, 'IN') AS state, h.states_applicable, h.audience, h.life_events, h.minor_likely,
       ARRAY_LENGTH(JSON_QUERY_ARRAY(h.record, '$.eligibility')) AS eligibility_rules,
       JSON_VALUE(h.record, '$.helpline.number') AS helpline
FROM {SV}.schemes_history` h WHERE h.is_current""",
        "glossary": " UNION ALL ".join(f"""
SELECT term_id, domain, concept, category, '{lang}' AS lang,
       JSON_VALUE(record, '$.{lang}.canonical') AS canonical, JSON_VALUE_ARRAY(record, '$.{lang}.variants') AS variants,
       JSON_VALUE(record, '$.{lang}.simple') AS meaning,
       url AS source_url, reviewed
FROM {SV}.glossary_terms_history` WHERE is_current AND JSON_VALUE(record, '$.{lang}.canonical') IS NOT NULL"""
                                       for lang in ("en", "hi", "hinglish", "or")),
        "documents": f"SELECT document_id, domain, name_en, JSON_VALUE(record, '$.name.hi') AS name_hi, "
                     f"JSON_VALUE(record, '$.name.or') AS name_or, url AS source_url, valid_from "
                     f"FROM {SV}.documents_history` WHERE is_current",
        "offices": f"SELECT office_id, domain, type, name, state, district, url AS source_url, valid_from "
                   f"FROM {SV}.offices_history` WHERE is_current",
        "source_freshness": f"""
WITH {_sector_schedule_sql()},
versions AS (SELECT source_id, COUNT(*) AS versions, MIN(valid_from) AS first_seen_at FROM {SV}.sources_history` GROUP BY source_id),
last_check AS (SELECT source_id, status FROM {BZ}.fetch_log` WHERE source_id IS NOT NULL
               QUALIFY ROW_NUMBER() OVER (PARTITION BY source_id ORDER BY checked_at DESC) = 1),
last_refresh AS (SELECT source_id, MAX(checked_at) AS refreshed_at FROM {BZ}.fetch_log`
                 WHERE status IN ('new', 'changed', 'unchanged') GROUP BY source_id),
served AS (SELECT source_id, COUNT(*) AS passages FROM {GD}._candidate_passages` GROUP BY source_id),
base AS (
  SELECT s.source_id, s.domain, s.title, s.url, s.priority, s.sha256, v.versions, v.first_seen_at,
         s.valid_from AS last_changed_at, COALESCE(r.refreshed_at, s.valid_from) AS last_checked_at, lc.status AS last_status,
         IF(s.priority = 'P0' AND reg.schedule = 'daily', 1, 7) AS allowed_days, COALESCE(sv.passages, 0) AS passages
  FROM {cur_sources} s
  JOIN versions v USING (source_id)
  LEFT JOIN last_check lc USING (source_id) LEFT JOIN last_refresh r USING (source_id)
  LEFT JOIN served sv USING (source_id) LEFT JOIN sector_registry reg ON reg.domain = s.domain)
SELECT * EXCEPT (allowed_days),
       DATE_DIFF(CURRENT_DATE(), DATE(last_checked_at), DAY) AS days_since_check,
       DATE_DIFF(CURRENT_DATE(), DATE(last_changed_at), DAY) AS days_since_change,
       CASE WHEN DATE_DIFF(CURRENT_DATE(), DATE(last_checked_at), DAY) <= allowed_days THEN 'fresh'
            WHEN DATE_DIFF(CURRENT_DATE(), DATE(last_checked_at), DAY) <= 2 * allowed_days THEN 'due'
            ELSE 'stale' END AS freshness
FROM base""",
        "sector_summary": f"""
WITH {_sector_schedule_sql()}
SELECT reg.domain, reg.sector_name, reg.schedule,
  (SELECT COUNT(*) FROM {GD}._candidate_source_freshness` f WHERE f.domain = reg.domain) AS sources,
  (SELECT COUNTIF(freshness = 'fresh') FROM {GD}._candidate_source_freshness` f WHERE f.domain = reg.domain) AS fresh_sources,
  (SELECT COUNT(*) FROM {GD}._candidate_passages` p WHERE p.domain = reg.domain) AS passages,
  (SELECT COUNTIF(lang = 'hi') FROM {GD}._candidate_passages` p WHERE p.domain = reg.domain) AS passages_hi,
  (SELECT COUNTIF(lang = 'or') FROM {GD}._candidate_passages` p WHERE p.domain = reg.domain) AS passages_or,
  (SELECT COUNTIF(lang = 'en') FROM {GD}._candidate_passages` p WHERE p.domain = reg.domain) AS passages_en,
  (SELECT COUNT(DISTINCT term_id) FROM {GD}._candidate_glossary` g WHERE g.domain = reg.domain) AS glossary_terms,
  (SELECT COUNT(*) FROM {GD}._candidate_schemes` s WHERE s.domain = reg.domain) AS schemes,
  (SELECT MAX(last_changed_at) FROM {GD}._candidate_source_freshness` f WHERE f.domain = reg.domain) AS last_changed_at
FROM sector_registry reg""",
    }


ORDER = ["passages", "schemes", "glossary", "documents", "offices", "source_freshness", "sector_summary"]


def build_candidates() -> dict:
    sqls, counts = candidate_sql(), {}
    expires = datetime.now(timezone.utc).timestamp() + 86400
    for name in ORDER:
        table = f"{P}.{config.GOLD}._candidate_{name}"
        bq().query(f"CREATE OR REPLACE TABLE `{table}` "
                   f"OPTIONS (expiration_timestamp = TIMESTAMP_SECONDS({int(expires)})) AS {sqls[name]}").result()
        counts[name] = bq().get_table(table).num_rows
    return counts


def _one(sql: str):
    return list(bq().query(sql).result())


def gates(run_id: str, mode: str) -> list[dict]:
    """Evaluate every quality gate on the candidates. severity block → stops promotion."""
    checks = []

    def add(layer, name, severity, passed, detail, metric=None):
        checks.append({"layer": layer, "check_name": name, "severity": severity, "passed": bool(passed),
                       "detail": detail, "metric": metric})

    gold_exists = {t.table_id for t in bq().list_tables(f"{P}.{config.GOLD}")}
    cand = {r.domain: r.n for r in _one(f"SELECT domain, COUNT(*) n FROM {GD}._candidate_passages` GROUP BY domain")}
    cur = {r.domain: r.n for r in _one(f"SELECT domain, COUNT(*) n FROM {GD}.passages` GROUP BY domain")} \
        if "passages" in gold_exists else {}
    from pipeline.common import sector_ids
    for domain in sector_ids():
        n, before = cand.get(domain, 0), cur.get(domain)
        add("gold", f"{domain}: has passages", "block", n > 0 or before is None, f"{n} passages", n)
        if before:
            drop = (before - n) / before
            add("gold", f"{domain}: passages did not drop more than 20%", "block", drop <= 0.20,
                f"{before} → {n} ({-drop:+.1%})", round(drop, 4))
    pii = _one(f"""SELECT COUNTIF(REGEXP_CONTAINS(text, r'(^|[^0-9])[2-9][0-9]{{3}}[ -]?[0-9]{{4}}[ -]?[0-9]{{4}}([^0-9]|$)')) n
                   FROM {GD}._candidate_passages`""")[0].n
    add("gold", "No Aadhaar-like numbers in served text", "block", pii == 0, f"{pii} passages", pii)
    bad_url = _one(f"SELECT COUNTIF(NOT STARTS_WITH(source_url, 'https://') AND NOT STARTS_WITH(source_url, 'http://')) n "
                   f"FROM {GD}._candidate_passages`")[0].n
    add("gold", "Every served passage cites an official URL", "block", bad_url == 0, f"{bad_url} without a URL", bad_url)
    tot, unseen = _one(f"SELECT COUNT(*) t, COUNTIF(last_seen_run != '{run_id}') u FROM {SV}.sources_history` WHERE is_current")[0]
    share = (unseen / tot) if tot else 0
    add("silver", "Sources missing from this run ≤ 10% (network or site outage guard)", "block", share <= 0.10,
        f"{unseen} of {tot} current sources not produced by this run", round(share, 4))
    replaced = _one(f"SELECT COUNTIF(c.text LIKE '%\\uFFFD%') n, COUNT(*) t FROM {GD}._candidate_passages` c")[0]
    add("gold", "Broken characters in served text < 0.5%", "warn", replaced.n <= 0.005 * max(replaced.t, 1),
        f"{replaced.n} of {replaced.t}", replaced.n)
    p0_empty = _one(f"SELECT COUNT(*) n FROM {GD}._candidate_source_freshness` WHERE priority = 'P0' AND passages = 0")[0].n
    add("gold", "Core (P0) sources with no served passage", "warn", p0_empty == 0,
        f"{p0_empty} P0 sources serve no passage (scanned or form-only pages)", p0_empty)
    for r in _one(f"SELECT domain, COUNTIF(lang = 'hi') hi, COUNTIF(lang = 'en') en FROM {GD}._candidate_passages` GROUP BY domain"):
        add("gold", f"{r.domain}: Hindi and English passages present", "warn", r.hi > 0 and r.en > 0, f"hi {r.hi}, en {r.en}")
    changed = _one(f"SELECT COUNTIF(status IN ('new', 'changed')) n FROM {BZ}.fetch_log` WHERE run_id = '{run_id}'")[0].n
    add("bronze", "Official sources that changed this run", "warn", True, f"{changed} new or changed ({mode})", changed)
    validation = config.KNOWLEDGE / "reports" / "validation.json"
    if validation.is_file():
        for c in json.loads(validation.read_text(encoding="utf-8")):
            add("pipeline", c["check"], "warn", c["passed"], c["detail"])
    return checks


def promote() -> dict:
    """Copy each candidate over the served table, then (re)apply catalog descriptions."""
    counts = {}
    for name in ORDER:
        src, dst = f"{P}.{config.GOLD}._candidate_{name}", f"{P}.{config.GOLD}.{name}"
        bq().copy_table(src, dst, job_config=bigquery.CopyJobConfig(write_disposition="WRITE_TRUNCATE")).result()
        table = bq().get_table(dst)
        desc, cols = GOLD_DESCRIPTIONS.get(name, ("", {}))
        table.description = desc
        table.expires = None
        table.labels = {"layer": "gold", "platform": "sahayak-setu"}
        table.schema = [bigquery.SchemaField(f.name, f.field_type, mode=f.mode, description=cols.get(f.name, f.description or ""),
                                             fields=f.fields) for f in table.schema]
        bq().update_table(table, ["description", "expires", "labels", "schema"])
        counts[name] = table.num_rows
        bq().delete_table(src, not_found_ok=True)
    return counts
