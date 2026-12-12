# Round 3 extraction handoff

The comparisons start from checkpoint e8581f8 on data-round3. This handoff closes the current extraction pass and records the unfinished coverage targets.

## Scheme cards

This pass added applicant guidance from Jharkhand’s pension service, the Ghaziabad youth self-employment checklist, the ministry’s Anganwadi ration e-KYC FAQ, and other official sources. Each local or conditional requirement names its scope in the card.

| Field | Before | Now | Target |
| --- | --- | --- | --- |
| eligibility | 79 | 82 | 97 |
| documents | 76 | 83 | 97 |
| where_to_apply | 81 | 85 | 97 |
| portal | 90 | 92 | 97 |
| helpline | 22 | 24 | 65 |
| department | 37 | 39 | — |
| benefit_summary | 66 | 66 | — |
| Unverified | 42 | 40 | ≤10 |
| App cards with papers and application location | 70 | 76 | 90 |

| Sector | Cards | Eligibility | Papers | Where | Portal | Helpline | Department | Summary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| banking_insurance | 5 | 4 → 4 | 5 → 5 | 5 → 5 | 5 → 5 | 0 → 0 | 2 → 2 | 2 → 2 |
| business | 9 | 8 → 8 | 5 → 6 | 6 → 6 | 7 → 7 | 1 → 1 | 2 → 2 | 5 → 5 |
| education | 10 | 7 → 7 | 7 → 7 | 6 → 6 | 9 → 9 | 1 → 1 | 6 → 6 | 5 → 5 |
| food_security | 7 | 5 → 5 | 5 → 5 | 6 → 6 | 6 → 6 | 1 → 3 | 1 → 1 | 5 → 5 |
| health | 10 | 8 → 10 | 6 → 6 | 7 → 7 | 10 → 10 | 3 → 3 | 1 → 1 | 8 → 8 |
| housing | 4 | 3 → 3 | 3 → 3 | 3 → 3 | 4 → 4 | 0 → 0 | 3 → 3 | 4 → 4 |
| labour | 11 | 9 → 9 | 9 → 9 | 10 → 10 | 10 → 10 | 4 → 4 | 6 → 6 | 6 → 6 |
| public_safety_justice | 3 | 1 → 1 | 3 → 3 | 3 → 3 | 3 → 3 | 2 → 2 | 0 → 0 | 3 → 3 |
| science_it | 3 | 1 → 1 | 1 → 3 | 2 → 2 | 1 → 1 | 0 → 0 | 0 → 0 | 2 → 2 |
| skills_employment | 6 | 4 → 4 | 4 → 5 | 5 → 6 | 5 → 5 | 1 → 1 | 1 → 1 | 2 → 2 |
| social_welfare | 14 | 11 → 11 | 9 → 11 | 10 → 12 | 11 → 13 | 1 → 1 | 8 → 9 | 10 → 10 |
| sports_culture | 4 | 3 → 3 | 4 → 4 | 4 → 4 | 3 → 3 | 0 → 0 | 2 → 2 | 3 → 3 |
| tourism | 3 | 1 → 1 | 2 → 2 | 1 → 1 | 1 → 1 | 0 → 0 | 0 → 0 | 1 → 1 |
| transport | 4 | 2 → 2 | 4 → 4 | 3 → 3 | 3 → 3 | 0 → 0 | 0 → 0 | 0 → 0 |
| utility_sanitation | 5 | 4 → 5 | 3 → 3 | 4 → 4 | 5 → 5 | 1 → 1 | 1 → 1 | 4 → 4 |
| women_child | 9 | 8 → 8 | 6 → 7 | 6 → 7 | 7 → 7 | 7 → 7 | 4 → 5 | 6 → 6 |

The Rajasthan Annapurna Rasoi FAQ explicitly says no documents are needed for a meal. The coverage metric still counts empty checklists as gaps. The card carries this guidance in its summary. The PMSMA leaflet says the facility supplies the Mother and Child Protection Card at registration. The Stand-Up India card includes the Cabinet-approved extension to March 2031. The predecessor scheme’s lender checklist does not establish the required papers for the extension.

