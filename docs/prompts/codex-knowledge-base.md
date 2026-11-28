# Codex prompt — Sahayak Setu knowledge base (RAG corpus)

Paste everything below the line into Codex, run from the repo root `D:\scalarXwishperflow`.

---

## Role and goal

You are building the **knowledge base** for *Sahayak Setu*, a voice-first app that helps low-literacy Indian caregivers and persons with disabilities find and apply for government disability benefits. An AI agent (Google ADK, TypeScript, built separately) will retrieve from this corpus to answer spoken questions in **English, Hindi, Hinglish and Odia**, e.g. "UDID card kaise banega?", "ପେନସନ କେବେ ଆସିବ?", "wheelchair ke liye kaunse kagaz chahiye?".

Your job: a **reproducible pipeline** that collects official source documents, extracts and cleans text, splits it into tagged chunks, and builds multilingual glossaries and catalogs — in the exact output format below. **Do not touch** `app/`, `components/`, `lib/` or `data/` — only create files under `knowledge/`.

## Hard rules (accuracy beats volume)

1. **Official sources only for facts.** Allowed fact sources: `*.gov.in`, `*.nic.in`, `indiacode.nic.in`, `egazette.gov.in`, `pib.gov.in`, `myscheme.gov.in`, `alimco.in`, and Odisha government domains (`*.odisha.gov.in`). Third-party blogs/news may be recorded only as `lead` documents (`trust: "lead"`), never as facts.
2. **Never invent** a scheme, amount, percentage, age limit, helpline, URL or office. If you can't fetch it, record it in `knowledge/reports/missing.md`.
3. **Provenance on everything**: every chunk, glossary entry and catalog item links back to a `source_id` with URL, fetch date and SHA-256.
4. **Conflicts are data, not errors.** If two official sources disagree (e.g. pension amount, % threshold), keep both, and add an entry in `knowledge/reports/conflicts.jsonl` with both source_ids and quotes.
5. **Dates matter.** Capture each document's issue/effective date where stated; set `superseded_by` when a newer notification replaces it.
6. **Be polite to servers:** respect robots.txt, ≤1 request/second per host, generic User-Agent `SahayakSetuKB/0.1 (research; contact via repo)` — no personal email or names in requests. Cache downloads; never re-download unchanged files.
7. **No personal data.** Skip beneficiary lists, PDFs with names/Aadhaar numbers, and any per-person records.
8. **Translations you produce are drafts.** Any Odia/Hindi text *you* translate (not copied from an official source) gets `"machine_translated": true, "reviewed": false`. A native Odia speaker will review it.

## Scope (priority order)

**P0 — central schemes already in the app** (must be deep and complete):
- UDID / disability certificate — Swavlamban card portal (swavlambancard.gov.in), DEPwD guidelines, the Gazette notification of guidelines for assessing the extent of specified disabilities (find the latest one).
- ADIP scheme (assistive devices) — DEPwD ADIP guidelines, ALIMCO device lists, income slabs.
- IGNDPS (disability pension) under NSAP — nsap.nic.in guidelines; also any notification about the PM Divyangjan pension revision (record it, flag as conflict if it changes 80%/18+/BPL rules).
- Pre-matric and post-matric scholarships for students with disabilities — DEPwD + scholarships.gov.in (NSP) guidelines.

**P1 — legal and rights backbone:**
- Rights of Persons with Disabilities Act 2016 (indiacode.nic.in) and RPwD Rules 2017 — split by section; tag the 21 specified disabilities.
- Grievance/appeal routes: Chief Commissioner for Persons with Disabilities (ccdisabilities.nic.in), state commissioners.

