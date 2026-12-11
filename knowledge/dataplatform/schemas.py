"""Table definitions for every layer, with descriptions. The descriptions are what Knowledge Catalog
shows for each table and column, so they are written for someone browsing the catalog."""
from __future__ import annotations

from google.cloud.bigquery import SchemaField as F

S, I, FL, B, T, J = "STRING", "INT64", "FLOAT64", "BOOL", "TIMESTAMP", "JSON"


def f(name, kind, desc, mode="NULLABLE"):
    return F(name, kind, mode=mode, description=desc)


def many(name, desc):
    return F(name, S, mode="REPEATED", description=desc)


LAYER_DESCRIPTIONS = {
    "sahayak_bronze": "BRONZE — raw layer. What was fetched from official government sources, exactly as received: "
                      "one row per source check (fetch_log) and an inventory of every archived original version "
                      "(originals). Files live in gs://<project>-sahayak-lake/bronze/archive/ and are never overwritten.",
    "sahayak_silver": "SILVER — cleaned and conformed layer, with full history. Extracted pages, passages, links, "
                      "visuals, and the scheme/document/office/glossary catalogs. Entities keep every version "
                      "(valid_from/valid_to, is_current); text tables keep every content version by sha256.",
    "sahayak_gold": "GOLD — trusted, served layer. Only passages that pass the serving quality rules, current scheme "
                    "rules and glossary, and source freshness. Rebuilt every run as candidates and promoted only when "
                    "all blocking quality gates pass. Feeds the Vertex AI RAG stores and the app.",
    "sahayak_ops": "OPS — how the platform ran: one row per pipeline run (runs) and every quality gate result "
                   "(quality_checks).",
}

COMMON_TAIL = [
    f("record", J, "The full record as produced by the extraction pipeline."),
    f("row_hash", S, "SHA-1 of the record without fetch timestamps; a new hash means the content changed."),
    f("run_id", S, "Pipeline run that produced this row."),
]

