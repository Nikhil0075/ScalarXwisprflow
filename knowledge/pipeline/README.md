# Sahayak Setu corpus

Open [the offline index](../index.html) in a browser. Search across scheme and source titles, then open a document and expand a page or section. PDF sources have exact page links to both the local file and the official original when both are available.

## Rebuild

Run the commands from the repository root with Python 3.11 or newer.

    python -m pip install -r knowledge/pipeline/requirements.txt
    python knowledge/run_all.py --setup-ocr --archive
    python -m pytest -q knowledge/tests

Use the following command when working from the supplied ZIP or an already populated local cache.

    python knowledge/run_all.py --offline --archive

The packaged OCR models cover English, Hindi, and Odia. You can also point TESSDATA_PREFIX to a directory containing compatible eng, hin, and ori models. Default builds reuse downloaded originals. Use --refresh to check changes with HTTP validators. For hosts that provide neither ETag nor Last-Modified, the build records that the cached copy was retained. The collector observes robots rules and per-host limits. A failed acceptance check produces a ZIP with preview in its name and a nonzero command exit. Use --allow-partial when an incomplete build is intentional.

## Retrieve and audit

- Start with [chunks.jsonl](../processed/chunks.jsonl). Use source_id and page_id to join the source register and page index. The recorded policy state, effective date, jurisdiction, language and translation flag belong in retrieval filters. Original PDFs can be opened at the stored #page fragment.
- [The scheme catalog](../catalog/schemes.jsonl) exposes sourced operational rules in eligibility. Its eligibility_evidence preserves dated baselines, alternate versions, and approved changes awaiting an effective date. Review and resolve open policy comparisons before activating rules.
- [The media manifest](../processed/media.jsonl) points to official visuals, form pages, and locally retained previews that have a recorded reuse policy. Inspect the original page for details. Publisher material is attributed throughout and may have reuse restrictions.
- [The glossary](../glossary/terms.jsonl) contains English, Hindi, Hinglish and Odia search labels. The separate Odia speech inventory supports number and response matching. Draft localized labels and explainers are listed in [the translation inventory](../reports/translations.md).
- [The retrieval report](../reports/retrieval.md) measures how often a local lexical baseline retrieves an expected source in its top five. The retrieval fixtures include both out-of-scope prompts and in-scope prompts awaiting more official evidence.
- [The validation report](../reports/validation.md) records acceptance checks. [The source gap report](../reports/missing.md) tracks inaccessible originals, quote gaps, and retained excerpts. Government documents sometimes move between the publishing site and an official CDN.

## Extend a release

1. Add or update an entry in the sector's seeds.yaml. Give new documents a stable ID, primary publisher, jurisdiction, priority, URL, and document type. Record effective or issue dates from the document where stated.
2. Prefer a clean official original. For a large proceedings bundle with out-of-scope or personal material, choose the relevant pages after inspection and record their original page numbers in page_allowlist. Retained excerpt snapshots preserve the original fetched URL and SHA-256. The full mixed bundle stays out of the export.
3. Update the scheme, glossary, or explainer input. A structured eligibility rule needs an exact quote on a source page. OCR-only quotes await original-page verification. Keep the previous source and record supersession or a conflict where the evidence supports it.
4. Run the build and tests. Inspect the ZIP's validation report and source coverage before using the output in the agent.

## Package

The validation report records the unpacked export size. It includes permitted originals, source excerpts, retrieval data, the offline index, and OCR support files. The intermediate download cache stays outside the archive. The original source files and generated ZIP are ignored by Git.


## Multi-sector and Indic repair

The disability and agriculture domains share the same JSONL files. Use the domain field to route retrieval before ranking when the consuming application supports it.

Install the optional PDF repair tools before rebuilding a fresh package.

    python -m pip install -r knowledge/pipeline/repair_requirements.txt
    python knowledge/run_all.py --recover-missing --setup-ocr --archive

Use --offline for cached snapshots. A build with measurable coverage gaps writes a clearly marked multisector preview and returns exit code 2 unless --allow-partial is supplied. Source originals and downloaded OCR models live under raw. Personal-data risk in a broad reference document is handled with selected page text excerpts and original-page citations wherever the evidence can be safely isolated.

