"""Knowledge Catalog (Dataplex Universal Catalog): describe every dataset and table, publish the business
glossary, link glossary terms to gold columns, and record lineage for the steps BigQuery cannot see
(official websites → bronze archive, gold → Vertex AI RAG stores).

BigQuery itself reports lineage for load, query and copy jobs (bronze/silver/gold) once the Data Lineage
API is on. Everything here is best-effort: a catalog hiccup never fails a data run.
"""
from __future__ import annotations

import json
import re
import uuid
from datetime import datetime, timezone
from urllib.parse import quote, urlsplit

from google.cloud import bigquery

from . import config
from .gcp import bq, project_number, query, rest
from .schemas import LAYER_DESCRIPTIONS

DPX = "https://dataplex.googleapis.com/v1"
P = config.PROJECT

PLATFORM_TERMS = [
    ("bronze-layer", "Bronze layer", "Raw official originals exactly as fetched, every version kept (Cloud Storage "
     "lake + sahayak_bronze). Never edited or overwritten.", []),
    ("silver-layer", "Silver layer", "Cleaned, conformed tables with full history (sahayak_silver): extracted pages, "
     "passages and catalogs. Entities keep valid_from/valid_to versions.", []),
    ("gold-layer", "Gold layer", "Trusted, served tables (sahayak_gold), promoted only when blocking quality gates pass. "
     "Feeds the Vertex AI search and the app.", []),
    ("passage", "Passage", "A short piece of an official page used to answer a question. Gold passages pass the "
     "serving-quality rule (readable, correctly encoded text) and always cite their official URL.",
     [("passages", "text")]),
    ("official-source", "Official source", "A government web page or document (ministry, department, state portal) that "
     "evidence comes from. Only official sources enter the platform.", [("passages", "source_url"), ("source_freshness", "url")]),
    ("source-freshness", "Source freshness", "Whether an official source was re-checked within its schedule: fresh, due or "
     "stale. Core (P0) sources of daily sectors are re-checked every day, others weekly.", [("source_freshness", "freshness")]),
    ("sector", "Sector", "A knowledge domain (disability, agriculture, …) declared in knowledge/pipeline/sectors.yaml. "
     "Each sector has its own search store and glossary category.", [("passages", "domain"), ("sector_summary", "domain")]),
    ("scheme-id", "Scheme ID", "Stable identifier of a government scheme (e.g. udid, pm_kisan) used to join passages, "
     "rules and glossary.", [("schemes", "scheme_id"), ("passages", "scheme_ids")]),
    ("quality-gate", "Quality gate", "A check every run must pass before gold changes (no Aadhaar-like numbers, every "
     "passage cites a source, no large drops). Results are in sahayak_ops.quality_checks.", []),
    ("glossary-language", "Glossary language", "en (English), hi (Hindi), hinglish (Hindi in Latin letters, as people "
     "type and speak it) or or (Odia).", [("glossary", "lang")]),
]


def _slug(s: str, limit: int = 63) -> str:
    s = re.sub(r"[^a-z0-9-]+", "-", s.lower()).strip("-")
    s = re.sub(r"-+", "-", s)
    if not s or not s[0].isalpha():
        s = "t-" + s
    return s[:limit].rstrip("-")


# ---------------------------------------------------------------- dataset/table descriptions

def describe() -> None:
    for ds_id, desc in LAYER_DESCRIPTIONS.items():
        ds = bq().get_dataset(f"{P}.{ds_id}")
        labels = {"layer": ds_id.split("_")[-1], "platform": "sahayak-setu"}
        if ds.description == desc and ds.labels == labels:
            continue  # unchanged: no write (the job's account may only edit data, not dataset settings)
        ds.description = desc
        ds.labels = labels
        bq().update_dataset(ds, ["description", "labels"])


# ---------------------------------------------------------------- business glossary

class _Throttle:
    """Business-glossary writes have a low per-minute quota: go one at a time and wait out 429s."""

    def __init__(self, per_minute: int = 50):
        self.gap = 60 / per_minute
        self.last = 0.0

    def write(self, method: str, url: str, ok=(200,), **kw):
        import time

        for attempt in range(8):
            wait = self.last + self.gap - time.monotonic()
            if wait > 0:
                time.sleep(wait)
            self.last = time.monotonic()
            code, body = rest(method, url, ok=(*ok, 429), **kw)
            if code != 429:
                return code, body
            time.sleep(min(60, 15 * (attempt + 1)))
        raise RuntimeError(f"{method} {url.split('?')[0]}: glossary write quota still exceeded")