# kind: scd2 = one row per version of a keyed entity (valid_from/valid_to/is_current)
#       versioned = append-only by content (key includes sha256 of the source version); last_seen_* tracks presence
ENTITIES = {
    "sources": dict(
        file="sources.jsonl", kind="scd2", key=["source_id"],
        desc="Official source register: one row per version of each government page or document.",
        cols=[
            f("source_id", S, "Stable ID of the official source."),
            f("domain", S, "Sector (disability, agriculture, …) from the sector registry."),
            f("url", S, "Official URL."),
            f("title", S, "Title of the source."),
            f("publisher", S, "Publishing department or agency."),
            f("jurisdiction", S, "central, state or district."),
            f("doc_type", S, "guideline, act, portal_page, faq, …"),
            f("priority", S, "P0 (core, refreshed daily) to P3."),
            f("language", S, "Main language of the source (en, hi, or)."),
            f("trust", S, "official for government sources."),
            f("policy_state", S, "Policy status recorded by the pipeline (e.g. in_force, dated_source)."),
            f("effective_date", S, "Effective date stated in the source, if any."),
            f("superseded_by", S, "Source that replaces this one, if any."),
            f("sha256", S, "SHA-256 of the fetched original; identifies this version."),
            f("fetched_at", T, "When this version was fetched."),
            f("bytes", I, "Size of the original."),
            f("pages", I, "Pages or sections extracted."),
            many("scheme_ids", "Schemes this source is evidence for."),
            f("state", S, "ISO 3166-2 state code (IN-OR, IN-UP, …) or IN for central sources."),
            f("district", S, "District, when the source is district-specific."),
        ]),
    "schemes": dict(
        file="catalog/schemes.jsonl", kind="scd2", key=["scheme_id"],
        desc="Scheme catalog: benefits, where to apply, documents and sourced eligibility rules, versioned.",
        cols=[
            f("scheme_id", S, "Stable scheme ID (e.g. udid, pm_kisan)."),
            f("domain", S, "Sector."),
            f("name_en", S, "Scheme name in English."),
            f("status", S, "active, closed, …"),
            f("portal", S, "Official application portal."),
            f("last_verified", S, "Date the scheme record was last verified against its sources."),
            f("source_id", S, "Primary official source."),
            f("url", S, "Primary official URL."),
            f("jurisdiction", S, "central or state."),
            f("state", S, "ISO 3166-2 state code, or IN for central schemes."),
            many("states_applicable", "States where the scheme applies (IN = all of India)."),
            many("audience", "Who the scheme is for (farmer, pwd, senior, widow, student, worker, …)."),
            many("life_events", "Life events the scheme responds to (old_age, pregnancy, crop_loss, …)."),
            f("minor_likely", B, "True for scholarships and child schemes: the app keeps these journeys off the AI model."),
        ]),
    "documents": dict(
        file="catalog/documents.jsonl", kind="scd2", key=["document_id"],
        desc="Documents people are asked for (Aadhaar, UDID card, land record…), with their sources.",
        cols=[f("document_id", S, "Stable document ID."), f("domain", S, "Sector."),
              f("name_en", S, "Document name in English."), f("source_id", S, "Official source."), f("url", S, "Official URL.")]),
    "offices": dict(
        file="catalog/offices.jsonl", kind="scd2", key=["office_id"],
        desc="Offices and authorities where people apply (block office, medical board, CSC…).",
        cols=[f("office_id", S, "Stable office ID."), f("domain", S, "Sector."), f("type", S, "Office type."),
              f("name", S, "Office name."), f("state", S, "State, if specific."), f("district", S, "District, if specific."),
              f("source_id", S, "Official source."), f("url", S, "Official URL.")]),
    "glossary_terms": dict(
        file="glossary/terms.jsonl", kind="scd2", key=["term_id"],
        desc="Multilingual glossary (English, Hindi, Hinglish, Odia) of benefit terms, with official sources.",
        cols=[f("term_id", S, "Stable term ID."), f("domain", S, "Sector."), f("concept", S, "Concept in English."),
              f("category", S, "Term category (certificate, device, land unit, …)."),
              f("record_kind", S, "What the term names (document, scheme, office, condition…)."),
              f("source_id", S, "Official source."), f("url", S, "Official URL."),
              f("reviewed", B, "True once a native speaker reviewed the translations.")]),
    "pages": dict(
        file="processed/pages.jsonl", kind="versioned", key=["page_id", "sha256"],
        desc="Extracted pages or sections of each source version, with extraction method and quality.",
        cols=[f("page_id", S, "Stable page ID."), f("source_id", S, "Official source."), f("domain", S, "Sector."),
              f("sha256", S, "Source version."), f("page", S, "Page number or section."), f("url", S, "Deep link to the page."),
              f("title", S, "Page or section title."), f("extraction_method", S, "text layer, OCR, repaired font, …"),
              f("extraction_lang", S, "Detected language."), f("ocr", B, "True if the text came from OCR."),
              f("garble_score", FL, "Text damage score after repair (0 = clean)."),
              f("unusable_reason", S, "Why the page is excluded, if it is.")]),
    "chunks": dict(
        file="processed/chunks.jsonl", kind="versioned", key=["chunk_id", "sha256"],
        desc="Passages cut from pages for retrieval, with scheme tags, language and provenance.",
        cols=[f("chunk_id", S, "Stable passage ID."), f("source_id", S, "Official source."), f("page_id", S, "Page."),
              f("domain", S, "Sector."), f("sha256", S, "Source version."), f("lang", S, "en, hi or or."),
              f("level", S, "L0 summary … L3 page passage."), f("title", S, "Source title."), f("url", S, "Deep link."),
              f("text", S, "Passage text."), many("scheme_ids", "Schemes the passage is about."),
              f("policy_state", S, "Policy status."), f("effective_date", S, "Effective date, if stated."),
              f("trust", S, "official."), f("ocr", B, "From OCR."), f("reviewed", B, "Human reviewed."),
              f("serving_quality", B, "Passes the serving-quality rule (clean, readable text); only these reach gold."),
              f("jurisdiction", S, "central or state."),
              f("state", S, "ISO 3166-2 state code, or IN for central passages."),
              many("audience", "Who the passage is for."),
              f("minor_likely", B, "True when the passage is about scholarships or child schemes.")]),
    "links": dict(
        file="processed/links.jsonl", kind="versioned", key=["link_key", "sha256"],
        desc="Links found on official pages (forms, portals, related orders).",
        cols=[f("link_key", S, "Hash of source, page, target and label."), f("source_id", S, "Official source."),
              f("page_id", S, "Page."), f("domain", S, "Sector."), f("sha256", S, "Source version."),
              f("target_url", S, "Link target."), f("label", S, "Link text."), f("kind", S, "link, form, …")]),
    "media": dict(
        file="processed/media.jsonl", kind="versioned", key=["media_id", "sha256"],
        desc="Official visuals and form pages, with reuse policy.",
        cols=[f("media_id", S, "Stable media ID."), f("source_id", S, "Official source."), f("page_id", S, "Page."),
              f("domain", S, "Sector."), f("sha256", S, "Source version."), f("kind", S, "form, photo, diagram…"),
              f("caption", S, "Caption."), f("asset_url", S, "Official asset URL."), f("url", S, "Page URL."),
              f("reuse_policy", S, "Recorded reuse policy.")]),
}

