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
| social_welfare | 66 | 40 | 26 | 8 | 189 | en 180, hi 3, or 6 | 6 localized explainers |
| health | 16 | 7 | 9 | 7 | 48 | en 46, hi 1, or 1 | 2 localized explainers |
| food_security | 44 | 39 | 5 | 4 | 163 | en 156, hi 6, or 1 | 2 localized explainers |
| housing | 16 | 11 | 5 | 3 | 519 | en 513, hi 5, or 1 | 2 localized explainers |
| labour | 12 | 10 | 2 | 6 | 90 | en 83, hi 3, or 4 | 4 localized explainers |
| banking_insurance | 11 | 8 | 3 | 5 | 31 | en 29, hi 1, or 1 | 2 localized explainers |
| women_child | 13 | 8 | 5 | 7 | 104 | en 96, hi 4, or 4 | 8 localized explainers |
| education | 25 | 11 | 14 | 3 | 43 | en 41, hi 1, or 1 | 2 localized explainers |
| skills_employment | 9 | 7 | 2 | 5 | 132 | en 122, hi 5, or 5 | 10 localized explainers |
| business | 8 | 5 | 3 | 4 | 83 | en 75, hi 4, or 4 | 8 localized explainers |
| utility_sanitation | 8 | 8 | 0 | 4 | 385 | en 120, hi 262, or 3 | 6 localized explainers |

## State and union territory coverage

| Region | Official sources | Schemes | Wave 1 schemes | Passages |
| --- | ---: | ---: | ---: | ---: |
| Central (IN) | 278 | 78 | 28 | 6170 |
| Odisha (IN-OR) | 36 | 13 | 5 | 181 |
| Uttar Pradesh (IN-UP) | 3 | 0 | 0 | 11 |
| Bihar (IN-BR) | 3 | 0 | 0 | 3 |
| Madhya Pradesh (IN-MP) | 4 | 0 | 0 | 3 |
| Rajasthan (IN-RJ) | 1 | 0 | 0 | 3 |
| Jharkhand (IN-JH) | 2 | 0 | 0 | 2 |
| Chhattisgarh (IN-CT) | 3 | 0 | 0 | 3 |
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
| Himachal Pradesh (IN-HP) | 2 | 0 | 0 | 3 |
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
| Tamil Nadu (IN-TN) | 2 | 0 | 0 | 2 |
| Telangana (IN-TG) | 2 | 0 | 0 | 0 |
| Tripura (IN-TR) | 2 | 0 | 0 | 6 |
| Uttarakhand (IN-UK) | 2 | 0 | 0 | 4 |
| West Bengal (IN-WB) | 2 | 0 | 0 | 1 |

Wave 1 targets are 25 central schemes and 10 per launch and priority state. The table counts jurisdiction-specific schemes with retained evidence. A state with a directory alone can have zero scheme passages.

## Retrieval checks

Counts include all questions declared in scope. A missing expected source counts as a miss.

| Sector | English | Hindi | Hinglish | Odia |
| --- | ---: | ---: | ---: | ---: |
| disability | 16/27 | 6/27 | 16/27 | 16/27 |
| agriculture | 20/32 | 12/32 | 17/32 | 14/32 |
| social_welfare | 12/20 | 12/20 | 12/20 | 12/20 |
| health | 14/16 | 14/16 | 14/16 | 14/16 |
| food_security | 9/11 | 9/11 | 9/11 | 8/11 |
| housing | 7/11 | 7/11 | 7/11 | 7/11 |
| labour | 12/14 | 12/14 | 12/14 | 12/14 |
| banking_insurance | 11/11 | 11/11 | 11/11 | 11/11 |
| women_child | 10/16 | 10/16 | 10/16 | 10/16 |
| education | 6/18 | 6/18 | 6/18 | 5/18 |
| skills_employment | 10/12 | 10/12 | 10/12 | 10/12 |
| business | 8/12 | 8/12 | 8/12 | 8/12 |
| utility_sanitation | 9/11 | 9/11 | 9/11 | 9/11 |

## Gaps and review

- The intake gap list records source URL, outcome and extraction or access reason. [Full source gap list](missing.md)
- Draft Hindi and Odia explainers require review against the cited page. Odia glossary and trigger entries require native-speaker review.
- An unverified catalog status indicates that current availability has yet to be confirmed. Null summaries, offices, documents and eligibility rules identify where publishable evidence or localization is incomplete.
- District directories and publisher indexes establish scope for discovery. District publications can describe central schemes or local implementation details. Check the original jurisdiction and date before treating them as state eligibility rules.

## Needs app/platform change

- Wire domain, state, district and scheme filters into retrieval using the local catalog index and shards.
- Import audience, minor_likely, life events, applicable states and language availability into the serving schemas. Route child and scholarship journeys as required by the application safeguards.
- Extend the existing typed cloud import schemas for state routing and draft review flags. Confirm the platform can preserve excerpt receipts and activate stores for registered sectors.
- The existing Node gate excludes non-English OCR and the application owns domain routing. Review repaired passages before enabling them in serving.
- Cloud publication is a separate handoff.