class Glossary:
    def __init__(self):
        self.location = None
        self.name = None
        self.throttle = _Throttle()

    def ensure(self) -> str:
        for loc in (config.REGION, "global"):
            name = f"projects/{P}/locations/{loc}/glossaries/{config.GLOSSARY_ID}"
            code, _ = rest("GET", f"{DPX}/{name}", ok=(200, 404, 400, 403))
            if code == 200:
                self.location, self.name = loc, name
                return loc
        for loc in (config.REGION, "global"):
            code, body = rest("POST", f"{DPX}/projects/{P}/locations/{loc}/glossaries?glossaryId={config.GLOSSARY_ID}",
                              ok=(200, 400, 403, 404), json={
                                  "displayName": "Sahayak Setu — benefits vocabulary",
                                  "description": "Words people use for government benefits — in English, Hindi, Hinglish and "
                                                 "Odia — with their official sources, plus the data platform's own terms. "
                                                 "Generated from sahayak_gold.glossary and sahayak_gold.schemes on every run."})
            if code == 200:
                self._wait(body)
                self.location, self.name = loc, f"projects/{P}/locations/{loc}/glossaries/{config.GLOSSARY_ID}"
                return loc
            print(f"  · glossary not available in {loc}: {str(body)[:160]}")
        raise RuntimeError("could not create the business glossary in any location")

    def _wait(self, body):
        if body.get("name", "").count("/operations/"):
            from .gcp import wait_operation
            wait_operation(body, DPX, "glossary operation", timeout_s=600)

    def _list(self, kind: str) -> dict[str, dict]:
        out, token = {}, ""
        while True:
            _, body = rest("GET", f"{DPX}/{self.name}/{kind}?pageSize=1000" + (f"&pageToken={token}" if token else ""))
            for item in body.get(kind, []):
                out[item["name"].rsplit("/", 1)[1]] = item
            token = body.get("nextPageToken", "")
            if not token:
                return out

    def sync(self, categories: dict[str, dict], terms: dict[str, dict]) -> dict:
        """Make the glossary match: create missing, patch changed, delete what is no longer in gold."""
        have_c = self._list("categories")
        # parents first (top-level categories have the glossary as parent)
        for cid in sorted(categories, key=lambda c: categories[c]["parent"] != ""):
            want = categories[cid]
            parent = self.name if not want["parent"] else f"{self.name}/categories/{want['parent']}"
            body = {"displayName": want["displayName"], "description": want["description"][:1024], "parent": parent}
            if cid not in have_c:
                self.throttle.write("POST", f"{DPX}/{self.name}/categories?categoryId={cid}", ok=(200, 409), json=body)
            elif (have_c[cid].get("displayName"), have_c[cid].get("description")) != (body["displayName"], body["description"]):
                self.throttle.write("PATCH", f"{DPX}/{self.name}/categories/{cid}?updateMask=displayName,description", json=body)
        have_t = self._list("terms")
        made = patched = moved = 0

        def upsert(tid):
            nonlocal made, patched, moved
            want = terms[tid]
            body = {"displayName": want["displayName"][:200], "description": want["description"][:1024],
                    "parent": f"{self.name}/categories/{want['category']}"}
            cur = have_t.get(tid)
            if cur and cur.get("parent") != body["parent"]:
                self.throttle.write("DELETE", f"{DPX}/{self.name}/terms/{tid}", ok=(200, 404))
                cur = None
                moved += 1
            if not cur:
                self.throttle.write("POST", f"{DPX}/{self.name}/terms?termId={tid}", ok=(200, 409), json=body)
                made += 1
            elif (cur.get("displayName"), cur.get("description")) != (body["displayName"], body["description"]):
                self.throttle.write("PATCH", f"{DPX}/{self.name}/terms/{tid}?updateMask=displayName,description", json=body)
                patched += 1

        for tid in terms:  # one at a time: the write quota is per minute
            upsert(tid)
        stale = [t for t in have_t if t not in terms]
        for t in stale:
            self.throttle.write("DELETE", f"{DPX}/{self.name}/terms/{t}", ok=(200, 404))
        for cid in [c for c in have_c if c not in categories]:
            self.throttle.write("DELETE", f"{DPX}/{self.name}/categories/{cid}", ok=(200, 404, 400))
        return {"categories": len(categories), "terms": len(terms), "created": made, "updated": patched,
                "moved": moved, "deleted": len(stale), "location": self.location}