**P2 — Odisha** (user's testing language/state):
- Odisha SSEPD department (Social Security & Empowerment of Persons with Disabilities) schemes. Candidates to **verify, not assume**: Madhu Babu Pension Yojana (disability category), Banishree scholarship, Bhima Bhoi Bhinnakshyama Samarthya Abhiyan, travel/bus concession, marriage incentive, unemployment allowance. For each: official URL, eligibility, amount, documents, where to apply. Amounts on non-government pages disagree — use only the official ones and log conflicts.
- District-level offices: District Social Security Officer (DSSO) office per Odisha district, if an official list exists.
- Collect Odia-language official versions wherever they exist (guidelines, forms, FAQs, myScheme Odia pages).

**P3 — wider central catalog** (catalog entries only, lighter depth): other DEPwD schemes (SIPDA, DDRS, scholarships for top-class education, national fellowship), NHFDC loans, UDID-linked concessions (railway concession), Niramaya health insurance (National Trust), ADIP camps.

Size target: aim for roughly **50–200 MB of raw source files** (PDF/HTML), but quality and coverage of P0–P2 matter more than hitting a number. Do **not** pad with duplicates or irrelevant documents.

## Directory layout and output contract

```
knowledge/
  pipeline/            # Python 3.11+ package; requirements.txt; README.md
    fetch.py  extract.py  clean.py  chunk.py  tag.py  glossary.py  catalog.py  validate.py  report.py
    seeds.yaml         # every seed URL with scope (P0..P3), jurisdiction, expected doc_type
  raw/                 # downloaded originals — GIT-IGNORED (add knowledge/raw/ to .gitignore)
  sources.jsonl        # one line per document (committed)
  processed/
    chunks.jsonl       # the RAG corpus (committed; keep under ~40 MB)
  glossary/
    terms.jsonl        # multilingual glossary
  catalog/
    schemes.jsonl      # scheme catalog
    offices.jsonl      # where-to-go entries
    documents.jsonl    # paper/document types (Aadhaar, income certificate, …)
  eval/
    questions.jsonl    # retrieval test set
  reports/
    stats.md  missing.md  conflicts.jsonl  validation.md
  Makefile or run_all.py   # one command rebuilds everything from seeds
```

### `sources.jsonl`
```json
{"source_id":"src_depwd_adip_guidelines_2022","url":"https://…","title":"…","publisher":"DEPwD, MoSJE","jurisdiction":"central|odisha","doc_type":"guideline|act|rules|gazette|faq|form|press_release|portal_page|catalog_page","language":"en|hi|or","trust":"official|lead","issue_date":"YYYY-MM-DD|null","effective_date":"YYYY-MM-DD|null","superseded_by":null,"fetched_at":"ISO-8601","sha256":"…","bytes":12345,"pages":12,"ocr":false,"local_path":"knowledge/raw/…","license_note":"Government of India public document"}
```

### `processed/chunks.jsonl` (what the agent retrieves)
```json
{
  "chunk_id":"ch_000123",
  "source_id":"src_…",
  "url":"https://…#page=4",
  "title":"ADIP — eligibility",
  "section_path":["ADIP Guidelines 2022","4. Eligibility","4.1 Income"],
  "page_start":4,"page_end":4,
  "lang":"en|hi|or",
  "text":"… 150–450 words, clean, no headers/footers …",
  "level":"L0|L1|L2|L3",
  "category":["devices"],
  "process_stage":["eligibility"],
  "scheme_ids":["adip"],
  "disability_types":["locomotor"],
  "jurisdiction":"central|odisha",
  "facts":[{"field":"monthly_income_max","value":30000,"unit":"INR/month","quote":"exact sentence from the source"}],
  "effective_date":"YYYY-MM-DD|null",
  "trust":"official",
  "machine_translated":false,
  "reviewed":false
}
```

**Levels**
- `L0` glossary-sized definition (1–2 sentences).
- `L1` plain-language explainer, speakable aloud, ~class-5 reading level, ≤80 words. *Generate L1 only by summarizing an L2/L3 chunk of the same source*, keep `source_id`, set `machine_translated`/`reviewed` honestly, and keep any number exactly as in the source.
- `L2` procedural: steps, documents, fees, timelines, where to go.
- `L3` official/legal text as published (Act sections, guideline clauses, gazette text).

**Category taxonomy** (closed list — use exactly these ids)
- `category`: certificate, devices, pension, education, employment, travel, health, housing, financial_aid, legal_rights, grievance, accessibility, general
- `process_stage`: eligibility, documents, apply, track_status, receive_benefit, renew, grievance, appeal
- `scheme_ids`: `udid`, `adip`, `pension` (IGNDPS), `pre_matric`, `post_matric` (these five must match the app), plus new snake_case ids you define in `catalog/schemes.jsonl` (e.g. `od_madhu_babu_pension`)
- `disability_types`: the 21 specified disabilities of the RPwD Act 2016 as snake_case ids (derive the exact list from the Act's Schedule, record the list in `glossary/disability_types.json`), plus `any`.

Chunking rules: split on document structure (headings, clauses, table rows) before size; 150–450 words; 10–15% overlap only inside long paragraphs; tables become one row-group per chunk rendered as readable sentences ("Income up to ₹22,500/month: full cost covered."); remove page headers/footers, page numbers and boilerplate; normalize Unicode (NFC), fix broken Devanagari/Odia ligatures from PDF extraction; Odia and Hindi scanned PDFs → OCR (Tesseract `ori`/`hin`/`eng`) and set `ocr:true`.

### `glossary/terms.jsonl`
The agent uses this to understand messy spoken words and to expand searches across languages.
```json
{
  "term_id":"t_udid",
  "concept":"Unique Disability ID card / disability certificate",
  "category":"certificate",
  "en":{"canonical":"UDID card","variants":["disability certificate","handicap certificate"],"simple":"An ID card from the government that says what disability a person has and how much."},
  "hi":{"canonical":"दिव्यांग प्रमाण पत्र","variants":["विकलांग प्रमाण पत्र","यूडीआईडी कार्ड","सर्टिफिकेट"],"simple":"…"},
  "hinglish":{"canonical":"divyang praman patra","variants":["viklang certificate","udid card","handicap card"],"spoken":["you di aai di","praman patra"]},
  "or":{"canonical":"…","variants":["…"],"simple":"…","spoken":["…"]},
  "related":["t_disability_percent","t_medical_board"],
  "source_ids":["src_…"],
  "machine_translated":{"or":true,"hi":false},
  "reviewed":false
}
```
Cover at least 300 concepts: every scheme name, every document type, every office type (district hospital, medical board, DSSO, block office, gram panchayat, CSC/Jan Seva Kendra), each of the 21 disability types (plus common colloquial words people actually use for them), device names (wheelchair, tricycle, hearing aid, crutches, calipers, Braille kit, smart cane, artificial limb), money/income words (BPL card, ration card, income certificate, annual/monthly), process verbs (apply, renew, status, rejected, appeal), and **number and yes/no words in Odia** (ଏକ…ଶହ, ହଜାର, ଲକ୍ଷ, ହଁ, ନା, ଜାଣିନି) in a separate `glossary/odia_speech.json` with Odia digits ୦–୯.

### `catalog/schemes.jsonl`
```json
{"scheme_id":"adip","name":{"en":"…","hi":"…","or":"…"},"jurisdiction":"central","department":"…","benefit_summary":{"en":"…","hi":"…","or":"…"},"eligibility":[{"field":"disability_percent","op":">=","value":40,"quote":"…","source_id":"src_…"}],"documents":["photo","aadhaar","udid","income"],"where_to_apply":{"en":"…","hi":"…","or":"…"},"portal":"https://…","helpline":"…|null","last_verified":"YYYY-MM-DD","status":"active|revised|unclear"}
```
`eligibility[].field` must use: age, disability_percent, monthly_income, annual_income, bpl, study_class, residence_state, has_certificate. The app's deterministic rules engine will later import these — every rule needs a `quote` and `source_id`.

### `catalog/offices.jsonl`
Office *types* everywhere, plus concrete Odisha district offices only if an official list exists: `{"office_id","type","name","district","state","address","phone","source_id"}`. Never guess addresses or phone numbers.

### `eval/questions.jsonl`
At least 120 realistic questions, 30 per language (en, hi, hinglish, or), written the way a low-literacy caregiver would speak — short, mixed-language, imprecise ("beta chal nahi sakta, kya milega?"). Each: `{"q","lang","expected_scheme_ids","expected_source_ids","answerable":true|false}`. Include ~15 unanswerable/out-of-scope questions (the agent must say it doesn't know).

## Validation (`validate.py`, must pass before you finish)
- Every chunk/term/catalog item has a valid `source_id` present in `sources.jsonl`; every `url` is http(s).
- Closed taxonomies only; no empty `text`; word counts within bounds; no duplicate chunks (near-duplicate check, e.g. MinHash or normalized hash).
- Every `facts[].quote` and `eligibility[].quote` is a verbatim substring of the extracted source text.
- Each of the 5 app schemes has ≥ 25 chunks across ≥ 2 sources, L1+L2+L3 present, and at least Hindi + English; Odia where an official Odia source exists.
- Language detection agrees with the `lang` field (Odia script U+0B00–U+0B7F, Devanagari U+0900–U+097F).
- Personal-data scan: no 12-digit Aadhaar-like numbers, no phone numbers except official helplines.
- Write `reports/validation.md` (pass/fail per check) and `reports/stats.md` (docs, MB raw, MB processed, chunks per language/level/scheme/category, glossary counts, OCR share).

## Deliverables checklist
1. `knowledge/` tree as above, pipeline runnable with one command, `pipeline/README.md` explaining how to re-run and extend seeds.
2. `knowledge/raw/` added to `.gitignore`; committed processed outputs small enough for GitHub (no file > 50 MB).
3. Unit tests for chunking, cleaning (Odia/Devanagari normalization) and validation (`pytest`).
4. A final summary listing: sources fetched, what failed, open conflicts, and every place where you translated instead of copying.

Do not commit or push; leave changes in the working tree for review.
