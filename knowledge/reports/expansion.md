# Welfare corpus expansion

Only cleared excerpts are retained for new sources. Each receipt records the URL, publisher and SHA-256 of the original response.

## Existing corpus comparison

| Output | Stable IDs before | After | Removed | Added | Legacy value changes |
| --- | ---: | ---: | ---: | ---: | ---: |
| sources.jsonl | 228 | 228 | 0 | 0 | 0 |
| schemes.jsonl | 35 | 35 | 0 | 0 | 0 |
| chunks.jsonl | 4712 | 4712 | 0 | 0 | 0 |
| terms.jsonl | 906 | 906 | 0 | 0 | 0 |

Jurisdiction values are normalized to central or state. The state code preserves the regional distinction.

## Sector coverage

| Sector | Candidate sources | Retained | Failed | Schemes | Passages | Languages | Draft language review |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| disability | 203 | 145 | 58 | 19 | 3178 | en 2,620, hi 538, or 20 | 0 localized explainers |
| agriculture | 131 | 83 | 48 | 16 | 1534 | en 1,321, hi 193, or 20 | 0 localized explainers |
| social_welfare | 137 | 95 | 42 | 21 | 341 | en 249, hi 64, or 28 | 8 localized explainers |
| health | 67 | 48 | 19 | 10 | 148 | en 56, hi 63, or 29 | 2 localized explainers |
| food_security | 84 | 74 | 10 | 7 | 287 | en 210, hi 23, or 54 | 2 localized explainers |
| housing | 51 | 39 | 12 | 4 | 505 | en 414, hi 78, or 13 | 2 localized explainers |
| labour | 52 | 46 | 6 | 13 | 243 | en 170, hi 54, or 19 | 4 localized explainers |
| banking_insurance | 37 | 30 | 7 | 5 | 102 | en 41, hi 38, or 23 | 2 localized explainers |
| women_child | 70 | 59 | 11 | 10 | 251 | en 115, hi 78, or 58 | 12 localized explainers |
| education | 68 | 41 | 27 | 11 | 134 | en 103, hi 25, or 6 | 10 localized explainers |
| skills_employment | 46 | 41 | 5 | 7 | 254 | en 146, hi 75, or 33 | 12 localized explainers |
| business | 52 | 43 | 9 | 11 | 184 | en 127, hi 44, or 13 | 10 localized explainers |
| utility_sanitation | 51 | 48 | 3 | 5 | 574 | en 195, hi 342, or 37 | 6 localized explainers |
| public_safety_justice | 16 | 11 | 5 | 5 | 146 | en 124, hi 13, or 9 | 6 localized explainers |
| transport | 8 | 6 | 2 | 4 | 29 | en 22, hi 4, or 3 | 6 localized explainers |
| sports_culture | 11 | 9 | 2 | 4 | 179 | en 169, hi 6, or 4 | 8 localized explainers |
| science_it | 9 | 6 | 3 | 4 | 105 | en 96, hi 5, or 4 | 6 localized explainers |
| tourism | 11 | 5 | 6 | 4 | 41 | en 39, hi 1, or 1 | 2 localized explainers |

## State and union territory coverage

