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
| social_welfare | 112 | 70 | 42 | 14 | 302 | en 235, hi 53, or 14 | 8 localized explainers |
| health | 50 | 31 | 19 | 10 | 123 | en 50, hi 53, or 20 | 2 localized explainers |
| food_security | 75 | 65 | 10 | 7 | 268 | en 206, hi 21, or 41 | 2 localized explainers |
| housing | 37 | 25 | 12 | 4 | 450 | en 384, hi 56, or 10 | 2 localized explainers |
| labour | 38 | 31 | 7 | 11 | 193 | en 143, hi 32, or 18 | 4 localized explainers |
| banking_insurance | 33 | 26 | 7 | 5 | 94 | en 40, hi 35, or 19 | 2 localized explainers |
| women_child | 43 | 31 | 12 | 9 | 190 | en 109, hi 42, or 39 | 12 localized explainers |
| education | 55 | 28 | 27 | 10 | 116 | en 89, hi 21, or 6 | 10 localized explainers |
| skills_employment | 34 | 29 | 5 | 6 | 216 | en 132, hi 55, or 29 | 12 localized explainers |
| business | 36 | 27 | 9 | 9 | 153 | en 109, hi 34, or 10 | 10 localized explainers |
| utility_sanitation | 29 | 27 | 2 | 5 | 461 | en 139, hi 297, or 25 | 6 localized explainers |
| public_safety_justice | 12 | 7 | 5 | 3 | 117 | en 109, hi 5, or 3 | 6 localized explainers |
| transport | 8 | 6 | 2 | 4 | 29 | en 22, hi 4, or 3 | 6 localized explainers |
| sports_culture | 8 | 6 | 2 | 4 | 173 | en 165, hi 4, or 4 | 8 localized explainers |
| science_it | 6 | 3 | 3 | 3 | 97 | en 91, hi 3, or 3 | 6 localized explainers |
| tourism | 10 | 4 | 6 | 3 | 39 | en 37, hi 1, or 1 | 2 localized explainers |

## State and union territory coverage

| Region | Official sources | Schemes | Wave 1 schemes | Passages |
| --- | ---: | ---: | ---: | ---: |
| Central (IN) | 465 | 97 | 29 | 7034 |
| Odisha (IN-OR) | 73 | 22 | 9 | 422 |
| Uttar Pradesh (IN-UP) | 7 | 3 | 1 | 25 |
| Bihar (IN-BR) | 3 | 0 | 0 | 3 |
| Madhya Pradesh (IN-MP) | 16 | 8 | 7 | 20 |
| Rajasthan (IN-RJ) | 6 | 3 | 2 | 50 |
| Jharkhand (IN-JH) | 6 | 3 | 2 | 16 |
| Chhattisgarh (IN-CT) | 10 | 4 | 1 | 14 |
| Andaman and Nicobar Islands (IN-AN) | 1 | 0 | 0 | 3 |
| Andhra Pradesh (IN-AP) | 1 | 0 | 0 | 3 |
| Arunachal Pradesh (IN-AR) | 2 | 0 | 0 | 3 |
| Assam (IN-AS) | 1 | 0 | 0 | 4 |
| Chandigarh (IN-CH) | 2 | 0 | 0 | 3 |
| Dadra and Nagar Haveli and Daman and Diu (IN-DH) | 2 | 0 | 0 | 2 |
| Delhi (IN-DL) | 2 | 0 | 0 | 2 |
| Goa (IN-GA) | 3 | 0 | 0 | 14 |
| Gujarat (IN-GJ) | 1 | 0 | 0 | 2 |
| Haryana (IN-HR) | 3 | 0 | 0 | 4 |
| Himachal Pradesh (IN-HP) | 4 | 1 | 0 | 9 |
| Jammu and Kashmir (IN-JK) | 2 | 0 | 0 | 7 |
| Karnataka (IN-KA) | 2 | 0 | 0 | 1 |
| Kerala (IN-KL) | 2 | 0 | 0 | 3 |
| Ladakh (IN-LA) | 2 | 0 | 0 | 2 |
| Lakshadweep (IN-LD) | 1 | 0 | 0 | 4 |
| Maharashtra (IN-MH) | 3 | 0 | 0 | 11 |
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
| Uttarakhand (IN-UK) | 3 | 0 | 0 | 9 |
| West Bengal (IN-WB) | 2 | 0 | 0 | 1 |