def desired_glossary() -> tuple[dict, dict]:
    from pipeline.common import sectors

    reg = {s["id"]: s for s in sectors()}
    cats: dict[str, dict] = {"data-platform": {"displayName": "Data platform", "parent": "",
                                              "description": "How Sahayak Setu's data is organised: layers, quality, freshness."}}
    terms: dict[str, dict] = {}
    for tid, name, desc, _ in PLATFORM_TERMS:
        terms[f"platform-{tid}"] = {"displayName": name, "description": desc, "category": "data-platform"}
    rows = query(f"""SELECT term_id, domain, ANY_VALUE(category) category, ANY_VALUE(concept) concept,
        MAX(IF(lang='en', canonical, NULL)) en, MAX(IF(lang='hi', canonical, NULL)) hi,
        MAX(IF(lang='hinglish', canonical, NULL)) hinglish, MAX(IF(lang='or', canonical, NULL)) odia,
        MAX(IF(lang='en', meaning, NULL)) meaning,
        ARRAY_CONCAT_AGG(IFNULL(variants, [])) variants, ANY_VALUE(source_url) url, LOGICAL_AND(IFNULL(reviewed, FALSE)) reviewed
        FROM `{P}.{config.GOLD}.glossary` GROUP BY term_id, domain""")
    for r in rows:
        sector = r["domain"] or "general"
        if sector not in cats:
            s = reg.get(sector, {})
            cats[sector] = {"displayName": s.get("name", sector.title()), "parent": "",
                            "description": s.get("description", f"Terms of the {sector} sector.")}
        cat = _slug(f"{sector}-{r['category'] or 'general'}")
        cats.setdefault(cat, {"displayName": (r["category"] or "general").replace("_", " ").capitalize(),
                              "parent": sector, "description": f"{reg.get(sector, {}).get('name', sector)}: "
                                                                 f"{(r['category'] or 'general').replace('_', ' ')} terms."})
        variants = sorted({v for v in r["variants"] if v and v not in (r["en"], r["hi"], r["hinglish"], r["odia"])})[:12]
        parts = [r["meaning"] or "",
                 f"Hindi: {r['hi']}" if r["hi"] else "", f"Hinglish: {r['hinglish']}" if r["hinglish"] else "",
                 f"Odia: {r['odia']}" if r["odia"] else "", f"Also said: {', '.join(variants)}" if variants else "",
                 f"Official source: {r['url']}" if r["url"] else "",
                 "" if r["reviewed"] else "Translations awaiting native-speaker review."]
        terms[_slug(f"{sector}-{r['term_id'].removeprefix('t_')}")] = {
            "displayName": r["en"] or r["concept"] or r["term_id"], "category": cat,
            "description": " · ".join(p for p in parts if p)}
    for r in query(f"SELECT * FROM `{P}.{config.GOLD}.schemes`"):
        sector = r["domain"] or "general"
        cat = _slug(f"{sector}-schemes")
        cats.setdefault(cat, {"displayName": "Schemes", "parent": sector,
                              "description": f"Government schemes in the {reg.get(sector, {}).get('name', sector)} sector."})
        parts = [r["benefit_en"] or "", f"Apply: {r['where_to_apply_en']}" if r["where_to_apply_en"] else "",
                 f"Portal: {r['portal']}" if r["portal"] else "", f"Hindi: {r['name_hi']}" if r["name_hi"] else "",
                 f"Odia: {r['name_or']}" if r["name_or"] else "",
                 f"Documents: {', '.join(r['documents'])}" if r["documents"] else "",
                 f"Scheme ID: {r['scheme_id']}", f"Official source: {r['source_url']}" if r["source_url"] else ""]
        terms[_slug(f"{sector}-scheme-{r['scheme_id']}")] = {"displayName": r["name_en"] or r["scheme_id"], "category": cat,
                                                             "description": " · ".join(p for p in parts if p)}
    for sector in list(cats):
        if cats[sector]["parent"] and cats[sector]["parent"] not in cats:
            cats[cats[sector]["parent"]] = {"displayName": sector, "parent": "", "description": ""}
    return cats, terms


