# Codex prompt — repair Hindi/Odia extraction + fill source gaps

Paste everything below the line into Codex, run from the repo root `D:\scalarXwishperflow`.

---

## Context

You built `knowledge/` earlier (pipeline in `knowledge/pipeline/`, outputs in `knowledge/processed`, `glossary`, `catalog`, `eval`, `reports`). The app now loads `knowledge/processed/chunks.jsonl` into its search, behind a **quality gate** (`lib/knowledge/corpus.server.ts`). That gate currently rejects **590 of 667 Hindi chunks and 10 of 21 Odia chunks** because the text is unreadable:

1. **Legacy-font extraction (Hindi).** Many Gazette / DEPwD PDFs use non-Unicode or badly mapped fonts. Text comes out like `सामाजजक न्याय और अजधकाररता` (should be `सामाजिक न्याय और अधिकारिता`), `ददव यांगजन` (`दिव्यांगजन`), `जनयम` (`नियम`) — the short-i matra `ि` became `ज`/`द`.
2. **Glyph-order / private-glyph extraction (Hindi).** e.g. `िवभाग - सद᭭य सिमित कᳱ` — vowel signs before their consonant and characters from U+1B00–U+1CFF / U+A8E0–U+A8FF.
3. **OCR noise (Odia and some Hindi).** e.g. `ଗକ୩୦୭୫କ୫୮୩୭୭୦୭୦୮୭ ୩ ର Normal ଜଜ ଆ 0। [ 2 _|| i`.
4. **Missing sources.** `reports/missing.md` lists important documents that never downloaded (SSLError, ConnectTimeout, robots unavailable, 404), e.g. NSAP guidelines, RPwD Act/Rules, disability scholarship Hindi guidelines, March-2024 and November-2026 assessment Gazettes.

Your job: make the Hindi and Odia text **genuinely readable**, recover missing sources, and rebuild — **without changing the output schema** and **without touching** `app/`, `components/`, `lib/`, `data/`, `tests/` (outside `knowledge/`).

## Hard rules

- Never "fix" text by asking a language model to rewrite it. Only deterministic methods (better extractor, font-mapping tables, OCR, or an official Unicode version of the same document). Every repaired chunk must still match its source.
- Official sources only (same allow-list as before). Same politeness rules (robots.txt, ≤1 req/s/host, generic User-Agent, no personal data).
- Keep `chunk_id`s stable for chunks whose text did not change. New/changed chunks get new ids; record old→new in `reports/repairs.jsonl`.
- Any text you translate yourself stays `machine_translated: true, reviewed: false`.

## Step 1 — the exact quality gate (implement it in `pipeline/quality.py` and use it everywhere)

A chunk is **usable** only if all hold (same logic the app uses):

```
trust == "official"
not (ocr and lang != "en")                      # unless Step 3's OCR re-run produced it and it passes the rest
words = text.split()
len(words) >= 12 unless level in (L0, L1)
letters (Unicode L* or M*) / non-space chars >= 0.60
tokens whose letters-only core is 2..22 chars AND contains the chunk's script  >= 55% of tokens
   script: en=[A-Za-z], hi=[\u0900-\u097F], or=[\u0B00-\u0B7F]
tokens longer than 25 chars <= 8%
hi only: fewer than 2 matches of  (^|[\s(])दद|[क-ह]जज|ाजज|अजध|जनयम|जकया|जलए|ाररता|ाजजक
hi only: no char in U+1B00–U+1CFF or U+A8E0–U+A8FF, and fewer than 3 tokens that START with a vowel sign U+093E–U+094C
```

Add a `garble_score` field per page in `processed/pages.jsonl` and a per-source table in `reports/extraction_quality.md` (source, lang, pages, % usable before → after, method used).

## Step 2 — repair, in this order, per Hindi/Odia page that fails the gate

1. **Find an official Unicode version** of the same document: the egazette.gov.in Hindi PDF, the department's Hindi web page (HTML), PIB Hindi/Odia release (`pib.gov.in` with `lang=2` Hindi / regional Odia), myScheme Hindi/Odia pages, india.gov.in Hindi pages. HTML beats PDF. Record the alternate URL as its own `source_id` with `alternate_of`.
2. **Try other extractors** on the same PDF: PyMuPDF with `TEXT_PRESERVE_LIGATURES` / different flags, `pdftotext -layout` and `-raw`, pdfminer with `char_margin`/`line_margin` tuned. Keep the first output that passes the gate.
3. **Legacy-font mapping**: if fonts are Kruti Dev / DevLys / Walkman-Chanakya (check embedded font names with PyMuPDF), convert with a published deterministic mapping table (e.g. a Kruti Dev→Unicode table; cite its URL/licence in `pipeline/README.md`). Fix matra re-ordering (`ि` before consonant in Unicode logical order). Verify with the gate.
4. **OCR at 300 dpi** (Tesseract `hin` / `ori`, `--psm 6`, with deskew + binarise via OpenCV). Odia: prefer `ori` + `script/Oriya` traineddata; run on rendered page images, not on embedded thumbnails. Keep only output that passes the gate; set `ocr: true`.
5. If all fail: drop the page from `chunks.jsonl`, keep it in `pages.jsonl` with `unusable_reason`, and list it in `reports/extraction_quality.md`.

Facts/quotes: after repair, re-check that every `facts[].quote` and catalog `eligibility[].quote` is a verbatim substring of the (new) text; fix the quote or drop the fact — never keep a quote that no longer matches.

## Step 3 — recover missing sources

- Retry every entry in `reports/missing.md` with: longer timeouts (60 s), 3 retries with backoff, HTTP/1.1, and — for SSLError — a retry using the system CA bundle (`certifi` + OS store). **Do not disable TLS verification.**
- If robots.txt is unreachable (not disallowing), treat as allowed only for single document fetches, at ≤1 req/5 s, and note it.
- **Manual inbox:** create `knowledge/manual_inbox/` (git-ignored). Any PDF/HTML the user saves there with a sidecar `<file>.url.txt` containing the official URL is ingested as that source (hash it, record `fetched_via: "manual"`). Write `knowledge/manual_inbox/README.md` listing the top 15 missing documents (title + official URL) the user should download by browser, most important first: NSAP guidelines, RPwD Act 2016 + Schedule, RPwD Rules 2017, disability assessment Gazettes (Mar-2024, Nov-2026), disability scholarship guidelines (Hindi + English), ARJUN/ADIP manuals, Odisha SSEPD guidelines.

## Step 4 — more native Hindi/Odia plain-language content

The app speaks to low-literacy users; short official explanations matter more than legal text. Collect official Hindi and Odia **L1/L2** content for the 5 core schemes (myScheme Hindi/Odia pages, department FAQs, PIB explainers, Odisha SSEPD Odia pages, scheme brochures). Target after this step:

| | Hindi usable chunks | Odia usable chunks |
|---|---|---|
| now | 77 | 11 |
| target | ≥ 400 | ≥ 80 |

Each of udid / adip / pension / pre_matric / post_matric should have ≥ 15 usable Hindi chunks and ≥ 3 usable Odia chunks (or a line in the report saying no official Odia text exists).

## Step 5 — rebuild and prove it

- Re-run the full pipeline; `validate.py` must also run the Step-1 gate and **fail** if a P0 scheme has < 15 usable Hindi chunks.
- Re-run `retrieval_eval.py` and report recall@5 per language before → after.
- Update `reports/stats.md`, `reports/validation.md`, `reports/missing.md`.
- Final summary: usable chunks per language before/after, which method fixed how many pages, sources recovered, sources still missing (with the URL for the user to fetch manually).

Do not commit or push.