The Indic pass tries Unicode-native extractions, Poppler when installed, and pdfminer. Broken anonymous CID maps are repaired using the actual rendered page. The Tesseract binding runs at 300 DPI with single-block segmentation, confidence checks, and OpenCV preprocessing. Its automatic deskew estimates small rotation from text baselines. The Odia pass uses the pinned Oriya script model alongside the Odia language model. Repaired OCR transcriptions remain available in the page viewer, and sentences containing unverified figures are omitted from retrieval. Generated glossaries and translations preserve draft and review flags. Unreadable page records remain in the page index with reasons. For reviewed Hindi PDFs with recognized Kruti Dev 010 font variants, a source can opt into font decoding with `decode_kruti_dev_010` from the optional repair dependencies. The source retains the original page citation and records `pdf_kruti_dev_010` as the extraction method.

The app's existing Node gate rejects non-English OCR. The extraction report gives both Node-compatible and pipeline-usable counts. The app source does not need a schema change to read the added domain field, but its current routing remains application-owned.

Refer to the extraction quality and repairs reports for page methods and old-to-new chunk references. The agriculture report contains scheme status and verbatim rule evidence. It also records regional land units, cross-sector provisions, and remaining intake gaps. The optional manual inbox can ingest additional public originals with official-URL sidecars.

## Adding a sector

Automatically discovered documents are checked for usable native text first. Promote a scanned or poorly encoded source to an explicit seed with its language and, where appropriate, a page allowlist. For an official index whose linked documents have been reviewed, set `ocr_discovery: true` to enable the Indic repair path during linked intake.

Register the sector's stable ID, display category, description, recheck schedule and seed path in `sectors.yaml`. Put the following inputs in `sectors/<sector>/`.

| Input | Content |
| --- | --- |
| `seeds.yaml` | Official document URLs, source IDs, scheme IDs, language, publisher, priority and region. Use `state` with a routing code and `district` for district-only sources. A reviewed PDF can specify `page_allowlist` with original page numbers. |
| `catalog.yaml` | Multilingual names, benefit summaries, application information and exact eligibility expressions. Set `minor_likely` for child and scholarship journeys. Mark unclear policy status `unverified`. |
| `explainers.yaml` | Simple multilingual drafts paired with an accepted source ID and an actual supporting text expression. |
| `questions.psv` | Scheme IDs, expected source IDs and English, Hindi, Hinglish and Odia question text, in that order. Blank ID columns denote out-of-scope questions. |
| `terms.psv` | English, Hindi, Hinglish and Odia labels grouped below a category marker. An optional fifth field selects document or office records. |
| `triggers.json` | Optional everyday intent phrases and common recognition variants by language. |

Use a designated official directory seed for bounded discovery. A `scheme_directory` uses visible official scheme links and registry patterns to create provisional catalog records. Review these records for local scope, status, translation and eligibility before publishing. For public office records, supply `office_type` and the officially named `district`. New intake saves screened page excerpts and provenance receipts under `raw/evidence/`. Private listings and unapproved URLs are excluded before any downloaded body is written to disk. The network client uses robots rules, HTTP validators and per-host scheduling.

    python knowledge/run_all.py --sectors health,housing --refresh --recover-missing --allow-partial
    python knowledge/run_all.py --offline --archive --allow-partial
    python -m pytest -q knowledge/tests

The sector filter selects network intake. The export step rebuilds the combined JSONL and sector shards from the local cache. The [catalog index](../catalog/index.json) includes state routing and child flags. See [expansion coverage](../reports/expansion.md), [retrieval checks](../reports/retrieval.md), [size estimates](../reports/size.md) and [validation](../reports/validation.md) before handing the export to the platform engineer.

## Portable offline cache

Copy the files listed in `knowledge/raw/MANIFEST.jsonl` to the same paths relative to `knowledge/raw/`. Each row records the SHA-256 and size of the cached file. Shared inputs such as OCR models and fetch diagnostics have a null source ID. The original-document digest remains in each source record.

Include the duplicate source snapshots. Two URLs can resolve to the same underlying file and still have separate cached requests and evidence settings. For identical welfare files within the same sector and state, the builder prefers the higher-priority seed, then an explicitly reviewed legacy Hindi font decode, then the lower source ID. It keeps the established ordering for distinct sources and for the legacy sectors.