| Region | Official sources | Schemes | Wave 1 schemes | Passages |
| --- | ---: | ---: | ---: | ---: |
| Central (IN) | 576 | 101 | 30 | 7425 |
| Odisha (IN-OR) | 93 | 23 | 9 | 456 |
| Uttar Pradesh (IN-UP) | 13 | 5 | 3 | 35 |
| Bihar (IN-BR) | 10 | 6 | 3 | 13 |
| Madhya Pradesh (IN-MP) | 20 | 9 | 7 | 24 |
| Rajasthan (IN-RJ) | 14 | 6 | 4 | 50 |
| Jharkhand (IN-JH) | 13 | 3 | 2 | 21 |
| Chhattisgarh (IN-CT) | 14 | 5 | 2 | 22 |
| Andaman and Nicobar Islands (IN-AN) | 1 | 0 | 0 | 3 |
| Andhra Pradesh (IN-AP) | 1 | 0 | 0 | 3 |
| Arunachal Pradesh (IN-AR) | 2 | 0 | 0 | 3 |
| Assam (IN-AS) | 1 | 0 | 0 | 4 |
| Chandigarh (IN-CH) | 2 | 0 | 0 | 3 |
| Dadra and Nagar Haveli and Daman and Diu (IN-DH) | 3 | 0 | 0 | 3 |
| Delhi (IN-DL) | 2 | 0 | 0 | 2 |
| Goa (IN-GA) | 6 | 0 | 0 | 16 |
| Gujarat (IN-GJ) | 1 | 0 | 0 | 2 |
| Haryana (IN-HR) | 3 | 0 | 0 | 4 |
| Himachal Pradesh (IN-HP) | 5 | 1 | 0 | 11 |
| Jammu and Kashmir (IN-JK) | 3 | 0 | 0 | 11 |
| Karnataka (IN-KA) | 2 | 0 | 0 | 1 |
| Kerala (IN-KL) | 2 | 0 | 0 | 3 |
| Ladakh (IN-LA) | 2 | 0 | 0 | 2 |
| Lakshadweep (IN-LD) | 1 | 0 | 0 | 4 |
| Maharashtra (IN-MH) | 4 | 0 | 0 | 13 |
| Manipur (IN-MN) | 3 | 0 | 0 | 6 |
| Meghalaya (IN-ML) | 2 | 0 | 0 | 5 |
| Mizoram (IN-MZ) | 1 | 0 | 0 | 5 |
| Nagaland (IN-NL) | 2 | 0 | 0 | 6 |
| Puducherry (IN-PY) | 3 | 0 | 0 | 13 |
| Punjab (IN-PB) | 2 | 0 | 0 | 5 |
| Sikkim (IN-SK) | 2 | 0 | 0 | 8 |
| Tamil Nadu (IN-TN) | 5 | 1 | 0 | 14 |
| Telangana (IN-TG) | 3 | 0 | 0 | 0 |
| Tripura (IN-TR) | 3 | 0 | 0 | 13 |
| Uttarakhand (IN-UK) | 6 | 0 | 0 | 23 |
| West Bengal (IN-WB) | 3 | 0 | 0 | 3 |

Wave 1 targets are 25 central schemes and 10 per launch and priority state. The table counts jurisdiction-specific schemes with retained evidence. A state with a directory alone can have zero scheme passages.

## Retrieval checks

Counts include all questions declared in scope. A missing expected source counts as a miss.

| Sector | English | Hindi | Hinglish | Odia |
| --- | ---: | ---: | ---: | ---: |
| disability | 16/27 | 6/27 | 16/27 | 16/27 |
| agriculture | 20/32 | 12/32 | 17/32 | 14/32 |
| social_welfare | 9/9 | 8/9 | 9/9 | 8/9 |
| health | 9/9 | 9/9 | 9/9 | 9/9 |
| food_security | 8/9 | 5/9 | 9/9 | 8/9 |
| housing | 9/9 | 5/9 | 8/9 | 5/9 |
| labour | 9/9 | 3/9 | 9/9 | 7/9 |
| banking_insurance | 9/9 | 7/9 | 9/9 | 9/9 |
| women_child | 9/9 | 7/9 | 8/9 | 8/9 |
| education | 9/9 | 9/9 | 9/9 | 9/9 |
| skills_employment | 8/9 | 7/9 | 9/9 | 8/9 |
| business | 9/9 | 8/9 | 9/9 | 8/9 |
| utility_sanitation | 8/9 | 7/9 | 9/9 | 7/9 |
| public_safety_justice | 8/9 | 9/9 | 9/9 | 9/9 |
| transport | 8/9 | 8/9 | 9/9 | 9/9 |
| sports_culture | 9/9 | 9/9 | 9/9 | 9/9 |
| science_it | 9/9 | 9/9 | 9/9 | 8/9 |
| tourism | 9/9 | 9/9 | 9/9 | 9/9 |

## Gaps and review

- The intake gap list records source URL, outcome and extraction or access reason. [Full source gap list](missing.md)
- Draft Hindi and Odia explainers require review against the cited page. Odia glossary and trigger entries require native-speaker review.
- An unverified catalog status indicates that current availability has yet to be confirmed. Null summaries, offices, documents and eligibility rules identify where publishable evidence or localization is incomplete.
- District directories and publisher indexes establish scope for discovery. District publications can describe central schemes or local implementation details. Check the original jurisdiction and date before treating them as state eligibility rules.