| Status | Before | Now |
| --- | --- | --- |
| active | 54 | 55 |
| historical | 2 | 2 |
| revised | 9 | 10 |
| unverified | 42 | 40 |

[Card-by-card remaining evidence gaps](expansion.md#scheme-card-fields)

## Native passages

Counts include official Hindi and Odia text that passed the serving gate. OCR, machine translation and duplicates are excluded.

| Language | Before | Now | Added | Remaining |
| --- | --- | --- | --- | --- |
| hi | 758 | 794 | 36 | 70 |
| or | 283 | 285 | 2 | 20 |

| Sector | Hindi before → now | Odia before → now |
| --- | --- | --- |
| banking_insurance | 37 → 37 | 22 → 22 |
| business | 38 → 39 | 8 → 8 |
| education | 17 → 17 | 1 → 1 |
| food_security | 22 → 22 | 53 → 53 |
| health | 62 → 62 | 28 → 28 |
| housing | 77 → 77 | 12 → 12 |
| labour | 44 → 44 | 17 → 17 |
| public_safety_justice | 10 → 10 | 6 → 6 |
| science_it | 0 → 2 | 1 → 1 |
| skills_employment | 66 → 69 | 27 → 27 |
| social_welfare | 33 → 38 | 24 → 24 |
| sports_culture | 2 → 2 | 0 → 0 |
| tourism | 0 → 0 | 0 → 0 |
| transport | 1 → 1 | 0 → 0 |
| utility_sanitation | 294 → 311 | 34 → 34 |
| women_child | 55 → 63 | 50 → 52 |

### Card language review

These scheme IDs have Hindi or Odia marked as machine-translated at card level. Native eligibility wording and the remaining spoken alias review are open.

- hi · `nsap_old_age`, `nsap_widow`, `nsap_family`, `avyay`, `smile`, `pm_ajay`, `or_mbp_pension`, `or_sweekruti`, `or_abadana`, `rj_old_age_pension`, `mp_social_security_pension`, `jh_sarvajan_pension`, `mp_sc_relief`, `mp_unmarried_pension`, `pmjay`, `pmjay_vay_vandana`, `jsy`, `jssk`, `pmsma`, `nikshay_poshan`, `rbsk`, `or_gjay`, `or_niramaya_medicines`, `ct_slum_health`, `nfsa`, `pmgkay`, `onorc`, `aay`, `or_sfss`, `or_aahaar_overview`, `rj_annapurna_rasoi`, `pmay_g`, `pmay_u`, `pm_janman_housing`, `jh_abua_awas`, `eshram`, `pm_sym`, `bocw`, `esic_abvky`, `or_construction_welfare`, `or_worker_death_funeral`, `up_migrant_support`, `mp_worker_tools`, `mp_worker_death`, `mp_worker_cycle`, `mp_labour_exgratia`, `pmjdy`, `pmjjby`, `pmsby`, `apy`, `dbt`, `pmmvy`, `mission_shakti`, `one_stop_centre`, `mission_vatsalya`, `poshan_2`, `sukanya_samriddhi`, `or_subhadra`, `or_mamata_pmmvy`, `ct_kanya_marriage`, `nsp`, `pm_yasasvi`, `sc_pre_matric`, `sc_post_matric`, `pm_poshan`, `pm_usp_csss`, `nmms`, `or_state_scholarships`, `or_laptop_dbt`, `jh_guruji_credit_card`, `vb_g_ram_g`, `mgnrega`, `pmkvy`, `ddu_gky`, `ncs`, `naps`, `pm_svanidhi`, `pmegp`, `mudra`, `stand_up_india`, `pm_vishwakarma`, `up_cm_yuva`, `up_yuva_swarojgar`, `ct_saksham_suraksha`, `ct_pauni_pasari`, `pmuy`, `pm_surya_ghar`, `sbm_g`, `jal_jeevan_mission`, `mp_lpg_refill`, `nalsa_legal_aid`, `nalsa_victim_compensation`, `hp_legal_aid`, `rail_concession_pwd`, `rail_concession_forms`, `od_bus_concession`, `tn_student_bus_pass`, `khelo_india`, `sportsperson_welfare`, `sportsperson_pension`, `or_artist_pension`, `pmgdisha`, `digilocker`, `common_service_centres`, `or_senior_pilgrimage`, `rj_senior_pilgrimage`, `hsrt`
- or · `nsap_old_age`, `nsap_widow`, `nsap_family`, `avyay`, `smile`, `pm_ajay`, `or_mbp_pension`, `or_sweekruti`, `or_abadana`, `rj_old_age_pension`, `mp_social_security_pension`, `jh_sarvajan_pension`, `mp_sc_relief`, `mp_unmarried_pension`, `pmjay`, `pmjay_vay_vandana`, `jsy`, `jssk`, `pmsma`, `nikshay_poshan`, `rbsk`, `or_gjay`, `or_niramaya_medicines`, `ct_slum_health`, `nfsa`, `pmgkay`, `onorc`, `aay`, `or_sfss`, `or_aahaar_overview`, `rj_annapurna_rasoi`, `pmay_g`, `pmay_u`, `pm_janman_housing`, `jh_abua_awas`, `eshram`, `pm_sym`, `bocw`, `esic_abvky`, `or_construction_welfare`, `or_worker_death_funeral`, `up_migrant_support`, `mp_worker_tools`, `mp_worker_death`, `mp_worker_cycle`, `mp_labour_exgratia`, `pmjdy`, `pmjjby`, `pmsby`, `apy`, `dbt`, `pmmvy`, `mission_shakti`, `one_stop_centre`, `mission_vatsalya`, `poshan_2`, `sukanya_samriddhi`, `or_subhadra`, `or_mamata_pmmvy`, `ct_kanya_marriage`, `nsp`, `pm_yasasvi`, `sc_pre_matric`, `sc_post_matric`, `pm_poshan`, `pm_usp_csss`, `nmms`, `or_state_scholarships`, `or_laptop_dbt`, `jh_guruji_credit_card`, `vb_g_ram_g`, `mgnrega`, `pmkvy`, `ddu_gky`, `ncs`, `naps`, `pm_svanidhi`, `pmegp`, `mudra`, `stand_up_india`, `pm_vishwakarma`, `up_cm_yuva`, `up_yuva_swarojgar`, `ct_saksham_suraksha`, `ct_pauni_pasari`, `pmuy`, `pm_surya_ghar`, `sbm_g`, `jal_jeevan_mission`, `mp_lpg_refill`, `nalsa_legal_aid`, `nalsa_victim_compensation`, `hp_legal_aid`, `rail_concession_pwd`, `rail_concession_forms`, `od_bus_concession`, `tn_student_bus_pass`, `khelo_india`, `sportsperson_welfare`, `sportsperson_pension`, `or_artist_pension`, `pmgdisha`, `digilocker`, `common_service_centres`, `or_senior_pilgrimage`, `rj_senior_pilgrimage`, `hsrt`

## State rollout

Bihar remains first in the state expansion queue. Its rollout is pending the card coverage and native passage targets shown above.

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

- Offline extraction received 787 sources and 8,084 passages with coverage gaps reported by the validator.
- The canonical source rule prioritizes the source's declared priority, then reviewed Hindi font mappings for identical PDFs, then the stable ID. The PMUY and maternal health source IDs remain available.
- This pass added source material on rural drinking water, nutrition, apprenticeship, pension applications and self-employment. Serving counts include only readable native material that passed the corpus checks.
- Disability and agriculture source, page, passage, card, glossary and evaluation records match main.
- The offline cache manifest covers 1,582 files and 301,789,596 bytes.
- Catalog build · open-schemes.json: 16 sectors, 105 schemes (76 with where + documents)
- Python tests · 34 passed in 19.39s
- Vitest with two workers · Test Files  23 passed | 1 skipped (24) · Tests  185 passed | 15 skipped (200)
- The app retrieval probe passed the 85% top-five floor in 72/72 sector-language groups, with a minimum of 87.5%.
- [Corpus validator](validation.md). The offline evaluator reports source-only coverage gaps separately from the app's source-or-scheme probe.

### Reviewed source exclusions

- src_r3_or_gvpy_official_application_2025 · robots.txt returned HTTP 403 [Official candidate](https://dhe.odisha.gov.in/en/node/196452)
- src_r3_dge_jobseeker_documents_notice · HTTP 404 [Official candidate](https://dge.gov.in/dge/sites/default/files/2022-10/NCS-E-Newsletter_February-2021.pdf)
- src_r3_cg_mahasamund_wcd_saksham_hi · The legacy district digest intermixes several programmes and does not give a current checklist for the named card. [Official candidate](https://mahasamund.gov.in/%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97-2/%E0%A4%AE%E0%A4%B9%E0%A4%BF%E0%A4%B2%E0%A4%BE-%E0%A4%8F%E0%A4%B5%E0%A4%82-%E0%A4%AC%E0%A4%BE%E0%A4%B2-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97/)
- src_r3_cg_durg_marriage_applicant_hi · The requested article extraction returned a broad district news listing. [Official candidate](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?param=FH7ymaJ8cxs%3D&type=hpO61XZFSWpDLJJfLrylMw%3D%3D)
- src_r3_ap_csc_service_guide · robots.txt unavailable (ConnectionError) [Official candidate](https://gramawardsachivalayam.ap.gov.in/GSWS/downloads/CSC/Services/FAQ%20on%20CSC%20Services.pdf)
- src_r3_dgt_naps2_bank_proof · no public scheme text passed the privacy screen [Official candidate](https://rdsdetamilnadu.dgt.gov.in/sites/default/files/2025-01/20%20DBT_0.pdf)
- src_r3_pib_poshan_takehome_access_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2251769&lang=2&reg=48)
- src_r3_pib_poshan_tracking_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158179&lang=2&reg=48)
- src_r3_pib_smile_eligibility_and_services_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154784&lang=2&reg=48)
- src_r3_goa_ihm_hsrt_enrolment · robots.txt unavailable (ConnectTimeout) [Official candidate](https://ihmgoa.gov.in/display/view/INTRODUCTION/29)
- src_r3_wcd_care_manual_routine_hi · The Hindi text layer intermixes glyph order and joins words across the page. [Official candidate](https://wcd.gov.in/documents/uploaded/1769768595.pdf)
- src_r3_jal_gp_water_handbook_hi · The intake URL resolves to the English handbook. [Official candidate](https://jaljeevanmission.gov.in/sites/default/files/guideline/GPHandbook_0.pdf)
- src_r3_pib_naps2_apply_identity_hi · Invalid IPv6 URL [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2157690&lang=2&reg=48)
- src_r3_nha_pmjay_patient_rights_hi · robots.txt disallows this URL [Official candidate](https://nha.gov.in/img/resources/Adhikar-Patra.pdf)
- src_r3_pib_pmjay_update_hi · Already present under a canonical official source ID. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346196&lang=2&reg=48)
- src_r3_pib_svanidhi_restructured_credit_hi · The URL returned a PM Vishwakarma release. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159999&lang=2&reg=48)
- src_r3_pib_poshan_school_meal_guidance_hi · Historic ministry review contains many programmes and little current applicant information. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1887890&lang=2&reg=48)
- src_r3_jh_cm_pension_2024_hi · The native layer contains damaged glyphs and pre-dates the current eligibility update. [Official candidate](https://cm.jharkhand.gov.in/sites/default/files/press-release/2024-11/Press_Release-1-04-09-2024%2528Hindi%2529.pdf)
- src_r3_or_scholarship_registration_guide · no accessible public body or links [Official candidate](https://scholarship.odisha.gov.in/website/registration-guideline)
- src_r3_or_gvpy_scholarship_portal_guide · no accessible public body or links [Official candidate](https://scholarship.odisha.gov.in/Admin/getAfile/eyJpdiI6IkRITXFVWVZNdVJwSnlKODFxT2FvVWc9PSIsInZhbHVlIjoiVUlJQkR6SHpOVWVBXC9kelNwREh4NGZtT1IrQnd5d1hiQnAwWDR2bUNqZU1ja3grTmlabGxEVGRQN1prM1IwR0xnQ1lCTXI2NVdTK3NMSUdPVmxvODRRPT0iLCJtYWMiOiIxZTc0MzM4Yzc0Yzk1ZmYzNTBkNzk1ZmQxZmE2NGM0NWI3ZDM0ZTgzZDU2NDJmOWRmZjgzMTc4ZmQzZmFhNDk4In0%3D)
- src_r3_pib_smile_portal_services_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156087&RegId=3&lang=2&reg=48)
- src_r3_cg_durg_ajay_selfemployment_hi · The local checklist was tied to a closed January 2026 call. A new district intake or standing form is still needed. [Official candidate](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?param=RpTgt7DQl%2BY%3D&type=TQwAi5bC7eg%3D)
- src_r3_wcd_poshan_portal_current · The approved public FAQ supports applicant requirements. The portal itself is primarily an Anganwadi worker and programme monitoring tool. [Official candidate](https://wcd.gov.in/offerings/poshan-tracker)
- src_r3_tn_csc_assisted_documents · robots.txt returned HTTP 403 [Official candidate](https://it.tn.gov.in/index.php/en/node/174)
- src_r3_pib_dgt_apprenticeship_odia · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2157511&lang=2&reg=48)
- src_r3_ncs_direct_jobseeker_manual · robots.txt unavailable (ConnectTimeout) [Official candidate](https://www.ncs.gov.in/User%20Manuals/Jobseeker%203.3.pdf)
- src_r3_ncs_direct_jobseeker_features · robots.txt unavailable (ReadTimeout) [Official candidate](https://www.ncs.gov.in/Documents/National%20Career%20Services%20Portal%20Features.pdf)
- src_r3_assam_pmgdisha_enrolment_historical · robots.txt unavailable (ReadTimeout) [Official candidate](https://it.assam.gov.in/sites/default/files/public_utility/PMGDISHA%20scheme%20detail%20booklet.pdf)
- src_r3_andhra_pmgdisha_history · robots.txt unavailable (ConnectionError) [Official candidate](https://gramawardsachivalayam.ap.gov.in/GSWS/downloads/CSC/Services/PMGDISHA.pdf)
- src_r3_pmayg_public_helpline_agenda · robots.txt unavailable (ReadTimeout) [Official candidate](https://rural.gov.in/sites/default/files/PRCAgenda.pdf)
- src_r3_finance_jansuraksha_helplines · robots.txt unavailable (ReadTimeout) [Official candidate](https://jansuraksha.gov.in/Performance.aspx)
- src_r3_pib_public_ration_redressal_or · robots.txt unavailable (ReadTimeout) [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155582&lang=2&reg=48)
- src_r3_pib_naps_apply_identity_iframe_hi · Invalid IPv6 URL [Official candidate](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2157690&lang=2&reg=48)
- src_r3_pib_naps_chambers_languages_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2286668&lang=2&reg=48)
- src_r3_wcd_poshan_kyc_frs_faq_a · The parallel FAQ has degraded Hindi text. The official design version has readable English and Hindi. [Official candidate](https://wcd.gov.in/documents/uploaded/1768217762_hMWviZLcCt.pdf)
- src_r3_pib_work_transition_features_hi · Already present under a canonical official source ID. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158526&lang=2&reg=3)
- src_r3_pib_work_start_process_hi · Already present under a canonical official source ID. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=3)
- src_r3_pib_health_insurance_services_or · Out of scope, a localized service example without standing requirements, or a link that returned another language. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2185349&lang=2&reg=3)
- src_r3_jjm_v2_official_operational_hi · The genuine official Hindi PDF has an unsupported character map and no readable match after the font review. [Official candidate](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf)
- src_r3_jjm_pani_samiti_native_hi · The surviving text still combines script substitutions and broken glyph order across the page. [Official candidate](https://jaljeevanmission.gov.in/sites/default/files/guideline/Margdarshika_for_Gram_Panchayat_and_Paani_Samiti_hindi.pdf)
- src_r3_pib_ration_food_reforms_or · Existing official URL, unrelated article, or a source without new standing requirements. [Official candidate](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48)
- src_r3_pib_ration_food_factsheet_or · Existing official URL, unrelated article, or a source without new standing requirements. [Official candidate](https://www.pib.gov.in/FactsheetDetails.aspx?ModuleId=16&NoteId=150480&id=150480&lang=2&reg=48)
- src_r3_pib_pmayg_rural_odia_public · This is mainly a road programme announcement. Its housing paragraph provides historical funding totals. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257352&lang=2&reg=48)
- src_r3_pib_public_banking_protection_or · The source is a broad radio address with a brief insurance reference. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278594&lang=2&reg=48)
- src_r3_pib_poshan_community_public_or · The source is a broad radio address with a brief nutrition reference. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2048721&lang=2&reg=48)
- src_r3_pib_skill_training_tools_public_or · Existing official URL, unrelated article, or a source without new standing requirements. [Official candidate](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2339804&lang=2&reg=48)
- src_r3_or_cmo_pension_print_or · The PDF text layer has broken Odia glyphs. The official HTML version is already in the corpus. [Official candidate](https://cm.odisha.gov.in/sites/default/files/2026-11/10-11-2026.pdf)
- src_r3_or_abadana_programme_criteria · robots.txt returned HTTP 403 [Official candidate](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINES%20ON%20ABADANA%20%28A%20Scheme%20for%20Welfare%20and%20Protection%20of%20Senior%20Citizens%29.pdf)
- src_r3_or_abadana_department_native · The official page is a heading and download index. [Official candidate](https://ssepd.odisha.gov.in/index.php/or/node/180550)
- src_r3_nhm_rbsk2_official_ops · robots.txt unavailable (ConnectTimeout) [Official candidate](https://nhm.gov.in/images/pdf/programmes/RBSK/RBSK%202.0_Operational_Guidelines_2026_English.pdf)
- src_r3_finance_jansuraksha_contact_official · The extracted page retained the header and navigation without a verified national contact number. [Official candidate](https://jansuraksha.gov.in/ContactUs.aspx)
- src_r3_finance_jansuraksha_states_official · The source contains state-specific bank desk numbers. No single national number can be assigned from this directory. [Official candidate](https://jansuraksha.gov.in/Files/StatewiseTollFree.pdf)
- src_r3_jh_cm_latest_pension_details · The page is a Republic Day address from an older programme period. [Official candidate](https://cm.jharkhand.gov.in/node/13861)
- src_r3_or_cmo_gjay_current_or · Existing official URL, unrelated article, or a source without new standing requirements. [Official candidate](https://cm.odisha.gov.in/or/latest-news/ayausamaana-bhaarata-gaopabanadhau-jana-araogaya-yaojanaa-o-ayausamaana-bayao-banadanaa)
- src_r3_or_jagatsinghpur_family_health_or · HTTP 404 [Official candidate](https://jagatsinghpur.odisha.gov.in/or/departments/health)
- src_r3_or_puri_family_health_or · The district overview cites old statistics and outdated scheme names. The directory sections were excluded. [Official candidate](https://puri.odisha.gov.in/departments/health)
- src_r3_negd_digilocker_access_hi · The site returned a largely English blog despite its Hindi URL. [Official candidate](https://negd.gov.in/hi/blog/digilocker-the-digital-briefcase-for-indias-authentic-e-documents/)
