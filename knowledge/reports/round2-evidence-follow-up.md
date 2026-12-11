# Round 2 evidence and language coverage

11 December 2026 · local data-expansion branch

This checkpoint continues the [previous Round 2 report](round2-continuation.md). The comparison uses the same 107 welfare scheme IDs and 640 spoken welfare fixtures.

The build contains 691 official sources (+47 since the previous checkpoint), 7,847 indexed passages and 43 expanded scheme cards with unverified status.
State expansion remains gated by card completeness and native-language coverage.

## Scheme cards

| Card field | Prior checkpoint | Current | Target | Fields still needed |
| --- | ---: | ---: | ---: | ---: |
| Who qualifies | 66/107 (61.7%) | 75/107 (70.1%) | 97/107 (90%) | 22 |
| Papers to bring | 35/107 (32.7%) | 45/107 (42.1%) | 97/107 (90%) | 52 |
| Where to apply | 62/107 (57.9%) | 71/107 (66.4%) | 97/107 (90%) | 26 |
| Official portal | 82/107 (76.6%) | 89/107 (83.2%) | 97/107 (90%) | 8 |
| Helpline | 14/107 (13.1%) | 21/107 (19.6%) | 65/107 (60%) | 44 |
| Responsible department | 31/107 (29.0%) | 37/107 (34.6%) | — | — |
| Short summary | 57/107 (53.3%) | 64/107 (59.8%) | — | — |

The validator checks exact source quotes and their URLs. Card evidence includes the current Sweekruti Gazette, the 2026 sportsperson welfare and pension guidelines, and the official Khelo India athlete pathway. The Rajasthan Annapurna Rasoi FAQ explicitly says diners need no documents. That instruction appears in the card’s meal access field.

