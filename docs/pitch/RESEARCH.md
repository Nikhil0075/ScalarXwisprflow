# Pitch deck research notes (checked 30 Nov 2026)

Every number we put on a slide comes from here, with its source. "Estimate" = our own arithmetic, shown with its assumptions.

## Who it is for, and how many

| Fact | Number | Source |
|---|---|---|
| Persons with disabilities in India (Census 2011, still the official figure used by the Ministry) | **2.68 crore** (2.21% of population) | Rajya Sabha answer, 12 Mar 2025 — https://rsdebate.nic.in/bitstream/123456789/757321/1/PQ_267_12032025_U1515_p312_p312.pdf |
| …of whom live in rural areas | **~70%** | Census 2011, reported by Deccan Herald — https://www.deccanherald.com/india/number-disabled-rises-18-pc-2137030 |
| …literate | **54.4%** (1.46 crore) — so nearly half cannot read a form | MoSPI/NSO, *Disabled Persons in India 2016* — https://www.mospi.gov.in/sites/default/files/publication_reports/Disabled_persons_in_India_2016.pdf |
| Caveat to state on the slide | MPs say 2.68 crore undercounts; no newer census yet | same Rajya Sabha answer; https://www.deccanherald.com/india/house-panel-concerned-over-actual-number-of-disabled-people-1172530.html |
| Operational farm holdings (Agriculture Census 2015-16) | **14.6 crore** (146 million) | PIB — https://pib.gov.in/PressReleasePage.aspx?PRID=1605058 |
| …small and marginal (under 2 ha) | **86.2%** | Agriculture Census 2015-16 (same release) |
| PM-KISAN farmer families paid in one instalment | **~9.3 crore** (22nd instalment, 13 Mar 2026) | Business Today — https://www.businesstoday.in/personal-finance/news/story/pm-kisan-installment-today-22nd-instalment-to-be-disbursed-today-over-rs-18640-cr-to-reach-932-cr-farmer-families-520449-2026-03-13 ; official site https://pmkisan.gov.in/ |
| Odia speakers (Census 2011) | **~3.75 crore** (3.10% of population) | Census 2011 Table C-16 via Sambad — https://sambadenglish.com/number-of-odia-speaking-people-declines-census-report |
| Hindi speakers (Census 2011) | **~44%** of India (~53 crore, includes Bhojpuri etc.) | Scroll — https://scroll.in/article/884754/scroll_in |
| Rural wireless (mobile) subscriptions | **~55 crore** (553 million, Sep 2026) | TRAI PR 140/2026 — https://trai.gov.in/sites/default/files/2026-10/PR_No140of2026.pdf |
| Rural internet subscribers per 100 people | **48** (vs 127 urban), FY2025-26 | TRAI Yearly Report — https://trai.gov.in/sites/default/files/2026-10/YIR_05102026_0.pdf |

### Added from the second research pass (user's research PDF, 30 Nov 2026)

| Fact | Number | Source |
|---|---|---|
| Disability prevalence, NSS 76th round (latest dedicated national survey) | **2.2%** of population (2.3% rural, 2.0% urban), Jul–Dec 2018 | PIB — https://pib.gov.in/PressReleasePage.aspx?PRID=1593253 |
| Persons with disabilities who **had a disability certificate** | **only 28.8%** (NSS 76th round, 2018) — the paperwork gap, not just awareness | same PIB release |
| UDID cards issued since launch | **1,31,13,616** (1.31 crore) as on 5 Dec 2025 | DEPwD document — https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/05/20260526963824969.pdf |
| UDID applications pending assessment | **14,83,323** (Lok Sabha reply; exact reply date to confirm) | https://sansad.in/getFile/loksabhaquestions/annex/185/AU3852_RMFsqe.pdf |
| ADIP assistive-device camps in calendar 2025 | **2,626 camps, 2,62,632 beneficiaries** (camps only, not all ADIP recipients) | DEPwD document — https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf |
| PM-KISAN farmers benefited, Apr–Jul 2026-27 period | **9,44,65,646** (9.4 crore) — official portal | https://www.pmkisan.gov.in/ |
| Kisan Call Centres | answer farmers **by voice in 22 official languages** — voice is already a trusted rural channel | PIB — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2201003 |
| Agriculture Census 2021-22 (11th) | field work done, **results not yet published** → keep using 2015-16 figures, labelled | PIB — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287251 |

