"""Publish gold: Vertex AI RAG stores (one per sector, only changed documents) and the status file the
app's /data page shows (gs://GOLD/status/latest.json)."""
from __future__ import annotations

import base64
import hashlib
import json
from collections import defaultdict
from datetime import datetime, timezone

from google.api_core.exceptions import NotFound

from . import config
from .gcp import bq, gcs, project_number, query, rest, wait_operation

try:  # state names for the search documents' header (the pipeline is importable when run from knowledge/)
    from pipeline.sector import STATES as _STATES
    STATE_NAMES = {"IN-" + k: v for k, v in _STATES.items()}
except ImportError:
    STATE_NAMES = {}

P = config.PROJECT
VERTEX = f"https://{config.REGION}-aiplatform.googleapis.com/v1"
PARENT = f"projects/{P}/locations/{config.REGION}"


# ---------------------------------------------------------------- Vertex AI RAG

def rag_documents() -> dict[str, dict[str, str]]:
    """sector → {source_id: document text}, from gold.passages (same layout as scripts/rag-setup.ts)."""
    G = f"`{P}.{config.GOLD}.passages`"
    rows = query(f"""
      WITH sch AS (SELECT domain, source_id, STRING_AGG(DISTINCT s, ', ' ORDER BY s) schemes
                   FROM {G}, UNNEST(scheme_ids) s GROUP BY domain, source_id),
      doc AS (SELECT domain, source_id, ANY_VALUE(title) title, ANY_VALUE(publisher) publisher,
                     ANY_VALUE(REGEXP_REPLACE(source_url, r'#.*$', '')) url, ANY_VALUE(state) state,
                     STRING_AGG(TRIM(text), @sep ORDER BY page_id, passage_id) body
              FROM {G} GROUP BY domain, source_id)
      SELECT doc.*, sch.schemes FROM doc LEFT JOIN sch USING (domain, source_id)""", {"sep": "\n\n"})
    docs: dict[str, dict[str, str]] = defaultdict(dict)
    for r in rows:
        header = [f"Title: {r['title'] or r['source_id']}", f"Official source: {r['url']}"]
        if r["publisher"]:
            header.append(f"Publisher: {r['publisher']}")
        if r.get("state") and r["state"] != "IN":
            header.append(f"State: {STATE_NAMES.get(r['state'], r['state'])} ({r['state']})")
        else:
            header.append("Applies: all of India (central)")
        if r["schemes"]:
            header.append(f"Schemes: {r['schemes']}")
        docs[r["domain"]][r["source_id"]] = "\n".join(header) + "\n\n" + r["body"] + "\n"
    return docs


def _corpora() -> dict[str, str]:
    out, token = {}, ""
    while True:
        _, body = rest("GET", f"{VERTEX}/{PARENT}/ragCorpora?pageSize=100" + (f"&pageToken={token}" if token else ""))
        for c in body.get("ragCorpora", []):
            if c.get("displayName", "").startswith(config.RAG_PREFIX):
                out[c["displayName"][len(config.RAG_PREFIX):]] = c["name"]
        token = body.get("nextPageToken", "")
        if not token:
            return out


def _ensure_corpus(sector: str, corpora: dict[str, str]) -> str:
    if sector in corpora:
        return corpora[sector]
    _, op = rest("POST", f"{VERTEX}/{PARENT}/ragCorpora", json={
        "displayName": config.RAG_PREFIX + sector,
        "description": f"Sahayak Setu — official sources for the {sector} sector (built from gold.passages).",
        "vectorDbConfig": {"ragManagedDb": {}, "ragEmbeddingModelConfig": {"vertexPredictionEndpoint": {
            "endpoint": f"projects/{P}/locations/{config.REGION}/publishers/google/models/{config.RAG_EMBEDDING}"}}},
    })
    corpus = wait_operation(op, VERTEX, f"create corpus {sector}")["name"]
    corpora[sector] = corpus
    grant_rag_reader()
    return corpus


def grant_rag_reader() -> None:
    """The RAG Engine service agent reads documents from the RAG bucket."""
    member = f"serviceAccount:service-{project_number()}@gcp-sa-vertex-rag.iam.gserviceaccount.com"
    bucket = gcs().bucket(config.RAG_BUCKET)
    policy = bucket.get_iam_policy(requested_policy_version=3)
    if any(b["role"] == "roles/storage.objectViewer" and member in b["members"] for b in policy.bindings):
        return
    policy.bindings.append({"role": "roles/storage.objectViewer", "members": {member}})
    try:
        bucket.set_iam_policy(policy)
    except Exception as exc:  # the agent only exists after the first corpus; the next run grants it
        print(f"  ! RAG service agent not ready yet ({str(exc)[:120]})")


def _rag_files(corpus: str) -> dict[str, str]:
    """gcs uri → ragFile name."""
    out, token = {}, ""
    while True:
        _, body = rest("GET", f"{VERTEX}/{corpus}/ragFiles?pageSize=100" + (f"&pageToken={token}" if token else ""))
        for f in body.get("ragFiles", []):
            for uri in (f.get("gcsSource") or {}).get("uris", []):
                out[uri] = f["name"]
        token = body.get("nextPageToken", "")
        if not token:
            return out