See the [per-scheme field gaps](expansion.md#scheme-card-fields) and the [source intake report](missing.md) for the missing evidence, blocked hosts and extraction failures.

### Cards by sector

| Sector | Cards | Who qualifies | Papers to bring | Where to apply | Official portal | Helpline | Responsible department | Short summary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All expanded sectors | 107 | 75/107 (70.1%) | 45/107 (42.1%) | 71/107 (66.4%) | 89/107 (83.2%) | 21/107 (19.6%) | 37/107 (34.6%) | 64/107 (59.8%) |
| banking_insurance | 5 | 4/5 (80.0%) | 4/5 (80.0%) | 4/5 (80.0%) | 5/5 (100.0%) | 0/5 (0.0%) | 2/5 (40.0%) | 2/5 (40.0%) |
| business | 9 | 5/9 (55.6%) | 4/9 (44.4%) | 5/9 (55.6%) | 7/9 (77.8%) | 1/9 (11.1%) | 2/9 (22.2%) | 4/9 (44.4%) |
| education | 10 | 6/10 (60.0%) | 4/10 (40.0%) | 4/10 (40.0%) | 9/10 (90.0%) | 1/10 (10.0%) | 6/10 (60.0%) | 5/10 (50.0%) |
| food_security | 7 | 5/7 (71.4%) | 2/7 (28.6%) | 6/7 (85.7%) | 6/7 (85.7%) | 0/7 (0.0%) | 1/7 (14.3%) | 5/7 (71.4%) |
| health | 10 | 8/10 (80.0%) | 3/10 (30.0%) | 6/10 (60.0%) | 10/10 (100.0%) | 3/10 (30.0%) | 1/10 (10.0%) | 7/10 (70.0%) |
| housing | 4 | 3/4 (75.0%) | 2/4 (50.0%) | 3/4 (75.0%) | 4/4 (100.0%) | 0/4 (0.0%) | 3/4 (75.0%) | 4/4 (100.0%) |
| labour | 11 | 9/11 (81.8%) | 8/11 (72.7%) | 10/11 (90.9%) | 10/11 (90.9%) | 4/11 (36.4%) | 6/11 (54.5%) | 6/11 (54.5%) |
| public_safety_justice | 3 | 1/3 (33.3%) | 1/3 (33.3%) | 2/3 (66.7%) | 3/3 (100.0%) | 2/3 (66.7%) | 0/3 (0.0%) | 3/3 (100.0%) |
| science_it | 3 | 1/3 (33.3%) | 0/3 (0.0%) | 2/3 (66.7%) | 1/3 (33.3%) | 0/3 (0.0%) | 0/3 (0.0%) | 2/3 (66.7%) |
| skills_employment | 6 | 4/6 (66.7%) | 1/6 (16.7%) | 5/6 (83.3%) | 5/6 (83.3%) | 1/6 (16.7%) | 1/6 (16.7%) | 2/6 (33.3%) |
| social_welfare | 14 | 11/14 (78.6%) | 5/14 (35.7%) | 9/14 (64.3%) | 11/14 (78.6%) | 1/14 (7.1%) | 8/14 (57.1%) | 10/14 (71.4%) |
| sports_culture | 4 | 3/4 (75.0%) | 3/4 (75.0%) | 4/4 (100.0%) | 3/4 (75.0%) | 0/4 (0.0%) | 2/4 (50.0%) | 3/4 (75.0%) |
| tourism | 3 | 1/3 (33.3%) | 1/3 (33.3%) | 1/3 (33.3%) | 1/3 (33.3%) | 0/3 (0.0%) | 0/3 (0.0%) | 1/3 (33.3%) |
| transport | 4 | 2/4 (50.0%) | 2/4 (50.0%) | 2/4 (50.0%) | 3/4 (75.0%) | 0/4 (0.0%) | 0/4 (0.0%) | 0/4 (0.0%) |
| utility_sanitation | 5 | 4/5 (80.0%) | 1/5 (20.0%) | 3/5 (60.0%) | 4/5 (80.0%) | 1/5 (20.0%) | 1/5 (20.0%) | 4/5 (80.0%) |
| women_child | 9 | 8/9 (88.9%) | 4/9 (44.4%) | 5/9 (55.6%) | 7/9 (77.8%) | 7/9 (77.8%) | 4/9 (44.4%) | 6/9 (66.7%) |

### Scheme status

| Sector | Active | Revised | Historical | Unverified |
| --- | ---: | ---: | ---: | ---: |
| banking_insurance | 5 | 0 | 0 | 0 |
| business | 3 | 1 | 0 | 5 |
| education | 7 | 0 | 0 | 3 |
| food_security | 4 | 0 | 0 | 3 |
| health | 8 | 0 | 0 | 2 |
| housing | 2 | 0 | 0 | 2 |
| labour | 3 | 0 | 0 | 8 |
| public_safety_justice | 1 | 0 | 0 | 2 |
| science_it | 2 | 0 | 1 | 0 |
| skills_employment | 4 | 1 | 0 | 1 |
| social_welfare | 0 | 5 | 0 | 9 |
| sports_culture | 2 | 1 | 0 | 1 |
| tourism | 0 | 0 | 1 | 2 |
| transport | 1 | 0 | 0 | 3 |
| utility_sanitation | 4 | 0 | 0 | 1 |
| women_child | 8 | 0 | 0 | 1 |

## Native-language coverage

Counts exclude the disability and agriculture sectors, draft translations, OCR, and passages that fail the serving quality gate. Repeated article text from layout tables is excluded. Recognized Kruti Dev 010 text is decoded from selected official Hindi PDFs. The older SBM Gramin PDF embeds APS-DV-Prakash glyphs that extracted as broken text. Those pages stay outside the native count. Hindi Ministry of Education and MSME annual report downloads returned HTTP 404 during intake.

| Language | Round 1 native | Previous checkpoint | Current native | Net added since Round 1 | Target | Still needed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| hi | 264 | 618 | 633 | 369 | 600 | 231 |
| or | 5 | 196 | 251 | 246 | 300 | 54 |

## Retrieval

72 of 72 sector and language groups met the 85% floor in the application probe. The lowest score was 87.5%.

| Sector | Language | Previous checkpoint source-or-scheme@5 | Current source-or-scheme@5 | Current source@5 | Expected source reachable |
| --- | ---: | ---: | ---: | ---: | ---: |
| agriculture | en | 31/32 (96.9%) | 31/32 (96.9%) | 26/32 (81.2%) | 32/32 |
| agriculture | hi | 32/32 (100.0%) | 32/32 (100.0%) | 26/32 (81.2%) | 32/32 |
| agriculture | hinglish | 29/32 (90.6%) | 29/32 (90.6%) | 23/32 (71.9%) | 32/32 |
| agriculture | or | 31/32 (96.9%) | 31/32 (96.9%) | 22/32 (68.8%) | 32/32 |
| banking_insurance | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| banking_insurance | hi | 8/9 (88.9%) | 8/9 (88.9%) | 4/9 (44.4%) | 9/9 |
| banking_insurance | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| banking_insurance | or | 9/9 (100.0%) | 9/9 (100.0%) | 5/9 (55.6%) | 9/9 |
| business | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| business | hi | 9/9 (100.0%) | 9/9 (100.0%) | 6/9 (66.7%) | 9/9 |
| business | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| business | or | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| disability | en | 25/26 (96.2%) | 25/26 (96.2%) | 20/26 (76.9%) | 26/26 |
| disability | hi | 23/26 (88.5%) | 23/26 (88.5%) | 9/26 (34.6%) | 26/26 |
| disability | hinglish | 25/26 (96.2%) | 25/26 (96.2%) | 19/26 (73.1%) | 26/26 |
| disability | or | 25/26 (96.2%) | 25/26 (96.2%) | 15/26 (57.7%) | 26/26 |
| education | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| education | hi | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| education | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| education | or | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| food_security | en | 9/9 (100.0%) | 9/9 (100.0%) | 7/9 (77.8%) | 9/9 |
| food_security | hi | 8/9 (88.9%) | 8/9 (88.9%) | 4/9 (44.4%) | 9/9 |
| food_security | hinglish | 8/9 (88.9%) | 8/9 (88.9%) | 6/9 (66.7%) | 9/9 |
| food_security | or | 9/9 (100.0%) | 8/9 (88.9%) | 5/9 (55.6%) | 9/9 |
| health | en | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| health | hi | 9/9 (100.0%) | 9/9 (100.0%) | 7/9 (77.8%) | 9/9 |
| health | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| health | or | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| housing | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| housing | hi | 8/9 (88.9%) | 9/9 (100.0%) | 5/9 (55.6%) | 9/9 |
| housing | hinglish | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| housing | or | 8/8 (100.0%) | 7/8 (87.5%) | 4/8 (50.0%) | 8/8 |
| labour | en | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| labour | hi | 8/9 (88.9%) | 8/9 (88.9%) | 5/9 (55.6%) | 9/9 |
| labour | hinglish | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| labour | or | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| public_safety_justice | en | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| public_safety_justice | hi | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| public_safety_justice | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| public_safety_justice | or | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| science_it | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| science_it | hi | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| science_it | hinglish | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| science_it | or | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| skills_employment | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| skills_employment | hi | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| skills_employment | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| skills_employment | or | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| social_welfare | en | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| social_welfare | hi | 9/9 (100.0%) | 9/9 (100.0%) | 7/9 (77.8%) | 9/9 |
| social_welfare | hinglish | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| social_welfare | or | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| sports_culture | en | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| sports_culture | hi | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| sports_culture | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| sports_culture | or | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| tourism | en | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| tourism | hi | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| tourism | hinglish | 7/8 (87.5%) | 7/8 (87.5%) | 7/8 (87.5%) | 8/8 |
| tourism | or | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| transport | en | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| transport | hi | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 (100.0%) | 8/8 |
| transport | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| transport | or | 8/9 (88.9%) | 8/9 (88.9%) | 8/9 (88.9%) | 9/9 |
| utility_sanitation | en | 8/9 (88.9%) | 8/9 (88.9%) | 7/9 (77.8%) | 9/9 |
| utility_sanitation | hi | 9/9 (100.0%) | 9/9 (100.0%) | 7/9 (77.8%) | 9/9 |
| utility_sanitation | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 (100.0%) | 9/9 |
| utility_sanitation | or | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| women_child | en | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| women_child | hi | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| women_child | hinglish | 9/9 (100.0%) | 9/9 (100.0%) | 8/9 (88.9%) | 9/9 |
| women_child | or | 9/9 (100.0%) | 9/9 (100.0%) | 7/9 (77.8%) | 9/9 |

The out-of-scope test logs how often search returns an empty result. It checks that those fixtures exist. The logged count below measures empty search results.

Retrieval returned no passages for 11 of 108 out-of-scope fixtures, down from 12 at the previous checkpoint. This test measures retrieval results and checks that out-of-scope fixtures exist.

### Sources with zero usable application passages

- src_nsap_pib_hi · disability · [Disability pension revision and implementation in Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=2&reg=3)
- src_nsap_approval_hi · disability · [Cabinet approval to continue NSAP in Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323264&lang=2&reg=3)
- src_scholarship_nsp_list · disability · [National Scholarship Portal scheme listing](https://scholarships.gov.in/All-Scholarships.action)
- src_scholarship_nsp_news · disability · [National Scholarship Portal notices](https://scholarships.gov.in/fresh1819/ViewMoreAnnouncement)
- src_scholarships_hi · disability · [Disability scholarship programmes in Hindi](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/)
- src_nsap_cabinet_full · disability · [Cabinet decision on NSAP continuation and the disability pension revision](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323266&lang=1&reg=48)
- src_alimco_product_list_e63486615c · disability · [Performance of 10 Years (opens in new tab)](https://alimco.in/WriteReadData/UserFiles/file/10YearsSW6A.pdf)
- src_od_rti_districts · disability · [Odisha public-authority directory for SSEPD offices](https://rtiodisha.gov.in/Departments/84)
- src_od_sambalpur_bus · disability · [Sambalpur district administration](https://sambalpur.odisha.gov.in/en)
- src_od_marriage_bhadrak_form · disability · [Bhadrak official disability marriage incentive form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf)
- src_od_igndps_or_form · disability · [Bhadrak official Odia disability pension application form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032658.pdf)
- src_od_mbpy_or_form · disability · [Bhadrak official Odia Madhu Babu disability pension application form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032655.pdf)
- src_od_banishree_or_form · disability · [Bhadrak official Banishree scholarship application form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032610.pdf)
- src_od_disability_scholarship_or_form · disability · [Bhadrak official disability student scholarship application form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032695.pdf)
- src_ddrs · disability · [Deendayal Divyangjan Rehabilitation Scheme](https://depwd.gov.in/en/ddrs/)
- src_sipda · disability · [Scheme for Implementation of the RPwD Act](https://depwd.gov.in/en/sipda/)
- src_top_class_fellowship · disability · [Top Class Education and Fellowship](https://depwd.gov.in/en/scholarship-top-class-fellowship/)
- src_ndfdc · disability · [NDFDC concessional financial assistance](https://depwd.gov.in/en/organization/national-divyangjan-finance-and-development-corporation/)
- src_railway_concession · disability · [South Central Railway disability concession card](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655)
- src_niramaya · disability · [National Trust Niramaya enrolment and renewal procedures](https://cdnbbsr.s3waas.gov.in/s3300891a62162b960cf02ce3827bb363c/uploads/2025/12/202512191727137408.pdf)
- src_alimco_distribution · disability · [ALIMCO public distribution and device services](https://alimco.in/)
- src_depwd_materials · disability · [Development of Accessible Learning Materials](https://depwd.gov.in/en/dalm-project-2/)
- src_depwd_fund · disability · [National Fund for Persons with Disabilities](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/)
- src_ddrs_guidelines · disability · [DEPwD DDRS guidelines effective 1 October 2024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202410081280011808.pdf)
- src_sipda_cdn · disability · [SIPDA awareness guidelines revised in October 2026](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/10/20261023906437871.pdf)
- src_dalm_cdn · disability · [DALM continuation notice and accessible learning materials](https://cdnbbsr.s3waas.gov.in/s36ee69d3769e832ec77c9584e0b7ba112/uploads/2026/08/20260831678048704.pdf)
- src_ddrc_guidelines · disability · [Current DEPwD rehabilitation programme guidance](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf)
- src_ag_fb_pib_hi · agriculture · [Ministry explanation of crop insurance enrolment in Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=2&reg=48)
- src_ag_fb_pib_2026 · agriculture · [2026 Ministry crop insurance and claims procedures](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159760&id=159760&lang=1&reg=3)
- src_ag_odcm_faq · agriculture · [Odisha CM-KISAN FAQ](https://cmkisan.odisha.gov.in/faq.html)
- src_ag_units_uttarakhand · agriculture · [Uttarakhand Academy of Administration land measurement example](https://uaoa.gov.in/sites/default/files/2025-09/Revenue%20Records%20and%20Arrangement%20of%20Holdings.pdf)
- src_ag_units_mdds · agriculture · [Government land-record standards Haryana after-settlement measurement reference](https://docs.apisetu.gov.in/document-central/mdds/Annexure.html)
- src_or_mbp_pension · social_welfare · [Odisha Madhu Babu Pension Yojana](https://ssepd.odisha.gov.in/index.php/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy)
- src_r2_mbp_application · social_welfare · [Madhu Babu Pension Yojana policy and forms](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf)
- src_r2_mbp_department · social_welfare · [Madhu Babu Pension Yojana official service](https://ssepd.odisha.gov.in/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy)
- src_r2_hi_nsap_access · social_welfare · [NSAP implementation in Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294320&lang=2&reg=48)
- src_r2c_nsap_cabinet_revised_hi · social_welfare · [Cabinet approval for continuity and revised scheme names, official Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323336&lang=2&reg=48)
- src_r2c_nsap_cabinet_revised_en · social_welfare · [Cabinet decision continuing NSAP and revising programme names, official English](https://www.pib.gov.in/PressReleasepage.aspx?PRID=2323264&l=&lang=2&reg=48)
- src_r2c_nsap_renamed_hi · social_welfare · [National Social Assistance Programme continuation and scheme names in Hindi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5)
- src_r2c_nsap_flexible_disburse_hi · social_welfare · [Social assistance payment channels and applicants unable to travel, Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187330&lang=2&reg=48)
- src_r2c_sweekruti_district_public · social_welfare · [Official Sweekruti eligibility and service chapters](https://ssepd.odisha.gov.in/sites/default/files/2024-01/Guideline%20on%20Sweekruti.pdf)
- src_directory_lucknow · social_welfare · [Official scheme directory lucknow](https://lucknow.nic.in/schemes/)
- src_directory_bhopal · social_welfare · [Official scheme directory bhopal](https://bhopal.nic.in/en/schemes/)
- src_directory_papumpare · social_welfare · [Official scheme directory papumpare](https://papumpare.nic.in/schemes/)
- src_directory_chandigarh · social_welfare · [Official scheme directory chandigarh](https://chandigarh.gov.in/public/schemes)
- src_directory_dnh · social_welfare · [Official scheme directory dnh](https://dnh.gov.in/schemes/)
- src_directory_dmnewdelhi · social_welfare · [Official scheme directory dmnewdelhi](https://dmnewdelhi.delhi.gov.in/schemes/)
- src_directory_northgoa · social_welfare · [Official scheme directory northgoa](https://northgoa.gov.in/schemes/)
- src_directory_panchkula · social_welfare · [Official scheme directory panchkula](https://panchkula.nic.in/schemes-services/)
- src_directory_hpshimla · social_welfare · [Official scheme directory hpshimla](https://hpshimla.nic.in/schemes/)
- src_directory_srinagar · social_welfare · [Official scheme directory srinagar](https://srinagar.nic.in/schemes/)
- src_directory_bengaluruurban · social_welfare · [Official scheme directory bengaluruurban](https://bengaluruurban.nic.in/en/schemes/)
- src_directory_trivandrum · social_welfare · [Official scheme directory trivandrum](https://trivandrum.nic.in/en/schemes/)
- src_directory_leh · social_welfare · [Official scheme directory leh](https://leh.nic.in/schemes/)
- src_directory_eastkhasihills · social_welfare · [Official scheme directory eastkhasihills](https://eastkhasihills.gov.in/schemes/)
- src_directory_puducherry-dt · social_welfare · [Official scheme directory puducherry-dt](https://puducherry-dt.gov.in/schemes/)
- src_directory_ludhiana · social_welfare · [Official scheme directory ludhiana](https://ludhiana.nic.in/schemes/)
- src_directory_chennai · social_welfare · [Official scheme directory chennai](https://chennai.nic.in/schemes/)
- src_directory_hyderabad · social_welfare · [Official scheme directory hyderabad](https://hyderabad.telangana.gov.in/schemes/)
- src_directory_westtripura · social_welfare · [Official scheme directory westtripura](https://westtripura.nic.in/schemes/)
- src_directory_howrah · social_welfare · [Official scheme directory howrah](https://howrah.gov.in/schemes/)
- src_directory_prayagraj · social_welfare · [Official scheme directory prayagraj](https://prayagraj.nic.in/schemes/)
- src_directory_gaya · social_welfare · [Official scheme directory gaya](https://gaya.nic.in/schemes/)
- src_directory_bhagalpur · social_welfare · [Official scheme directory bhagalpur](https://bhagalpur.nic.in/schemes/)
- src_directory_indore · social_welfare · [Official scheme directory indore](https://indore.nic.in/en/schemes/)
- src_directory_dhanbad · social_welfare · [Official scheme directory dhanbad](https://dhanbad.nic.in/schemes/)
- src_directory_bilaspur · social_welfare · [Official scheme directory bilaspur](https://bilaspur.gov.in/en/schemes/)
- src_public_schemes_ct · social_welfare · [Chhattisgarh schemes and services directory](https://cmhelpline.cg.gov.in/SchemeCatalogue)
- src_public_schemes_mp · social_welfare · [Umaria official schemes directory](https://umaria.mp.gov.in/schemes/)
- src_nikshay_poshan · health · [Ni-kshay Poshan Yojana](https://tbcindia.mohfw.gov.in/ni-kshay-poshan-yojana/)
- src_r2c_nhm_benefit_access · health · [Hindi public maternal health access and entitlements](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&lang=1&reg=48)
- src_r2c_maternal_programme_hi · health · [Maternal health programme access and entitlements, official Hindi backgrounder](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48)
- src_r2c_odia_health_access_state · health · [Official Odia release on Ayushman Bharat, Vay Vandana and Odisha health access](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2121064&lang=2&reg=48)
- src_r2d_odisha_gjay_claims_or · health · [Odia government announcement on GJAY and Ayushman Bharat joint coverage](https://cm.odisha.gov.in/or/latest-news/ayausamaana-bhaarata-gaopabanadhau-jana-araogaya-yaojanaa-o-ayausamaana-bayao-banadanaa)
- src_nfsa_region_tg · food_security · [NFSA state services for Telangana](https://nfsa.gov.in/State/TG)
- src_r2_or_food_services · food_security · [Food and ration-card citizen services in Odia](https://food.odisha.gov.in/citizen-information/citizen-services)
- src_r2c_or_food_rights · food_security · [Food security entitlements and Antyodaya eligibility in Odia](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3)
- src_r2c_fortified_rice_or · food_security · [Fortified rice distribution under food security programmes, official Odia backgrounder](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3)
- src_r2c_food_access_or_details · food_security · [Official Odia backgrounder on national food distribution](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48)
- src_r2c_ration_app_hi · food_security · [Mera Ration 2.0 and public food service access in Hindi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179520&lang=2&reg=3)
- src_r2d_or_nfsa_citizen_access · food_security · [Odia citizen services for ration card application and changes](https://food.odisha.gov.in/en/citizen-information/citizen-services)
- src_r2d_onorc_portable_public · food_security · [National food programme ration card help and public portability support](https://nfsa.gov.in/portal/know_your_ration_card)
- src_r2d_puri_aahar_services · food_security · [Aahaar service availability in Puri municipality](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm)
- src_r2_eshram_faq · labour · [e-Shram eligibility, registration and helpdesk FAQ](https://beta.eshram.gov.in/faqs)
- src_r2c_e_shram_integration_hi · labour · [Official labour-benefit continuity and e-Shram-related services](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6)
- src_r2d_maandhan_official_scheme_hi · labour · [Hindi extract on Shram Yogi Maandhan eligibility and benefits](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2108189&lang=2&reg=3)
- src_r2d_od_labor_public_helpline · labour · [Odisha Shramik Sahayata helpline and grievance categories](https://labourdirectorate.odisha.gov.in/or/node/295)
- src_r2d_odisha_bocw_gazette · labour · [Odisha construction worker welfare board rules and eligible benefits](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-04/W.pdf)
- src_r2d_abvky_odisha_brochure · labour · [Official ESIC ABVKY claim and applicant requirements](https://roodisha.esic.gov.in/attachments/publicationfile/d6e14f86c51e3210aaa3b3eb4cd086e5.pdf)
- src_pmsby · banking_insurance · [Pradhan Mantri Suraksha Bima Yojana](https://jansuraksha.gov.in/Forms-PMSBY.aspx?hl=en-IN)
- src_jansuraksha_rules · banking_insurance · [Jan Suraksha public rules and forms](https://jansuraksha.gov.in/Rules.aspx)
- src_r2_jansuraksha_2026 · banking_insurance · [Jan Suraksha insurance and pension scheme conditions](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259251&lang=1&reg=3)
- src_women_child_pib_overview · women_child · [Women and Child Development Ministry welfare portfolio](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157054&id=157054&lang=1&reg=3)
- src_r2d_mamata_contact_or · women_child · [Odisha public MAMATA and SUBHADRA helplines](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls)
- src_r2d_sukanya_update_or · women_child · [Odia official information on Sukanya Samriddhi account services](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218110&lang=2&reg=48)
- src_r2d_poshan_telecare_hi · women_child · [Official POSHAN and PMMVY helpline change to 1515](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2182173&lang=2&reg=3)
- src_nsp_scholarships_current · education · [Official National Scholarship Portal scheme index](https://scholarships.gov.in/All-Scholarships)
- src_r2d_nsp_public_docs · education · [Published scholarship application site and official links](https://scholarships.gov.in/All-Scholarships)
- src_r2d_nsp_helpdesk · education · [Official public National Scholarship Portal helpdesk](https://scholarships.gov.in/nsphelpdesk)
- src_r2c_ncs_faq_hindi · skills_employment · [National Career Service Hindi FAQ on service charges, application and contacts](https://ncs.gov.in)
- src_r2c_ram_delivery_rights_hi · skills_employment · [Hindi official description of VB-G RAM G accountability and public implementation](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2327846&lang=2&reg=48)
- src_r2d_ram_hindi_rules_release · skills_employment · [Hindi public VB-G RAM G releases and worker services](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=3)
- src_ct_pauni_pasari · business · [Chhattisgarh Pauni Pasari Scheme](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/)
- src_r2c_vishwakarma_help · business · [Official MSME scheme FAQs and PM Vishwakarma support](https://champions.gov.in/Ministry-of-MSME/skills%2Cloan%2Ccredit_guarantee%2CPM-atmnirbhar-Economic-Package%2Celigibility_criteria%2Cguidelines_Schemes/query_questions_FAQs.htm)
- src_jal_jeevan_mission · utility_sanitation · [Jal Jeevan Mission 2.0](https://jaljeevanmission.gov.in/node/1445)
- src_jjm_hindi_rules · utility_sanitation · [Hindi Jal Jeevan Mission 2.0 guidelines](https://jaljeevanmission.gov.in/node/1448)
- src_r2d_solar_payment_update_or · utility_sanitation · [Odia official note on PM Surya Ghar delivery and payment arrangements](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294727&lang=2&reg=48)
- src_r2d_sbm_odia_services · utility_sanitation · [Official Odia information on Swachh Bharat Gramin services](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1853206&lang=2&reg=48)

## State inventory and legacy comparison

The [coverage report](expansion.md#state-and-union-territory-coverage) lists the existing state inventory. This continuation adds state source evidence for existing schemes.

The compared disability and agriculture source, evidence, catalog, retrieval, glossary and evaluation records match the previous checkpoint.

## Source intake exclusions

130 candidates were excluded. Reasons include unavailable public downloads, duplicate publications, mismatched language, superseded guidelines, privacy screening and material outside the cited scheme.

- src_r2d_jandhan_odia_public_mag · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2021/Aug/M2021081618.pdf)
- src_r2d_jandhan_go_2020_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1649113&lang=2&reg=48)
- src_r2d_jandhan_national_contact · robots.txt unavailable (SSLError) [Official URL](https://www.pmjdy.gov.in/contactinfo?id=TollFreeBlock)
- src_r2d_jansuraksha_hindi_contact · robots.txt unavailable (SSLError) [Official URL](https://www.jansuraksha.gov.in/Hi-ContactUs.aspx)
- src_r2d_apy_registration_form_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://jansuraksha.gov.in/Files/APY/Hindi/ApplicationForm.pdf)
- src_r2d_jansuraksha_claim_hi · no public scheme text passed the privacy screen [Official URL](https://jansuraksha.gov.in/Files/Publicity/Hindi/Poster.pdf)
- src_r2d_jansuraksha_pmjjby_forms_hi · robots.txt unavailable (SSLError) [Official URL](https://www.jansuraksha.gov.in/hi-FORMS-PMJJBY.aspx)
- src_r2d_apy_pension_coverage_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2136825&lang=2&reg=48)
- src_r2d_jan_suraksha_safety_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2208639&lang=2&reg=48)
- src_r2d_jan_suraksha_safety_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2208639&lang=2&reg=3)
- src_r2d_mudra_citizen_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2113145&lang=2&reg=48)
- src_r2d_pmegp_kvic_guidelines_hi · robots.txt unavailable (ConnectionError) [Official URL](https://kviconline.gov.in/pmegpeportal/dashboard/notification/PMEGP%20guidelines%20hindi.pdf)
- src_r2d_mudra_public_2022_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2022/May/M2022050118.pdf)
- src_r2d_svanidhi_restructured_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218965&lang=2&reg=3)
- src_r2d_svanidhi_restructured_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218965&lang=2&reg=48)
- src_r2d_svanidhi_cabinet_odia · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2160771&lang=2&reg=48)
- src_r2d_svanidhi_cabinet_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2160771&lang=2&reg=3)
- src_r2d_svanidhi_registration_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2098836&lang=2&reg=48)
- src_r2d_svanidhi_finance_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2048801&lang=2&reg=48)
- src_r2d_svanidhi_access_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1798017&lang=2&reg=48)
- src_r2d_pm_usp_faq · HTTP 404 [Official URL](https://www.education.gov.in/sites/upload_files/mhrd/files/upload_document/FAQs_PM_USP_CSSS_scheme.pdf)
- src_r2d_pm_usp_rules · HTTP 404 [Official URL](https://www.education.gov.in/sites/upload_files/mhrd/files/upload_document/PM_USP_CSSS_guidelines.pdf)
- src_r2d_nmms_grievance · HTTP 404 [Official URL](https://www.education.gov.in/sites/upload_files/mhrd/files/upload_document/NMMSS.pdf)
- src_r2d_or_scholarship_registration · no accessible public body or links [Official URL](https://scholarship.odisha.gov.in/website/registration-guideline)
- src_r2d_or_scholarship_apply · no accessible public body or links [Official URL](https://scholarship.odisha.gov.in/website/how-to-apply)
- src_r2d_or_scholarship_faq_public · expected a PDF [Official URL](https://scholarship.odisha.gov.in/Admin/storage/uploads/FAQ/FAQ%20student_ST%26SC%20DEPT_OSSP.pdf)
- src_r2d_pm_usp_faq_mirror · HTTP 404 [Official URL](https://education.gov.in/sites/upload_files/mhrd/files/upload_document/FAQs_PM_USP_CSSS_scheme.pdf)
- src_r2d_yasasvi_umbrella · robots.txt unavailable (ConnectTimeout) [Official URL](https://socialjustice.gov.in/social-audit/public/schemesdoc/PM_Yasasvi_scheme.pdf)
- src_r2d_guruji_amendment_portal · no public scheme text passed the privacy screen [Official URL](https://jharkhand.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013823102024053756780)
- src_r2d_pm_poshan_guidelines_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1887890&lang=2&reg=48)
- src_r2d_pm_poshan_current_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290166&lang=2&reg=48)
- src_r2d_portability_citizen_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1921343&lang=2&reg=48)
- src_r2d_nfsa_act_rj_hi · no public scheme text passed the privacy screen [Official URL](https://food.rajasthan.gov.in/Docs/NFSA%20Act%20fs-bill-hindi.pdf)
- src_r2d_tpds_order_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://megsfc.gov.in/acts/TPDS-Control-Order-2015.pdf)
- src_r2d_or_pds_nayagarh · robots.txt unavailable (ConnectionError) [Official URL](https://nayagarh.odisha.gov.in/or/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana)
- src_r2d_jay_usage_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2014437&lang=2&reg=48)
- src_r2d_ayushman_school_guide_hi · robots.txt disallows this URL [Official URL](https://nha.gov.in/img/resources/School-Guidebook-Hindi.pdf)
- src_r2d_ayushman_rml_hi · robots.txt unavailable (SSLError) [Official URL](https://www.rmlh.mohfw.gov.in/Index1.aspx?langid=2&lev=1&lid=6270&lsid=5220&pid=0)
- src_r2d_pmjay_public_mag_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2021/Aug/M2021080118.pdf)
- src_r2d_pmay_magazine_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2021/Nov/M2021111618.pdf)
- src_r2d_pmay_odia_entitlements · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/archive/pdf/NIS%20Odia%20April1-15.pdf)
- src_r2d_pmayg_cag_hindi · robots.txt unavailable (ConnectTimeout) [Official URL](https://saiindia.gov.in/webroot/uploads/download_audit_report/2025/Full_PMAY-ReportNo-8_Hindi_05-12-2025-signed-0694bb8c96862f4.70751006.pdf)
- src_r2d_janman_2026_mag_or · file exceeds 36 MB intake limit [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2026/Nov/M2026110118.pdf)
- src_r2d_od_labour_shram_darpan · no public scheme text passed the privacy screen [Official URL](https://sli.odisha.gov.in/uploads/Publication/Shrama%20Darpan%20%2C%201st%20year%2C%201st%20issue.pdf)
- src_r2d_eshram_registration_odia_mag · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2021/Sep/M2021091618.pdf)
- src_r2d_worker_entitlements_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2193052&lang=2&reg=48)
- src_r2d_worker_entitlements_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2193052&lang=2&reg=3)
- src_r2d_eshram_boost_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224174&lang=2&reg=48)
- src_r2d_eshram_boost_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224174&lang=2&reg=3)
- src_r2d_construction_changes_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2193967&lang=2&reg=48)
- src_r2d_pm_sym_rajasthan_faq · no public scheme text passed the privacy screen [Official URL](https://nrega.rajasthan.gov.in/pdmn/view_document.aspx?fname=pmsymge.pdf)
- src_r2d_maandhan_official_scheme_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2108189&lang=2&reg=48)
- src_r2d_maandhan_new_support_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2345978&lang=2&reg=48)
- src_r2d_eshram_factsheet_pdf_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/dec/doc20241220474701.pdf)
- src_r2d_eshram_exgratia_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://eshram.gov.in/nduwwsmedia/Hindi%20Guidelines%20Ex%20Gratia%20mechanism%20approved%20by%20HLEM%20doc%20version%20Final.pdf)
- src_r2d_eshram_services_2024_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2035917&lang=2&reg=48)
- src_r2d_nrega_historical_guidelines_hi · HTTP 404 [Official URL](https://rural.gov.in/sites/default/files/MGNREGA_Guidelines_Hindi.pdf)
- src_r2d_skill_training_update_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1797395&lang=2&reg=48)
- src_r2d_training_odia_one · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2056833&lang=2&reg=48)
- src_r2d_training_odia_two · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1895623&lang=2&reg=48)
- src_r2d_training_odia_three · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2100904&lang=2&reg=48)
- src_r2d_training_odia_four · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2086093&lang=2&reg=48)
- src_r2d_ram_odia_rules_release · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2227784&lang=2&reg=48)
- src_r2d_skill_credentials_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2339804&lang=2&reg=3)
- src_r2c_rj_pension_public_eligibility · The page is about food security, not old-age pensions. [Official URL](https://rrcc.rajasthan.gov.in/)
- src_r2d_smile_revised_delhi · robots.txt returned HTTP 403 [Official URL](https://socialwelfare.delhi.gov.in/sites/default/files/2026-02/smile_scheme_2025_tg_revised.pdf)
- src_r2d_smile_mp_hi · robots.txt unavailable (SSLError) [Official URL](https://socialjustice.mp.gov.in/schemes/view/RXhlR1BhUld2R0ROSEI2MnRwOVNDZz09)
- src_r2d_abadana_current_guideline · robots.txt returned HTTP 403 [Official URL](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINES%20ON%20ABADANA%20%28A%20Scheme%20for%20Welfare%20and%20Protection%20of%20Senior%20Citizens%29.pdf)
- src_r2d_mbp_2026_current · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://ssepd.odisha.gov.in/sites/default/files/2026-03/18%20GUIDELINES%20ON%20MADHU%20BABU%20PENSION%20YOJNA%20%28MBPY%29_0.pdf)
- src_r2d_pm_ajay_official · robots.txt unavailable (ConnectTimeout) [Official URL](https://socialjustice.gov.in/schemes/25)
- src_r2d_smile_current_dept · robots.txt unavailable (ConnectTimeout) [Official URL](https://socialjustice.gov.in/schemes/99)
- src_r2d_mbp_form_bhadrak · HTTP 404 [Official URL](https://bhadrak.odisha.gov.in/or/more/form)
- src_r2d_sports_pension_portal_hi · HTTP 404 [Official URL](https://yas.gov.in/en/%E0%A4%AE%E0%A5%87%E0%A4%A7%E0%A4%BE%E0%A4%B5%E0%A5%80-%E0%A4%96%E0%A4%BF%E0%A4%B2%E0%A4%BE%E0%A4%A1%E0%A4%BC%E0%A4%BF%E0%A4%AF%E0%A5%8B%E0%A4%82-%E0%A4%95%E0%A5%8B-%E0%A4%AA%E0%A5%87%E0%A4%82%E0%A4%B6%E0%A4%A8-%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A6%E0%A4%BE%E0%A4%A8-%E0%A4%95%E0%A4%B0%E0%A4%A8%E0%A5%87-%E0%A4%95%E0%A5%87-%E0%A4%B2%E0%A4%BF%E0%A4%8F-%E0%A4%96%E0%A5%87%E0%A4%B2-%E0%A4%A8%E0%A4%BF%E0%A4%A7%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE)
- src_r2d_sports_public_services_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1840131&lang=2&reg=48)
- src_r2d_sports_pension_hindi_info · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1555504&lang=2&reg=3)
- src_r2d_sports_welfare_hindi_info · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1696452&lang=2&reg=3)
- src_r2d_jal_dialogue_hi · file exceeds 36 MB intake limit [Official URL](https://jaljeevanmission.gov.in/sites/default/files/publication_and_reports/Prime-Minister-Samvad-with-Pani-Samiti-members-on-Jal-Jeevan-Mission-Hindi_0.pdf)
- src_r2d_jal_legacy_ops_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM_operational_guidelines_hindi.pdf)
- src_r2d_pmo_solar_public_or · robots.txt returned HTTP 403 [Official URL](https://www.pmindia.gov.in/ory/news_updates/%E0%AC%AA%E0%AD%8D%E0%AC%B0%E0%AC%A7%E0%AC%BE%E0%AC%A8%E0%AC%AE%E0%AC%A8%E0%AD%8D%E0%AC%A4%E0%AD%8D%E0%AC%B0%E0%AD%80-%E0%AC%B8%E0%AD%82%E0%AC%B0%E0%AD%8D%E0%AC%AF%E0%AD%8D%E0%AD%9F%E0%AC%98%E0%AC%B0/)
- src_r2d_sbm_delivery_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2089481&lang=2&reg=48)
- src_r2d_sbm_phase2_guidelines_hi · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://swachhbharatmission.gov.in/SBMGUPLOAD/writereaddata/Portal/Marquee/File/d96f153d-a_SBM_G__Ph-2_Guidelines_-_Hindi.pdf)
- src_r2d_jal_odia_mag_feb · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://newindiasamachar.pib.gov.in/archive/pdf/NIS%20Odia%20February16-28.pdf)
- src_r2d_poshan_offering_main · robots.txt unavailable (SSLError) [Official URL](https://www.wcd.gov.in/offerings/nutrition-mission-saksham-anganwadi-and-poshan-2-0-mission-saksham-anganwadi-poshan-2-0)
- src_r2d_sukanya_account_post_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1860363&lang=2&reg=48)
- src_r2d_cg_kanya_applicant · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?param=FH7ymaJ8cxs%3D&type=hpO61XZFSWpDLJJfLrylMw%3D%3D)
- src_r2d_subhadra_website · no accessible public body or links [Official URL](https://subhadra.odisha.gov.in/)
- src_r2d_maternal_claims_even_or · The text was outside the scheme scope, historical without a current link, duplicate, returned in another language, or garbled. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2281103&lang=2&reg=48)
- src_r2d_subhadra_sop_retry · robots.txt returned HTTP 403 [Official URL](https://wcd.odisha.gov.in/sites/default/files/2025-07/26139%20Dt.%2011.11.2024%20SOP%20Subhadra%20English.pdf)
- src_r2d_rj_nfsa_enrolment_hi · no public scheme text passed the privacy screen [Official URL](https://food.rajasthan.gov.in/Docs/2021food20220508.pdf)
- src_r2d_aahaar_urban_notice · no public scheme text passed the privacy screen [Official URL](https://urban.odisha.gov.in/sites/default/files/2025-11/26395.pdf)
- src_r2d_gjay_od_activity · robots.txt returned HTTP 403 [Official URL](https://health.odisha.gov.in/sites/default/files/2025-03/Annual%20Activity%20Report%202024-25%20final%20%20%283%29.pdf)
- src_r2d_pmayg_official_note_hindi · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158771&lang=2&reg=3)
- src_r2d_pmayg_survey_status_or · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2220601&lang=2&reg=48)
- src_r2d_pmayg_survey_process_or · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2055056&lang=2&reg=48)
- src_r2d_pmayg_survey_process_hi · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2055056&lang=2&reg=3)
- src_r2d_odisha_one_worker_death · Excluded from serving collection after scope and script review. [Official URL](https://blogodishaone.odisha.gov.in/death-benefit/)
- src_r2d_abvky_claim_sop · robots.txt unavailable (SSLError) [Official URL](https://www.dmd.esic.gov.in/attachments/newseventfile/5f579f5934d4a9868275639b6523a2cc.pdf)
- src_r2d_esic_charter_hi · Excluded from serving collection after scope and script review. [Official URL](https://esic.gov.in/attachments/citizens_charter/citizens_charter_1751627535.pdf)
- src_r2d_rj_old_age_dholpur_hi · no accessible public body or links [Official URL](https://dholpur.rajasthan.gov.in/scheme/detail/111)
- src_r2d_pm_ajay_official_guideline · robots.txt unavailable (ConnectTimeout) [Official URL](https://socialjustice.gov.in/writereaddata/UploadFile/86481744793621.pdf)
- src_r2d_pm_ajay_public_delivery_hi · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112697&lang=2&reg=3)
- src_r2d_pm_ajay_public_delivery_or · Excluded from serving collection after scope and script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2112697&lang=2&reg=48)
- src_r2d_sbm_iec_public_hi · no public scheme text passed the privacy screen [Official URL](https://swachhbharatmission.ddws.gov.in/sites/default/files/Technical-Notes/IEC_Manual_Hindi.pdf)
- src_r2d_sbm_sanitation_household_hi · Excluded from serving collection after scope and script review. [Official URL](https://swachhbharatmission.ddws.gov.in/sites/default/files/Swachhata-Samachar-Hindi/Swachhata_Samachar_Hindi_Sept_2023.pdf)
- src_r2d_msme_report_hindi · HTTP 404 [Official URL](https://msme.gov.in/sites/default/files/MSME-ANNUAL-REPORT-2024-25-HINDI.pdf)
- src_r2d_pmegp_kvic_www_hi · robots.txt unavailable (ConnectionError) [Official URL](https://www.kviconline.gov.in/pmegpeportal/dashboard/notification/PMEGP%20guidelines%20hindi.pdf)
- src_r2d_artisan_application_or · no public scheme text passed the privacy screen [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1959167&lang=2&reg=48)
- src_r2d_artisan_registration_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1977497&lang=2&reg=48)
- src_r2d_artisan_registration_hi · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1977497&lang=2&reg=3)
- src_r2d_mudra_access_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240225&lang=2&reg=48)
- src_r2d_mudra_progress_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296285&lang=2&reg=48)
- src_r2d_mudra_progress_hi · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296285&lang=2&reg=3)
- src_r2d_moe_activity_hi · HTTP 404 [Official URL](https://www.education.gov.in/sites/upload_files/mhrd/files/document-reports/MoE_AR_Hi.pdf)
- src_r2d_jharsuguda_school_services_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://jharsuguda.odisha.gov.in/departments/saikasaa)
- src_r2d_rajasthan_ration_inclusion_form · no public scheme text passed the privacy screen [Official URL](https://food.rajasthan.gov.in/Docs/NFSA_Application_Form.pdf)
- src_r2d_cag_pmayg_chapter_hi · URL or redirect outside official domains [Official URL](https://cag.gov.in/webroot/uploads/download_audit_report/2025/Performance-Audit-Civil-Report---4-of-2025---HINDI-069a01a12549ee3.33834042.pdf)
- src_r2d_housing_update_hi · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287222&lang=2&reg=3)
- src_r2d_housing_update_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294909&lang=2&reg=48)
- src_r2d_pmkvy_skill_delivery_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2181691&lang=2&reg=48)
- src_r2d_pmkvy_skill_delivery_hi · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2181691&lang=2&reg=3)
- src_r2d_sweekruti_current_guideline · Superseded by the December 2025 Gazette already accepted as src_or_sweekruti. [Official URL](https://ssepd.odisha.gov.in/sites/default/files/2024-04/Guideline%20on%20Sweekruti.pdf)
- src_r2d_gajapati_social_services_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://gajapati.odisha.gov.in/departments/jailalaa-samaaja-managala-kaarayayaalaya)
- src_r2d_pm_ajay_portal_main · robots.txt unavailable (SSLError) [Official URL](https://pmajay.dosje.gov.in/)
- src_r2d_pm_ajay_operational_main · robots.txt unavailable (SSLError) [Official URL](https://pmajay.dosje.gov.in/Writereaddata/Guidelines_PM-Ajay_may2023.pdf)
- src_r2d_ujjwala_annexure · no public scheme text passed the privacy screen [Official URL](https://pmuy.gov.in/documents/Annexure%20I.pdf)
- src_r2d_solar_applicant_rights_or · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296311&lang=2&reg=48)
- src_r2d_solar_applicant_rights_hi · Excluded after scheme scope, historical policy or script review. [Official URL](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296311&lang=2&reg=3)
- src_r2d_mbp_dhenkanal_service · No adequate applicant checklist in the cleared text. [Official URL](https://dhenkanal.odisha.gov.in/en/more/servicesmadhu-babu-pension-yojanambpy)
- src_r2d_mbp_2024_form_pages · robots.txt returned HTTP 403 [Official URL](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf)
- src_r2d_khelo_talent_portal · no accessible public body or links [Official URL](https://www.kheloindia.gov.in/about/khelo-india-scheme/talent-identification-development)

## Verification command output

- `python -m pytest -q knowledge/tests`

  ```text
  33 passed in 19.75s
  ```

- `python knowledge/run_all.py --offline --allow-partial`

  ```text
  691 sources, 7847 chunks, 351.63 MB unpacked. Validation: coverage gaps remain.
  ```

- `npx vitest run tests/knowledge.eval.test.ts`

  ```text
  [out-of-scope] 11/108 returned nothing
  Test Files  1 passed (1)
  Tests  3 passed (3)
  ```

- `npx vitest run`

  ```text
  Test Files  22 passed | 1 skipped (23)
  Tests  164 passed | 15 skipped (179)
  ```
