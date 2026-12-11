# Round 3 checkpoint

The four briefs under docs/codex cover welfare expansion, illustrations, Round 2 card and search work, and the current Round 3 follow-up. Round 3 started from main at d68b5e0 after the Round 2 data merge.

## Scheme cards

The first pass prioritized applicant checklists. Local forms and rules carry their jurisdiction or conditional scope in the card label. Each added card field points to a verbatim quote in its official source.

| Field | Before | Now | Target |
| --- | --- | --- | --- |
| eligibility | 75 | 75 | 97 |
| documents | 45 | 57 | 97 |
| where_to_apply | 71 | 73 | 97 |
| portal | 89 | 89 | 97 |
| helpline | 21 | 21 | 65 |
| department | 37 | 37 | — |
| benefit_summary | 64 | 65 | — |
| Unverified | 43 | 43 | ≤10 |
| App cards with papers and application location | 43 | 53 | 90 |

| Sector | Cards | Eligibility | Papers | Where | Portal | Helpline | Department | Summary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| banking_insurance | 5 | 4 → 4 | 4 → 4 | 4 → 4 | 5 → 5 | 0 → 0 | 2 → 2 | 2 → 2 |
| business | 9 | 5 → 5 | 4 → 4 | 5 → 5 | 7 → 7 | 1 → 1 | 2 → 2 | 4 → 4 |
| education | 10 | 6 → 6 | 4 → 5 | 4 → 5 | 9 → 9 | 1 → 1 | 6 → 6 | 5 → 5 |
| food_security | 7 | 5 → 5 | 2 → 2 | 6 → 6 | 6 → 6 | 0 → 0 | 1 → 1 | 5 → 5 |
| health | 10 | 8 → 8 | 3 → 5 | 6 → 6 | 10 → 10 | 3 → 3 | 1 → 1 | 7 → 8 |
| housing | 4 | 3 → 3 | 2 → 2 | 3 → 3 | 4 → 4 | 0 → 0 | 3 → 3 | 4 → 4 |
| labour | 11 | 9 → 9 | 8 → 8 | 10 → 10 | 10 → 10 | 4 → 4 | 6 → 6 | 6 → 6 |
| public_safety_justice | 3 | 1 → 1 | 1 → 2 | 2 → 3 | 3 → 3 | 2 → 2 | 0 → 0 | 3 → 3 |
| science_it | 3 | 1 → 1 | 0 → 0 | 2 → 2 | 1 → 1 | 0 → 0 | 0 → 0 | 2 → 2 |
| skills_employment | 6 | 4 → 4 | 1 → 4 | 5 → 5 | 5 → 5 | 1 → 1 | 1 → 1 | 2 → 2 |
| social_welfare | 14 | 11 → 11 | 5 → 8 | 9 → 9 | 11 → 11 | 1 → 1 | 8 → 8 | 10 → 10 |
| sports_culture | 4 | 3 → 3 | 3 → 3 | 4 → 4 | 3 → 3 | 0 → 0 | 2 → 2 | 3 → 3 |
| tourism | 3 | 1 → 1 | 1 → 2 | 1 → 1 | 1 → 1 | 0 → 0 | 0 → 0 | 1 → 1 |
| transport | 4 | 2 → 2 | 2 → 2 | 2 → 2 | 3 → 3 | 0 → 0 | 0 → 0 | 0 → 0 |
| utility_sanitation | 5 | 4 → 4 | 1 → 2 | 3 → 3 | 4 → 4 | 1 → 1 | 1 → 1 | 4 → 4 |
| women_child | 9 | 8 → 8 | 4 → 4 | 5 → 5 | 7 → 7 | 7 → 7 | 4 → 4 | 6 → 6 |

| Status | Before | Now |
| --- | --- | --- |
| active | 54 | 54 |
| historical | 2 | 2 |
| revised | 8 | 8 |
| unverified | 43 | 43 |