## Scheme card fields

| Sector | Schemes | eligibility | documents | where_to_apply | portal | helpline | department | benefit_summary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| social_welfare | 21 | 81% | 67% | 81% | 95% | 33% | 76% | 76% |
| All expanded sectors | 125 | 78% | 73% | 81% | 86% | 45% | 44% | 67% |
| health | 10 | 100% | 60% | 70% | 100% | 50% | 10% | 80% |
| food_security | 7 | 71% | 71% | 86% | 86% | 71% | 14% | 71% |
| housing | 4 | 75% | 75% | 75% | 100% | 50% | 75% | 100% |
| labour | 13 | 85% | 85% | 92% | 92% | 54% | 54% | 62% |
| banking_insurance | 5 | 80% | 100% | 100% | 100% | 0% | 40% | 40% |
| women_child | 10 | 90% | 80% | 80% | 70% | 100% | 50% | 70% |
| education | 11 | 73% | 73% | 64% | 91% | 64% | 64% | 55% |
| skills_employment | 7 | 71% | 71% | 100% | 86% | 14% | 29% | 43% |
| business | 11 | 91% | 55% | 73% | 73% | 55% | 36% | 64% |
| utility_sanitation | 5 | 100% | 60% | 80% | 100% | 40% | 20% | 100% |
| public_safety_justice | 5 | 60% | 60% | 100% | 100% | 60% | 40% | 100% |
| transport | 4 | 50% | 100% | 75% | 75% | 0% | 0% | 0% |
| sports_culture | 4 | 75% | 100% | 100% | 75% | 0% | 50% | 75% |
| science_it | 4 | 25% | 75% | 75% | 50% | 0% | 25% | 75% |
| tourism | 4 | 50% | 75% | 50% | 50% | 25% | 25% | 50% |

- `nsap_old_age` · A number explicitly published for this scheme still needs verification.

- `nsap_widow` · A number explicitly published for this scheme still needs verification.

- `nsap_family` · A number explicitly published for this scheme still needs verification.

- `smile` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification.

- `pm_ajay` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_mbp_pension` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_sweekruti` · A number explicitly published for this scheme still needs verification.

- `or_abadana` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `br_old_age_pension` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `rj_old_age_pension` · An applicable eligibility clause still needs a pinned source quote. A scheme home or application URL still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `mp_social_security_pension` · A number explicitly published for this scheme still needs verification.

- `br_laxmibai_pension` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `jh_sarvajan_pension` · An applicable eligibility clause still needs a pinned source quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `up_old_age_pension` · An official applicant checklist still needs a pinned quote. A short multilingual summary still needs a source citation.

- `up_widow_pension` · A short multilingual summary still needs a source citation.

- `mp_sc_relief` · A number explicitly published for this scheme still needs verification.

- `mp_unmarried_pension` · A number explicitly published for this scheme still needs verification.

- `br_family_benefit` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pmjay_vay_vandana` · The responsible department still needs a source citation.

- `jsy` · The responsible department still needs a source citation.

- `jssk` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmsma` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `nikshay_poshan` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `rbsk` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_gjay` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation.

- `or_niramaya_medicines` · The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `rj_maa_arogya` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote.

- `ct_slum_health` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation.

- `nfsa` · An applicable eligibility clause still needs a pinned source quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmgkay` · The public application channel still needs a pinned quote. The responsible department still needs a source citation.

- `onorc` · The responsible department still needs a source citation.

- `aay` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_sfss` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_aahaar_overview` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `rj_annapurna_rasoi` · An official applicant checklist still needs a pinned quote. The responsible department still needs a source citation.

- `pmay_u` · A number explicitly published for this scheme still needs verification.

- `pm_janman_housing` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `jh_abua_awas` · An applicable eligibility clause still needs a pinned source quote. The responsible department still needs a source citation.

- `pm_sym` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `bocw` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `bonded_labour_rehab` · A number explicitly published for this scheme still needs verification.

- `esic_abvky` · The responsible department still needs a source citation.