def publish_rag() -> dict:
    bucket = gcs().bucket(config.RAG_BUCKET)
    docs = rag_documents()
    existing = {b.name: b.md5_hash for b in gcs().list_blobs(bucket, prefix="rag/")}
    corpora = _corpora()
    counts = {}
    for sector, files in docs.items():
        changed, removed = 0, []
        for sid, text in files.items():
            name = f"rag/{sector}/{sid}.txt"
            data = text.encode()
            md5 = base64.b64encode(hashlib.md5(data).digest()).decode()
            if existing.get(name) != md5:
                bucket.blob(name).upload_from_string(data, content_type="text/plain; charset=utf-8")
                changed += 1
        wanted = {f"rag/{sector}/{sid}.txt" for sid in files}
        for name in [n for n in existing if n.startswith(f"rag/{sector}/") and n not in wanted]:
            try:
                bucket.blob(name).delete()
            except NotFound:
                pass
            removed.append(f"gs://{config.RAG_BUCKET}/{name}")
        corpus = _ensure_corpus(sector, corpora)
        imported = failed = 0
        if changed:
            _, op = rest("POST", f"{VERTEX}/{corpus}/ragFiles:import", json={"importRagFilesConfig": {
                "gcsSource": {"uris": [f"gs://{config.RAG_BUCKET}/rag/{sector}/"]},
                "ragFileTransformationConfig": {"ragFileChunkingConfig": {"fixedLengthChunking": {"chunkSize": 400, "chunkOverlap": 60}}},
                "maxEmbeddingRequestsPerMin": 600}})
            res = wait_operation(op, VERTEX, f"import {sector}")
            imported, failed = int(res.get("importedRagFilesCount", 0)), int(res.get("failedRagFilesCount", 0))
        if removed:
            names = _rag_files(corpus)
            for uri in removed:
                if uri in names:
                    rest("DELETE", f"{VERTEX}/{names[uri]}", ok=(200, 404))
        counts[sector] = {"documents": len(files), "uploaded": changed, "imported": imported, "failed": failed, "removed": len(removed)}
    counts["corpora"] = corpora
    return counts


# ---------------------------------------------------------------- status for the app

def _jsonable(v):
    if isinstance(v, datetime):
        return v.isoformat()
    if isinstance(v, (list, tuple)):
        return [_jsonable(x) for x in v]
    if isinstance(v, dict):
        return {k: _jsonable(x) for k, x in v.items()}
    if hasattr(v, "isoformat"):
        return v.isoformat()
    return v


def status(glossary_location: str | None = None, corpora: dict | None = None) -> dict:
    G, O = f"`{P}.{config.GOLD}", f"`{P}.{config.OPS}"
    from pipeline.common import sectors
    out = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "project_region": config.REGION,
        "sectors": query(f"SELECT * FROM {G}.sector_summary` ORDER BY domain"),
        "registry": [{k: s.get(k) for k in ("id", "name", "description", "schedule")} for s in sectors()],
        "runs": query(f"""SELECT run_id, trigger, mode, tiers, status, stage, started_at, finished_at,
                          TO_JSON_STRING(counts) counts, message FROM {O}.runs` ORDER BY started_at DESC LIMIT 12"""),
        "quality": query(f"""SELECT layer, check_name, severity, passed, detail FROM {O}.quality_checks`
                             WHERE run_id = (SELECT run_id FROM {O}.runs` WHERE status IN ('succeeded', 'blocked')
                                             ORDER BY started_at DESC LIMIT 1)
                             ORDER BY severity, passed, layer"""),
        "sources": query(f"""SELECT source_id, domain, title, url, priority, versions, freshness, last_status,
                             last_checked_at, last_changed_at, days_since_check, passages
                             FROM {G}.source_freshness` ORDER BY domain, priority, title"""),
        "glossary": query(f"""SELECT term_id, domain, category,
                               MAX(IF(lang='en', canonical, NULL)) en, MAX(IF(lang='hi', canonical, NULL)) hi,
                               MAX(IF(lang='hinglish', canonical, NULL)) hinglish, MAX(IF(lang='or', canonical, NULL)) or_,
                               LOGICAL_AND(reviewed) reviewed
                             FROM {G}.glossary` GROUP BY term_id, domain, category ORDER BY domain, category, en"""),
        "history": query(f"""SELECT DATE(valid_from) day, COUNT(*) versions FROM `{P}.{config.SILVER}.sources_history`
                             GROUP BY day ORDER BY day DESC LIMIT 60"""),
        "layers": query(f"""SELECT 'bronze' layer, (SELECT COUNT(*) FROM `{P}.{config.BRONZE}.originals`) archived_versions,
                                   (SELECT COUNT(DISTINCT run_id) FROM `{P}.{config.BRONZE}.fetch_log`) runs,
                                   (SELECT COUNT(*) FROM `{P}.{config.SILVER}.sources_history`) source_versions,
                                   (SELECT COUNT(*) FROM `{P}.{config.SILVER}.chunks`) silver_passages,
                                   (SELECT COUNT(*) FROM {G}.passages`) gold_passages"""),
        "glossary_location": glossary_location,
        "rag_corpora": corpora or {},
        "links": {
            "bigquery": f"https://console.cloud.google.com/bigquery?project={P}",
            "catalog": f"https://console.cloud.google.com/dataplex/glossaries?project={P}",
            "runs": f"https://console.cloud.google.com/run/jobs?project={P}",
        },
    }
    for row in out["glossary"]:
        row["or"] = row.pop("or_")
    return _jsonable(out)


def write_status(doc: dict, run_id: str) -> str:
    bucket = gcs().bucket(config.GOLD_BUCKET)
    data = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
    blob = bucket.blob("status/latest.json")
    blob.cache_control = "no-cache"
    blob.upload_from_string(data, content_type="application/json")
    bucket.blob(f"status/runs/{run_id}.json").upload_from_string(data, content_type="application/json")
    return f"gs://{config.GOLD_BUCKET}/status/latest.json"