SCD2_TAIL = [
    f("valid_from", T, "When this version became current."),
    f("valid_to", T, "When it was replaced (NULL while current)."),
    f("is_current", B, "True for the current version."),
    f("first_seen_run", S, "Run that first produced this version."),
    f("last_seen_run", S, "Latest run that still produced this version."),
    f("last_seen_at", T, "When the latest run saw it (freshness)."),
]
VERSIONED_TAIL = [
    f("first_seen_run", S, "Run that first produced this row."),
    f("first_seen_at", T, "When it first appeared."),
    f("last_seen_run", S, "Latest run that produced this row."),
    f("last_seen_at", T, "When the latest run produced it."),
]


def stage_schema(entity: str):
    return ENTITIES[entity]["cols"] + COMMON_TAIL


def history_schema(entity: str):
    tail = SCD2_TAIL if ENTITIES[entity]["kind"] == "scd2" else VERSIONED_TAIL
    return stage_schema(entity) + tail


BRONZE_TABLES = {
    "fetch_log": ("One row per official source per run: was it checked, did it change, where the original is archived.", [
        f("run_id", S, "Pipeline run."), f("checked_at", T, "When the run checked the source."),
        f("source_id", S, "Official source (NULL for fetch errors on unknown URLs)."), f("domain", S, "Sector."),
        f("priority", S, "P0–P3."), f("url", S, "Official URL."),
        f("status", S, "new, changed, unchanged or error."), f("sha256", S, "Fetched version."),
        f("previous_sha256", S, "Version before this run."), f("bytes", I, "Size."), f("content_type", S, "MIME type."),
        f("etag", S, "HTTP ETag used to detect changes."), f("last_modified", S, "HTTP Last-Modified."),
        f("note", S, "Fetch note or error."), f("archive_uri", S, "gs:// URI of the archived original."),
    ]),
    "originals": ("Inventory of archived original files: every version ever fetched, never overwritten.", [
        f("source_id", S, "Official source."), f("domain", S, "Sector."), f("sha256", S, "Version."),
        f("uri", S, "gs:// URI in the lake bucket."), f("url", S, "Official URL."), f("bytes", I, "Size."),
        f("content_type", S, "MIME type."), f("fetched_at", T, "When it was fetched."),
        f("archived_at", T, "When it was archived."), f("run_id", S, "Run that archived it."),
    ]),
}