def link_terms(glossary: Glossary) -> dict:
    """Definition links: glossary term → gold column, so the catalog shows what each column means."""
    num = project_number()
    made = failed = 0
    last_error = ""
    for tid, _, _, columns in PLATFORM_TERMS:
        term_entry = (f"projects/{num}/locations/{glossary.location}/entryGroups/@dataplex/entries/"
                      f"projects/{num}/locations/{glossary.location}/glossaries/{config.GLOSSARY_ID}/terms/platform-{tid}")
        for table, column in columns:
            entry = (f"projects/{num}/locations/{config.REGION}/entryGroups/@bigquery/entries/"
                     f"bigquery.googleapis.com/projects/{P}/datasets/{config.GOLD}/tables/{table}")
            link_id = _slug(f"def-{tid}-{table}-{column}")
            code, body = rest("POST", f"{DPX}/projects/{num}/locations/{config.REGION}/entryGroups/@bigquery/entryLinks"
                                      f"?entryLinkId={link_id}", ok=(200, 409, 400, 403, 404), json={
                "entryLinkType": "projects/dataplex-types/locations/global/entryLinkTypes/definition",
                "entryReferences": [{"name": entry, "path": f"Schema.{column}", "type": "SOURCE"},
                                    {"name": term_entry, "type": "TARGET"}]})
            if code in (200, 409):
                made += 1
            else:
                failed += 1
                last_error = str(body)[:200]
    return {"links": made, "failed": failed, **({"last_error": last_error} if failed else {})}


# ---------------------------------------------------------------- lineage for steps outside BigQuery

def lineage(run_id: str, sources: list[dict], rag: dict | None) -> dict:
    """OpenLineage events: official websites → bronze archive, and gold.passages → each Vertex AI RAG store."""
    now = datetime.now(timezone.utc).isoformat()
    producer = "https://github.com/Nikhil0075/ScalarXwisprflow/tree/main/knowledge/dataplatform"
    events = []
    hosts = sorted({urlsplit(s["url"]).netloc for s in sources if s.get("url")})
    # Lineage only accepts known systems (gs://, bigquery) or `custom` names for everything else.
    events.append(("bronze-ingest", [{"namespace": "custom", "name": f"official-site.{h}"} for h in hosts],
                   [{"namespace": f"gs://{config.LAKE_BUCKET}", "name": "bronze/archive"}]))
    for sector, corpus in ((rag or {}).get("corpora") or {}).items():
        events.append((f"rag-publish-{sector}",
                       [{"namespace": "bigquery", "name": f"{P}.{config.GOLD}.passages"}],
                       [{"namespace": f"gs://{config.RAG_BUCKET}", "name": f"rag/{sector}"},
                        {"namespace": "custom", "name": f"vertex-ai-rag.{config.RAG_PREFIX}{sector}"}]))
    ok = 0
    for job, inputs, outputs in events:
        event = {"eventType": "COMPLETE", "eventTime": now, "producer": producer,
                 "schemaURL": "https://openlineage.io/spec/2-0-2/OpenLineage.json#/$defs/RunEvent",
                 "run": {"runId": str(uuid.uuid5(uuid.NAMESPACE_URL, f"{run_id}/{job}"))},
                 "job": {"namespace": "sahayak-setu", "name": job}, "inputs": inputs, "outputs": outputs}
        code, _ = rest("POST", f"https://datalineage.googleapis.com/v1/projects/{P}/locations/{config.REGION}"
                               f":processOpenLineageRunEvent?requestId={uuid.uuid4()}", ok=(200, 400, 403, 404), json=event)
        ok += code == 200
    return {"events": len(events), "accepted": ok}


def sync(run_id: str, sources: list[dict], rag: dict | None) -> dict:
    out = {}
    for name, fn in (("describe", describe),):
        try:
            fn()
            out[name] = "ok"
        except Exception as exc:
            out[name] = f"error: {str(exc)[:160]}"
    g = Glossary()
    try:
        g.ensure()
        cats, terms = desired_glossary()
        out["glossary"] = g.sync(cats, terms)
        out["term_links"] = link_terms(g)
    except Exception as exc:
        out["glossary_error"] = str(exc)[:300]
    try:
        out["lineage"] = lineage(run_id, sources, rag)
    except Exception as exc:
        out["lineage_error"] = str(exc)[:200]
    return out
