# Sahayak Setu Round 2

Built on the local `data-expansion` branch on 11 December 2026.

## Latest evidence and language coverage

The latest checkpoint records 369 net new Hindi passages, 246 net new Odia passages and 72 passing retrieval groups. It includes the current card gaps and verification output. [Round 2 evidence and language coverage](round2-evidence-follow-up.md)

## Continuation checkpoint

The continuation added 151 official sources. It reached 354 net new Hindi passages and 191 net new Odia passages over Round 1. All 72 retrieval groups reached the 85% floor, with 87.5% as the lowest result. The card and native-language targets remain open. State expansion is on hold.

| Check | Result |
| --- | --- |
| `python -m pytest -q knowledge/tests` | 33 passed |
| `python knowledge/run_all.py --offline --allow-partial` | 644 sources, 7,733 passages. Coverage gaps remain. |
| `npx vitest run tests/knowledge.eval.test.ts` | 3 passed |
| `npx vitest run` | 164 passed, 15 skipped |

The continuation report has the updated card table, per-language retrieval results, source reachability, and missing evidence. [Round 2 continuation report](round2-continuation.md)

## Previous checkpoint

- Page-pinned card evidence and field-level validation are in place. The card completeness gate still reports gaps. The report lists the schemes and fields that need evidence. [Card gaps](expansion.md#scheme-card-fields)
- The original question set passed the untouched application retrieval suite after the corpus and source repairs. The comparison and miss audit below use the application loader and search functions.
- The replacement set contains 640 independently written questions across the 16 expanded sectors. All 72 sector-language cells meet the 85% threshold on that set. The legacy fixture sets are preserved.
- The native Hindi and Odia passage targets remain open. Localized labels and draft translations do not count as native source text.
- State expansion was gated on sections 1–3 meeting their thresholds. The state table records the existing inventory.

## Card completeness by sector

| Sector | Schemes | eligibility | documents | where_to_apply | portal | helpline | department | benefit_summary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| social_welfare | 14 | 50% | 21% | 50% | 71% | 0% | 50% | 43% |
| All expanded sectors | 107 | 40% | 22% | 38% | 73% | 7% | 28% | 46% |
| health | 10 | 50% | 0% | 30% | 100% | 10% | 10% | 60% |
| food_security | 7 | 14% | 14% | 57% | 86% | 0% | 0% | 43% |
| housing | 4 | 25% | 50% | 75% | 100% | 0% | 50% | 75% |
| labour | 11 | 55% | 45% | 55% | 82% | 9% | 45% | 36% |
| banking_insurance | 5 | 80% | 80% | 80% | 100% | 0% | 40% | 40% |
| women_child | 9 | 44% | 22% | 11% | 56% | 22% | 33% | 44% |
| education | 10 | 40% | 0% | 10% | 70% | 0% | 60% | 50% |
| skills_employment | 6 | 33% | 0% | 33% | 50% | 17% | 17% | 50% |
| business | 9 | 33% | 33% | 33% | 78% | 0% | 22% | 33% |
| utility_sanitation | 5 | 60% | 20% | 60% | 80% | 0% | 20% | 80% |
| public_safety_justice | 3 | 33% | 33% | 67% | 100% | 67% | 0% | 100% |
| transport | 4 | 0% | 25% | 25% | 75% | 0% | 0% | 0% |
| sports_culture | 4 | 0% | 0% | 0% | 0% | 0% | 0% | 0% |
| science_it | 3 | 33% | 0% | 0% | 33% | 0% | 0% | 67% |
| tourism | 3 | 33% | 33% | 33% | 33% | 0% | 0% | 33% |

## Scheme status by sector

| Sector | Active | Revised | Historical | Unverified |
| --- | ---: | ---: | ---: | ---: |
| banking_insurance | 5 | 0 | 0 | 0 |
| business | 4 | 0 | 0 | 5 |
| education | 5 | 0 | 0 | 5 |
| food_security | 4 | 0 | 0 | 3 |
| health | 8 | 0 | 0 | 2 |
| housing | 2 | 0 | 0 | 2 |
| labour | 2 | 0 | 0 | 9 |
| public_safety_justice | 1 | 0 | 0 | 2 |
| science_it | 2 | 0 | 1 | 0 |
| skills_employment | 4 | 1 | 0 | 1 |
| social_welfare | 0 | 4 | 0 | 10 |
| sports_culture | 2 | 0 | 0 | 2 |
| tourism | 0 | 0 | 1 | 2 |
| transport | 1 | 0 | 0 | 3 |
| utility_sanitation | 4 | 0 | 0 | 1 |
| women_child | 7 | 0 | 0 | 2 |

## Application retrieval before and after

Cells show source-or-scheme@5. The final column gives raw source@5 and the count of answerable questions with an expected source that survived the app gate. Original and final counts differ because the fixture set was replaced.

| Sector / language | Before | After data changes, original questions | Final spoken questions | Final source@5 | Expected source reachable |
| --- | ---: | ---: | ---: | ---: | ---: |
| agriculture / en | 97% (n=32) | 97% (31/32) | 97% (31/32) | 81% | 32/32 |
| agriculture / hi | 97% (n=32) | 97% (31/32) | 97% (31/32) | 78% | 32/32 |
| agriculture / hinglish | 94% (n=32) | 91% (29/32) | 91% (29/32) | 72% | 32/32 |
| agriculture / or | 97% (n=32) | 97% (31/32) | 97% (31/32) | 69% | 32/32 |
| banking_insurance / en | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| banking_insurance / hi | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| banking_insurance / hinglish | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| banking_insurance / or | 91% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| business / en | 100% (n=10) | 100% (10/10) | 100% (9/9) | 100% | 9/9 |
| business / hi | 100% (n=10) | 100% (10/10) | 100% (9/9) | 100% | 9/9 |
| business / hinglish | 100% (n=10) | 100% (10/10) | 100% (9/9) | 100% | 9/9 |
| business / or | 100% (n=10) | 100% (10/10) | 89% (8/9) | 89% | 9/9 |
| disability / en | 96% (n=26) | 96% (25/26) | 96% (25/26) | 77% | 26/26 |
| disability / hi | 88% (n=26) | 88% (23/26) | 88% (23/26) | 38% | 26/26 |
| disability / hinglish | 96% (n=26) | 96% (25/26) | 96% (25/26) | 73% | 26/26 |
| disability / or | 96% (n=26) | 96% (25/26) | 96% (25/26) | 58% | 26/26 |
| education / en | 72% (n=18) | 100% (18/18) | 100% (9/9) | 100% | 9/9 |
| education / hi | 56% (n=18) | 100% (18/18) | 100% (9/9) | 100% | 9/9 |
| education / hinglish | 78% (n=18) | 89% (16/18) | 100% (9/9) | 100% | 9/9 |
| education / or | 56% (n=18) | 89% (16/18) | 100% (9/9) | 100% | 9/9 |
| food_security / en | 91% (n=11) | 100% (11/11) | 100% (9/9) | 78% | 9/9 |
| food_security / hi | 82% (n=11) | 100% (11/11) | 89% (8/9) | 56% | 9/9 |
| food_security / hinglish | 73% (n=11) | 100% (11/11) | 89% (8/9) | 78% | 9/9 |
| food_security / or | 91% (n=11) | 100% (11/11) | 89% (8/9) | 78% | 9/9 |
| health / en | 100% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| health / hi | 100% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| health / hinglish | 100% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| health / or | 69% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| housing / en | 100% (n=7) | 100% (7/7) | 100% (9/9) | 100% | 9/9 |
| housing / hi | 100% (n=7) | 100% (7/7) | 100% (9/9) | 100% | 9/9 |
| housing / hinglish | 100% (n=7) | 100% (7/7) | 100% (8/8) | 100% | 8/8 |
| housing / or | 71% (n=7) | 100% (7/7) | 100% (8/8) | 75% | 8/8 |
| labour / en | 75% (n=12) | 100% (12/12) | 89% (8/9) | 89% | 9/9 |
| labour / hi | 75% (n=12) | 100% (12/12) | 100% (9/9) | 100% | 9/9 |
| labour / hinglish | 92% (n=12) | 100% (12/12) | 89% (8/9) | 89% | 9/9 |
| labour / or | 75% (n=12) | 100% (12/12) | 100% (9/9) | 100% | 9/9 |
| public_safety_justice / en | 100% (n=6) | 100% (6/6) | 89% (8/9) | 89% | 9/9 |
| public_safety_justice / hi | 100% (n=6) | 100% (6/6) | 100% (9/9) | 100% | 9/9 |
| public_safety_justice / hinglish | 100% (n=6) | 100% (6/6) | 100% (9/9) | 100% | 9/9 |
| public_safety_justice / or | 100% (n=6) | 100% (6/6) | 100% (9/9) | 100% | 9/9 |
| science_it / en | 100% (n=9) | 100% (9/9) | 100% (9/9) | 100% | 9/9 |
| science_it / hi | 100% (n=9) | 100% (9/9) | 100% (9/9) | 100% | 9/9 |
| science_it / hinglish | 100% (n=9) | 100% (9/9) | 89% (8/9) | 89% | 9/9 |
| science_it / or | 100% (n=9) | 100% (9/9) | 89% (8/9) | 89% | 9/9 |
| skills_employment / en | 100% (n=12) | 100% (12/12) | 100% (9/9) | 100% | 9/9 |
| skills_employment / hi | 100% (n=12) | 100% (12/12) | 100% (9/9) | 100% | 9/9 |
| skills_employment / hinglish | 100% (n=12) | 100% (12/12) | 100% (9/9) | 100% | 9/9 |
| skills_employment / or | 100% (n=12) | 100% (12/12) | 89% (8/9) | 89% | 9/9 |
| social_welfare / en | 72% (n=18) | 100% (18/18) | 100% (9/9) | 100% | 9/9 |
| social_welfare / hi | 33% (n=18) | 94% (17/18) | 100% (9/9) | 78% | 9/9 |
| social_welfare / hinglish | 78% (n=18) | 100% (18/18) | 100% (8/8) | 100% | 8/8 |
| social_welfare / or | 50% (n=18) | 94% (17/18) | 100% (9/9) | 100% | 9/9 |
| sports_culture / en | 100% (n=11) | 100% (11/11) | 89% (8/9) | 89% | 9/9 |
| sports_culture / hi | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| sports_culture / hinglish | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| sports_culture / or | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| tourism / en | 100% (n=8) | 100% (8/8) | 100% (8/8) | 100% | 8/8 |
| tourism / hi | 100% (n=8) | 100% (8/8) | 100% (8/8) | 100% | 8/8 |
| tourism / hinglish | 100% (n=8) | 100% (8/8) | 88% (7/8) | 88% | 8/8 |
| tourism / or | 88% (n=8) | 100% (8/8) | 100% (9/9) | 100% | 9/9 |
| transport / en | 89% (n=9) | 100% (9/9) | 100% (8/8) | 100% | 8/8 |
| transport / hi | 89% (n=9) | 100% (9/9) | 100% (8/8) | 100% | 8/8 |
| transport / hinglish | 89% (n=9) | 100% (9/9) | 100% (9/9) | 100% | 9/9 |
| transport / or | 78% (n=9) | 89% (8/9) | 89% (8/9) | 89% | 9/9 |
| utility_sanitation / en | 100% (n=11) | 100% (11/11) | 89% (8/9) | 89% | 9/9 |
| utility_sanitation / hi | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| utility_sanitation / hinglish | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| utility_sanitation / or | 100% (n=11) | 100% (11/11) | 100% (9/9) | 100% | 9/9 |
| women_child / en | 75% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| women_child / hi | 75% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| women_child / hinglish | 75% (n=16) | 100% (16/16) | 100% (9/9) | 100% | 9/9 |
| women_child / or | 69% (n=16) | 94% (15/16) | 100% (9/9) | 100% | 9/9 |

## Passage growth by language

Counts cover the 16 expanded sectors. Native evidence excludes authored explanations and translated text.

| Language | Round 1 passages | Final passages | Net | Round 1 native | Final native | Native net |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| en | 1968 | 2170 | +202 | 1836 | 2035 | +199 |
| hi | 359 | 416 | +57 | 264 | 318 | +54 |
| or | 51 | 89 | +38 | 5 | 40 | +35 |

## Scheme inventory by state

| Region | Official sources | Schemes | Wave 1 schemes | Passages |
| --- | ---: | ---: | ---: | ---: |
| Central (IN) | 335 | 97 | 29 | 6787 |
| Odisha (IN-OR) | 62 | 22 | 9 | 367 |
| Uttar Pradesh (IN-UP) | 6 | 3 | 1 | 24 |
| Bihar (IN-BR) | 3 | 0 | 0 | 3 |
| Madhya Pradesh (IN-MP) | 14 | 8 | 7 | 16 |
| Rajasthan (IN-RJ) | 4 | 3 | 2 | 31 |
| Jharkhand (IN-JH) | 6 | 3 | 2 | 16 |
| Chhattisgarh (IN-CT) | 9 | 4 | 1 | 10 |
| Andaman and Nicobar Islands (IN-AN) | 1 | 0 | 0 | 3 |
| Andhra Pradesh (IN-AP) | 1 | 0 | 0 | 3 |
| Arunachal Pradesh (IN-AR) | 2 | 0 | 0 | 3 |
| Assam (IN-AS) | 1 | 0 | 0 | 4 |
| Chandigarh (IN-CH) | 2 | 0 | 0 | 3 |
| Dadra and Nagar Haveli and Daman and Diu (IN-DH) | 2 | 0 | 0 | 2 |
| Delhi (IN-DL) | 2 | 0 | 0 | 2 |
| Goa (IN-GA) | 2 | 0 | 0 | 6 |
| Gujarat (IN-GJ) | 1 | 0 | 0 | 2 |
| Haryana (IN-HR) | 3 | 0 | 0 | 4 |
| Himachal Pradesh (IN-HP) | 3 | 1 | 0 | 7 |
| Jammu and Kashmir (IN-JK) | 2 | 0 | 0 | 7 |
| Karnataka (IN-KA) | 2 | 0 | 0 | 1 |
| Kerala (IN-KL) | 2 | 0 | 0 | 3 |
| Ladakh (IN-LA) | 2 | 0 | 0 | 2 |
| Lakshadweep (IN-LD) | 1 | 0 | 0 | 4 |
| Maharashtra (IN-MH) | 2 | 0 | 0 | 10 |
| Manipur (IN-MN) | 1 | 0 | 0 | 6 |
| Meghalaya (IN-ML) | 2 | 0 | 0 | 5 |
| Mizoram (IN-MZ) | 1 | 0 | 0 | 5 |
| Nagaland (IN-NL) | 1 | 0 | 0 | 6 |
| Puducherry (IN-PY) | 3 | 0 | 0 | 13 |
| Punjab (IN-PB) | 2 | 0 | 0 | 5 |
| Sikkim (IN-SK) | 2 | 0 | 0 | 8 |
| Tamil Nadu (IN-TN) | 3 | 1 | 0 | 8 |
| Telangana (IN-TG) | 2 | 0 | 0 | 0 |
| Tripura (IN-TR) | 2 | 0 | 0 | 6 |
| Uttarakhand (IN-UK) | 2 | 0 | 0 | 4 |
| West Bengal (IN-WB) | 2 | 0 | 0 | 1 |

## Spoken fixture coverage

| Intent | Rows |
| --- | ---: |
| eligibility | 256 |
| out_of_scope | 64 |
| papers_or_office | 160 |
| state_specific | 64 |
| status_or_complaint | 96 |

Each expanded sector has 10 independent questions per language. The 160 new Odia questions are flagged for native-speaker review. Target judgments are about retrieving a relevant scheme or official source. The test does not verify that the retrieved passage fully answers a question.

## Retrieval misses and top five

26 answerable questions missed the expected scheme and expected sources. The first table groups misses by lane. Each item's hits are shown in rank order with the app scores.

| Sector / language | Misses | 85% floor |
| --- | ---: | --- |
| agriculture / en | 1 | Met |
| agriculture / hi | 1 | Met |
| agriculture / hinglish | 3 | Met |
| agriculture / or | 1 | Met |
| business / or | 1 | Met |
| disability / en | 1 | Met |
| disability / hi | 3 | Met |
| disability / hinglish | 1 | Met |
| disability / or | 1 | Met |
| food_security / hi | 1 | Met |
| food_security / hinglish | 1 | Met |
| food_security / or | 1 | Met |
| labour / en | 1 | Met |
| labour / hinglish | 1 | Met |
| public_safety_justice / en | 1 | Met |
| science_it / hinglish | 1 | Met |
| science_it / or | 1 | Met |
| skills_employment / or | 1 | Met |
| sports_culture / en | 1 | Met |
| tourism / hinglish | 1 | Met |
| transport / or | 1 | Met |
| utility_sanitation / en | 1 | Met |

- **agriculture / en** · Who can I complain to about a failed payment?
  - Expected `pm_kisan` from `src_ag_pk_help`, `src_ag_pk_hi_note`. The competing `pmfby` topic occupies 4 of the returned ranks.
  - 1. `pmfby` · `src_ag_fb_pib` · `ch_36eab5c606287eea7a` · 23.28 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=1&reg=3#Titleh2)
  - 2. `pmfby` · `src_ag_fb_rules_current_mh` · `ch_e485c62165606dff8d` · 22.77 [Evidence](https://krishi.maharashtra.gov.in/Site/Upload/GR/OG%20titled%20as%20Operational%20Guidelines%20Kharif%2023%20for%20the%20implementation%20of%20PMFBY%20and%20RWBCIS%20From%20Kharif%202023%20onwards-reg%20%282%29.pdf#page=118)
  - 3. `pmfby` · `src_ag_fb_native_hi_more` · `ch_cb6c58dd3328bee02b` · 22.59 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48)
  - 4. `pm_kmy` · `src_ag_kmy_rules` · `ch_a589839d3ce064e735` · 21.6 [Evidence](https://pmkisan.gov.in/Documents/PM-KMY%20-%20Operational%20Guidelines.pdf#page=4)
  - 5. `pmfby` · `src_ag_fb_native_hi_more` · `ch_f6fb5be93e26cfa9ae` · 20.54 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48)

- **agriculture / hi** · ओडिशा में कालिया का नाम अब सीएम-किसान है?
  - Expected `od_cm_kisan`, `od_kalia` from `src_ag_odcm_gazette`, `src_ag_odcm_rules`. The competing `pm_kisan` topic occupies 4 of the returned ranks.
  - 1. `pm_kisan` · `src_ag_pk_pib_recent` · `ch_11395a2ca093d4627c` · 15.88 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157883&lang=1&reg=46)
  - 2. `pm_kisan` · `src_ag_pk_hi_brief` · `ch_47ecb2bb96b221cc86` · 15.6 [Evidence](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700501.pdf#page=4)
  - 3. `pm_kmy` · `src_ag_kmy_release_hi_2` · `ch_24a8611f49516e8493` · 15.58 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2309450&lang=2&reg=6#Subtitleh3)
  - 4. `pm_kisan` · `src_ag_pk_hi_brief` · `ch_a1cbb931797019b125` · 15.51 [Evidence](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700501.pdf#page=6)
  - 5. `pm_kisan` · `src_ag_pk_pib_recent` · `ch_f36c8a6b18035d05f4` · 15.28 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157883&lang=1&reg=46)

- **agriculture / hinglish** · Payment fail hai, shikayat kahan karun?
  - Expected `pm_kisan` from `src_ag_pk_help`, `src_ag_pk_hi_note`. The competing `pmfby` topic occupies 5 of the returned ranks.
  - 1. `pmfby` · `src_ag_fb_rules_current_mh` · `ch_401c1df5cb758565ea` · 20.97 [Evidence](https://krishi.maharashtra.gov.in/Site/Upload/GR/OG%20titled%20as%20Operational%20Guidelines%20Kharif%2023%20for%20the%20implementation%20of%20PMFBY%20and%20RWBCIS%20From%20Kharif%202023%20onwards-reg%20%282%29.pdf#page=27)
  - 2. `pmfby` · `src_ag_fb_rules_current_mh` · `ch_e485c62165606dff8d` · 20.52 [Evidence](https://krishi.maharashtra.gov.in/Site/Upload/GR/OG%20titled%20as%20Operational%20Guidelines%20Kharif%2023%20for%20the%20implementation%20of%20PMFBY%20and%20RWBCIS%20From%20Kharif%202023%20onwards-reg%20%282%29.pdf#page=118)
  - 3. `pmfby` · `src_ag_fb_pib` · `ch_36eab5c606287eea7a` · 20.38 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=1&reg=3#Titleh2)
  - 4. `pmfby` · `src_ag_fb_native_hi_more` · `ch_f6fb5be93e26cfa9ae` · 19.24 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48)
  - 5. `pmfby` · `src_ag_fb_rules_current_mh` · `ch_7b8714ae399e9fc9a9` · 18.46 [Evidence](https://krishi.maharashtra.gov.in/Site/Upload/GR/OG%20titled%20as%20Operational%20Guidelines%20Kharif%2023%20for%20the%20implementation%20of%20PMFBY%20and%20RWBCIS%20From%20Kharif%202023%20onwards-reg%20%282%29.pdf#page=119)

- **agriculture / hinglish** · Odisha mein bina zameen wale khet mazdoor apply kar sakte?
  - Expected `od_cm_kisan` from `src_ag_odcm_rules`, `src_ag_odcm_inclusion`, `src_ag_odcm_portal`. The competing `pdmc` topic occupies 4 of the returned ranks.
  - 1. `pdmc` · `src_ag_pdm_manage` · `ch_cacbf31d5b280a3229` · 10.74 [Evidence](https://www.manage.gov.in/fpoacademy/CGSchemes/PMKSY.pdf#page=2)
  - 2. `pdmc` · `src_ag_pdm_mh` · `ch_9e9f83608761629cdf` · 9.79 [Evidence](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28)
  - 3. `pdmc` · `src_ag_pdm_prior` · `ch_c026f735a521ac3db8` · 9.69 [Evidence](https://pmksy.gov.in/microirrigation/Archive/Revised%20PDMC%20GL%202021.pdf#page=6)
  - 4. `pdmc` · `src_ag_pdm_puducherry` · `ch_4b1a26339ef2e50aeb` · 9.24 [Evidence](https://styandptg.py.gov.in/2025/MARCH/EXTRAORDINARYPART-II/1/18-PART-II%20dated%2019-03-2025.pdf#page=6)
  - 5. `untagged` · `src_ag_od_demarcation` · `ch_6ac73a3678275e6995` · 9.21 [Evidence](https://odisharevenueservices.nic.in/Doc/Procedure%20to%20apply%20for%20demarcation%20of%20%20land_Private%20Individual.pdf#page=4)

- **agriculture / hinglish** · Baadh ne fasal bigadi, rahat ki jankari kahan milegi?
  - Expected `sdrf_crop_relief` from `src_ag_sdrf_rules`. The competing `rwbcis` topic occupies 4 of the returned ranks.
  - 1. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_3a4c9c7ffe4d8539d6` · 55.36 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 2. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_436becf73302cdc889` · 50.12 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 3. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_a181f2fcd3ee875b9b` · 48.8 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 4. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_2fd3a17b7f8f684776` · 42.94 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 5. `pmfby` · `src_ag_fb_rules` · `ch_cc0111cfbaf32df934` · 41.64 [Evidence](https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf#page=60)

- **agriculture / or** · ବନ୍ୟାରେ ଫସଲ ନଷ୍ଟ। ରିଲିଫ ବିଷୟରେ କେଉଁଠି ଜାଣିବି?
  - Expected `sdrf_crop_relief` from `src_ag_sdrf_rules`. The competing `rwbcis` topic occupies 3 of the returned ranks.
  - 1. `pmfby` · `src_ag_fb_rules` · `ch_87b905ef5e7c83e210` · 61.25 [Evidence](https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf#page=10)
  - 2. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_3a4c9c7ffe4d8539d6` · 51.21 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 3. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_a181f2fcd3ee875b9b` · 44.91 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)
  - 4. `pmfby` · `src_ag_fb_rules` · `ch_1b0c14c708d8914041` · 42.31 [Evidence](https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf#page=54)
  - 5. `rwbcis` · `src_ag_rwbcis_2026_pib` · `ch_436becf73302cdc889` · 41.84 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3#Titleh2)

- **business / or** · ଉତ୍ତର ପ୍ରଦେଶର ସିଏମ୍ ଯୁବାରେ ନୂଆ ବ୍ୟବସାୟ ପାଇଁ ବୟସ ଶର୍ତ୍ତ କଣ?
  - Expected `up_cm_yuva` from `src_up_cm_yuva`. The ranked hits spread across other topics in the sector.
  - 1. `pmegp` · `src_pmegp_pib_eligibility` · `ch_1c5be25be47eed2f2d` · 25.17 [Evidence](https://www.pib.gov.in/newsite/archiveContent.aspx?lang=2&reg=48&relid=286631)
  - 2. `pm_vishwakarma` · `src_pm_vishwakarma` · `ch_4096d0bd155ebd7e67` · 8.89 [Evidence](https://www.dcmsme.gov.in/PMV-Ebook/PMV.pdf#page=9)
  - 3. `pm_svanidhi` · `src_pm_svanidhi` · `ch_f8ff4c17bc075ceefa` · 8.87 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338250&lang=1&reg=3#Titleh2)

- **disability / en** · Can I ask my college to make classes accessible?
  - Expected  from `src_rpwd_act_cdn`. The competing `post_matric` topic occupies 3 of the returned ranks.
  - 1. `post_matric` · `src_post_matric` · `ch_d87d9379b972569502` · 47.35 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 2. `pre_matric` · `src_scholarship_umbrella_2024` · `ch_4a5b5e576fd2a24a7c` · 42.79 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202409261656732428.pdf#page=7)
  - 3. `post_matric` · `src_scholarship_intro` · `ch_5ccb12a58ce3b1f6fc` · 39.4 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311281398311524.pdf#page=10)
  - 4. `pre_matric` · `src_scholarship_intro` · `ch_d3f248f461c3ae28d7` · 37.37 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311281398311524.pdf#page=9)
  - 5. `post_matric` · `app seed` · `post_matric:overview` · 35.65 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)

- **disability / hi** · मैं ग्यारहवीं में हूँ। मेरे लिए कोई दिव्यांग छात्रवृत्ति है?
  - Expected `post_matric` from `src_post_matric`, `src_scholarship_revision_2025`, `src_scholarship_umbrella_2024`. The competing `pre_matric` topic occupies 5 of the returned ranks.
  - 1. `pre_matric` · `src_scholarship_list_hi_2f77a64420` · `ch_42f78a27d81670e9d8` · 86.85 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512222046330396.pdf#page=6)
  - 2. `pre_matric` · `src_scholarship_list_hi_2f77a64420` · `ch_8f66c2a60284aa0d8f` · 85.59 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512222046330396.pdf#page=7)
  - 3. `pre_matric` · `src_scholarship_merged_hi` · `ch_ca7905ee33fdadc757` · 62.48 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=4)
  - 4. `pre_matric` · `src_scholarship_merged_hi` · `ch_bc346b621ade66dcf0` · 52.93 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=28)
  - 5. `pre_matric` · `src_scholarship_umbrella_hi` · `ch_01aa7d8deb970b952f` · 52.87 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/202406271062600308.pdf#page=4)

- **disability / hi** · दिव्यांग कार्यालय में मदद न मिले तो शिकायत कहाँ करूँ?
  - Expected  from `src_ccpd_complaints`, `src_ccpd_faq`. The competing `src_rpwd_access_health` topic occupies 2 of the returned ranks.
  - 1. `untagged` · `src_rpwd_access_health` · `ch_a97fd303bb74da2f4a` · 34.27 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291347281424.pdf#page=36)
  - 2. `untagged` · `src_rpwd_access_health` · `ch_1cd37d4ebc2ab59132` · 30.11 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291347281424.pdf#page=39)
  - 3. `pension` · `src_nsap_pib` · `ch_76ee6e318ca29e48c7` · 29.34 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=1&reg=3#Subtitleh3)
  - 4. `udid` · `src_udid_rules_2024` · `ch_00c0dcff3106fcd60a` · 27.64 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/20241023621746570.pdf#page=2)
  - 5. `pension` · `src_nsap_hindi_background` · `ch_2ef7796c3107d10d4b` · 27.37 [Evidence](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=3)

- **disability / hi** · क्या मैं कॉलेज से कक्षा में पहुँच की सुविधा माँग सकता हूँ?
  - Expected  from `src_rpwd_act_cdn`. The competing `pre_matric` topic occupies 4 of the returned ranks.
  - 1. `pre_matric` · `src_scholarship_list_hi_2f77a64420` · `ch_42f78a27d81670e9d8` · 66.86 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512222046330396.pdf#page=6)
  - 2. `pre_matric` · `src_scholarship_merged_hi` · `ch_c31aa44effd0911e05` · 59.22 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=6)
  - 3. `post_matric` · `app seed` · `post_matric:overview` · 52.94 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 4. `pre_matric` · `src_scholarship_merged_hi` · `ch_5eeeb26d88cdf6352b` · 52.71 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=32)
  - 5. `pre_matric` · `src_scholarship_merged_hi` · `ch_30b22dd4290de9363e` · 52.42 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=13)

- **disability / hinglish** · College me accessible class ke liye bol sakta hu?
  - Expected  from `src_rpwd_act_cdn`. The competing `post_matric` topic occupies 4 of the returned ranks.
  - 1. `post_matric` · `app seed` · `post_matric:overview` · 43.06 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 2. `post_matric` · `app seed` · `post_matric:where` · 38.71 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 3. `pre_matric` · `src_scholarship_list_a9834b329b` · `ch_a66ece0020d0e0070a` · 38.43 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240924971476317.pdf#page=5)
  - 4. `post_matric` · `app seed` · `post_matric:eligibility` · 36.3 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 5. `post_matric` · `app seed` · `post_matric:documents` · 35.56 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)

- **disability / or** · କଲେଜରେ ଶ୍ରେଣୀକକ୍ଷକୁ ସୁଗମ କରିବାକୁ ମୁଁ କହିପାରିବି କି?
  - Expected  from `src_rpwd_act_cdn`. The competing `post_matric` topic occupies 3 of the returned ranks.
  - 1. `pre_matric` · `src_scholarship_intro` · `ch_d3f248f461c3ae28d7` · 33.16 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311281398311524.pdf#page=9)
  - 2. `post_matric` · `src_scholarship_intro` · `ch_5ccb12a58ce3b1f6fc` · 31.97 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311281398311524.pdf#page=10)
  - 3. `post_matric` · `src_scholarship_list_a9834b329b` · `ch_b4e85ed2c816e298da` · 28.7 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240924971476317.pdf#page=7)
  - 4. `post_matric` · `src_post_matric` · `ch_f86b4d0c0311319d1c` · 27.18 [Evidence](https://depwd.gov.in/en/scholarship-post-matric/)
  - 5. `pre_matric` · `src_scholarship_umbrella_2024` · `ch_4a5b5e576fd2a24a7c` · 27.11 [Evidence](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202409261656732428.pdf#page=7)

- **food_security / hi** · बिहार का राशन कार्ड है और काम के लिए गुजरात आया हूँ। यहाँ से अनाज ले सकता हूँ?
  - Expected `onorc` from `src_r2_onorc_factsheet`, `src_r2_mera_ration_faq`, `src_wave1_official_16`. The competing `nfsa` topic occupies 5 of the returned ranks.
  - 1. `nfsa` · `src_nfsa` · `ch_d3172a85cfb45243d3` · 21.6 [Evidence](https://nfsa.gov.in/acts-rules)
  - 2. `nfsa` · `src_nfsa` · `ch_4d416fe1863253c04e` · 21.44 [Evidence](https://nfsa.gov.in/acts-rules)
  - 3. `nfsa` · `src_nfsa` · `ch_0db26e09280fb3181d` · 20.6 [Evidence](https://nfsa.gov.in/acts-rules)
  - 4. `nfsa` · `src_nfsa` · `ch_92a231e04917e25242` · 20.39 [Evidence](https://nfsa.gov.in/acts-rules)
  - 5. `nfsa` · `src_nfsa_region_up` · `ch_5ecdde4b96a5c1ad39` · 20.25 [Evidence](https://nfsa.gov.in/State/UP)

- **food_security / hinglish** · Odisha NFSA list me family ka naam nahi, state food card ke rules alag hain?
  - Expected `or_sfss` from `src_or_sfss_rollout`, `src_r2_odisha_sfss`. The competing `nfsa` topic occupies 5 of the returned ranks.
  - 1. `nfsa` · `src_r2_odisha_nfsa_form` · `ch_848ea3ecf221050a3e` · 29.23 [Evidence](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew)
  - 2. `nfsa` · `src_r2_odisha_nfsa_form` · `ch_18decf8e3363a9c7ae` · 27.66 [Evidence](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew)
  - 3. `nfsa` · `src_nfsa` · `ch_0fa8ee3ef577228bc4` · 26.06 [Evidence](https://nfsa.gov.in/acts-rules)
  - 4. `nfsa` · `src_nfsa_region_ld` · `ch_c52cf463abf70e044a` · 25.53 [Evidence](https://nfsa.gov.in/State/LD)
  - 5. `nfsa` · `src_nfsa_region_tr` · `ch_cf85252b07ce614b42` · 25.53 [Evidence](https://nfsa.gov.in/State/TR)

- **food_security / or** · ଓଡ଼ିଶାର କାର୍ଡ ଅଛି, କାମକୁ ସୁରତ ଗଲେ ସେଠି ରାସନ ନେଇପାରିବି କି?
  - Expected `onorc` from `src_r2_onorc_factsheet`, `src_r2_mera_ration_faq`, `src_wave1_official_16`, `src_r2_or_food_portability`. The competing `or_sfss` topic occupies 3 of the returned ranks.
  - 1. `or_sfss` · `src_r2_odisha_sfss` · `ch_ec52601fa499e756a2` · 12.18 [Evidence](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/)
  - 2. `or_sfss` · `src_r2_odisha_sfss` · `ch_62d8c10c1fa36cb706` · 10.06 [Evidence](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/)
  - 3. `or_sfss` · `src_r2_odisha_sfss` · `ch_5cfc3fb34f5acb7d26` · 10.04 [Evidence](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/)
  - 4. `nfsa` · `src_nfsa` · `ch_92a231e04917e25242` · 9.88 [Evidence](https://nfsa.gov.in/acts-rules)
  - 5. `nfsa` · `src_r2_odisha_nfsa_form` · `ch_848ea3ecf221050a3e` · 9.8 [Evidence](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew)

- **labour / en** · I’m a registered construction worker in Madhya Pradesh. Is there support to buy tools?
  - Expected `mp_worker_tools` from `src_mp_worker_tools`. The competing `or_construction_welfare` topic occupies 2 of the returned ranks.
  - 1. `or_worker_death_funeral` · `src_or_worker_death_funeral` · `ch_0dc4444b3ff6b65a7b` · 27.98 [Evidence](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/OB%26OCWWB-Death%20%26%20Funeral%20Benefits%20Schemes.pdf#page=26)
  - 2. `up_migrant_support` · `src_up_migrant_support` · `ch_626b5d92bd155a8cfe` · 27.06 [Evidence](https://nri.up.gov.in/en/article/migrant-workers)
  - 3. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_4730bfb6611c066ac0` · 26.03 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)
  - 4. `bocw` · `src_r2_bocw_eligibility` · `ch_344e37245b769ed944` · 25.98 [Evidence](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1947415&lang=2&reg=48#Titleh2)
  - 5. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_cc7c2d1a1ddb8953e4` · 25.78 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)

- **labour / hinglish** · Odisha construction worker death claim pending hai, kis labour office se status puchu?
  - Expected `or_worker_death_funeral` from `src_or_worker_death_funeral`. The competing `or_construction_welfare` topic occupies 5 of the returned ranks.
  - 1. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_4254c352a53dc1f7ad` · 29.51 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)
  - 2. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_3748afa2b5e5c3c53d` · 28.75 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)
  - 3. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_af9f33452989ba08dc` · 28.35 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)
  - 4. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_468127efc8837579bc` · 26.95 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)
  - 5. `or_construction_welfare` · `src_r2_odisha_worker_enrolment` · `ch_dfbb0d3e6e03376549` · 26.66 [Evidence](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/)

- **public_safety_justice / en** · Does the victim compensation form go to the district or state legal services authority?
  - Expected `nalsa_victim_compensation` from `src_nalsa_victim_compensation`. The competing `nalsa_legal_aid` topic occupies 5 of the returned ranks.
  - 1. `nalsa_legal_aid` · `src_nalsa_public_faq` · `ch_ed4107bdc576337dc0` · 34.82 [Evidence](https://nalsa.gov.in/faqs/)
  - 2. `nalsa_legal_aid` · `src_nalsa_legal_aid` · `ch_7ef72711a75551a235` · 31.25 [Evidence](https://nalsa.gov.in/legal-aid/)
  - 3. `nalsa_legal_aid` · `src_nalsa_public_faq` · `ch_ed998cc09e03b81f91` · 29.93 [Evidence](https://nalsa.gov.in/faqs/)
  - 4. `nalsa_legal_aid` · `src_nalsa_public_faq` · `ch_6949fac6dbc9989827` · 28.72 [Evidence](https://nalsa.gov.in/faqs/)
  - 5. `nalsa_legal_aid` · `src_nalsa_public_faq` · `ch_0ec35962c2990bb806` · 27.7 [Evidence](https://nalsa.gov.in/faqs/)

- **science_it / hinglish** · Odisha ke block me CSC location official tareeke se kaise check karu?
  - Expected `common_service_centres` from `src_common_service_centres`. The competing `digilocker` topic occupies 5 of the returned ranks.
  - 1. `digilocker` · `src_digilocker` · `ch_3494dc44c559d60a38` · 3.55 [Evidence](https://wb.digilocker.gov.in/web/about/faq#h-7)
  - 2. `digilocker` · `src_digilocker` · `ch_1a0fed36ff4a7f1bb2` · 3.48 [Evidence](https://wb.digilocker.gov.in/web/about/faq#c-17)
  - 3. `digilocker` · `src_digilocker` · `ch_0fcee7ad182251e74a` · 3.41 [Evidence](https://wb.digilocker.gov.in/web/about/faq#b-9)
  - 4. `digilocker` · `src_digilocker` · `ch_b9303d2c27a229c124` · 2.2 [Evidence](https://wb.digilocker.gov.in/web/about/faq#a-1)
  - 5. `digilocker` · `src_digilocker` · `ch_b6dd6bd0ef3fab6e45` · 2.11 [Evidence](https://wb.digilocker.gov.in/web/about/faq#a-2)

- **science_it / or** · ପିଏମଜିଦିଶା ତାଲିମର ପ୍ରମାଣପତ୍ର ମିଳିନି। ସରକାରୀ ରେକର୍ଡଟା କେଉଁଠି ଦେଖିବି?
  - Expected `pmgdisha` from `src_pmgdisha`. The competing `digilocker` topic occupies 4 of the returned ranks.
  - 1. `common_service_centres` · `src_common_service_centres` · `ch_b79dc7ef5e5873ee56` · 12.43 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202905&lang=1&reg=1#Subtitleh3)
  - 2. `digilocker` · `src_digilocker` · `ch_48581aa269ab07dab1` · 6.02 [Evidence](https://wb.digilocker.gov.in/web/about/faq#a-5)
  - 3. `digilocker` · `src_digilocker` · `ch_5d4b85361d0bae49a9` · 5.92 [Evidence](https://wb.digilocker.gov.in/web/about/faq#h-3)
  - 4. `digilocker` · `src_digilocker` · `ch_aa53170ebdb3b30662` · 5.73 [Evidence](https://wb.digilocker.gov.in/web/about/faq#h-2)
  - 5. `digilocker` · `src_digilocker` · `ch_3edc2201a073801265` · 5.67 [Evidence](https://wb.digilocker.gov.in/web/about/faq#e-2)

- **skills_employment / or** · କୋରାପୁଟରେ କାମ ମାଗିବାକୁ ପଞ୍ଚାୟତରେ ଦରଖାସ୍ତ ଦେବି କି?
  - Expected `mgnrega` from `src_mgnrega`, `src_rural_employment_transition`. The ranked hits spread across other topics in the sector.
  - 1. `vb_g_ram_g` · `src_vb_g_ram_g` · `ch_33a00ee5e09e41d08e` · 12.9 [Evidence](https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=48)
  - 2. `naps` · `src_naps_pib_update` · `ch_c0f431e82dd2ffcf03` · 12.27 [Evidence](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289894&lang=1&reg=48#Titleh2)

- **sports_culture / en** · I won a medal at a state event. Which competitions count for the meritorious sportsperson pension?
  - Expected `sportsperson_pension` from `src_sportsperson_pension`. The competing `sportsperson_welfare` topic occupies 5 of the returned ranks.
  - 1. `sportsperson_welfare` · `src_sportsperson_welfare` · `ch_c55db0547dae934330` · 24.18 [Evidence](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf#page=11)
  - 2. `sportsperson_welfare` · `src_sportsperson_welfare` · `ch_b5715b6a711df2d321` · 23.18 [Evidence](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf#page=9)
  - 3. `sportsperson_welfare` · `src_sportsperson_welfare` · `ch_a4c7a911cb1a45b745` · 21 [Evidence](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf#page=16)
  - 4. `sportsperson_welfare` · `src_sportsperson_welfare` · `ch_c26819c003a959256b` · 20.73 [Evidence](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf#page=25)
  - 5. `sportsperson_welfare` · `src_sportsperson_welfare` · `ch_d27d811de25112899c` · 19.24 [Evidence](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf#page=15)

- **tourism / hinglish** · raj senior pilgrimage ke form ke liye govt portal ya office kaunsa hai?
  - Expected `rj_senior_pilgrimage` from `src_rj_senior_pilgrimage`. The competing `or_senior_pilgrimage` topic occupies 5 of the returned ranks.
  - 1. `or_senior_pilgrimage` · `src_or_bntyy_revised` · `ch_cb8aac39e41d3d2377` · 33.03 [Evidence](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=4)
  - 2. `or_senior_pilgrimage` · `src_or_bntyy_revised` · `ch_10288ba3cd1f1d9fc3` · 30.46 [Evidence](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=8)
  - 3. `or_senior_pilgrimage` · `src_or_bntyy_revised` · `ch_178f72522ffe6e8b5d` · 30.3 [Evidence](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=3)
  - 4. `or_senior_pilgrimage` · `src_or_bntyy_revised` · `ch_b8733af089406ce105` · 29.95 [Evidence](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=4)
  - 5. `or_senior_pilgrimage` · `src_or_bntyy_revised` · `ch_2bf896e4853d314374` · 29.05 [Evidence](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=14)

- **transport / or** · ନୂଆ ରେଳ ରିହାତି ଫର୍ମ ଡାଉନଲୋଡ୍ କେଉଁଠି କରିବି?
  - Expected `rail_concession_forms` from `src_southern_rail_forms`. The competing `rail_concession_pwd` topic occupies 5 of the returned ranks.
  - 1. `rail_concession_pwd` · `src_rail_concession_pwd` · `ch_895ee25ca9543b7d51` · 87.02 [Evidence](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)
  - 2. `rail_concession_pwd` · `src_rail_concession_pwd` · `ch_36a316d09803e3e18c` · 86.96 [Evidence](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)
  - 3. `rail_concession_pwd` · `src_rail_concession_pwd` · `ch_5e4e1eea6ec66c3a25` · 86.42 [Evidence](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)
  - 4. `rail_concession_pwd` · `src_rail_concession_pwd` · `ch_dc62c5a1aae4aa5112` · 86.22 [Evidence](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)
  - 5. `rail_concession_pwd` · `src_rail_concession_pwd` · `ch_a3c1d20b7259ca3f0d` · 71.32 [Evidence](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)

- **utility_sanitation / en** · Where can a Ujjwala consumer in Madhya Pradesh find the state’s separate refill subsidy conditions?
  - Expected `mp_lpg_refill` from `src_mp_lpg_refill`. The competing `pmuy` topic occupies 5 of the returned ranks.
  - 1. `pmuy` · `src_pmuy` · `ch_e8813cc904f32c33fe` · 50.15 [Evidence](https://pmuy.gov.in/faq.html#headingFour)
  - 2. `pmuy` · `src_pmuy` · `ch_d8c6d99ec5ff19205c` · 48.59 [Evidence](https://pmuy.gov.in/faq.html#headingForty)
  - 3. `pmuy` · `src_r2_pmuy_apply` · `ch_f8f5c7bfe70b0228f1` · 47.56 [Evidence](https://www.pmuy.gov.in/ujjwala2.html)
  - 4. `pmuy` · `src_pmuy` · `ch_36009da39395544783` · 46.94 [Evidence](https://pmuy.gov.in/faq.html#headingTwenty)
  - 5. `pmuy` · `src_pmuy` · `ch_c22340ecd8bda72e21` · 45.76 [Evidence](https://pmuy.gov.in/faq.html#headingThirtySeven)

## Questions without reachable evidence

0 answerable fixtures have no expected source in the final Node index. 8 additional in-scope fixtures retain a requested topic with no accepted scheme or citation.

- **social_welfare / hinglish** · Bihar me vridhjan pension ke naye registration mein voter ID bhi verify karna padega? · `br_old_age_pension` · No accepted source
- **housing / hinglish** · Odisha me antyodaya gruha yojana ke original eligibility rules kahan milenge? · `or_antyodaya_gruha` · No accepted source
- **housing / or** · ଓଡ଼ିଶାର ନିର୍ମାଣ ଶ୍ରମିକ ପକ୍କା ଘର ପାଇଁ ଶ୍ରମିକ କାର୍ଡ ଦରକାର କି? · `or_nirman_pucca` · No accepted source
- **transport / en** · Is there a DTC student bus concession in Delhi and where do I find its rules? · `dl_dtc_pass` · No accepted source
- **transport / hi** · दिल्ली में डीटीसी छात्र पास की शर्तें किस सरकारी साइट पर हैं? · `dl_dtc_pass` · No accepted source
- **tourism / en** · What age condition applies to MP’s Mukhyamantri Tirth Darshan? · `mp_senior_pilgrimage` · No accepted source
- **tourism / hi** · मध्य प्रदेश मुख्यमंत्री तीर्थ दर्शन का आवेदन कहाँ मिलता है? · `mp_senior_pilgrimage` · No accepted source
- **tourism / hinglish** · MP tirth darshan mein Sehore ke resident ka form kahan jama hota hai? · `mp_senior_pilgrimage` · No accepted source

## Sources with zero usable app chunks

The list covers retained source records. Fetch failures and privacy exclusions are listed separately. [Source intake gaps](missing.md)

| Source | Sector | Observed reason |
| --- | --- | --- |
| [`src_ag_fb_pib_2026`](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159760&id=159760&lang=1&reg=3) | agriculture | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_ag_fb_pib_hi`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=2&reg=48) | agriculture | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_ag_odcm_faq`](https://cmkisan.odisha.gov.in/faq.html) | agriculture | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_ag_units_mdds`](https://docs.apisetu.gov.in/document-central/mdds/Annexure.html) | agriculture | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_ag_units_uttarakhand`](https://uaoa.gov.in/sites/default/files/2025-09/Revenue%20Records%20and%20Arrangement%20of%20Holdings.pdf) | agriculture | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_jansuraksha_rules`](https://jansuraksha.gov.in/Rules.aspx) | banking_insurance | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_pmsby`](https://jansuraksha.gov.in/Forms-PMSBY.aspx?hl=en-IN) | banking_insurance | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_r2_jansuraksha_2026`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259251&lang=1&reg=3) | banking_insurance | No distinct indexable passages. Duplicate material was recorded against 12 canonical chunk IDs. |
| [`src_ct_pauni_pasari`](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) | business | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_alimco_distribution`](https://alimco.in/) | disability | Directory or discovery source excluded from chunking. |
| [`src_alimco_product_list_e63486615c`](https://alimco.in/WriteReadData/UserFiles/file/10YearsSW6A.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_dalm_cdn`](https://cdnbbsr.s3waas.gov.in/s36ee69d3769e832ec77c9584e0b7ba112/uploads/2026/08/20260831678048704.pdf) | disability | Directory or discovery source excluded from chunking. |
| [`src_ddrc_guidelines`](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf) | disability | Directory or discovery source excluded from chunking. |
| [`src_ddrs`](https://depwd.gov.in/en/ddrs/) | disability | Directory or discovery source excluded from chunking. |
| [`src_ddrs_guidelines`](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202410081280011808.pdf) | disability | Directory or discovery source excluded from chunking. |
| [`src_depwd_fund`](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/) | disability | Directory or discovery source excluded from chunking. |
| [`src_depwd_materials`](https://depwd.gov.in/en/dalm-project-2/) | disability | Directory or discovery source excluded from chunking. |
| [`src_ndfdc`](https://depwd.gov.in/en/organization/national-divyangjan-finance-and-development-corporation/) | disability | Directory or discovery source excluded from chunking. |
| [`src_niramaya`](https://cdnbbsr.s3waas.gov.in/s3300891a62162b960cf02ce3827bb363c/uploads/2025/12/202512191727137408.pdf) | disability | Directory or discovery source excluded from chunking. |
| [`src_nsap_approval_hi`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323264&lang=2&reg=3) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_nsap_cabinet_full`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323266&lang=1&reg=48) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_nsap_pib_hi`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=2&reg=3) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_od_banishree_or_form`](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032610.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_od_disability_scholarship_or_form`](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032695.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_od_igndps_or_form`](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032658.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_od_marriage_bhadrak_form`](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_od_mbpy_or_form`](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032655.pdf) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_od_rti_districts`](https://rtiodisha.gov.in/Departments/84) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_od_sambalpur_bus`](https://sambalpur.odisha.gov.in/en) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_railway_concession`](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655) | disability | Directory or discovery source excluded from chunking. |
| [`src_scholarship_nsp_list`](https://scholarships.gov.in/All-Scholarships.action) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_scholarship_nsp_news`](https://scholarships.gov.in/fresh1819/ViewMoreAnnouncement) | disability | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_scholarships_hi`](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) | disability | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_sipda`](https://depwd.gov.in/en/sipda/) | disability | Directory or discovery source excluded from chunking. |
| [`src_sipda_cdn`](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/10/20261023906437871.pdf) | disability | Directory or discovery source excluded from chunking. |
| [`src_top_class_fellowship`](https://depwd.gov.in/en/scholarship-top-class-fellowship/) | disability | Directory or discovery source excluded from chunking. |
| [`src_nsp_scholarships_current`](https://scholarships.gov.in/All-Scholarships) | education | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_nfsa_region_tg`](https://nfsa.gov.in/State/TG) | food_security | No distinct indexable passages. Duplicate material was recorded against 3 canonical chunk IDs. |
| [`src_r2_or_food_services`](https://food.odisha.gov.in/citizen-information/citizen-services) | food_security | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_nikshay_poshan`](https://tbcindia.mohfw.gov.in/ni-kshay-poshan-yojana/) | health | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_r2_eshram_faq`](https://beta.eshram.gov.in/faqs) | labour | No distinct indexable passages. Duplicate material was recorded against 3 canonical chunk IDs. |
| [`src_directory_bengaluruurban`](https://bengaluruurban.nic.in/en/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_bhagalpur`](https://bhagalpur.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_bhopal`](https://bhopal.nic.in/en/schemes/) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_directory_bilaspur`](https://bilaspur.gov.in/en/schemes/) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_directory_chandigarh`](https://chandigarh.gov.in/public/schemes) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_directory_chennai`](https://chennai.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_dhanbad`](https://dhanbad.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_dmnewdelhi`](https://dmnewdelhi.delhi.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_dnh`](https://dnh.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_eastkhasihills`](https://eastkhasihills.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_gaya`](https://gaya.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_howrah`](https://howrah.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_hpshimla`](https://hpshimla.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_hyderabad`](https://hyderabad.telangana.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_indore`](https://indore.nic.in/en/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_leh`](https://leh.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_lucknow`](https://lucknow.nic.in/schemes/) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_directory_ludhiana`](https://ludhiana.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_northgoa`](https://northgoa.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_panchkula`](https://panchkula.nic.in/schemes-services/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_papumpare`](https://papumpare.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_prayagraj`](https://prayagraj.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_puducherry-dt`](https://puducherry-dt.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_srinagar`](https://srinagar.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_directory_trivandrum`](https://trivandrum.nic.in/en/schemes/) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_directory_westtripura`](https://westtripura.nic.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_or_mbp_pension`](https://ssepd.odisha.gov.in/index.php/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_public_schemes_ct`](https://cmhelpline.cg.gov.in/SchemeCatalogue) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_public_schemes_mp`](https://umaria.mp.gov.in/schemes/) | social_welfare | No eligible citizen-facing passage was extracted from the accepted sections. |
| [`src_r2_hi_nsap_access`](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294320&lang=2&reg=48) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_r2_mbp_application`](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_r2_mbp_department`](https://ssepd.odisha.gov.in/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy) | social_welfare | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_jal_jeevan_mission`](https://jaljeevanmission.gov.in/node/1445) | utility_sanitation | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_jjm_hindi_rules`](https://jaljeevanmission.gov.in/node/1448) | utility_sanitation | Extracted sections are short, garbled, or below the script quality threshold. |
| [`src_women_child_pib_overview`](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157054&id=157054&lang=1&reg=3) | women_child | Extracted sections are short, garbled, or below the script quality threshold. |

## Legacy comparison

| Output | Disability and agriculture rows | Value changes |
| --- | ---: | ---: |
| `sources.jsonl` | 228 | 0 |
| `catalog/schemes.jsonl` | 35 | 0 |
| `processed/chunks.jsonl` | 4712 | 0 |
| `glossary/terms.jsonl` | 906 | 0 |
| `eval/questions.jsonl` | 268 | 0 |

## Needs app/platform change

The application quality gate measures extraction quality. The welfare pipeline removes administrative blocks before indexing. The parity fixture records the current app behavior on Gazette routing, tender boilerplate, course schedules and fund administration. Applying the same filters to data indexed outside this pipeline would require an app change.

## Verification command output

### `python -m pytest -q knowledge/tests`

<details>
<summary>Command output</summary>

```text
.............................                                            [100%]

29 passed in 10.78s
```

</details>

### `python knowledge/run_all.py --offline --allow-partial`

<details>
<summary>Command output</summary>

```text
src_adip_hi_guide: 34 pages or sections, 1.63 MB

src_adip_hi_html: 8 pages or sections, 0.08 MB

src_adip_hi_orders: 2 pages or sections, 0.13 MB

src_nsap_nagaland_oct_2014: 56 pages or sections, 0.45 MB

src_nsap_hindi_2022: 1 pages or sections, 0.95 MB

src_adip_hindi_pib_overview: 7 pages or sections, 1.09 MB

src_adip_hindi_pib_latest: 12 pages or sections, 0.87 MB

src_pm_kmy_disability_provision: 1 pages or sections, 0.41 MB

src_od_pension_cm_quota: 4 pages or sections, 0.06 MB

src_adip_odia_pib_camp: 2 pages or sections, 0.13 MB

src_nsap_cabinet_odia_pib: 2 pages or sections, 0.20 MB

src_udid_scheme: 8 pages or sections, 0.07 MB

src_udid_faq: 1 pages or sections, 0.13 MB

src_udid_depwd: 2 pages or sections, 0.13 MB

src_adip_scheme: 8 pages or sections, 0.07 MB

src_adip_notices: 2 pages or sections, 0.11 MB

src_adip_guidelines_en: 18 pages or sections, 1.35 MB

src_alimco_products: 1 pages or sections, 0.07 MB

src_alimco_product_list: 2 pages or sections, 0.03 MB

src_alimco_faq: 10 pages or sections, 0.04 MB

src_nsap_approval: 1 pages or sections, 0.12 MB

src_nsap_pib: 2 pages or sections, 0.17 MB

src_nsap_pib_hi: 2 pages or sections, 0.17 MB

src_nsap_approval_hi: 1 pages or sections, 0.12 MB

src_scholarship_list: 1 pages or sections, 0.13 MB

src_scholarship_revision_2024: 1 pages or sections, 0.07 MB

src_pre_matric: 8 pages or sections, 0.07 MB

src_post_matric: 9 pages or sections, 0.07 MB

src_scholarship_nsp: 7 pages or sections, 0.11 MB

src_scholarship_nsp_list: 32 pages or sections, 0.21 MB

src_scholarship_nsp_news: 1 pages or sections, 0.11 MB

src_scholarship_nsp_registration: 2 pages or sections, 0.07 MB

src_scholarship_depwd_old: 1 pages or sections, 0.07 MB

src_udid_project: 14 pages or sections, 0.41 MB

src_udid_rejections: 3 pages or sections, 0.23 MB

src_udid_fraud: 7 pages or sections, 1.39 MB

src_udid_kyc: 2 pages or sections, 0.37 MB

src_udid_aadhaar_children: 4 pages or sections, 4.71 MB

src_udid_aadhaar_adults: 4 pages or sections, 1.11 MB

src_udid_self_service: 2 pages or sections, 0.21 MB

src_udid_medical_board: 6 pages or sections, 0.26 MB

src_udid_deactivate: 3 pages or sections, 0.51 MB

src_udid_rules_2024: 20 pages or sections, 3.15 MB

src_udid_renewal: 4 pages or sections, 0.58 MB

src_udid_delivery_2024: 4 pages or sections, 0.48 MB

src_udid_below_40: 1 pages or sections, 0.09 MB

src_udid_appeal: 4 pages or sections, 1.20 MB

src_udid_change: 3 pages or sections, 0.77 MB

src_udid_aadhaar_notice_a: 4 pages or sections, 1.20 MB

src_udid_aadhaar_notice_c: 5 pages or sections, 1.20 MB

src_adip_revision_2024: 19 pages or sections, 1.17 MB

src_adip_device_schedule: 103 pages or sections, 1.70 MB

src_adip_alimco_notice: 2 pages or sections, 0.93 MB

src_adip_school_memo: 1 pages or sections, 0.07 MB

src_adip_aadhaar_children: 5 pages or sections, 0.79 MB

src_scholarship_csc: 1 pages or sections, 0.85 MB

src_scholarship_revision_2025: 7 pages or sections, 2.99 MB

src_scholarship_umbrella_2024: 61 pages or sections, 1.46 MB

src_scholarship_aadhaar_kids: 6 pages or sections, 1.28 MB

src_scholarship_aadhaar_adults: 6 pages or sections, 1.21 MB

src_nsap_lok_sabha: 3 pages or sections, 0.01 MB

src_udid_scheme_hi: 8 pages or sections, 0.09 MB

src_udid_procedures_hi: 1 pages or sections, 0.15 MB

src_pre_matric_hi: 9 pages or sections, 0.08 MB

src_scholarships_hi: 11 pages or sections, 0.09 MB

src_scholarship_list_hi: 1 pages or sections, 0.13 MB

src_adip_devices_hi: 103 pages or sections, 1.46 MB

src_adip_news_hi: 1 pages or sections, 0.01 MB

src_adip_kit_hi: 1 pages or sections, 0.46 MB

src_scholarship_merged_hi: 56 pages or sections, 1.88 MB

src_scholarship_umbrella_hi: 67 pages or sections, 1.95 MB

src_scholarship_intro: 51 pages or sections, 1.80 MB

src_scholarship_years_summary: 8 pages or sections, 0.92 MB

src_nsap_pib_hindi: 2 pages or sections, 0.35 MB

src_nsap_hindi_cabinet: 1 pages or sections, 0.16 MB

src_nsap_hindi_background: 3 pages or sections, 0.30 MB

src_nsap_eligibility_historical: 1 pages or sections, 0.01 MB

src_udid_assessment_2026: 370 pages or sections, 23.13 MB

src_udid_assessment_2024_mirror: 78 pages or sections, 8.23 MB

src_nsap_eligibility_2025: 2 pages or sections, 0.70 MB

src_nsap_process: 1 pages or sections, 0.01 MB

src_nsap_om_2011: 1 pages or sections, 0.28 MB

src_nsap_cabinet_full: 1 pages or sections, 0.11 MB

src_adip_notices_8057598525: 1 pages or sections, 0.17 MB

src_adip_notices_9cd5b7d61f: 1 pages or sections, 0.55 MB

src_adip_notices_e44c3beefa: 1 pages or sections, 0.40 MB

src_adip_notices_5cbd39366f: 5 pages or sections, 1.42 MB

src_adip_notices_a3342fe024: 1 pages or sections, 0.05 MB

src_alimco_product_list_e63486615c: 1 pages or sections, 0.45 MB

src_scholarship_list_9ba7ba79ff: 2 pages or sections, 0.29 MB

src_scholarship_list_a9834b329b: 20 pages or sections, 1.14 MB

src_scholarship_list_0402a92674: 11 pages or sections, 0.37 MB

src_scholarship_list_hi_2f77a64420: 7 pages or sections, 0.44 MB

src_scholarship_list_hi_3af1792b3b: 8 pages or sections, 3.23 MB

src_scholarship_list_hi_ff189b63a2: 1 pages or sections, 0.27 MB

src_scholarship_list_hi_75fdd5dd24: 14 pages or sections, 0.53 MB

src_scholarship_list_hi_61a0d5334b: 16 pages or sections, 0.66 MB

src_scholarship_list_hi_a8e35b2876: 2 pages or sections, 0.27 MB

src_yavatmal_disabled_farm: 1 pages or sections, 0.10 MB

src_rpwd_rules: 6 pages or sections, 0.15 MB

src_rpwd_rules_2024: 1 pages or sections, 0.07 MB

src_ccpd_faq: 2 pages or sections, 0.13 MB

src_ccpd_portal: 13 pages or sections, 0.22 MB

src_ccpd_complaints: 18 pages or sections, 0.82 MB

src_depwd_grievance: 3 pages or sections, 0.07 MB

src_rpwd_access_education: 228 pages or sections, 5.35 MB

src_rpwd_access_rail: 54 pages or sections, 4.22 MB

src_rpwd_access_rural: 35 pages or sections, 1.57 MB

src_rpwd_access_health: 72 pages or sections, 5.72 MB

src_rpwd_access_bus: 232 pages or sections, 5.73 MB

src_rpwd_act_cdn: 35 pages or sections, 1.49 MB

src_rpwd_rules_gazette: 21 pages or sections, 0.80 MB

src_rpwd_access_water: 33 pages or sections, 3.87 MB

src_rpwd_access_sports: 43 pages or sections, 3.93 MB

src_rpwd_access_culture: 24 pages or sections, 2.09 MB

src_rpwd_access_ict: 171 pages or sections, 5.17 MB

src_rpwd_handbook: 68 pages or sections, 0.89 MB

src_ccpd_portal_4f24f0bd15: 2 pages or sections, 0.13 MB

src_od_complaint: 3 pages or sections, 0.06 MB

src_od_rti_districts: 1 pages or sections, 0.01 MB

src_od_sambalpur_bus: 3 pages or sections, 0.11 MB

src_od_gajapati: 5 pages or sections, 0.10 MB

src_od_banishree_cdn: 1 pages or sections, 0.01 MB

src_od_bbsa_cdn: 4 pages or sections, 0.02 MB

src_od_madhu_cdn: 8 pages or sections, 3.18 MB

src_od_benchmark_rights: 2 pages or sections, 0.00 MB

src_od_marriage_bhadrak_form: 5 pages or sections, 0.09 MB

src_od_igndps_or_form: 2 pages or sections, 3.16 MB

src_od_mbpy_or_form: 2 pages or sections, 3.28 MB

src_od_banishree_or_form: 2 pages or sections, 0.08 MB

src_od_disability_scholarship_or_form: 2 pages or sections, 0.07 MB

src_od_bhadrak_forms: 2 pages or sections, 0.11 MB

src_ddrs: 3 pages or sections, 0.14 MB

src_sipda: 2 pages or sections, 0.07 MB

src_top_class_fellowship: 9 pages or sections, 0.07 MB

src_ndfdc: 1 pages or sections, 0.07 MB

src_railway_concession: 1 pages or sections, 0.11 MB

src_niramaya: 9 pages or sections, 0.29 MB

src_alimco_distribution: 18 pages or sections, 0.06 MB

src_depwd_materials: 9 pages or sections, 0.07 MB

src_depwd_fund: 8 pages or sections, 0.07 MB

src_ddrs_guidelines: 137 pages or sections, 1.89 MB

src_sipda_cdn: 1 pages or sections, 0.31 MB

src_dalm_cdn: 21 pages or sections, 1.12 MB

src_ddrc_guidelines: 96 pages or sections, 6.83 MB

src_ag_pk_portal: 2 pages or sections, 0.07 MB

src_ag_pk_rules: 12 pages or sections, 0.82 MB

src_ag_pk_status: 4 pages or sections, 0.05 MB

src_ag_pk_help: 1 pages or sections, 0.05 MB

src_ag_pk_hi_note: 8 pages or sections, 1.21 MB

src_ag_pk_hi_operations: 11 pages or sections, 0.92 MB

src_ag_pk_en_note: 7 pages or sections, 0.67 MB

src_ag_pk_release_hi: 2 pages or sections, 0.16 MB

src_ag_fb_rules: 99 pages or sections, 1.23 MB

src_ag_fb_pib: 1 pages or sections, 0.09 MB

src_ag_fb_pib_hi: 1 pages or sections, 0.09 MB

src_ag_fb_pib_hi2: 1 pages or sections, 0.11 MB

src_ag_kcc_hi: 23 pages or sections, 8.63 MB

src_ag_kcc_rajasthan: 7 pages or sections, 0.04 MB

src_ag_kcc_pib: 3 pages or sections, 0.26 MB

src_ag_kcc_pib_hi: 2 pages or sections, 0.61 MB

src_ag_kcc_pib_en: 2 pages or sections, 0.29 MB

src_ag_kmy_hi: 1 pages or sections, 0.14 MB

src_ag_kmy_pib: 1 pages or sections, 0.10 MB

src_ag_kmy_mp: 1 pages or sections, 0.10 MB

src_ag_fb_rules_current_mh: 190 pages or sections, 3.78 MB

src_ag_fb_native_hi_more: 3 pages or sections, 0.23 MB

src_ag_kcc_hindi_release: 1 pages or sections, 0.26 MB

src_ag_pk_registration: 3 pages or sections, 0.06 MB

src_ag_kmy_rules: 33 pages or sections, 1.13 MB

src_ag_kmy_salient: 5 pages or sections, 0.45 MB

src_ag_kmy_pib_guide: 5 pages or sections, 0.53 MB

src_ag_kmy_pib_recent: 3 pages or sections, 0.26 MB

src_ag_kmy_pib_recent_hi: 2 pages or sections, 0.39 MB

src_ag_kmy_pib_hi_mar: 18 pages or sections, 4.12 MB

src_ag_kmy_release_hi_2: 2 pages or sections, 0.59 MB

src_ag_pk_pib_recent: 3 pages or sections, 0.23 MB

src_ag_pk_hi_payments: 8 pages or sections, 0.65 MB

src_ag_pk_hi_brief: 11 pages or sections, 0.57 MB

src_ag_pk_local_languages: 1 pages or sections, 0.12 MB

src_ag_fb_hi_note: 3 pages or sections, 0.48 MB

src_ag_fb_hi_rules: 2 pages or sections, 0.17 MB

src_ag_fb_kharif_2026: 2 pages or sections, 0.10 MB

src_ag_fb_pib_2026_hi: 2 pages or sections, 0.41 MB

src_ag_fb_pib_2026: 3 pages or sections, 0.23 MB

src_ag_rwbcis_2026_pib: 1 pages or sections, 0.11 MB

src_ag_pk_odia_pib: 3 pages or sections, 0.75 MB

src_ag_kmy_manage: 4 pages or sections, 0.41 MB

src_ag_odcm_portal: 1 pages or sections, 0.12 MB

src_ag_odcm_rules: 5 pages or sections, 1.60 MB

src_ag_odcm_inclusion: 2 pages or sections, 0.52 MB

src_ag_odcm_faq: 1 pages or sections, 0.04 MB

src_ag_odcm_gazette: 7 pages or sections, 0.06 MB

src_ag_od_statistics: 4 pages or sections, 0.12 MB

src_ag_rwbcis_current_portal: 19 pages or sections, 0.35 MB

src_ag_cmkisan_latest_od: 4 pages or sections, 0.07 MB

src_ag_yavatmal_disabled_farm: 1 pages or sections, 0.10 MB

src_ag_od_units: 8 pages or sections, 0.04 MB

src_ag_od_demarcation: 8 pages or sections, 1.46 MB

src_ag_pdm_rules: 23 pages or sections, 0.08 MB

src_ag_pdm_prior: 23 pages or sections, 0.09 MB

src_ag_kusum_rules: 73 pages or sections, 8.90 MB

src_ag_smam_gov_archive: 90 pages or sections, 1.07 MB

src_ag_smam_uk: 6 pages or sections, 0.11 MB

src_ag_enam_registration: 8 pages or sections, 0.05 MB

src_ag_od_dist_ag: 17 pages or sections, 0.06 MB

src_ag_soil_rules: 2 pages or sections, 0.39 MB

src_ag_soil_manual: 31 pages or sections, 2.03 MB

src_ag_soil_portal: 8 pages or sections, 0.03 MB

src_ag_smam_pib: 1 pages or sections, 0.10 MB

src_ag_pmmsy_revisions: 6 pages or sections, 4.24 MB

src_ag_pkvy_pib_active: 1 pages or sections, 0.08 MB

src_ag_pkvy_regenerative: 2 pages or sections, 0.25 MB

src_ag_units_uttarakhand: 1 pages or sections, 0.00 MB

src_ag_units_mdds: 1 pages or sections, 0.10 MB

src_ag_kusum_extension_2026: 1 pages or sections, 0.37 MB

src_ag_pmmsy_august_2026: 1 pages or sections, 0.10 MB

src_ag_pmmsy_july_2026: 1 pages or sections, 0.40 MB

src_ag_pdm_puducherry: 11 pages or sections, 0.54 MB

src_ag_pdm_mh: 15 pages or sections, 0.11 MB

src_ag_pdm_manage: 5 pages or sections, 0.40 MB

src_ag_pkvy_sikkim: 2 pages or sections, 0.06 MB

src_ag_pkvy_faq_pib: 2 pages or sections, 0.19 MB

src_ag_pkvy_implementation_pib: 1 pages or sections, 0.08 MB

src_ag_enam_farmers_faq: 10 pages or sections, 0.04 MB

src_ag_enam_functions_2026: 1 pages or sections, 0.24 MB

src_ag_enam_elearning: 13 pages or sections, 0.05 MB

src_ag_sdrf_rules: 44 pages or sections, 17.18 MB

src_nsap_widow: 1 pages or sections, 0.01 MB

src_nsap_family: 3 pages or sections, 0.02 MB

src_or_mbp_pension: 1 pages or sections, 0.00 MB

src_or_sweekruti: 13 pages or sections, 0.06 MB

src_or_abadana: 1 pages or sections, 0.00 MB

src_nsap_welfare_manual: 40 pages or sections, 0.13 MB

src_nsap_welfare_odia: 2 pages or sections, 0.02 MB

src_wave1_official_08: 2 pages or sections, 0.01 MB

src_wave1_official_09: 1 pages or sections, 0.01 MB

src_wave1_official_10: 2 pages or sections, 0.01 MB

src_wave1_official_11: 2 pages or sections, 0.01 MB

src_wave1_official_18: 59 pages or sections, 0.30 MB

src_rj_old_age_pension: 19 pages or sections, 0.08 MB

src_jh_sarvajan_pension: 4 pages or sections, 0.02 MB

src_mp_sc_relief: 2 pages or sections, 0.01 MB

src_mp_unmarried_pension: 2 pages or sections, 0.01 MB

src_mp_samagra_pension: 2 pages or sections, 0.02 MB

src_smile_pib_update: 1 pages or sections, 0.01 MB

src_avyay_dec2026: 2 pages or sections, 0.01 MB

src_pm_ajay_pib_oct2026: 3 pages or sections, 0.02 MB

src_r2_mbp_application: 4 pages or sections, 0.02 MB

src_r2_mbp_department: 1 pages or sections, 0.00 MB

src_r2_hi_nsap_rename: 1 pages or sections, 0.02 MB

src_r2_hi_nsap_access: 1 pages or sections, 0.03 MB

src_r2_or_dhenkanal_forms: 2 pages or sections, 0.02 MB

src_r2_abadana_guidelines: 6 pages or sections, 0.02 MB

src_r2_mbp_cm: 4 pages or sections, 0.01 MB

src_r2_mbp_eligible: 4 pages or sections, 0.00 MB

src_directory_lucknow: 2 pages or sections, 0.00 MB

src_directory_bhopal: 2 pages or sections, 0.00 MB

src_directory_papumpare: 3 pages or sections, 0.00 MB

src_directory_chandigarh: 2 pages or sections, 0.00 MB

src_directory_dnh: 4 pages or sections, 0.01 MB

src_directory_dmnewdelhi: 6 pages or sections, 0.01 MB

src_directory_northgoa: 4 pages or sections, 0.00 MB

src_directory_panchkula: 1 pages or sections, 0.01 MB

src_directory_hpshimla: 2 pages or sections, 0.00 MB

src_directory_srinagar: 3 pages or sections, 0.00 MB

src_directory_bengaluruurban: 11 pages or sections, 0.01 MB

src_directory_trivandrum: 2 pages or sections, 0.00 MB

src_directory_leh: 2 pages or sections, 0.00 MB

src_directory_eastkhasihills: 10 pages or sections, 0.01 MB

src_directory_puducherry-dt: 2 pages or sections, 0.00 MB

src_directory_ludhiana: 1 pages or sections, 0.00 MB

src_directory_chennai: 1 pages or sections, 0.00 MB

src_directory_hyderabad: 11 pages or sections, 0.01 MB

src_directory_westtripura: 4 pages or sections, 0.00 MB

src_directory_howrah: 16 pages or sections, 0.02 MB

src_directory_prayagraj: 2 pages or sections, 0.00 MB

src_directory_gaya: 1 pages or sections, 0.00 MB

src_directory_bhagalpur: 4 pages or sections, 0.00 MB

src_directory_indore: 7 pages or sections, 0.01 MB

src_directory_dhanbad: 3 pages or sections, 0.00 MB

src_directory_bilaspur: 6 pages or sections, 0.01 MB

src_public_schemes_ct: 3 pages or sections, 0.00 MB

src_public_schemes_mp: 11 pages or sections, 0.01 MB

src_pmjay: 2 pages or sections, 0.02 MB

src_nikshay_poshan: 2 pages or sections, 0.00 MB

src_tb_poshan_guideline: 2 pages or sections, 0.01 MB

src_wave1_official_04: 2 pages or sections, 0.01 MB

src_wave1_official_05: 2 pages or sections, 0.01 MB

src_wave1_official_06: 2 pages or sections, 0.01 MB

src_wave1_official_07: 27 pages or sections, 0.10 MB

src_or_niramaya_medicines: 12 pages or sections, 0.01 MB

src_or_gjay_info: 19 pages or sections, 0.02 MB

src_or_gjay_pib: 2 pages or sections, 0.02 MB

src_ct_slum_health: 4 pages or sections, 0.00 MB

src_r2_hi_health_services: 2 pages or sections, 0.16 MB

src_r2_hi_maternal_care: 3 pages or sections, 0.04 MB

src_r2_hi_nhm_care: 2 pages or sections, 0.03 MB

src_r2_or_gjay_launch: 2 pages or sections, 0.03 MB

src_r2_or_pmjay_join: 2 pages or sections, 0.05 MB

src_r2_or_odisha_health: 4 pages or sections, 0.01 MB

src_r2_hi_cg_slum_health: 4 pages or sections, 0.01 MB

src_nfsa: 11 pages or sections, 0.02 MB

src_wave1_official_16: 4 pages or sections, 0.02 MB

src_wave1_official_17: 9 pages or sections, 0.04 MB

src_nfsa_region_or: 4 pages or sections, 0.01 MB

src_nfsa_region_up: 38 pages or sections, 0.03 MB

src_nfsa_region_br: 43 pages or sections, 0.04 MB

src_nfsa_region_mp: 47 pages or sections, 0.04 MB

src_nfsa_region_rj: 40 pages or sections, 0.04 MB

src_nfsa_region_jh: 38 pages or sections, 0.03 MB

src_nfsa_region_ct: 44 pages or sections, 0.04 MB

src_nfsa_region_an: 38 pages or sections, 0.04 MB

src_nfsa_region_ap: 41 pages or sections, 0.04 MB

src_nfsa_region_ar: 44 pages or sections, 0.04 MB

src_nfsa_region_as: 52 pages or sections, 0.05 MB

src_nfsa_region_ch: 36 pages or sections, 0.03 MB

src_nfsa_region_dh: 24 pages or sections, 0.02 MB

src_nfsa_region_dl: 38 pages or sections, 0.03 MB

src_nfsa_region_ga: 47 pages or sections, 0.04 MB

src_nfsa_region_gj: 41 pages or sections, 0.04 MB

src_nfsa_region_hr: 49 pages or sections, 0.04 MB

src_nfsa_region_hp: 42 pages or sections, 0.04 MB

src_nfsa_region_jk: 49 pages or sections, 0.04 MB

src_nfsa_region_ka: 45 pages or sections, 0.04 MB

src_nfsa_region_kl: 43 pages or sections, 0.04 MB

src_nfsa_region_la: 20 pages or sections, 0.02 MB

src_nfsa_region_ld: 43 pages or sections, 0.04 MB

src_nfsa_region_mh: 44 pages or sections, 0.04 MB

src_nfsa_region_mn: 46 pages or sections, 0.04 MB

src_nfsa_region_ml: 49 pages or sections, 0.04 MB

src_nfsa_region_mz: 42 pages or sections, 0.04 MB

src_nfsa_region_nl: 41 pages or sections, 0.04 MB

src_nfsa_region_py: 37 pages or sections, 0.03 MB

src_nfsa_region_pb: 45 pages or sections, 0.04 MB

src_nfsa_region_sk: 43 pages or sections, 0.04 MB

src_nfsa_region_tn: 39 pages or sections, 0.04 MB

src_nfsa_region_tg: 4 pages or sections, 0.01 MB

src_nfsa_region_tr: 51 pages or sections, 0.05 MB

src_nfsa_region_uk: 49 pages or sections, 0.04 MB

src_nfsa_region_wb: 44 pages or sections, 0.04 MB

src_or_sfss_rollout: 1 pages or sections, 0.01 MB

src_or_aahaar_overview: 3 pages or sections, 0.00 MB

src_rj_annapurna_rasoi: 3 pages or sections, 0.00 MB

src_r2_nfsa_apply: 2 pages or sections, 0.01 MB

src_r2_odisha_nfsa_form: 8 pages or sections, 0.01 MB

src_r2_odisha_sfss: 47 pages or sections, 0.09 MB

src_r2_onorc_factsheet: 2 pages or sections, 0.01 MB

src_r2_mera_ration_faq: 1 pages or sections, 0.00 MB

src_r2_or_food_services: 4 pages or sections, 0.01 MB

src_r2_aay_nfsa: 2 pages or sections, 0.01 MB

src_r2_hi_aay_mp: 1 pages or sections, 0.01 MB

src_r2_or_free_grain: 2 pages or sections, 0.04 MB

src_r2_or_food_portability: 3 pages or sections, 0.03 MB

src_pmay_g: 152 pages or sections, 0.43 MB

src_pmay_urban_guidelines: 53 pages or sections, 0.20 MB

src_pmay_u_guidance: 2 pages or sections, 0.02 MB

src_pmay_g_continuation: 1 pages or sections, 0.01 MB

src_wave1_official_12: 1 pages or sections, 0.01 MB

src_wave1_official_13: 1 pages or sections, 0.02 MB

src_wave1_official_14: 1 pages or sections, 0.01 MB

src_wave1_official_20: 2 pages or sections, 0.02 MB

src_wave1_official_21: 1 pages or sections, 0.01 MB

src_jh_abua_awas: 4 pages or sections, 0.00 MB

src_r2_pmayg_awaa_sop: 5 pages or sections, 0.02 MB

src_r2_pmayu_faq: 5 pages or sections, 0.06 MB

src_r2_pmayg_mp: 1 pages or sections, 0.01 MB

src_pmay_u_guidance_87cb32e2bb: 39 pages or sections, 0.12 MB

src_pmay_u_guidance_4688b36547: 107 pages or sections, 0.35 MB

src_eshram: 46 pages or sections, 0.03 MB

src_pm_sym: 6 pages or sections, 0.02 MB

src_bocw: 8 pages or sections, 0.01 MB

src_esic_abvky: 8 pages or sections, 0.01 MB

src_or_construction_welfare: 7 pages or sections, 0.02 MB

src_or_worker_death_funeral: 29 pages or sections, 0.09 MB

src_eshram_2026_oss: 2 pages or sections, 0.02 MB

src_or_bhadrak_labour_office: 2 pages or sections, 0.03 MB

src_or_koraput_labour_office: 9 pages or sections, 0.04 MB

src_wave1_official_15: 1 pages or sections, 0.01 MB

src_up_migrant_support: 4 pages or sections, 0.01 MB

src_mp_worker_tools: 2 pages or sections, 0.01 MB

src_mp_worker_death: 2 pages or sections, 0.01 MB

src_mp_worker_cycle: 2 pages or sections, 0.01 MB

src_mp_labour_exgratia: 2 pages or sections, 0.01 MB

src_r2_eshram_faq: 46 pages or sections, 0.03 MB

src_r2_pm_sym_enrolment: 1 pages or sections, 0.02 MB

src_r2_odisha_worker_enrolment: 47 pages or sections, 0.09 MB

src_r2_or_rayagada_workers_current: 11 pages or sections, 0.03 MB

src_r2_bocw_eligibility: 1 pages or sections, 0.01 MB

src_pmsby: 1 pages or sections, 0.00 MB

src_dbt: 1 pages or sections, 0.00 MB

src_jansuraksha_rules: 1 pages or sections, 0.00 MB

src_dbt_adhar_seeding: 2 pages or sections, 0.01 MB

src_wave1_official_01: 2 pages or sections, 0.02 MB

src_wave1_official_02: 2 pages or sections, 0.03 MB

src_wave1_official_03: 2 pages or sections, 0.01 MB

src_wave1_official_19: 4 pages or sections, 0.02 MB

src_r2_pmjdy_faq: 2 pages or sections, 0.03 MB

src_r2_jansuraksha_2026: 2 pages or sections, 0.03 MB

src_r2_pmsby_india_post: 4 pages or sections, 0.01 MB

src_r2_hi_jan_suraksha: 2 pages or sections, 0.01 MB

src_pmmvy: 64 pages or sections, 0.10 MB

src_poshan_2: 3 pages or sections, 0.01 MB

src_sukanya_samriddhi: 4 pages or sections, 0.02 MB

src_or_mamata_pmmvy: 8 pages or sections, 0.03 MB

src_mission_vatsalya: 2 pages or sections, 0.01 MB

src_mamata_nutrition_help: 4 pages or sections, 0.01 MB

src_mamata_odia: 2 pages or sections, 0.01 MB

src_women_child_pib_overview: 2 pages or sections, 0.00 MB

src_ct_kanya_marriage: 4 pages or sections, 0.00 MB

src_mission_shakti_pib_centres: 2 pages or sections, 0.01 MB

src_subhadra_department: 1 pages or sections, 0.00 MB

src_r2_or_mamata_service: 1 pages or sections, 0.00 MB

src_nsp: 10 pages or sections, 0.01 MB

src_nsp_scholarships_current: 32 pages or sections, 0.03 MB

src_poshan_school_reply: 1 pages or sections, 0.01 MB

src_or_higher_ed_guidelines: 1 pages or sections, 0.01 MB

src_jh_guruji_credit_card: 6 pages or sections, 0.04 MB

src_jh_guruji_press: 2 pages or sections, 0.02 MB

src_yasasvi_pib: 2 pages or sections, 0.01 MB

src_nmmss_pib_extension: 1 pages or sections, 0.01 MB

src_pm_usp_pib: 1 pages or sections, 0.02 MB

src_sc_school_scholarships_pib: 2 pages or sections, 0.02 MB

src_odisha_laptop_2025_call: 1 pages or sections, 0.00 MB

src_r2_nsp_current: 1 pages or sections, 0.01 MB

src_r2_nmms_eligibility: 1 pages or sections, 0.01 MB

src_r2_pm_usp_details: 2 pages or sections, 0.04 MB

src_r2_hi_nmmss_latest: 1 pages or sections, 0.01 MB

src_r2_hi_nmmss_verify: 2 pages or sections, 0.02 MB

src_nsp_scholarships_current_26465be093: 6 pages or sections, 0.02 MB

src_nsp_scholarships_current_d93d7bd84d: 5 pages or sections, 0.02 MB

src_nsp_scholarships_current_2d29dd0cbc: 3 pages or sections, 0.01 MB

src_nsp_scholarships_current_135e2ee9f4: 3 pages or sections, 0.01 MB

src_nsp_scholarships_current_fdadcc27d6: 2 pages or sections, 0.00 MB

src_nsp_scholarships_current_7ec0140557: 2 pages or sections, 0.00 MB

src_or_higher_ed_guidelines_a423266488: 7 pages or sections, 0.03 MB

src_vb_g_ram_g: 2 pages or sections, 0.02 MB

src_mgnrega: 2 pages or sections, 0.02 MB

src_pmkvy: 68 pages or sections, 0.23 MB

src_ddu_gky: 2 pages or sections, 0.01 MB

src_ncs: 19 pages or sections, 0.02 MB

src_rural_employment_transition: 6 pages or sections, 0.02 MB

src_vb_rural_implementation: 1 pages or sections, 0.01 MB

src_naps_pib_update: 1 pages or sections, 0.03 MB

src_pm_svanidhi: 1 pages or sections, 0.01 MB

src_stand_up_india: 3 pages or sections, 0.01 MB

src_pm_vishwakarma: 52 pages or sections, 0.15 MB

src_mudra: 6 pages or sections, 0.01 MB

src_vishwakarma_features: 1 pages or sections, 0.01 MB

src_up_cm_yuva: 6 pages or sections, 0.01 MB

src_up_yuva_swarojgar: 6 pages or sections, 0.01 MB

src_ct_saksham_suraksha: 4 pages or sections, 0.00 MB

src_ct_pauni_pasari: 4 pages or sections, 0.00 MB

src_pmegp_pib_eligibility: 1 pages or sections, 0.01 MB

src_r2_svanidhi_faq: 3 pages or sections, 0.01 MB

src_r2_vishwakarma_documents: 14 pages or sections, 0.01 MB

src_r2_pauni_programme: 1 pages or sections, 0.01 MB

src_pmuy: 52 pages or sections, 0.05 MB

src_pm_surya_ghar: 7 pages or sections, 0.02 MB

src_sbm_g: 58 pages or sections, 0.14 MB

src_jal_jeevan_mission: 1 pages or sections, 0.00 MB

src_ujjwala_2026_pib: 1 pages or sections, 0.04 MB

src_jjm_hindi_rules: 1 pages or sections, 0.00 MB

src_solar_2026_factsheet: 7 pages or sections, 0.03 MB

src_mp_lpg_refill: 2 pages or sections, 0.01 MB

src_r2_pmuy_apply: 5 pages or sections, 0.01 MB

src_r2_solar_eligibility: 1 pages or sections, 0.01 MB

src_r2_jjm_services: 9 pages or sections, 0.04 MB

src_jjm_hindi_rules_9ddb614a2c: 194 pages or sections, 1.44 MB

src_nalsa_legal_aid: 2 pages or sections, 0.03 MB

src_nalsa_victim_compensation: 2 pages or sections, 0.00 MB

src_hp_legal_aid: 2 pages or sections, 0.00 MB

src_nalsa_public_faq: 98 pages or sections, 0.11 MB

src_nalsa_womens_assistance: 10 pages or sections, 0.01 MB

src_rail_concession_pwd: 1 pages or sections, 0.01 MB

src_od_bus_concession: 4 pages or sections, 0.02 MB

src_tn_student_bus_pass: 6 pages or sections, 0.01 MB

src_railway_train_booking: 3 pages or sections, 0.01 MB

src_rail_pwd_2025_report: 4 pages or sections, 0.02 MB

src_southern_rail_forms: 3 pages or sections, 0.01 MB

src_khelo_india: 91 pages or sections, 0.35 MB

src_sportsperson_welfare: 28 pages or sections, 0.11 MB

src_sportsperson_pension: 1 pages or sections, 0.01 MB

src_or_artist_pension: 10 pages or sections, 0.04 MB

src_sports_welfare_assistance: 8 pages or sections, 0.01 MB

src_khelo_india_guidelines_index: 6 pages or sections, 0.01 MB

src_pmgdisha: 1 pages or sections, 0.01 MB

src_digilocker: 97 pages or sections, 0.09 MB

src_common_service_centres: 2 pages or sections, 0.02 MB

src_rj_senior_pilgrimage: 3 pages or sections, 0.01 MB

src_or_bntyy_revised: 11 pages or sections, 0.04 MB

src_or_yatra_portal: 1 pages or sections, 0.00 MB

src_tourism_report_hsrt: 6 pages or sections, 0.05 MB

493 sources, 7387 chunks, 330.40 MB unpacked. Validation: coverage gaps remain.
```

</details>

### `npx vitest run tests/knowledge.eval.test.ts`

<details>
<summary>Command output</summary>

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:

  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:1:1). Use a `.mjs` extension or set `"type": "module"` in the closest package.json

Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.



 RUN  v4.1.12 D:/scalarXwishperflow





 Test Files  1 passed (1)

      Tests  3 passed (3)

   Start at  01:27:58

   Duration  8.36s (transform 169ms, setup 0ms, import 248ms, tests 7.85s, environment 0ms)
```

</details>

### `npx vitest run`

<details>
<summary>Command output</summary>

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:

  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:1:1). Use a `.mjs` extension or set `"type": "module"` in the closest package.json

Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.



 RUN  v4.1.12 D:/scalarXwishperflow





 Test Files  22 passed | 1 skipped (23)

      Tests  164 passed | 15 skipped (179)

   Start at  01:28:08

   Duration  14.09s (transform 1.79s, setup 0ms, import 18.99s, tests 36.54s, environment 7ms)
```

</details>