OPS_TABLES = {
    "runs": ("One row per platform run: trigger, scope, status and row counts per layer.", [
        f("run_id", S, "Run ID (UTC time + random suffix)."), f("trigger", S, "scheduled-daily, scheduled-weekly, manual, bootstrap."),
        f("mode", S, "refresh (check official sites) or offline (cache only)."), f("tiers", S, "Priority tiers re-checked."),
        f("sectors", S, "Sectors re-checked."), f("started_at", T, "Start."), f("finished_at", T, "End."),
        f("status", S, "running, succeeded, blocked (a quality gate failed; gold unchanged) or failed."),
        f("stage", S, "Last stage reached."), f("counts", J, "Row counts per layer and stage."), f("message", S, "Error or summary."),
    ]),
    "quality_checks": ("Every quality gate evaluated in every run. Blocking gates stop promotion to gold.", [
        f("run_id", S, "Run."), f("checked_at", T, "When."), f("layer", S, "bronze, silver, gold or pipeline."),
        f("check_name", S, "Check."), f("severity", S, "block or warn."), f("passed", B, "Result."),
        f("metric", FL, "Measured value, when numeric."), f("detail", S, "Detail."),
    ]),
}

# Column descriptions for gold tables (gold tables are built with SQL, then described).
GOLD_DESCRIPTIONS = {
    "passages": ("Served passages: current version of each official source, serving-quality text only. "
                 "This is what the Vertex AI RAG stores are built from.", {
        "passage_id": "Stable passage ID.", "domain": "Sector.", "source_id": "Official source.",
        "title": "Source title.", "source_url": "Deep link to the official page.", "publisher": "Publisher.",
        "lang": "Language (en, hi, or).", "scheme_ids": "Schemes the passage is about.", "text": "Passage text.",
        "level": "L0 summary … L3 page passage.", "policy_state": "Policy status.", "effective_date": "Effective date.",
        "ocr": "From OCR.", "reviewed": "Human reviewed.", "sha256": "Source version.", "fetched_at": "When fetched."}),
    "schemes": ("Current scheme catalog in three languages, with portal and sources.", {
        "scheme_id": "Scheme ID.", "domain": "Sector.", "name_en": "Name (English).", "name_hi": "Name (Hindi).",
        "name_or": "Name (Odia).", "status": "Status.", "portal": "Official portal.", "benefit_en": "Benefit summary.",
        "documents": "Documents needed.", "last_verified": "Last verified.", "source_url": "Primary official source.",
        "version_count": "How many versions silver holds.", "valid_from": "Current version since."}),
    "glossary": ("Glossary in four languages, one row per term and language — the vocabulary used for "
                 "speech recognition hints and search.", {
        "term_id": "Term ID.", "domain": "Sector.", "concept": "Concept (English).", "category": "Category.",
        "lang": "en, hi, hinglish or or.", "canonical": "Preferred label.", "variants": "Other ways people say it.", "meaning": "Plain-language meaning, where written.",
        "source_url": "Official source.", "reviewed": "Native-speaker reviewed."}),
    "documents": ("Current documents people are asked for.", {}),
    "offices": ("Current offices and authorities.", {}),
    "source_freshness": ("Freshness of every official source: when it was last checked and last changed.", {
        "source_id": "Official source.", "domain": "Sector.", "title": "Title.", "url": "Official URL.",
        "priority": "P0–P3.", "sha256": "Current version.", "versions": "Versions seen so far.",
        "first_seen_at": "First fetched.", "last_changed_at": "Current version since.", "last_checked_at": "Last checked.",
        "days_since_check": "Days since last check.", "days_since_change": "Days since content changed.",
        "last_status": "Result of the latest check.", "freshness": "fresh, due or stale against the sector schedule.",
        "passages": "Served passages from this source."}),
    "sector_summary": ("One row per sector: sources, passages, languages, terms and freshness.", {}),
}