Wave 1 targets are 25 central schemes and 10 per launch and priority state. The table counts jurisdiction-specific schemes with retained evidence. A state with a directory alone can have zero scheme passages.

## Retrieval checks

Counts include all questions declared in scope. A missing expected source counts as a miss.

| Sector | English | Hindi | Hinglish | Odia |
| --- | ---: | ---: | ---: | ---: |
| disability | 16/27 | 6/27 | 16/27 | 16/27 |
| agriculture | 20/32 | 12/32 | 17/32 | 14/32 |
| social_welfare | 9/9 | 8/9 | 8/9 | 8/9 |
| health | 9/9 | 9/9 | 9/9 | 9/9 |
| food_security | 9/9 | 6/9 | 9/9 | 8/9 |
| housing | 9/9 | 5/9 | 8/9 | 6/9 |
| labour | 9/9 | 4/9 | 9/9 | 7/9 |
| banking_insurance | 9/9 | 8/9 | 9/9 | 9/9 |
| women_child | 9/9 | 9/9 | 8/9 | 8/9 |
| education | 9/9 | 9/9 | 9/9 | 9/9 |
| skills_employment | 9/9 | 8/9 | 9/9 | 8/9 |
| business | 9/9 | 8/9 | 9/9 | 8/9 |
| utility_sanitation | 8/9 | 9/9 | 9/9 | 8/9 |
| public_safety_justice | 9/9 | 9/9 | 9/9 | 8/9 |
| transport | 8/9 | 8/9 | 9/9 | 9/9 |
| sports_culture | 9/9 | 9/9 | 9/9 | 9/9 |
| science_it | 9/9 | 9/9 | 8/9 | 8/9 |
| tourism | 8/9 | 8/9 | 8/9 | 9/9 |

## Gaps and review

- The intake gap list records source URL, outcome and extraction or access reason. [Full source gap list](missing.md)
- Draft Hindi and Odia explainers require review against the cited page. Odia glossary and trigger entries require native-speaker review.
- An unverified catalog status indicates that current availability has yet to be confirmed. Null summaries, offices, documents and eligibility rules identify where publishable evidence or localization is incomplete.
- District directories and publisher indexes establish scope for discovery. District publications can describe central schemes or local implementation details. Check the original jurisdiction and date before treating them as state eligibility rules.

## Scheme card fields

| Sector | Schemes | eligibility | documents | where_to_apply | portal | helpline | department | benefit_summary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| social_welfare | 14 | 64% | 29% | 57% | 71% | 7% | 50% | 57% |
| All expanded sectors | 107 | 62% | 33% | 58% | 77% | 13% | 29% | 53% |
| health | 10 | 80% | 30% | 60% | 100% | 30% | 10% | 70% |
| food_security | 7 | 57% | 29% | 57% | 86% | 0% | 0% | 57% |
| housing | 4 | 50% | 50% | 75% | 100% | 0% | 50% | 75% |
| labour | 11 | 73% | 55% | 82% | 82% | 18% | 45% | 55% |
| banking_insurance | 5 | 80% | 80% | 80% | 100% | 0% | 40% | 40% |
| women_child | 9 | 89% | 44% | 56% | 78% | 44% | 44% | 67% |
| education | 10 | 60% | 0% | 20% | 70% | 0% | 60% | 50% |
| skills_employment | 6 | 67% | 17% | 83% | 83% | 17% | 17% | 33% |
| business | 9 | 56% | 44% | 56% | 78% | 11% | 22% | 44% |
| utility_sanitation | 5 | 60% | 20% | 60% | 80% | 0% | 20% | 80% |
| public_safety_justice | 3 | 33% | 33% | 67% | 100% | 67% | 0% | 100% |
| transport | 4 | 50% | 50% | 50% | 75% | 0% | 0% | 0% |
| sports_culture | 4 | 0% | 0% | 25% | 0% | 0% | 0% | 0% |
| science_it | 3 | 33% | 0% | 67% | 33% | 0% | 0% | 67% |
| tourism | 3 | 33% | 33% | 33% | 33% | 0% | 0% | 33% |

- `nsap_old_age` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `nsap_widow` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `nsap_family` · A number explicitly published for this scheme still needs verification.

- `avyay` · An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. The responsible department still needs a source citation.