[Card-by-card remaining evidence gaps](expansion.md#scheme-card-fields)

## Native passages

Counts include official Hindi and Odia text that passed the serving gate. OCR, machine translation and duplicates are excluded.

| Language | Before | Now | Added | Remaining |
| --- | --- | --- | --- | --- |
| hi | 633 | 651 | 18 | 213 |
| or | 251 | 266 | 15 | 39 |

| Sector | Hindi before → now | Odia before → now |
| --- | --- | --- |
| banking_insurance | 34 → 34 | 22 → 22 |
| business | 31 → 31 | 7 → 7 |
| education | 15 → 15 | 1 → 1 |
| food_security | 21 → 21 | 50 → 50 |
| health | 52 → 58 | 27 → 28 |
| housing | 57 → 57 | 12 → 12 |
| labour | 30 → 30 | 17 → 17 |
| public_safety_justice | 2 → 3 | 0 → 0 |
| science_it | 0 → 0 | 0 → 0 |
| skills_employment | 49 → 60 | 27 → 27 |
| social_welfare | 28 → 28 | 10 → 24 |
| sports_culture | 2 → 2 | 0 → 0 |
| tourism | 0 → 0 | 0 → 0 |
| transport | 1 → 1 | 0 → 0 |
| utility_sanitation | 275 → 275 | 32 → 32 |
| women_child | 36 → 36 | 46 → 46 |

### Card language review

These scheme IDs have Hindi or Odia marked as machine-translated at card level. Native eligibility wording and the remaining spoken alias review are open.

- hi · `nsap_old_age`, `nsap_widow`, `nsap_family`, `avyay`, `smile`, `pm_ajay`, `or_mbp_pension`, `or_sweekruti`, `or_abadana`, `rj_old_age_pension`, `mp_social_security_pension`, `jh_sarvajan_pension`, `mp_sc_relief`, `mp_unmarried_pension`, `pmjay`, `pmjay_vay_vandana`, `jsy`, `jssk`, `pmsma`, `nikshay_poshan`, `rbsk`, `or_gjay`, `or_niramaya_medicines`, `ct_slum_health`, `nfsa`, `pmgkay`, `onorc`, `aay`, `or_sfss`, `or_aahaar_overview`, `rj_annapurna_rasoi`, `pmay_g`, `pmay_u`, `pm_janman_housing`, `jh_abua_awas`, `eshram`, `pm_sym`, `bocw`, `esic_abvky`, `or_construction_welfare`, `or_worker_death_funeral`, `up_migrant_support`, `mp_worker_tools`, `mp_worker_death`, `mp_worker_cycle`, `mp_labour_exgratia`, `pmjdy`, `pmjjby`, `pmsby`, `apy`, `dbt`, `pmmvy`, `mission_shakti`, `one_stop_centre`, `mission_vatsalya`, `poshan_2`, `sukanya_samriddhi`, `or_subhadra`, `or_mamata_pmmvy`, `ct_kanya_marriage`, `nsp`, `pm_yasasvi`, `sc_pre_matric`, `sc_post_matric`, `pm_poshan`, `pm_usp_csss`, `nmms`, `or_state_scholarships`, `or_laptop_dbt`, `jh_guruji_credit_card`, `vb_g_ram_g`, `mgnrega`, `pmkvy`, `ddu_gky`, `ncs`, `naps`, `pm_svanidhi`, `pmegp`, `mudra`, `stand_up_india`, `pm_vishwakarma`, `up_cm_yuva`, `up_yuva_swarojgar`, `ct_saksham_suraksha`, `ct_pauni_pasari`, `pmuy`, `pm_surya_ghar`, `sbm_g`, `jal_jeevan_mission`, `mp_lpg_refill`, `nalsa_legal_aid`, `nalsa_victim_compensation`, `hp_legal_aid`, `rail_concession_pwd`, `rail_concession_forms`, `od_bus_concession`, `tn_student_bus_pass`, `khelo_india`, `sportsperson_welfare`, `sportsperson_pension`, `or_artist_pension`, `pmgdisha`, `digilocker`, `common_service_centres`, `or_senior_pilgrimage`, `rj_senior_pilgrimage`, `hsrt`
- or · `nsap_old_age`, `nsap_widow`, `nsap_family`, `avyay`, `smile`, `pm_ajay`, `or_mbp_pension`, `or_sweekruti`, `or_abadana`, `rj_old_age_pension`, `mp_social_security_pension`, `jh_sarvajan_pension`, `mp_sc_relief`, `mp_unmarried_pension`, `pmjay`, `pmjay_vay_vandana`, `jsy`, `jssk`, `pmsma`, `nikshay_poshan`, `rbsk`, `or_gjay`, `or_niramaya_medicines`, `ct_slum_health`, `nfsa`, `pmgkay`, `onorc`, `aay`, `or_sfss`, `or_aahaar_overview`, `rj_annapurna_rasoi`, `pmay_g`, `pmay_u`, `pm_janman_housing`, `jh_abua_awas`, `eshram`, `pm_sym`, `bocw`, `esic_abvky`, `or_construction_welfare`, `or_worker_death_funeral`, `up_migrant_support`, `mp_worker_tools`, `mp_worker_death`, `mp_worker_cycle`, `mp_labour_exgratia`, `pmjdy`, `pmjjby`, `pmsby`, `apy`, `dbt`, `pmmvy`, `mission_shakti`, `one_stop_centre`, `mission_vatsalya`, `poshan_2`, `sukanya_samriddhi`, `or_subhadra`, `or_mamata_pmmvy`, `ct_kanya_marriage`, `nsp`, `pm_yasasvi`, `sc_pre_matric`, `sc_post_matric`, `pm_poshan`, `pm_usp_csss`, `nmms`, `or_state_scholarships`, `or_laptop_dbt`, `jh_guruji_credit_card`, `vb_g_ram_g`, `mgnrega`, `pmkvy`, `ddu_gky`, `ncs`, `naps`, `pm_svanidhi`, `pmegp`, `mudra`, `stand_up_india`, `pm_vishwakarma`, `up_cm_yuva`, `up_yuva_swarojgar`, `ct_saksham_suraksha`, `ct_pauni_pasari`, `pmuy`, `pm_surya_ghar`, `sbm_g`, `jal_jeevan_mission`, `mp_lpg_refill`, `nalsa_legal_aid`, `nalsa_victim_compensation`, `hp_legal_aid`, `rail_concession_pwd`, `rail_concession_forms`, `od_bus_concession`, `tn_student_bus_pass`, `khelo_india`, `sportsperson_welfare`, `sportsperson_pension`, `or_artist_pension`, `pmgdisha`, `digilocker`, `common_service_centres`, `or_senior_pilgrimage`, `rj_senior_pilgrimage`, `hsrt`

## State rollout

State expansion is pending the card and native-passage targets. Bihar is first in the queue.

| State | State schemes shown in the app |
| --- | --- |
| Bihar | 0 |
| Uttar Pradesh | 3 |
| Rajasthan | 3 |
| Jharkhand | 3 |
| Chhattisgarh | 4 |
| Madhya Pradesh | 8 |
| Odisha | 16 |

## Offline rebuild and tests

- Offline extraction received 708 sources and 7,894 passages with coverage gaps reported by the validator.
- The canonical source rule prioritizes the source's declared priority, then reviewed Hindi font mappings for identical PDFs, then the stable ID. The PMUY and maternal health source IDs remain available.
- The Odisha construction-worker Gazette contributes two passages from the order's relevant page. The maternal benefit-access and Jan Suraksha evidence remain available for card citations. Their passages overlap with the retained maternal-care and Jan Suraksha sources.
- Disability and agriculture source, page, passage, card, glossary and evaluation records match main.
- The offline cache manifest covers 1,502 files and 299,984,640 bytes.
- Catalog build · open-schemes.json: 16 sectors, 105 schemes (53 with where + documents)
- Python tests · 34 passed in 16.87s
- Vitest with two workers · Test Files  23 passed | 1 skipped (24) · Tests  185 passed | 15 skipped (200)
- The first full-suite run hit the Vertex RAG import test's 30-second timeout during corpus work. The reduced worker run is reported above.
- The app retrieval probe passed the 85% top-five floor in 72/72 sector-language groups, with a minimum of 87.5%.
- [Corpus validator](validation.md). The offline evaluator reports source-only coverage gaps separately from the app's source-or-scheme probe.

### Reviewed source exclusions

- src_r3_nmms_odia_manual · HTTP 404 [Official candidate](https://nmms.odisha.gov.in/public/assets/user_manual/candidate_user_manual.pdf)
- src_r3_nmms_guidelines_en · HTTP 404 [Official candidate](https://nmms.odisha.gov.in/public/assets/guidlines/GUIDELINES_NMMS_E_2025.pdf)
- src_r3_odisha_scholarships_how_apply · no accessible public body or links [Official candidate](https://scholarship.odisha.gov.in/website/how-to-apply)
- src_r3_uk_yasasvi · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://socialwelfare.uk.gov.in/service/pm-yashasvi-scholarship-scheme/)
- src_r3_surya_gazette_identity · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://egazette.gov.in/WriteReadData/2026/270903.pdf)
- src_r3_ncs_naps2_documents · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://uat.ncs.gov.in/naps2)
- src_r3_mh_ddugky_documents · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://rdd.maharashtra.gov.in/en/scheme/deen-dayal-upadhyay-grameen-kaushalya-yojana-ddugky/)
- src_r3_odisha_naps_faq · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://dtet.odisha.gov.in/en/naps-faqs)
- src_r3_digilocker_signup_faq · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://wb.digilocker.gov.in/web/about/faq)
- src_r3_digilocker_fetch_docs · robots.txt returned HTTP 403 [Official candidate](https://cdn.digilocker.gov.in/nad/assets/user_manual/dl_fetch_document.pdf)
- src_r3_ap_pmgdisha_guidelines · robots.txt unavailable (ConnectionError) [Official candidate](https://gramawardsachivalayam.ap.gov.in/GSWS/downloads/CSC/Services/PMGDISHA.pdf)
- src_r3_ap_pmgdisha_manual · robots.txt unavailable (ConnectionError) [Official candidate](https://gramawardsachivalayam.ap.gov.in/GSWS/downloads/CSC/Services/PMGDISHA%20Students%20Registration%20VLE%20Manual.pdf)
- src_r3_nikshay_ntep_mh · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://nhm.maharashtra.gov.in/en/scheme/national-tuberculosis-elimination-programme-ntep/)
- src_r3_nsap_tribal_widow · robots.txt unavailable (SSLError) [Official candidate](https://www.adivaani.tribal.gov.in/access/pension/widow)
- src_r3_naps_boat2026_guidance · robots.txt unavailable (SSLError) [Official candidate](https://www.bopter.gov.in/mysite/assets/others/announcement/1_869061_BOB_May_2026_Advertisement_Apprenticeship.pdf)
- src_r3_ram_hindi_commencement_details · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259703&lang=2&reg=48)
- src_r3_ram_public_faq_pdf · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc2026511867701.pdf)
- src_r3_poshan_odia_anganwadi_curriculum · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://wcd.gov.in/documents/uploaded/1769764264.pdf)
- src_r3_ram_andaman_worker_hi · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://dt.andamannicobar.gov.in/epaperHindi/03112026102655833.pdf)
- src_r3_surya_andaman_hi · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://dt.andamannicobar.gov.in/epaperHindi/19112026113437325.pdf)
- src_r3_surya_bihar_gazette_hi · no public scheme text passed the language and privacy checks [Official candidate](https://egazette.bihar.gov.in/GazettePrinting/GazettePublished/994_2_2026.pdf)
- src_r3_ram_dec_notification_hi · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2331584&lang=2&reg=48)
- src_r3_or_postmatric_public_notice · robots.txt returned HTTP 403 [Official candidate](https://odisha.gov.in/sites/default/files/2023-08/Post-Matric_Scholarship_2023-24_0.pdf)
- src_r3_mp_pension_current_help_hi · The reviewed material was outside the requested sections, duplicated existing content, was a staging page, or failed the requested script check. [Official candidate](https://cmhelpline.mp.gov.in/KnowYourEntitleQuestions.aspx?schemeID=355)
- src_r3_rj_pension_operational_order_hi · no public scheme text passed the privacy screen [Official candidate](https://sje.rajasthan.gov.in/siteadmin/Uploads/202406061513245452.pdf)
- src_r3_rail_hindi_concession_form_2025 · robots.txt unavailable (SSLError) [Official candidate](https://indianrail.gov.in/StaticContents/Rules/ConcessionRules/Comm_Cir_2025/hCC_Annex1.pdf)
- src_r3_ram_odia_employment_provisions · Operational funding details outside the applicant guidance scope. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2264669&lang=2&reg=48)
- src_r3_nikshay_hindi_public_2026 · Article covers a separate coal ministry announcement. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2214113&lang=2&reg=3)
- src_r3_nikshay_odia_public_2026 · Article covers a separate coal ministry announcement. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2214113&lang=2&reg=48)
- src_r3_nfsa_gazette_amend_2024_hi · Native Hindi text did not pass the extraction quality review. [Official candidate](https://goacivilsupplies.gov.in/wp-content/uploads/2025/05/Targeted-Public-Distribution-System-Control-Amendment-Order-2024.pdf)
- src_r3_nfsa_up_grievances_hi · no public scheme text passed the privacy screen [Official candidate](https://cdnbbsr.s3waas.gov.in/s38bdb5058376143fa358981954e7626b8/uploads/2025/02/20250213640975556.pdf)
- src_r3_ram_odia_filing_dec · Duplicate publication or approved phone text unavailable in the extracted portal sections. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338187&lang=2&reg=48)
- src_r3_ram_odia_employment_eligibility · Duplicate publication or approved phone text unavailable in the extracted portal sections. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2204719&lang=2&reg=48)
- src_r3_apy_dfs_official_help · robots.txt returned HTTP 403 [Official candidate](https://financialservices.gov.in/atal-pension-yojana)
- src_r3_pmjdy_official_help · Duplicate publication or approved phone text unavailable in the extracted portal sections. [Official candidate](https://pmjdy.gov.in/scheme)
- src_r3_jansuraksha_official_help · Duplicate publication or approved phone text unavailable in the extracted portal sections. [Official candidate](https://jansuraksha.gov.in/FAQ.aspx)
- src_r3_svanidhi_restructured_pdf_hi · Native Hindi extraction visibly corrupted. [Official candidate](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc20251220739801.pdf)
- src_r3_svanidhi_restructured_current_or · English content at the localized URL. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303797&lang=2&reg=3)
- src_r3_csc_service_faq · robots.txt unavailable (ConnectionError) [Official candidate](https://gramawardsachivalayam.ap.gov.in/GSWS/downloads/CSC/Services/FAQ%20on%20CSC%20Services.pdf)
- src_r3_or_scholarship_portal_current · no accessible public body or links [Official candidate](https://scholarship.odisha.gov.in/website/registration-guideline)
- src_r3_apy_dfs_help_pdf · robots.txt unavailable (SSLError) [Official candidate](https://www.pmjdy.gov.in/aspirational/pdffiles/scheme-ad/APY.pdf)
- src_r3_pmjdy_help_pdf · robots.txt unavailable (SSLError) [Official candidate](https://www.pmjdy.gov.in/files/QuickLinks/IMPORTANT-INFORMATION-UNDER-PMJDY.pdf)
- src_r3_jansuraksha_help_pdf · no public scheme text passed the privacy screen [Official candidate](https://pmjdy.gov.in/aspirational/pdffiles/scheme-ad/PMJJBY-PMSBY.pdf)
- src_r3_nfsa_gazette_amend_2025_hi · Hindi extraction did not preserve the applicant rules cleanly, and no native passages passed the serving gate. [Official candidate](https://egazette.gov.in/WriteReadData/2025/264904.pdf)
- src_r3_pmmvy_applicant_background_hi · Broken Hindi PDF text did not pass manual review. [Official candidate](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc2025825619701.pdf)
- src_r3_digilocker_issued_documents_hi · Year-end sector roundup. DigiLocker text could not be isolated to a published extraction section. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1558838&lang=2&reg=3)
