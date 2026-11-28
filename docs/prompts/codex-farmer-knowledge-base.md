# Codex prompt — farmer (agriculture) knowledge base

Paste everything below the line into Codex, run from the repo root `D:\scalarXwishperflow`. Run it **after** (or alongside, in a separate branch of work) the Hindi/Odia repair prompt.

---

## Goal

Sahayak Setu is becoming a multi-sector voice guide. Sector 1 is disability benefits (already in `knowledge/`). Add **sector 2: farmers** — small/marginal farmers, tenant farmers and farm labourers who mostly can't read forms. They will ask by voice in Hindi, Hinglish, English or Odia things like:

- "PM Kisan ka paisa is baar nahi aaya" / "ପିଏମ କିଷାନ ଟଙ୍କା ଆସିନି"
- "fasal kharab ho gayi, bima ka paisa kaise milega?"
- "mere paas 2 bigha zameen hai, kaunsi yojana milegi?"
- "KCC banwane ke liye kya kagaz chahiye?"
- "bataidar hoon, zameen apni nahi hai — kuch milega?"

Extend the **same pipeline and the same output contract** you used for disability (see `docs/prompts/codex-knowledge-base.md` and your own `knowledge/pipeline/README.md`). Do not touch anything outside `knowledge/`.

## Contract changes (backward compatible)

- Add `"domain": "disability" | "agriculture"` to every record in `sources.jsonl`, `processed/chunks.jsonl`, `processed/pages.jsonl`, `glossary/terms.jsonl`, `catalog/*.jsonl`, `eval/questions.jsonl`. Existing records get `"disability"`. Nothing else in the schema changes.
- New closed taxonomy values for agriculture:
  - `category`: income_support, crop_insurance, credit, farmer_pension, soil_health, irrigation, equipment_subsidy, inputs_subsidy, market, animal_husbandry, fisheries, disaster_relief, land_records, general
  - `process_stage`: same list as before, **plus** `ekyc`, `land_seeding`, `bank_aadhaar_linking` (the top reasons PM-KISAN money stops)
  - `scheme_ids`: snake_case, e.g. `pm_kisan`, `pmfby`, `kcc`, `pm_kmy`, `od_cm_kisan`, `od_kalia`
- **Eligibility fields** for `catalog/schemes.jsonl → eligibility[].field` (the app's rules engine will import these; use only these names, add a `quote` + `source_id` to every rule):
  `age`, `residence_state`, `owns_cultivable_land` (bool), `landholding_hectares` (number), `farmer_category` (`marginal` | `small` | `other` | `tenant` | `sharecropper` | `landless_labourer`), `income_tax_payer` (bool), `govt_employee_or_pensioner` (bool), `monthly_pension_inr` (number), `institutional_landholder` (bool), `constitutional_post_holder` (bool), `registered_professional` (bool — doctor, engineer, lawyer, CA, architect), `bank_account_aadhaar_seeded` (bool), `crop_season` (`kharif` | `rabi` | `zaid`), `notified_crop_and_area` (bool), `has_kcc` (bool), `is_fisher` (bool), `rears_livestock` (bool).
  Exclusion criteria are written as rules that must be false (e.g. `income_tax_payer eq false`), each with its own quote.

## Scope (priority order — verify every scheme's current status from official sources; names below are candidates, not facts)

**P0 — central, deep coverage (≥ 40 usable chunks each across ≥ 3 sources, L1+L2+L3, Hindi + English, Odia where official):**
- PM-KISAN — eligibility, exclusions, eKYC, land seeding, Aadhaar–bank (NPCI) linking, beneficiary status, why an instalment stops, how to fix it, grievance route, official helpline(s) *as published*.
- PMFBY (and RWBCIS if still active) — who is covered, loanee vs non-loanee, enrolment windows per season, premium share, how to report crop loss and within how many hours/days, claim status, grievance.
- Kisan Credit Card (incl. interest subvention / prompt repayment incentive, animal husbandry & fisheries KCC) — who can get it, documents, limits, where to apply.
- PM Kisan Maan Dhan Yojana (farmer pension) — age band, contribution, exit rules.

**P1 — Odisha (the tester's state):**
- Find which Odisha farmer income-support scheme is **currently** in force (KALIA and/or its successor — e.g. "CM-KISAN"; verify, don't assume) — eligibility (incl. landless/sharecroppers), amount, how to check status, Odia materials.
- Odisha crop-insurance / input-subsidy / farm-mechanisation pages from the Agriculture & Farmers' Empowerment Department and district portals.
- Odia-language official forms, FAQs, notices.

**P2 — central, catalog depth (≥ 10 chunks each):** Soil Health Card, PM-KUSUM (solar pumps), Sub-Mission on Agricultural Mechanisation (equipment subsidy), PMKSY – Per Drop More Crop (micro-irrigation), PKVY (organic), PM Matsya Sampada (fishers), e-NAM (selling produce).

**P3 — disaster relief:** official SDRF/NDRF norms for crop-loss input subsidy, and how a farmer reports loss.

**Cross-sector:** any official provision for **farmers with disabilities** or disability-specific priority in farm schemes — record it under both domains.

**Land units (critical for voice):** farmers state land in local units. Build `glossary/land_units.json` with each unit (acre, hectare, bigha, biswa, katha, guntha, decimal/dismil, cent, kanal, marla) → hectares **per state, only from an official source** (state revenue department, land-records manual). Where a unit varies by district (bigha), say so and list what you found; never invent a single factor.

## Glossary (≥ 300 new farmer concepts, all four languages + spoken forms)

Scheme names and common mis-hearings ("PM kisaan", "kisan samman nidhi", "fasal bima", "KCC loan"), crops and seasons (kharif/rabi/zaid; dhaan/gehun/makka…; ଧାନ, ଗହମ…), farm inputs, land-record words (khasra, khatauni, jamabandi, patta, ROR/ପଟ୍ଟା, ଖତିୟାନ), money words (kist/instalment, ଦେୟ), problem words ("paisa nahi aaya", "eKYC pending", "land seeding no", "payment failed", "Aadhaar not linked"), office types (krishi vibhag, block agriculture officer, ଜିଲ୍ଲା କୃଷି ଅଧିକାରୀ, CSC, bank branch, PACS/cooperative). Mark self-translations `machine_translated: true, reviewed: false`.

## Evaluation set

`eval/questions.jsonl` (domain `agriculture`): ≥ 140 questions, ≥ 30 per language (en, hi, hinglish, or), spoken style, including ≥ 30 "my money stopped / status / correction" questions and ≥ 15 out-of-scope ones. Same fields as before plus `domain`.

## Quality gate (must pass — same as the Hindi/Odia repair prompt)

Run the exact usability gate from `docs/prompts/codex-fix-indic-extraction.md` (Step 1). Validation fails if a P0 scheme has < 40 usable chunks or < 10 usable Hindi chunks. No legacy-font Hindi; no OCR noise; quotes verbatim; no personal data (PM-KISAN beneficiary lists are personal data — never ingest them).

## Deliverables

Same as before (pipeline runnable with one command, reports, tests), plus `reports/agriculture_summary.md`: schemes covered with status (active / revised / unclear), rule tables with quotes, land-unit table, Odisha scheme status finding, open conflicts, and the top 15 documents the user should download manually into `knowledge/manual_inbox/` if fetching fails.

Do not commit or push.