- `smile` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `pm_ajay` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_mbp_pension` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_sweekruti` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_abadana` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `rj_old_age_pension` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `mp_social_security_pension` · A number explicitly published for this scheme still needs verification.

- `jh_sarvajan_pension` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `mp_sc_relief` · A number explicitly published for this scheme still needs verification.

- `mp_unmarried_pension` · A number explicitly published for this scheme still needs verification.

- `pmjay_vay_vandana` · The responsible department still needs a source citation.

- `jsy` · An official applicant checklist still needs a pinned quote. The responsible department still needs a source citation.

- `jssk` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmsma` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `nikshay_poshan` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `rbsk` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_gjay` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_niramaya_medicines` · The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `ct_slum_health` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `nfsa` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmgkay` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `onorc` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `aay` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_sfss` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_aahaar_overview` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `rj_annapurna_rasoi` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pmay_g` · A number explicitly published for this scheme still needs verification.

- `pmay_u` · A number explicitly published for this scheme still needs verification.

- `pm_janman_housing` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `jh_abua_awas` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pm_sym` · A scheme home or application URL still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `bocw` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `esic_abvky` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_construction_welfare` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_worker_death_funeral` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `up_migrant_support` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `mp_worker_tools` · A number explicitly published for this scheme still needs verification.

- `mp_worker_death` · A number explicitly published for this scheme still needs verification.

- `mp_worker_cycle` · A number explicitly published for this scheme still needs verification.

- `mp_labour_exgratia` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `pmjdy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pmjjby` · A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `pmsby` · A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `apy` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `dbt` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmmvy` · The responsible department still needs a source citation.

- `mission_shakti` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote.

- `one_stop_centre` · An official applicant checklist still needs a pinned quote.

- `mission_vatsalya` · An official applicant checklist still needs a pinned quote. A short multilingual summary still needs a source citation.

- `poshan_2` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `sukanya_samriddhi` · A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_subhadra` · The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_mamata_pmmvy` · A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `ct_kanya_marriage` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `nsp` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pm_yasasvi` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `sc_pre_matric` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `sc_post_matric` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pm_poshan` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pm_usp_csss` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `nmms` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. A short multilingual summary still needs a source citation.

- `or_state_scholarships` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_laptop_dbt` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `jh_guruji_credit_card` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `vb_g_ram_g` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `mgnrega` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmkvy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ddu_gky` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ncs` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `naps` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `pm_svanidhi` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pmegp` · A number explicitly published for this scheme still needs verification.

- `mudra` · An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification.

- `stand_up_india` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pm_vishwakarma` · The responsible department still needs a source citation.

- `up_cm_yuva` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `up_yuva_swarojgar` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ct_saksham_suraksha` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `ct_pauni_pasari` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmuy` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `pm_surya_ghar` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `sbm_g` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `jal_jeevan_mission` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `mp_lpg_refill` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification.

- `nalsa_legal_aid` · The responsible department still needs a source citation.

- `nalsa_victim_compensation` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `hp_legal_aid` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The responsible department still needs a source citation.

- `rail_concession_pwd` · An applicable eligibility clause still needs a pinned source quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `rail_concession_forms` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `od_bus_concession` · An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `tn_student_bus_pass` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `khelo_india` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `sportsperson_welfare` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `sportsperson_pension` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `or_artist_pension` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `pmgdisha` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `digilocker` · An official applicant checklist still needs a pinned quote. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `common_service_centres` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `or_senior_pilgrimage` · A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation.

- `rj_senior_pilgrimage` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

- `hsrt` · An applicable eligibility clause still needs a pinned source quote. An official applicant checklist still needs a pinned quote. The public application channel still needs a pinned quote. A scheme home or application URL still needs verification. A number explicitly published for this scheme still needs verification. The responsible department still needs a source citation. A short multilingual summary still needs a source citation.

## Needs app/platform change

- Wire domain, state, district and scheme filters into retrieval using the local catalog index and shards.
- Import audience, minor_likely, life events, applicable states and language availability into the serving schemas. Route child and scholarship journeys as required by the application safeguards.
- Extend the existing typed cloud import schemas for state routing and draft review flags. Confirm the platform can preserve excerpt receipts and activate stores for registered sectors.
- The existing Node gate excludes non-English OCR and the application owns domain routing. Review repaired passages before enabling them in serving.
- Expanded scheme cards can carry document objects and prose-only eligibility evidence. Legacy document IDs and structured rule records remain available with their current types.
- Cloud publication is a separate handoff.