- `or_construction_welfare` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_worker_death_funeral` · A scheme home or application URL still needs verification. A short multilingual summary still needs a source citation.

- `up_migrant_support` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `mp_worker_tools` · A number explicitly published for this scheme still needs verification.

- `mp_worker_death` · A number explicitly published for this scheme still needs verification.

- `mp_worker_cycle` · A number explicitly published for this scheme still needs verification.

- `mp_labour_exgratia` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `rj_vishwakarma_pension` · The responsible department still needs a source citation.

- `pmjdy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pmjjby` · A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `pmsby` · A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `apy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `dbt` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmmvy` · The responsible department still needs a source citation.

- `one_stop_centre` · An official applicant checklist still needs a pinned quote.

- `mission_vatsalya` · A short multilingual summary still needs a source citation.

- `poshan_2` · A scheme home or application URL still needs verification.

- `sukanya_samriddhi` · A scheme home or application URL still needs verification. The responsible department still needs a source citation.

- `or_subhadra` · The public application channel still needs a pinned quote. The responsible department still needs a source citation.

- `or_mamata_pmmvy` · A short multilingual summary still needs a source citation.

- `rj_palanhar` · A scheme home or application URL still needs verification. The responsible department still needs a source citation.

- `ct_kanya_marriage` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `nsp` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `sc_post_matric` · The public application channel still needs a pinned quote.

- `pm_poshan` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pm_usp_csss` · An applicable eligibility clause still needs a pinned source quote.

- `nmms` · A short multilingual summary still needs a source citation.

- `or_state_scholarships` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_laptop_dbt` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `jh_guruji_credit_card` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `br_student_credit_card` · A number explicitly published for this scheme still needs verification.

- `vb_g_ram_g` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `mgnrega` · An applicable eligibility clause still needs a pinned source quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmkvy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ddu_gky` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ncs` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `naps` · A number explicitly published for this scheme still needs verification.

- `br_self_help_allowance` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pm_svanidhi` · The responsible department still needs a source citation.

- `pmegp` · A number explicitly published for this scheme still needs verification.

- `mudra` · A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `stand_up_india` · An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pm_vishwakarma` · The responsible department still needs a source citation.

- `or_mission_shakti_loan` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `up_cm_yuva` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `up_yuva_swarojgar` · The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ct_saksham_suraksha` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ct_pauni_pasari` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `br_mahila_rojgar` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `pmuy` · The responsible department still needs a source citation.

- `pm_surya_ghar` · The responsible department still needs a source citation.

- `sbm_g` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `jal_jeevan_mission` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `mp_lpg_refill` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `nalsa_legal_aid` · The responsible department still needs a source citation.

- `nalsa_victim_compensation` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `tele_law` · An official applicant checklist still needs a pinned quote.

- `nyaya_bandhu` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `hp_legal_aid` · An applicable eligibility clause still needs a pinned source quote. The responsible department still needs a source citation.

- `rail_concession_pwd` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `rail_concession_forms` · An applicable eligibility clause still needs a pinned source quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `od_bus_concession` · A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `tn_student_bus_pass` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `khelo_india` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `sportsperson_welfare` · A number explicitly published for this scheme still needs verification.

- `sportsperson_pension` · A number explicitly published for this scheme still needs verification.

- `or_artist_pension` · An applicable eligibility clause still needs a pinned source quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmgdisha` · An applicable eligibility clause still needs a pinned source quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `digilocker` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `common_service_centres` · An applicable eligibility clause still needs a pinned source quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `nad` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `or_senior_pilgrimage` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `mp_senior_pilgrimage` · A number explicitly published for this scheme still needs verification.

- `rj_senior_pilgrimage` · An applicable eligibility clause still needs a pinned source quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `hsrt` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

## Needs app/platform change

- Wire domain, state, district and scheme filters into retrieval using the local catalog index and shards.
- Import audience, minor_likely, life events, applicable states and language availability into the serving schemas. Route child and scholarship journeys as required by the application safeguards.
- Extend the existing typed cloud import schemas for state routing and draft review flags. Confirm the platform can preserve excerpt receipts and activate stores for registered sectors.
- The existing Node gate excludes non-English OCR and the application owns domain routing. Review repaired passages before enabling them in serving.
- Expanded scheme cards can carry document objects and prose-only eligibility evidence. Legacy document IDs and structured rule records remain available with their current types.
- Cloud publication is a separate handoff.