**Do not combine** the 28.8% certificate rate and pending UDID applications into one "uncovered people" number — they measure different things. Not found in either pass (leave off slides): IGNDPS beneficiary count, tenant-farmer headcount, PMFBY tenant split, "cannot read a form" statistic, rural voice-search share, competitor user numbers, DDRC/KVK/FPO counts.

Not used (could not verify): the GSMA "voice users" statistic flagged earlier; the reported IGNDPS pension revision (the app already shows it as "confirm with office").

## Reach channels for the launch plan

| Fact | Number | Source |
|---|---|---|
| Functional Common Services Centres (CSCs) | **5.67 lakh**, of which **4.41 lakh at Gram Panchayat level** (Oct 2025) | PIB via NeGD — https://negd.gov.in/wp-content/uploads/2025/12/Press-Release_Press-Information-Bureau5-1.pdf |

Candidate channels (no partnership exists yet — say "will approach", not "partnered with"): CSC village-level entrepreneurs, District Disability Rehabilitation Centres (DDRCs), district hospital medical boards (UDID camps), Krishi Vigyan Kendras (KVKs), Farmer Producer Organisations (FPOs), Odisha's CM-KISAN and PMFBY enrolment drives, disability NGOs.

## What it depends on, and what it costs

| Service | Used for | Price | Source |
|---|---|---|---|
| Sarvam Saaras (speech-to-text) | listening | **₹30 per hour** of audio, billed per second | https://docs.sarvam.ai/api-reference-docs/getting-started/pricing |
| Sarvam Bulbul v3 (text-to-speech) | dynamic sentences | **₹30 per 10,000 characters** (Bulbul v2: ₹15) | same |
| Sarvam free credits | getting started | ₹1,000 on every plan (one third-party blog says ₹100 — check dashboard) | https://sarvam.ai/api-pricing |
| Gemini 3.5 Flash-Lite (via Google ADK) | agent turns | **$0.30 / 1M input tokens, $2.50 / 1M output** (incl. thinking tokens) on the paid tier; free tier "free of charge" (limits not shown) | **official** model page — https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite |
| Sarvam Bulbul v4 Flash (text-to-speech) | cheaper voice option | ₹2.00 per 1,000 characters (vs ₹3.00 for v3) | https://www.sarvam.ai/api-pricing |
| Vercel | hosting | free hobby tier today | — |

### Estimate: cost of one conversation (our arithmetic)

Assumptions: 6 spoken turns of ~5 s each; ~1,500 characters of *dynamic* speech (fixed questions are pre-recorded clips (168 then, 177 in version 1.0.0), cost ₹0); 6 agent turns of ~4,000 input + ~300 output tokens; US$1 ≈ ₹88.

- Speech-to-text: 30 s × ₹30/hour ≈ **₹0.25**
- Text-to-speech: 1,500 chars × ₹30/10,000 ≈ **₹4.50**
- Gemini: 24k in ($0.0072) + 1.8k out ($0.0045) ≈ $0.012 ≈ **₹1**
- **Total ≈ ₹6 per full conversation**; ≈ ₹0 with no keys (browser speech + pre-recorded voice + local parser).

Biggest lever: more pre-recorded sentences, or a cheaper voice (Bulbul v4 Flash ₹2/1,000 chars, v2 ₹15/10,000) → TTS cost falls fastest.

### If a service gets costly or stops

- Every AI layer is optional and falls back silently (already built and tested): no Sarvam → browser speech or tap + pre-recorded voice; no Gemini → built-in parser and fixed questions; agent failing twice → session stays local.
- Eligibility never depends on an AI provider (rules engine runs on the phone).
- Model names are environment variables; providers can be swapped behind `/api/stt`, `/api/tts`, `/api/agent`. Alternatives to evaluate (not yet integrated): Government of India's Bhashini language APIs, open Indic speech models (e.g. AI4Bharat), a smaller self-hosted LLM.
- Free-tier Gemini prompts may be used by Google to improve products (app says so on screen); a paid tier avoids that.
