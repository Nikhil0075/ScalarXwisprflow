# Sahayak Setu data platform

The platform collects official government knowledge, keeps it fresh and versioned, checks it, and serves
it. It runs on Google Cloud in Mumbai (asia-south1). The extraction pipeline in `../pipeline` (fetch,
OCR, repair, chunk, catalog) does the processing; this package runs it as a managed, scheduled,
layered system.

```
Official sites ─► BRONZE ─────────────► SILVER ─────────────────► GOLD ────────────────► Served
 (gov.in PDFs,    Cloud Storage lake    BigQuery sahayak_silver   BigQuery sahayak_gold   Vertex AI RAG Engine
  portals)        bronze/archive/…      history: every version    candidates → quality    (one store per sector)
                  sahayak_bronze        (SCD2 + content-versioned) gates → promote        /data status page
                  fetch_log, originals                                                     Knowledge Catalog
        ▲
        └── Cloud Scheduler ─► Cloud Run Jobs (daily: P0 sources · weekly: all)
```

## Layers

| Layer | Where | What it holds | Rules |
| --- | --- | --- | --- |
| Bronze | `gs://<project>-sahayak-lake/bronze/archive/<sector>/<source>/<sha256>.<ext>`, `sahayak_bronze.originals`, `sahayak_bronze.fetch_log` | Every official original exactly as fetched, plus one log row per source per run (new, changed, unchanged, cached or error, with ETag and Last-Modified) | Content-addressed and written with `if_generation_match=0`, so nothing is ever overwritten |
| Silver | `sahayak_silver.*` | Sources, schemes, documents, offices and glossary as SCD2 history (`valid_from`, `valid_to`, `is_current`); pages, passages, links and media versioned by source version and content hash | Staged from run files in the lake (BigQuery lineage links them), then merged in a transaction. Nothing is deleted. |
| Gold | `sahayak_gold.*` | `passages` (serving quality only), `schemes`, `glossary` (EN, HI, Hinglish, OR), `documents`, `offices`, `source_freshness`, `sector_summary` | Built as `_candidate_*` tables and promoted only when every blocking quality gate passes |
| Ops | `sahayak_ops.runs`, `sahayak_ops.quality_checks` | Every run (trigger, scope, status, counts per stage) and every gate result | — |

## How data flows

**History.** Every version of every source stays in bronze (the file) and in silver (its record and
text). To see what a rule said at a given time, filter `valid_from` / `valid_to` in
`silver.sources_history`, or select a `sha256` in `silver.chunks`.

**Fresh data.**
- Each run re-checks sources on the official sites using HTTP validators (ETag and If-Modified-Since):
  - The daily job re-checks P0 sources.
  - The weekly job re-checks all sources.
- Unchanged sources come from the cache.
- A changed source adds new versions to silver, and the old ones are kept with `valid_to`.
- Only the RAG documents whose text changed are uploaded and re-imported.

**Quality gates.**

Blocking gates (any failure stops promotion):
- each sector has passages;
- no sector loses more than 20% of its passages;
- no Aadhaar-like numbers appear in served text;
- every passage cites an official URL;
- at most 10% of sources are missing from the run (a guard against a site or network outage).

Warning gates:
- broken characters;
- P0 sources that serve no passage;
- language coverage;
- the pipeline's own validation report.

If a blocking gate fails:
- the run is marked `blocked`;
- gold is not changed;
- the app and the search keep serving the last good data.

**New sectors.**
1. Add an entry to `../pipeline/sectors.yaml` with a seeds file.
2. The next run fetches the sector's sources and builds its silver and gold rows, its own Vertex AI search store, and its glossary category.

No platform code changes are needed. To make the app's agent use the new search store, add it to `RAG_CORPORA`.

**Only one run at a time.** A lock object in the lake prevents overlapping runs. A lock older than 3 hours is treated as stale.

## Catalog, glossary and lineage (Knowledge Catalog)

- **Catalog:** every dataset, table and column has a description, and every resource carries `layer` and `platform` labels. BigQuery tables appear in Knowledge Catalog automatically.
- **Business glossary** (`sahayak-setu`), rebuilt from gold on every run:
  - a category per sector, with nested categories per topic plus a Schemes category;
  - each term gives the English, Hindi, Hinglish and Odia forms, other ways people say it, and its official source;
  - a Data platform category explains the platform's own terms (bronze, gold, passage, freshness and so on).
- **Term links:** platform terms are linked to the gold columns they define.
- **Lineage:**
  - BigQuery records lineage for its load, query and copy jobs automatically (lake to silver to gold).
  - The platform adds OpenLineage events for the two steps BigQuery cannot see: official websites to the bronze archive, and gold passages to each Vertex AI RAG store.

## Commands (run from `knowledge/`)

    python -m dataplatform setup                                    # APIs, buckets, datasets, tables
    python -m dataplatform run --mode offline --trigger bootstrap   # first load from a local cache
    python -m dataplatform run --tiers P0                           # what the daily job runs
    python -m dataplatform run                                      # what the weekly job runs
    python -m dataplatform catalog                                  # glossary and descriptions only
    python -m dataplatform.deploy                                   # build the image, then create jobs and schedules

`python -m pytest -q tests` covers the platform's conforming and hashing code, the catalog IDs, and a
check that the gold quality rule accepts exactly the same passages as the app's `usable()` rule.

## Cost

At the size of the first two sectors (about 230 sources, 4,700 passages, 900 glossary terms), this was the estimate. The platform now holds 829 registered sources, 8,235 passages and 1,104 glossary terms in 18 sectors, so check the billing page for the current figure. BigQuery storage and queries,
Cloud Storage, and Cloud Run job minutes stay within a few US dollars a month. Vertex AI RAG Engine
re-embeds only changed documents.
