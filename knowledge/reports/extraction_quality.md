# Indic extraction quality

The current Node loader rejects all non-English OCR. The pipeline accepts 300 DPI repair OCR only after the text gate passes.
Repaired OCR figures remain visible in the page transcription and are omitted from its retrieval excerpts.

| Language | Before (Node) | After (Node) | After (pipeline) |
| --- | ---: | ---: | ---: |
| en | 2332 | 2620 | 2620 |
| hi | 77 | 104 | 538 |
| or | 11 | 20 | 20 |

## Successful page repairs

| Method | Pages |
| --- | ---: |
| ocr_300_psm6 | 582 |
| mupdf_ligatures | 178 |
| pdfminer | 17 |

## Core disability scheme language coverage

| Scheme | Hindi | Odia | Official Odia evidence |
| --- | ---: | ---: | --- |
| adip | 65 | 4 | 2 source pages |
| pension | 18 | 5 | 4 source pages |
| post_matric | 115 | 1 | No official Odia text located in this build |
| pre_matric | 114 | 1 | No official Odia text located in this build |
| udid | 145 | 3 | No official Odia text located in this build |

## Sources

| Source | Language | Pages | Usable pages before → after | Methods |
| --- | --- | ---: | --- | --- |
| [src_adip_hi_guide](https://adip.depwd.gov.in/files/ADIP_Hindi.pdf) | hi | 34 | 0% → 100% | ocr_300_psm6 (28), pdfminer (2), mupdf_ligatures (4) |
| [src_adip_hi_html](https://depwd.gov.in/adip-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) | hi | 8 | 88% → 88% | official_html (8) |
| [src_adip_hi_orders](https://depwd.gov.in/%E0%A4%8F%E0%A4%A1%E0%A4%BF%E0%A4%AA/) | hi | 2 | 50% → 50% | official_html (2) |
| [src_nsap_nagaland_oct_2014](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf) | en | 56 | 84% → 84% | pdf_text (56) |
| [src_nsap_hindi_2022](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1887438&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_adip_hindi_pib_overview](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc2024930405901.pdf) | hi | 7 | 14% → 71% | ocr_300_psm6 (4), pdf_text (3) |
| [src_adip_hindi_pib_latest](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025122714001.pdf) | hi | 12 | 33% → 83% | ocr_300_psm6 (3), pdf_text (6), mupdf_ligatures (2), pdfminer (1) |
| [src_pm_kmy_disability_provision](https://www.manage.gov.in/fpoacademy/CGSchemes/PM%20Kisan%20Man%20dhan%20Yojana.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_od_pension_cm_quota](https://cm.odisha.gov.in/index.php/or/latest-news/madhaubaabau-paenasana-yaojanaarae-aitaihaasaika-padakasaepa-kaotaa-bayabasathaara) | or | 4 | 100% → 100% | official_html (4) |
| [src_adip_odia_pib_camp](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1604821&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_nsap_cabinet_odia_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323552&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_udid_scheme](https://depwd.gov.in/en/udid-scheme/) | en | 8 | 88% → 88% | official_html (8) |
| [src_udid_faq](https://depwd.gov.in/en/unique-disability-id-udid/) | en | 1 | 100% → 100% | official_html (1) |
| [src_udid_depwd](https://depwd.gov.in/en/document-category/udid/) | en | 2 | 100% → 100% | official_html (2) |
| [src_adip_scheme](https://depwd.gov.in/en/adip-scheme/) | en | 8 | 88% → 88% | official_html (8) |
| [src_adip_notices](https://depwd.gov.in/en/adip/) | en | 2 | 50% → 50% | official_html (2) |
| [src_adip_guidelines_en](https://adip.depwd.gov.in/files/ADIP_English.pdf) | en | 18 | 100% → 100% | pdf_text (18) |
| [src_alimco_products](https://alimco.in/ProductsDivyang) | en | 1 | 100% → 100% | official_html (1) |
| [src_alimco_product_list](https://alimco.in/content/862_1_Product%20List) | en | 2 | 50% → 50% | official_html (2) |
| [src_alimco_faq](https://alimco.in/content/5231_1_FAQ) | en | 10 | 90% → 90% | official_html (10) |
| [src_nsap_approval](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323264&lang=1&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_nsap_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=1&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_nsap_pib_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=2&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_nsap_approval_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323264&lang=2&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_scholarship_list](https://depwd.gov.in/en/scholarship/) | en | 1 | 100% → 100% | official_html (1) |
| [src_scholarship_revision_2024](https://depwd.gov.in/en/revision-of-the-existing-guidelines-of-the-scheme-of-scholarship-for-students-with-disabilities/) | en | 1 | 100% → 100% | official_html (1) |
| [src_pre_matric](https://depwd.gov.in/en/scholership-schemes-pre-matric/) | en | 8 | 100% → 100% | official_html (8) |
| [src_post_matric](https://depwd.gov.in/en/scholarship-post-matric/) | en | 9 | 89% → 89% | official_html (9) |
| [src_scholarship_nsp](https://scholarships.gov.in/) | en | 7 | 29% → 29% | official_html (7) |
| [src_scholarship_nsp_list](https://scholarships.gov.in/All-Scholarships.action) | en | 32 | 56% → 56% | official_html (32) |
| [src_scholarship_nsp_news](https://scholarships.gov.in/fresh1819/ViewMoreAnnouncement) | en | 1 | 100% → 100% | official_html (1) |
| [src_scholarship_nsp_registration](https://depwd.gov.in/en/national-scholarship-portal-is-now-open-for-students/) | en | 2 | 50% → 50% | official_html (2) |
| [src_scholarship_depwd_old](https://depwd.gov.in/en/the-national-scholarship-portal-will-be-open-from-1st-june-2024-for-the-academic-year-2024-25/) | en | 1 | 100% → 100% | official_html (1) |
| [src_udid_project](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/09/202609091153913762.pdf) | en | 14 | 100% → 100% | pdf_text (14) |
| [src_udid_rejections](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/02/20260220714599628.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_udid_fraud](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/11/202511251356091490.pdf) | en | 7 | 100% → 100% | pdf_text (7) |
| [src_udid_kyc](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/11/202511201194470018.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_udid_aadhaar_children](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/11/202511121358378388.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_udid_aadhaar_adults](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/11/20251112208469924.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_udid_self_service](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/10/202510302056014020.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_udid_medical_board](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20251015705074974.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_udid_deactivate](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/02/202502201996517096.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_udid_rules_2024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/20241023621746570.pdf) | en | 20 | 45% → 95% | ocr_300_psm6 (10), pdf_text (10) |
| [src_udid_renewal](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/202410231048738934.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_udid_delivery_2024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240923959426516.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_udid_below_40](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/202407301669930458.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_udid_appeal](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/202407031946305539.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_udid_change](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240918800561361.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_udid_aadhaar_notice_a](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/2024031982180002.pdf) | en | 4 | 50% → 100% | ocr_300_psm6 (2), pdf_text (2) |
| [src_udid_aadhaar_notice_c](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/202403191325681383.pdf) | en | 5 | 40% → 80% | ocr_300_psm6 (2), pdf_text (3) |
| [src_adip_revision_2024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202409271355861874.pdf) | en | 19 | 100% → 100% | pdf_text (19) |
| [src_adip_device_schedule](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf) | en | 103 | 86% → 86% | pdf_text (103) |
| [src_adip_alimco_notice](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/02/202402191670048839.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_adip_school_memo](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/12/202405091095844660.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_adip_aadhaar_children](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202406281912344122.pdf) | en | 5 | 40% → 80% | ocr_300_psm6 (2), pdf_text (3) |
| [src_scholarship_csc](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240902773215943.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_scholarship_revision_2025](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/09/202509111852335844.pdf) | en | 7 | 100% → 100% | pdf_text (7) |
| [src_scholarship_umbrella_2024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202409261656732428.pdf) | en | 61 | 100% → 100% | pdf_text (61) |
| [src_scholarship_aadhaar_kids](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/20240627464634976.pdf) | en | 6 | 33% → 83% | ocr_300_psm6 (3), pdf_text (3) |
| [src_scholarship_aadhaar_adults](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202406271755784991.pdf) | en | 6 | 33% → 83% | ocr_300_psm6 (3), pdf_text (3) |
| [src_nsap_lok_sabha](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/05/20260526963824969.pdf) | en | 3 | 100% → 100% | official_html (3) |
| [src_udid_scheme_hi](https://depwd.gov.in/udid-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) | hi | 8 | 88% → 88% | official_html (8) |
| [src_udid_procedures_hi](https://depwd.gov.in/%E0%A4%B8%E0%A4%BF%E0%A4%AA%E0%A4%A1%E0%A4%BE/%E0%A4%B5%E0%A4%BF%E0%A4%B6%E0%A4%BF%E0%A4%B7%E0%A5%8D%E0%A4%9F-%E0%A4%A6%E0%A4%BF%E0%A4%B5%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%82%E0%A4%97%E0%A4%A4%E0%A4%BE-%E0%A4%AA%E0%A4%B9%E0%A4%9A%E0%A4%BE%E0%A4%A8/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_pre_matric_hi](https://depwd.gov.in/%E0%A4%A6%E0%A4%BF%E0%A4%B5%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%82%E0%A4%97-%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%82-%E0%A4%95%E0%A5%87-%E0%A4%B2%E0%A4%BF%E0%A4%8F-%E0%A4%AA/) | hi | 9 | 89% → 89% | official_html (9) |
| [src_scholarships_hi](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) | hi | 11 | 0% → 0% | official_html (11) |
| [src_scholarship_list_hi](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_adip_devices_hi](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240710251598775.pdf) | en | 103 | 98% → 100% | ocr_300_psm6 (2), pdf_text (101) |
| [src_adip_news_hi](https://cdnbbsr.s3waas.gov.in/s3466accbac9a66b805ba50e42ad715740/uploads/2026/10/20261001516058561.pdf) | hi | 1 | 100% → 100% | official_html (1) |
| [src_adip_kit_hi](https://cdnbbsr.s3waas.gov.in/s33baa271bc35fe054c86928f7016e8ae6/uploads/2025/02/202502111467114957.pdf) | hi | 1 | 100% → 100% | pdf_text (1) |
| [src_scholarship_merged_hi](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf) | hi | 56 | 0% → 96% | pdf_text (2), ocr_300_psm6 (53), pdfminer (1) |
| [src_scholarship_umbrella_hi](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/202406271062600308.pdf) | hi | 67 | 0% → 99% | pdf_text (1), ocr_300_psm6 (64), pdfminer (2) |
| [src_scholarship_intro](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311281398311524.pdf) | en | 51 | 100% → 100% | pdf_text (51) |
| [src_scholarship_years_summary](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240702579676785.pdf) | en | 8 | 100% → 100% | pdf_text (8) |
| [src_nsap_pib_hindi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2326687&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_nsap_hindi_cabinet](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323336&lang=1&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_nsap_hindi_background](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=3) | hi | 3 | 33% → 33% | official_html (3) |
| [src_nsap_eligibility_historical](https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=90833) | en | 1 | 100% → 100% | official_html (1) |
| [src_udid_assessment_2026](https://egazette.gov.in/WriteReadData/2026/278066.pdf) | en | 370 | 36% → 69% | ocr_300_psm6 (119), pdf_text (248), mupdf_ligatures (3) |
| [src_udid_assessment_2024_mirror](https://cdnbbsr.s3waas.gov.in/s31177967c7957072da3dc1db4ceb30e7a/uploads/2024/08/20240830222289752.pdf) | en | 78 | 96% → 96% | pdf_text (78) |
| [src_nsap_eligibility_2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210378&lang=1&reg=1) | en | 2 | 50% → 50% | official_html (2) |
| [src_nsap_process](https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=112396) | en | 1 | 100% → 100% | official_html (1) |
| [src_nsap_om_2011](https://cdnbbsr.s3waas.gov.in/s357bafb2c2dfeefba931bb03a835b1fa9/uploads/2025/02/20250204129200061.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_nsap_cabinet_full](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323266&lang=1&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_adip_notices_8057598525](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311092094557646.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_adip_notices_9cd5b7d61f](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/202403071770806875.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_adip_notices_e44c3beefa](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/20251209381487630.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_adip_notices_5cbd39366f](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/20240628430961117.pdf) | en | 5 | 40% → 80% | ocr_300_psm6 (2), pdf_text (3) |
| [src_adip_notices_a3342fe024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/202512092129496533.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_alimco_product_list_e63486615c](https://alimco.in/WriteReadData/UserFiles/file/10YearsSW6A.pdf) | en | 1 | 0% → 0% | pdf_text (1) |
| [src_scholarship_list_9ba7ba79ff](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/02/202502251897593811.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_scholarship_list_a9834b329b](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240924971476317.pdf) | en | 20 | 100% → 100% | pdf_text (20) |
| [src_scholarship_list_0402a92674](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/08/202408011781047785.pdf) | en | 11 | 100% → 100% | pdf_text (11) |
| [src_scholarship_list_hi_2f77a64420](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512222046330396.pdf) | hi | 7 | 0% → 100% | ocr_300_psm6 (7) |
| [src_scholarship_list_hi_3af1792b3b](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512161304541082.pdf) | hi | 8 | 0% → 100% | ocr_300_psm6 (8) |
| [src_scholarship_list_hi_ff189b63a2](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2025/12/202512161236975896.pdf) | hi | 1 | 0% → 100% | ocr_300_psm6 (1) |
| [src_scholarship_list_hi_75fdd5dd24](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/08/202408291294666205.pdf) | hi | 14 | 36% → 100% | ocr_300_psm6 (9), pdf_text (5) |
| [src_scholarship_list_hi_61a0d5334b](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/02/202406271189878154.pdf) | hi | 16 | 62% → 100% | ocr_300_psm6 (5), pdf_text (10), mupdf_ligatures (1) |
| [src_scholarship_list_hi_a8e35b2876](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/01/20240129308062595.pdf) | hi | 2 | 0% → 100% | ocr_300_psm6 (1), pdfminer (1) |
| [src_yavatmal_disabled_farm](https://zpyavatmal.gov.in/en/scheme/social-welfare/) | en | 1 | 0% → 0% | official_html (1) |
| [src_rpwd_rules](https://depwd.gov.in/en/rules-regulations/) | en | 6 | 83% → 83% | official_html (6) |
| [src_rpwd_rules_2024](https://depwd.gov.in/en/the-rights-of-persons-with-disabilities-amendment-rules-2024/) | en | 1 | 100% → 100% | official_html (1) |
| [src_ccpd_faq](https://ccpd.nic.in/faqs/) | en | 2 | 50% → 50% | official_html (2) |
| [src_ccpd_portal](https://ccpd.nic.in/) | en | 13 | 85% → 85% | official_html (13) |
| [src_ccpd_complaints](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/03/20260318937437154.pdf) | en | 18 | 94% → 94% | pdf_text (18) |
| [src_depwd_grievance](https://depwd.gov.in/en/public-grievance/) | en | 3 | 67% → 67% | official_html (3) |
| [src_rpwd_access_education](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf) | en | 228 | 46% → 86% | ocr_300_psm6 (82), pdf_text (139), pdfminer (7) |
| [src_rpwd_access_rail](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf) | en | 54 | 41% → 70% | ocr_300_psm6 (16), pdf_text (38) |
| [src_rpwd_access_rural](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301414819462.pdf) | en | 35 | 43% → 94% | ocr_300_psm6 (18), pdf_text (17) |
| [src_rpwd_access_health](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291347281424.pdf) | en | 72 | 44% → 99% | ocr_300_psm6 (39), pdf_text (33) |
| [src_rpwd_access_bus](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf) | en | 232 | 81% → 92% | ocr_300_psm6 (23), pdfminer (1), pdf_text (208) |
| [src_rpwd_act_cdn](https://cdnbbsr.s3waas.gov.in/s357fbe8231f31f7d3a4a659e37521fb74/uploads/2025/03/20250326965690173.pdf) | en | 35 | 100% → 100% | pdf_text (35) |
| [src_rpwd_rules_gazette](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/04/2023040646.pdf) | en | 21 | 95% → 95% | pdf_text (21) |
| [src_rpwd_access_water](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/01/20240131517680300.pdf) | en | 33 | 42% → 97% | ocr_300_psm6 (18), pdf_text (15) |
| [src_rpwd_access_sports](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/20231129537749278.pdf) | en | 43 | 95% → 100% | ocr_300_psm6 (2), pdf_text (41) |
| [src_rpwd_access_culture](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291184530998.pdf) | en | 24 | 96% → 100% | ocr_300_psm6 (1), pdf_text (23) |
| [src_rpwd_access_ict](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf) | en | 171 | 83% → 84% | ocr_300_psm6 (2), pdf_text (169) |
| [src_rpwd_handbook](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240930824409118.pdf) | en | 68 | 94% → 94% | pdf_text (68) |
| [src_ccpd_portal_4f24f0bd15](https://ccpd.nic.in/circular-no-cc-1102241-7-2026-dated-01-06-2026/) | en | 2 | 50% → 50% | official_html (2) |
| [src_od_complaint](https://sambalpur.odisha.gov.in/en/more/serviceshow-file-complain-disability-commission-0) | en | 3 | 67% → 67% | official_html (3) |
| [src_od_rti_districts](https://rtiodisha.gov.in/Departments/84) | en | 1 | 100% → 100% | official_html (1) |
| [src_od_sambalpur_bus](https://sambalpur.odisha.gov.in/en) | en | 3 | 67% → 67% | official_html (3) |
| [src_od_gajapati](https://gajapati.odisha.gov.in/en/departments/district-social-security-office) | en | 5 | 100% → 100% | official_html (5) |
| [src_od_banishree_cdn](https://cdnbbsr.s3waas.gov.in/s39fb7b048c96d44a0337f049e0a61ff06/uploads/2024/07/202407262136457009.pdf) | en | 1 | 100% → 100% | official_html (1) |
| [src_od_bbsa_cdn](https://cdnbbsr.s3waas.gov.in/s39fb7b048c96d44a0337f049e0a61ff06/uploads/2024/07/20240702790647866.pdf) | en | 4 | 100% → 100% | official_html (4) |
| [src_od_madhu_cdn](https://cdnbbsr.s3waas.gov.in/s384ddfb34126fc3a48ee38d7044e87276/uploads/2023/08/202308181215716897.pdf) | en | 8 | 100% → 100% | pdf_text (8) |
| [src_od_benchmark_rights](https://cdnbbsr.s3waas.gov.in/s39fb7b048c96d44a0337f049e0a61ff06/uploads/2024/07/202407021451874557.pdf) | en | 2 | 100% → 100% | official_html (2) |
| [src_od_marriage_bhadrak_form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf) | en | 5 | 0% → 0% | pdf_text (5) |
| [src_od_igndps_or_form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032658.pdf) | or | 2 | 0% → 0% | pdf_text (2) |
| [src_od_mbpy_or_form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032655.pdf) | or | 2 | 0% → 0% | pdf_text (2) |
| [src_od_banishree_or_form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032610.pdf) | en | 2 | 0% → 0% | pdf_text (2) |
| [src_od_disability_scholarship_or_form](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032695.pdf) | en | 2 | 0% → 0% | pdf_text (2) |
| [src_od_bhadrak_forms](https://bhadrak.odisha.gov.in/or/more/form) | or | 2 | 100% → 100% | official_html (2) |
| [src_ddrs](https://depwd.gov.in/en/ddrs/) | en | 3 | 100% → 100% | official_html (3) |
| [src_sipda](https://depwd.gov.in/en/sipda/) | en | 2 | 50% → 50% | official_html (2) |
| [src_top_class_fellowship](https://depwd.gov.in/en/scholarship-top-class-fellowship/) | en | 9 | 89% → 89% | official_html (9) |
| [src_ndfdc](https://depwd.gov.in/en/organization/national-divyangjan-finance-and-development-corporation/) | en | 1 | 100% → 100% | official_html (1) |
| [src_railway_concession](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655) | en | 1 | 100% → 100% | official_html (1) |
| [src_niramaya](https://cdnbbsr.s3waas.gov.in/s3300891a62162b960cf02ce3827bb363c/uploads/2025/12/202512191727137408.pdf) | en | 9 | 89% → 89% | pdf_text (9) |
| [src_alimco_distribution](https://alimco.in/) | en | 18 | 67% → 67% | official_html (18) |
| [src_depwd_materials](https://depwd.gov.in/en/dalm-project-2/) | en | 9 | 67% → 67% | official_html (9) |
| [src_depwd_fund](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/) | en | 8 | 62% → 62% | official_html (8) |
| [src_ddrs_guidelines](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202410081280011808.pdf) | en | 137 | 99% → 99% | pdf_text (137) |
| [src_sipda_cdn](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/10/20261023906437871.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_dalm_cdn](https://cdnbbsr.s3waas.gov.in/s36ee69d3769e832ec77c9584e0b7ba112/uploads/2026/08/20260831678048704.pdf) | en | 21 | 100% → 100% | pdf_text (21) |
| [src_ddrc_guidelines](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf) | en | 96 | 95% → 95% | pdf_text (96) |
| [src_ag_pk_portal](https://pmkisan.gov.in/) | en | 2 | 100% → 100% | official_html (2) |
| [src_ag_pk_rules](https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines%28English%29.pdf) | en | 12 | 100% → 100% | pdf_text (12) |
| [src_ag_pk_status](https://pmkisan.gov.in/BeneficiaryStatus_New.aspx) | en | 4 | 50% → 50% | official_html (4) |
| [src_ag_pk_help](https://pmkisan.gov.in/Grievance.aspx) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pk_hi_note](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc202581597301.pdf) | hi | 8 | 88% → 88% | pdf_text (8) |
| [src_ag_pk_hi_operations](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc2025811604601.pdf) | hi | 11 | 91% → 100% | pdf_text (10), ocr_300_psm6 (1) |
| [src_ag_pk_en_note](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/feb/doc2025217504301.pdf) | en | 7 | 86% → 86% | pdf_text (7) |
| [src_ag_pk_release_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2250290&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_ag_fb_rules](https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf) | en | 99 | 100% → 100% | pdf_text (99) |
| [src_ag_fb_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_fb_pib_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197713&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_fb_pib_hi2](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1548123&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_ag_kcc_hi](https://chdanimalhusbandry.gov.in/pdf/KCC%20guidelines.pdf) | en | 23 | 100% → 100% | pdf_text (23) |
| [src_ag_kcc_rajasthan](https://rajkisan.rajasthan.gov.in/WebsiteNew/kcc.html) | hi | 7 | 71% → 71% | official_html (7) |
| [src_ag_kcc_pib](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157771&id=157771&lang=2&reg=48) | en | 3 | 33% → 33% | official_html (3) |
| [src_ag_kcc_pib_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2330416&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_ag_kcc_pib_en](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238004&lang=1&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_ag_kmy_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053142&lang=2&noshow=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_kmy_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2132139&lang=1&reg=46) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_kmy_mp](https://cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=914&pointvalue=5&status=BySchemeFor) | hi | 1 | 100% → 100% | official_html (1) |
| [src_ag_fb_rules_current_mh](https://krishi.maharashtra.gov.in/Site/Upload/GR/OG%20titled%20as%20Operational%20Guidelines%20Kharif%2023%20for%20the%20implementation%20of%20PMFBY%20and%20RWBCIS%20From%20Kharif%202023%20onwards-reg%20%282%29.pdf) | en | 190 | 100% → 100% | pdf_text (190) |
| [src_ag_fb_native_hi_more](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48) | en | 3 | 33% → 33% | official_html (3) |
| [src_ag_kcc_hindi_release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2237736&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pk_registration](https://www.pmkisan.gov.in/RegistrationFormupdated.aspx) | en | 3 | 100% → 100% | official_html (3) |
| [src_ag_kmy_rules](https://pmkisan.gov.in/Documents/PM-KMY%20-%20Operational%20Guidelines.pdf) | en | 33 | 94% → 100% | pdf_text (31), ocr_300_psm6 (2) |
| [src_ag_kmy_salient](https://pmkisan.gov.in/Documents/PM-KMY%20-%20Salient%20Features.pdf) | en | 5 | 60% → 100% | pdf_text (3), ocr_300_psm6 (1), mupdf_ligatures (1) |
| [src_ag_kmy_pib_guide](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc202499390501.pdf) | en | 5 | 80% → 80% | pdf_text (5) |
| [src_ag_kmy_pib_recent](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159959&lang=1&reg=48) | en | 3 | 33% → 33% | official_html (3) |
| [src_ag_kmy_pib_recent_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2309204&lang=2&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_ag_kmy_pib_hi_mar](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026327834701.pdf) | hi | 18 | 44% → 89% | mupdf_ligatures (8), pdf_text (10) |
| [src_ag_kmy_release_hi_2](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2309450&lang=2&reg=6) | hi | 2 | 50% → 50% | official_html (2) |
| [src_ag_pk_pib_recent](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157883&lang=1&reg=46) | hi | 3 | 33% → 33% | official_html (3) |
| [src_ag_pk_hi_payments](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026319830101.pdf) | hi | 8 | 88% → 100% | pdf_text (7), ocr_300_psm6 (1) |
| [src_ag_pk_hi_brief](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700501.pdf) | hi | 11 | 9% → 91% | mupdf_ligatures (2), ocr_300_psm6 (7), pdf_text (2) |
| [src_ag_pk_local_languages](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298045&lang=38&reg=40) | hi | 1 | 100% → 100% | official_html (1) |
| [src_ag_fb_hi_note](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157951&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_ag_fb_hi_rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2035140&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_ag_fb_kharif_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2191224&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_ag_fb_pib_2026_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2304549&lang=2&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_ag_fb_pib_2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159760&id=159760&lang=1&reg=3) | en | 3 | 33% → 33% | official_html (3) |
| [src_ag_rwbcis_2026_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289028&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pk_odia_pib](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156164&id=156164&lang=2&reg=48) | or | 3 | 33% → 33% | official_html (3) |
| [src_ag_kmy_manage](https://www.manage.gov.in/fpoacademy/CGSchemes/PM%20Kisan%20Man%20dhan%20Yojana.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_ag_odcm_portal](https://cmkisan.odisha.gov.in/) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_odcm_rules](https://cmkisan.odisha.gov.in/pdf/CM-KISAN-Guideline.pdf) | en | 5 | 100% → 100% | pdf_text (5) |
| [src_ag_odcm_inclusion](https://cmkisan.odisha.gov.in/pdf/InclusionOfCm-Scheme.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_ag_odcm_faq](https://cmkisan.odisha.gov.in/faq.html) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_odcm_gazette](https://egazette.odisha.gov.in/extraordinary_archival_dept/79/11) | en | 7 | 43% → 43% | official_html (7) |
| [src_ag_od_statistics](https://des.odisha.gov.in/od/pages/agriculture-statistics) | or | 4 | 100% → 100% | official_html (4) |
| [src_ag_rwbcis_current_portal](https://pmfby.gov.in/pdf/RWBCIS_Revised_Guidelines_1.pdf) | en | 19 | 100% → 100% | pdf_text (19) |
| [src_ag_cmkisan_latest_od](https://cm.odisha.gov.in/or/latest-news/41-lakasarau-adhaika-caasai-paraibaaranakau-mailailaa-saiema-kaisaanara-panacama) | or | 4 | 100% → 100% | official_html (4) |
| [src_ag_yavatmal_disabled_farm](https://zpyavatmal.gov.in/en/scheme/social-welfare/) | en | 1 | 0% → 0% | official_html (1) |
| [src_ag_od_units](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf) | en | 8 | 12% → 12% | pdf_text (8) |
| [src_ag_od_demarcation](https://odisharevenueservices.nic.in/Doc/Procedure%20to%20apply%20for%20demarcation%20of%20%20land_Private%20Individual.pdf) | en | 8 | 88% → 88% | pdf_text (8) |
| [src_ag_pdm_rules](https://horticulture.bihar.gov.in/HORTMIS/PMKSY/Documents/Revised_PDMC_Operational_Guidelines2023.pdf) | en | 23 | 100% → 100% | pdf_text (23) |
| [src_ag_pdm_prior](https://pmksy.gov.in/microirrigation/Archive/Revised%20PDMC%20GL%202021.pdf) | en | 23 | 96% → 96% | pdf_text (23) |
| [src_ag_kusum_rules](https://cdnbbsr.s3waas.gov.in/s3716e1b8c6cd17b771da77391355749f3/uploads/2024/01/20240118413909461.pdf) | en | 73 | 100% → 100% | pdf_text (73) |
| [src_ag_smam_gov_archive](https://samarth.powermin.gov.in/content/policies/6190b6bb-00a7-4c4e-bd54-e34e6b0ca1a1.pdf) | en | 90 | 100% → 100% | pdf_text (90) |
| [src_ag_smam_uk](https://agriculture.uk.gov.in/scheme/sub-mission-on-agriculture-mechanization-smam/) | en | 6 | 33% → 33% | official_html (6) |
| [src_ag_enam_registration](https://enam.gov.in/resources/registration-guideline) | en | 8 | 75% → 75% | official_html (8) |
| [src_ag_od_dist_ag](https://malkangiri.odisha.gov.in/en/departments/agriculture) | en | 17 | 53% → 53% | official_html (17) |
| [src_ag_soil_rules](https://soilhealth.dac.gov.in/files/FAQ_Final_English.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_ag_soil_manual](https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf) | en | 31 | 90% → 90% | pdf_text (31) |
| [src_ag_soil_portal](https://ies.gov.in/arthapedia/concept/soil-health-card-shc) | en | 8 | 88% → 88% | official_html (8) |
| [src_ag_smam_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2297647&lang=1&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pmmsy_revisions](https://www.dof.gov.in/static/uploads/2025/08/52d7d3eb0bb1c9c4edc98f4bb1831ffd.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_ag_pkvy_pib_active](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294368&lang=1&reg=1) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pkvy_regenerative](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159690&lang=1&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_ag_units_uttarakhand](https://uaoa.gov.in/sites/default/files/2025-09/Revenue%20Records%20and%20Arrangement%20of%20Holdings.pdf) | en | 1 | 0% → 0% | pdf_text (1) |
| [src_ag_units_mdds](https://docs.apisetu.gov.in/document-central/mdds/Annexure.html) | en | 1 | 0% → 0% | official_html (1) |
| [src_ag_kusum_extension_2026](https://apipmk.mnre.gov.in/api/Master_Document_Landing/SliderImage?docid=208&docspid=41) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_ag_pmmsy_august_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2297706&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pmmsy_july_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290431&lang=1&reg=22) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_pdm_puducherry](https://styandptg.py.gov.in/2025/MARCH/EXTRAORDINARYPART-II/1/18-PART-II%20dated%2019-03-2025.pdf) | en | 11 | 100% → 100% | pdf_text (11) |
| [src_ag_pdm_mh](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) | en | 15 | 40% → 40% | official_html (15) |
| [src_ag_pdm_manage](https://www.manage.gov.in/fpoacademy/CGSchemes/PMKSY.pdf) | en | 5 | 100% → 100% | pdf_text (5) |
| [src_ag_pkvy_sikkim](https://agri.sikkim.gov.in/Scheme/AgriSchemeDetail?SchemeID=9) | en | 2 | 100% → 100% | official_html (2) |
| [src_ag_pkvy_faq_pib](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=155374&reg=48&lang=2) | en | 2 | 50% → 50% | official_html (2) |
| [src_ag_pkvy_implementation_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2099756&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_enam_farmers_faq](https://enam.gov.in/stakeholders-Involved/farmers) | en | 10 | 80% → 80% | official_html (10) |
| [src_ag_enam_functions_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2225985&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_ag_enam_elearning](https://elearning.enam.gov.in/local/staticpage/view.php?page=guest) | en | 13 | 92% → 92% | official_html (13) |
| [src_ag_sdrf_rules](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf) | en | 44 | 61% → 61% | pdf_text (44) |
| [src_nsap_widow](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323264&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_nsap_family](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160529&lang=1&reg=3) | en | 3 | 33% → 33% | official_html (3) |
| [src_or_mbp_pension](https://ssepd.odisha.gov.in/index.php/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy) | en | 1 | 0% → 0% | official_html (1) |
| [src_or_sweekruti](https://ssepd.odisha.gov.in/sites/default/files/2026-02/SWEEKRUTI%20GAZETTE%20NOTIFICATION_0.pdf) | en | 13 | 100% → 100% | pdf_text (13) |
| [src_or_abadana](https://ssepd.odisha.gov.in/index.php/or/node/180550) | en | 1 | 0% → 0% | official_html (1) |
| [src_nsap_welfare_manual](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf) | en | 40 | 98% → 98% | pdf_text (40) |
| [src_nsap_welfare_odia](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323552&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_wave1_official_08](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2327498&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_09](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241901&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_wave1_official_10](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2312584&lang=1&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_wave1_official_11](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2265530&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_18](https://www.dord.gov.in/static/uploads/2026/05/2caa23517623f55bf4bc5521b2d3da5e.pdf) | en | 59 | 98% → 98% | pdf_text (59) |
| [src_rj_old_age_pension](https://sje.rajasthan.gov.in/Schemes/pension_old_age.pdf) | hi | 19 | 0% → 95% | ocr_300_psm6 (18), pdf_text (1) |
| [src_jh_sarvajan_pension](https://cm.jharkhand.gov.in/sites/default/files/press-release/2026-02/Press_Release-2-03-02-2026%28Hindi%29.pdf) | hi | 4 | 100% → 100% | pdf_text (4) |
| [src_mp_sc_relief](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=14) | hi | 2 | 50% → 50% | official_html (2) |
| [src_mp_unmarried_pension](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=572) | hi | 2 | 50% → 50% | official_html (2) |
| [src_mp_samagra_pension](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=355) | hi | 2 | 50% → 50% | official_html (2) |
| [src_smile_pib_update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2159470&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_avyay_dec2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2345800&lang=1&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_pm_ajay_pib_oct2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160188&id=160188&lang=2&reg=48) | en | 3 | 33% → 33% | official_html (3) |
| [src_r2_mbp_application](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf) | hi | 4 | 0% → 0% | pdf_text (4) |
| [src_r2_mbp_department](https://ssepd.odisha.gov.in/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy) | en | 1 | 0% → 0% | official_html (1) |
| [src_r2_hi_nsap_rename](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323330&lang=3&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2_hi_nsap_access](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294320&lang=2&reg=48) | hi | 1 | 0% → 0% | official_html (1) |
| [src_r2_or_dhenkanal_forms](https://dhenkanal.odisha.gov.in/more/form) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2_abadana_guidelines](https://ssepd.odisha.gov.in/sites/default/files/2024-04/ABADANA%20guidelines.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_r2_mbp_cm](https://cm.odisha.gov.in/en/node/1832) | en | 4 | 100% → 100% | official_html (4) |
| [src_r2_mbp_eligible](https://ssepd.odisha.gov.in/or/schemes-programmes/schemes/madhau-baabau-paenasana-yaojanaa) | en | 4 | 75% → 75% | official_html (4) |
| [src_r2c_dhenkanal_mbp_or](https://dhenkanal.odisha.gov.in/more/servicesmadhaubaabau-bhatataa-yaojanaaemabaipaiwaai) | or | 3 | 100% → 100% | official_html (3) |
| [src_r2c_nsap_hi_policy](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_nsap_cabinet_revised_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323336&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_nsap_cabinet_revised_en](https://www.pib.gov.in/PressReleasepage.aspx?PRID=2323264&l=&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_nsap_operations_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_nsap_renamed_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_nsap_flexible_disburse_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187330&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_sweekruti_district_public](https://ssepd.odisha.gov.in/sites/default/files/2024-01/Guideline%20on%20Sweekruti.pdf) | en | 7 | 100% → 100% | pdf_text (7) |
| [src_r2c_avyay_tele_assist_en](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314163&lang=1&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_r2c_avyay_overview_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287164&lang=2&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_r2c_gajapati_services_or](https://gajapati.odisha.gov.in/departments/jailalaa-saamaajaika-saurakasaa-kaarayayaalaya) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_or_mbp_cmo_changes](https://cm.odisha.gov.in/index.php/or/latest-news/madhaubaabau-paenasana-yaojanaarae-aitaihaasaika-padakasaepa-kaotaa-bayabasathaara) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_or_mbp_dhenkanal_department](https://dhenkanal.odisha.gov.in/departments/jailalaa-saamaajaika-saurakasaa-kaarayayaalaya) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_smile_pib_2026_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2226262&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_pm_ajay_hindi_details](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154386&id=154386&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_nsap_manipur_form](https://socialwelfare.mn.gov.in/media/filer_public/08/23/08236136-ac0c-46b6-a34e-c48164f59061/nsapapplicationform.pdf) | en | 2 | 50% → 50% | pdf_text (2) |
| [src_r3_or_mbp_gajapati_dept](https://gajapati.odisha.gov.in/departments/jailalaa-saamaajaika-saurakasaa-kaarayayaalaya) | or | 14 | 100% → 100% | official_html (14) |
| [src_r3_rj_sje_pension_hindi_service](https://sje.rajasthan.gov.in/schemes/Pension.html) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_or_subarnapur_pension_forms_or](https://subarnapur.odisha.gov.in/more/forms) | or | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_nsap_worker_pension_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2330729&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_jh_social_security_application_checklist](https://jharsewa.jharkhand.gov.in/getServiceDesc.html?grievDefined=1&serviceId=3590001&state=20) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3_jh_seraikela_pension_update_hi](https://seraikela.nic.in/%E0%A4%B8%E0%A5%82%E0%A4%9A%E0%A4%A8%E0%A4%BE-%E0%A4%AD%E0%A4%B5%E0%A4%A8-%E0%A4%B8%E0%A4%B0%E0%A4%BE%E0%A4%AF%E0%A4%95%E0%A5%87%E0%A4%B2%E0%A4%BE-%E0%A4%96%E0%A4%B0%E0%A4%B8%E0%A4%BE-33/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_ajay_expansion_application_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2312627&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_ajay_local_project_support_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2285928&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_avyay_documentary_identity_guidelines](https://ssepd.odisha.gov.in/sites/default/files/2024-04/Guideline%20on%20Atal%20Vayo%20Abhyuday%20Yojana%20%28AVYAY%29.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_r3_dosje_samavesh_citizen_services](https://www.dosje.gov.in/samavesh-citizen-portals/) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3c_bihar_pension_rate](https://newsonair.gov.in/bihar-govt-hikes-social-security-pensions-by-%E2%82%B9700/) | en | 7 | 43% → 43% | official_html (7) |
| [src_r3c_bihar_saran_pensions](https://saran.nic.in/social-welfare-department/) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3c_bihar_family_benefit_hi](https://darbhangadivision.bih.nic.in/hi/scheme/%E0%A4%AC%E0%A4%BF%E0%A4%B9%E0%A4%BE%E0%A4%B0-%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D/) | hi | 5 | 40% → 40% | official_html (5) |
| [src_r3c_up_old_age_lalitpur_hi](https://lalitpur.nic.in/scheme/%E0%A4%B5%E0%A5%83%E0%A4%A6%E0%A5%8D%E0%A4%A7%E0%A4%BE%E0%A4%B5%E0%A4%B8%E0%A5%8D%E0%A4%A5%E0%A4%BE-%E0%A4%AA%E0%A5%87%E0%A4%82%E0%A4%B6%E0%A4%A8-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) | hi | 4 | 75% → 75% | official_html (4) |
| [src_r3c_up_widow_jaunpur](https://jaunpur.nic.in/scheme/assistant-grant-scheme-for-destitute-women-after-husbands-death/) | en | 6 | 67% → 67% | official_html (6) |
| [src_r3c_up_widow_ambedkarnagar_hi](https://ambedkarnagar.nic.in/hi/%E0%A4%AE%E0%A4%B9%E0%A4%BF%E0%A4%B2%E0%A4%BE-%E0%A4%95%E0%A4%B2%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%A3/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3c_up_help](https://saharanpur.nic.in/helpline/) | en | 2 | 0% → 0% | official_html (2) |
| [src_r3c_rj_help](https://home.rajasthan.gov.in/content/homeportal/en/homedepartment/contact-us/Helpline.html) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3c_ct_help](https://cmhelpline.cg.gov.in/) | en | 10 | 40% → 40% | official_html (10) |
| [src_r3c_jh_help](https://dhanbad.nic.in/helpline/) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3c_smile_factsheet_2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/apr/doc2026420851801.pdf) | en | 8 | 88% → 88% | pdf_text (8) |
| [src_r3c_smile_certificate](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/jun/doc202263068801.pdf) | en | 14 | 93% → 93% | pdf_text (14) |
| [src_r3c_pm_ajay_page](https://www.dosje.gov.in/organisation/pradhan-mantri-anusuchit-jaati-abhyuday-yojnapm-ajay/) | en | 9 | 78% → 78% | official_html (9) |
| [src_directory_lucknow](https://lucknow.nic.in/schemes/) | en | 2 | 0% → 0% | official_html (2) |
| [src_directory_bhopal](https://bhopal.nic.in/en/schemes/) | en | 2 | 0% → 0% | official_html (2) |
| [src_directory_papumpare](https://papumpare.nic.in/schemes/) | en | 3 | 67% → 67% | official_html (3) |
| [src_directory_chandigarh](https://chandigarh.gov.in/public/schemes) | en | 2 | 0% → 0% | official_html (2) |
| [src_directory_dnh](https://dnh.gov.in/schemes/) | en | 4 | 100% → 100% | official_html (4) |
| [src_directory_dmnewdelhi](https://dmnewdelhi.delhi.gov.in/schemes/) | en | 6 | 83% → 83% | official_html (6) |
| [src_directory_northgoa](https://northgoa.gov.in/schemes/) | en | 4 | 75% → 75% | official_html (4) |
| [src_directory_panchkula](https://panchkula.nic.in/schemes-services/) | en | 1 | 100% → 100% | official_html (1) |
| [src_directory_hpshimla](https://hpshimla.nic.in/schemes/) | en | 2 | 50% → 50% | official_html (2) |
| [src_directory_srinagar](https://srinagar.nic.in/schemes/) | en | 3 | 67% → 67% | official_html (3) |
| [src_directory_bengaluruurban](https://bengaluruurban.nic.in/en/schemes/) | en | 11 | 91% → 91% | official_html (11) |
| [src_directory_trivandrum](https://trivandrum.nic.in/en/schemes/) | en | 2 | 0% → 0% | official_html (2) |
| [src_directory_leh](https://leh.nic.in/schemes/) | en | 2 | 50% → 50% | official_html (2) |
| [src_directory_eastkhasihills](https://eastkhasihills.gov.in/schemes/) | en | 10 | 90% → 90% | official_html (10) |
| [src_directory_puducherry-dt](https://puducherry-dt.gov.in/schemes/) | en | 2 | 50% → 50% | official_html (2) |
| [src_directory_ludhiana](https://ludhiana.nic.in/schemes/) | en | 1 | 100% → 100% | official_html (1) |
| [src_directory_chennai](https://chennai.nic.in/schemes/) | en | 1 | 100% → 100% | official_html (1) |
| [src_directory_hyderabad](https://hyderabad.telangana.gov.in/schemes/) | en | 11 | 91% → 91% | official_html (11) |
| [src_directory_westtripura](https://westtripura.nic.in/schemes/) | en | 4 | 75% → 75% | official_html (4) |
| [src_directory_howrah](https://howrah.gov.in/schemes/) | en | 16 | 100% → 100% | official_html (16) |
| [src_directory_prayagraj](https://prayagraj.nic.in/schemes/) | en | 2 | 50% → 50% | official_html (2) |
| [src_directory_gaya](https://gaya.nic.in/schemes/) | en | 1 | 100% → 100% | official_html (1) |
| [src_directory_bhagalpur](https://bhagalpur.nic.in/schemes/) | en | 4 | 75% → 75% | official_html (4) |
| [src_directory_indore](https://indore.nic.in/en/schemes/) | en | 7 | 86% → 86% | official_html (7) |
| [src_directory_dhanbad](https://dhanbad.nic.in/schemes/) | en | 3 | 67% → 67% | official_html (3) |
| [src_directory_bilaspur](https://bilaspur.gov.in/en/schemes/) | en | 6 | 0% → 0% | official_html (6) |
| [src_public_schemes_ct](https://cmhelpline.cg.gov.in/SchemeCatalogue) | hi | 3 | 100% → 100% | official_html (3) |
| [src_public_schemes_mp](https://umaria.mp.gov.in/schemes/) | en | 11 | 82% → 82% | official_html (11) |
| [src_pmjay](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_nikshay_poshan](https://tbcindia.mohfw.gov.in/ni-kshay-poshan-yojana/) | en | 2 | 50% → 50% | official_html (2) |
| [src_tb_poshan_guideline](https://tbcindia.mohfw.gov.in/wp-content/uploads/2023/05/6851513623Nutrition-support-DBT-Scheme-details.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_wave1_official_04](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330009&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_05](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257617&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_06](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2203007&lang=1&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_wave1_official_07](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jun/doc202666885701.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_or_niramaya_medicines](https://www.e-niramaya.odisha.gov.in/FAQ.html) | en | 12 | 42% → 42% | official_html (12) |
| [src_or_gjay_info](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) | en | 19 | 32% → 32% | official_html (19) |
| [src_or_gjay_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2092541&lang=2&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_ct_slum_health](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-slum-health-scheme/) | en | 4 | 25% → 25% | official_html (4) |
| [src_r2_hi_health_services](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159179&id=159179&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2_hi_maternal_care](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2_hi_nhm_care](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287107&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2_or_gjay_launch](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2121064&lang=2&reg=3) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2_or_pmjay_join](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2092625&lang=2&reg=3) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2_or_odisha_health](https://cm.odisha.gov.in/or/latest-news/ayausamaana-bhaarata-gaopabanadhau-jana-araogaya-yaojanaa-o-ayausamaana-bayao-banadanaa) | or | 4 | 100% → 100% | official_html (4) |
| [src_r2_hi_cg_slum_health](https://mohla-manpur-ambagarhchowki.cg.gov.in/scheme/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B8%E0%A5%8D%E0%A4%B2%E0%A4%AE-%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%A5/) | hi | 4 | 50% → 50% | official_html (4) |
| [src_r2c_ayushman_hi_access](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346196&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_nhm_benefit_access](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&lang=1&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_scb_dental_niramaya](https://scbdental.odisha.gov.in/daily-report-opd-ipd/) | en | 9 | 89% → 89% | official_html (9) |
| [src_r2c_buldhana_jsy_documents](https://zpbuldhana.maharashtra.gov.in/en/scheme/janani-suraksha-yojana/) | en | 5 | 20% → 20% | official_html (5) |
| [src_r2c_pmjay_vay_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053954&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_tb_nutrition_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082019&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_maternal_programme_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_maternal_nhm_services_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158750&lang=1&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_rmncah_service_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154007&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_odia_health_access_state](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2121064&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_jssk_public_entitlements_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2119021&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_jssk_complications_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2269702&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_or_niramaya_state_hp](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) | en | 15 | 13% → 13% | official_html (15) |
| [src_r2d_jay_benefit_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2185349&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_jay_enrolment_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1996094&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2d_odisha_gjay_claims_or](https://cm.odisha.gov.in/or/latest-news/ayausamaana-bhaarata-gaopabanadhau-jana-araogaya-yaojanaa-o-ayausamaana-bayao-banadanaa) | or | 4 | 100% → 100% | official_html (4) |
| [src_r2d_pmjay_odia_sept_mag](https://newindiasamachar.pib.gov.in/archive/pdf/NIS%20Odia%20September%2016-30.pdf) | or | 2 | 100% → 100% | pdf_text (2) |
| [src_r3_nikshay_ppsa_sop](https://nti.gov.in/wp-content/uploads/2024/07/FINAL-24-006_PPSA-SOP_2.2.2024.pdf) | en | 5 | 100% → 100% | pdf_text (5) |
| [src_r3_jsy_goa_criteria](https://nhm.goa.gov.in/janani-suraksha-yojana-jsy-criteria/) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3_pmjay_sarathi_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279048&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_gjay_card_launch_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2121009&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pmjay_vay_vandana_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082486&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_pmjay_vay_vandana_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082304&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_pmsma_nhm_checkup_leaflet](https://pmsma.mohfw.gov.in/wp-content/uploads/2016/10/i-am-pregnant-women.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_r3_jssk_mp_social_protection](https://mphc.gov.in/PDF/web_pdf/JJC/PDF/LAW%20%26%20POLICY/GUIDELINES/Social%20Protection%20Schemes%20for%20Children%20and%20Adolescents%20in%20Madhya%20Pradesh.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r3_pib_nikshay_nutrition_hi_2026](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160456&id=160456&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_child_screening_hi_2026](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2257654&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_nikshay_applicant_curr_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2071033&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_or_state_health_eligibility_report](https://health.odisha.gov.in/sites/default/files/2025-03/Annual%20Activity%20Report%202024-25%20final%20%20%283%29.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r3c_rj_maa_cover_2024](https://rajswasthya.rajasthan.gov.in/admin/upload/tender_file/2021-25/Bid%20Document-Document%201731503624.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_nfsa](https://nfsa.gov.in/acts-rules) | en | 11 | 100% → 100% | official_html (11) |
| [src_wave1_official_16](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10448_20261112_11530101.pdf) | hi | 4 | 50% → 75% | pdf_text (3), mupdf_ligatures (1) |
| [src_wave1_official_17](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251015667601.pdf) | en | 9 | 89% → 89% | pdf_text (9) |
| [src_nfsa_region_or](https://nfsa.gov.in/State/OD) | en | 4 | 75% → 75% | official_html (4) |
| [src_nfsa_region_up](https://nfsa.gov.in/State/UP) | en | 38 | 32% → 32% | official_html (38) |
| [src_nfsa_region_br](https://nfsa.gov.in/State/BR) | en | 43 | 30% → 30% | official_html (43) |
| [src_nfsa_region_mp](https://nfsa.gov.in/State/MP) | en | 47 | 28% → 28% | official_html (47) |
| [src_nfsa_region_rj](https://nfsa.gov.in/State/RJ) | en | 40 | 32% → 32% | official_html (40) |
| [src_nfsa_region_jh](https://nfsa.gov.in/State/JH) | en | 38 | 32% → 32% | official_html (38) |
| [src_nfsa_region_ct](https://nfsa.gov.in/State/CG) | en | 44 | 32% → 32% | official_html (44) |
| [src_nfsa_region_an](https://nfsa.gov.in/State/AN) | en | 38 | 37% → 37% | official_html (38) |
| [src_nfsa_region_ap](https://nfsa.gov.in/State/AP) | en | 41 | 32% → 32% | official_html (41) |
| [src_nfsa_region_ar](https://nfsa.gov.in/State/AR) | en | 44 | 30% → 30% | official_html (44) |
| [src_nfsa_region_as](https://nfsa.gov.in/State/AS) | en | 52 | 33% → 33% | official_html (52) |
| [src_nfsa_region_ch](https://nfsa.gov.in/State/CH) | en | 36 | 42% → 42% | official_html (36) |
| [src_nfsa_region_dh](https://nfsa.gov.in/State/DN) | en | 24 | 8% → 8% | official_html (24) |
| [src_nfsa_region_dl](https://nfsa.gov.in/State/DL) | en | 38 | 32% → 32% | official_html (38) |
| [src_nfsa_region_ga](https://nfsa.gov.in/State/GA) | en | 47 | 38% → 38% | official_html (47) |
| [src_nfsa_region_gj](https://nfsa.gov.in/State/GJ) | en | 41 | 29% → 29% | official_html (41) |
| [src_nfsa_region_hr](https://nfsa.gov.in/State/HR) | en | 49 | 35% → 35% | official_html (49) |
| [src_nfsa_region_hp](https://nfsa.gov.in/State/HP) | en | 42 | 29% → 29% | official_html (42) |
| [src_nfsa_region_jk](https://nfsa.gov.in/State/JK) | en | 49 | 39% → 39% | official_html (49) |
| [src_nfsa_region_ka](https://nfsa.gov.in/State/KA) | en | 45 | 27% → 27% | official_html (45) |
| [src_nfsa_region_kl](https://nfsa.gov.in/State/KL) | en | 43 | 30% → 30% | official_html (43) |
| [src_nfsa_region_la](https://nfsa.gov.in/State/LA) | en | 20 | 10% → 10% | official_html (20) |
| [src_nfsa_region_ld](https://nfsa.gov.in/State/LD) | en | 43 | 37% → 37% | official_html (43) |
| [src_nfsa_region_mh](https://nfsa.gov.in/State/MH) | en | 44 | 39% → 39% | official_html (44) |
| [src_nfsa_region_mn](https://nfsa.gov.in/State/MN) | en | 46 | 39% → 39% | official_html (46) |
| [src_nfsa_region_ml](https://nfsa.gov.in/State/ML) | en | 49 | 35% → 35% | official_html (49) |
| [src_nfsa_region_mz](https://nfsa.gov.in/State/MZ) | en | 42 | 38% → 38% | official_html (42) |
| [src_nfsa_region_nl](https://nfsa.gov.in/State/NL) | en | 41 | 44% → 44% | official_html (41) |
| [src_nfsa_region_py](https://nfsa.gov.in/State/PY) | en | 37 | 32% → 32% | official_html (37) |
| [src_nfsa_region_pb](https://nfsa.gov.in/State/PB) | en | 45 | 36% → 36% | official_html (45) |
| [src_nfsa_region_sk](https://nfsa.gov.in/State/SK) | en | 43 | 42% → 42% | official_html (43) |
| [src_nfsa_region_tn](https://nfsa.gov.in/State/TN) | en | 39 | 31% → 31% | official_html (39) |
| [src_nfsa_region_tg](https://nfsa.gov.in/State/TG) | en | 4 | 75% → 75% | official_html (4) |
| [src_nfsa_region_tr](https://nfsa.gov.in/State/TR) | en | 51 | 39% → 39% | official_html (51) |
| [src_nfsa_region_uk](https://nfsa.gov.in/State/UK) | en | 49 | 33% → 33% | official_html (49) |
| [src_nfsa_region_wb](https://nfsa.gov.in/State/WB) | en | 44 | 27% → 27% | official_html (44) |
| [src_or_sfss_rollout](https://food.odisha.gov.in/en/e-bitaran-odisha/archive-rollout-phase) | en | 1 | 100% → 100% | official_html (1) |
| [src_or_aahaar_overview](https://urban.odisha.gov.in/sites/default/files/2023-09/AAHAR.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_rj_annapurna_rasoi](https://shreeannapurnarasoi.rajasthan.gov.in/) | hi | 3 | 67% → 67% | official_html (3) |
| [src_r2_nfsa_apply](https://nfsa.gov.in/portal/appl/) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2_odisha_nfsa_form](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) | en | 8 | 38% → 38% | official_html (8) |
| [src_r2_odisha_sfss](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) | en | 47 | 81% → 81% | official_html (47) |
| [src_r2_onorc_factsheet](https://www.pib.gov.in/FactsheetDetails.aspx?ModuleId=16&NoteId=151177&id=151177&lang=1&reg=5) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2_mera_ration_faq](https://nfsa.gov.in/doc/FAQ_for_Mera_Ration_2.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r2_or_food_services](https://food.odisha.gov.in/citizen-information/citizen-services) | or | 4 | 0% → 0% | official_html (4) |
| [src_r2_aay_nfsa](https://www.nfsa.gov.in/portal/Coverage_Entitlements_NFSA_AA) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2_hi_aay_mp](https://cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=109&pointvalue=0&status=BySchemeFor) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2_or_free_grain](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179691&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2_or_food_portability](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) | or | 3 | 33% → 33% | official_html (3) |
| [src_r2c_or_food_rights](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) | or | 3 | 33% → 33% | official_html (3) |
| [src_r2c_onorc_usage_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1626433&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_fortified_rice_or](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) | or | 3 | 33% → 33% | official_html (3) |
| [src_r2c_food_access_or_details](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) | or | 3 | 33% → 33% | official_html (3) |
| [src_r2c_nfsa_bg_hi](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251015667701.pdf) | hi | 2 | 100% → 100% | pdf_text (2) |
| [src_r2c_ration_app_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179520&lang=2&reg=3) | hi | 1 | 0% → 0% | official_html (1) |
| [src_r2c_pmgkay_categories_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1986040&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_or_food_security_ganjam](https://ganjam.odisha.gov.in/taxonomy/term/355) | or | 14 | 86% → 86% | official_html (14) |
| [src_r2c_or_ganjam_aahar_provision](https://ganjam.odisha.gov.in/departments/jailalaa-nagara-unanayana-samsathaa) | or | 17 | 76% → 76% | official_html (17) |
| [src_r2c_antyodaya_food_refined_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2001512&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_onorc_countrywide_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1847529&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_onorc_phh_fps_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2087143&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_cg_nfsa_applicant_faq_hi](https://fcs.cg.gov.in/sfc/docs/faq/CGNFSA_FAQ_hi.pdf) | hi | 4 | 100% → 100% | pdf_text (4) |
| [src_r2d_or_nfsa_citizen_access](https://food.odisha.gov.in/en/citizen-information/citizen-services) | or | 6 | 33% → 33% | official_html (6) |
| [src_r2d_onorc_portable_public](https://nfsa.gov.in/portal/know_your_ration_card) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2d_or_pds_balangir](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana) | or | 15 | 60% → 60% | official_html (15) |
| [src_r2d_rj_annapurna_public_faq](https://shreeannapurnarasoi.rajasthan.gov.in/fAQs.aspx) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_puri_aahar_services](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) | en | 26 | 46% → 46% | official_html (26) |
| [src_r3_nfsa_odisha_one_apply](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) | en | 42 | 81% → 81% | official_html (42) |
| [src_r3_aay_mp_eligibility_documents](https://cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=109) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_onorc_interstate_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1847597&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_ga_new_ration_card_checklist](https://goacivilsupplies.gov.in/faq/) | en | 1 | 100% → 100% | official_html (1) |
| [src_pmay_g](https://pmayg.dord.gov.in/netiayHome/Uploaded/Guidelines-English_Book_Final.pdf) | en | 152 | 97% → 97% | pdf_text (152) |
| [src_pmay_urban_guidelines](https://pmay-urban.gov.in/uploads/guidelines/Operational-Guidelines-of-PMAY-U-2.pdf) | en | 53 | 100% → 100% | pdf_text (53) |
| [src_pmay_u_guidance](https://pmay-urban.gov.in/index.php/guideline) | en | 2 | 100% → 100% | official_html (2) |
| [src_pmay_g_continuation](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2043921&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_wave1_official_12](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2291620&lang=1&reg=3) | en | 1 | 0% → 0% | official_html (1) |
| [src_wave1_official_13](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298078&lang=1&reg=3) | en | 1 | 0% → 0% | official_html (1) |
| [src_wave1_official_14](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2226301&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_wave1_official_20](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157973&lang=2&reg=3) | en | 2 | 50% → 50% | official_html (2) |
| [src_wave1_official_21](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289996&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_jh_abua_awas](https://seraikela.nic.in/scheme/abua-aawash-yojna/) | en | 4 | 25% → 25% | official_html (4) |
| [src_r2_pmayg_awaa_sop](https://pmayg.dord.gov.in/netiay/writereaddata/Circulars/SOP_AwaasPlus2024.pdf) | en | 5 | 80% → 80% | pdf_text (5) |
| [src_r2_pmayu_faq](https://pmaymis.gov.in/pmaymis2_2024/faq.html) | en | 5 | 60% → 60% | official_html (5) |
| [src_r2_pmayg_mp](https://www.cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=556&pointvalue=1&status=BySchemeFor) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmay_u_hindi](https://pmaymis.gov.in/PMAYMIS2_2024/Operational-Guidelines-of-PMAY-U-2-Hindi.pdf) | hi | 29 | 100% → 100% | pdf_kruti_dev_010 (29) |
| [src_r2c_pmay_u_access_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290109&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmay_g_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2054777&lang=2&reg=3) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_pmay_g_revised_rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2080091&lang=2&reg=48) | en | 1 | 0% → 0% | official_html (1) |
| [src_r2c_pmay_odia_land](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279225&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_uk_pmayg_hi](https://ukrd.uk.gov.in/hi/scheme/प्रधानमंत्री-आवास-योजना/) | hi | 5 | 100% → 100% | official_html (5) |
| [src_r2c_pmayg_survey_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102113&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmay_u_public_elig_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155223&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmay_u_variants_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160002&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmay_u_official_conditions_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2137468&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_janman_od_tribal](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1980861&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_pm_janman_official_guide](https://tribal.nic.in/downloads/PM-JANMAN/PM-JANMAN-OperationalGuidelines2024.pdf) | en | 9 | 100% → 100% | pdf_text (9) |
| [src_r2d_janman_action_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2244134&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_janman_action_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223503&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_pmayg_survey_latest_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336288&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_pmayg_application_odisha_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2086797&lang=2&reg=3) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_jh_abua_status_portal_hi](https://cm.jharkhand.gov.in/node/13624) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_rural_housing_survey_2026_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2226427&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_urban_2_housing_apply_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179839&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_janman_pvtg_cabinet_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1980865&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_jh_abua_panchayat_schemes](https://cdnbbsr.s3waas.gov.in/s3ec052151b4c76b4dcb048d06a5c32942/uploads/2025/07/2025071047.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r3_uk_pmay_u_apply_hindi](https://udd.uk.gov.in/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A7%E0%A4%BE%E0%A4%A8-%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%86%E0%A4%B5%E0%A4%BE%E0%A4%B8-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) | hi | 4 | 75% → 75% | official_html (4) |
| [src_r3c_pmayg_help](https://pmayg.dord.gov.in/netiayHome/contact.aspx) | en | 6 | 67% → 67% | official_html (6) |
| [src_r3c_pmayu2_faq](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx) | en | 190 | 61% → 61% | official_html (190) |
| [src_r3c_tr_janman_guidelines](https://panchayat.tripura.gov.in/sites/default/files/2024-09/JANMAN.pdf) | en | 11 | 73% → 73% | pdf_text (11) |
| [src_pmay_u_guidance_87cb32e2bb](https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf) | en | 39 | 90% → 92% | pdf_text (38), pdfminer (1) |
| [src_eshram](https://eshram.gov.in/faqs) | en | 46 | 52% → 52% | official_html (46) |
| [src_pm_sym](https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf) | en | 6 | 83% → 83% | pdf_text (6) |
| [src_bocw](https://apps.labour.gov.in/bocw/) | en | 8 | 38% → 38% | official_html (8) |
| [src_esic_abvky](https://esic.gov.in/abvky) | en | 8 | 62% → 62% | official_html (8) |
| [src_or_construction_welfare](https://nirmanshramik.odisha.gov.in/website/welcome) | en | 7 | 43% → 43% | official_html (7) |
| [src_or_worker_death_funeral](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/OB%26OCWWB-Death%20%26%20Funeral%20Benefits%20Schemes.pdf) | en | 29 | 93% → 93% | pdf_text (29) |
| [src_eshram_2026_oss](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303053&lang=1&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_or_bhadrak_labour_office](https://bhadrak.odisha.gov.in/en/departments/district-labour-office) | en | 2 | 100% → 100% | official_html (2) |
| [src_or_koraput_labour_office](https://koraput.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) | en | 9 | 78% → 78% | official_html (9) |
| [src_wave1_official_15](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289944&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_up_migrant_support](https://nri.up.gov.in/en/article/migrant-workers) | en | 4 | 100% → 100% | official_html (4) |
| [src_mp_worker_tools](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=882) | hi | 2 | 50% → 50% | official_html (2) |
| [src_mp_worker_death](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=336) | hi | 2 | 50% → 50% | official_html (2) |
| [src_mp_worker_cycle](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=775) | hi | 2 | 50% → 50% | official_html (2) |
| [src_mp_labour_exgratia](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=903) | hi | 2 | 50% → 50% | official_html (2) |
| [src_rj_vishwakarma_pension](https://vishwakarmapension.rajasthan.gov.in/Home/About) | hi | 3 | 67% → 67% | official_html (3) |
| [src_r2_eshram_faq](https://beta.eshram.gov.in/faqs) | en | 46 | 52% → 52% | official_html (46) |
| [src_r2_pm_sym_enrolment](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2108082&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_odisha_worker_enrolment](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) | en | 47 | 81% → 81% | official_html (47) |
| [src_r2_or_rayagada_workers_current](https://rayagada.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) | or | 11 | 82% → 82% | official_html (11) |
| [src_r2_bocw_eligibility](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1947415&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_labour_code_hi_explainer](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251121701601.pdf) | hi | 4 | 25% → 25% | pdf_text (4) |
| [src_r2c_pmsym_faq](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/jan/doc20221185201.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_r2c_eshram_or_launch](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1749383&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_labour_rollout_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2195766&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_maandhan_manual_or](https://newindiasamachar.pib.gov.in/WriteReadData/Magazine/2023/Mar/M2023030118.pdf) | or | 2 | 100% → 100% | pdf_text (2) |
| [src_r2c_eshram_nic_hi](https://www.nic.gov.in/project/e-shram/) | en | 5 | 100% → 100% | official_html (5) |
| [src_r2c_pmsym_backgr_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153852&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_bocw_vvgnli_hi](https://vvgnli.gov.in/hi/code-social-security-2020) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_esic_abvky_update_en](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289944&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_abvky_forms_apply_public](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1671209&lang=2&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_r2c_e_shram_integration_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) | en | 3 | 33% → 33% | official_html (3) |
| [src_r2d_eshram_id_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2098683&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_maandhan_official_scheme_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2108189&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2d_od_labor_public_helpline](https://labourdirectorate.odisha.gov.in/or/node/295) | en | 5 | 40% → 40% | official_html (5) |
| [src_r2d_odisha_bocw_gazette](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-04/W.pdf) | en | 5 | 100% → 100% | pdf_text (5) |
| [src_r2d_abvky_odisha_brochure](https://roodisha.esic.gov.in/attachments/publicationfile/d6e14f86c51e3210aaa3b3eb4cd086e5.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r3_labour_codes_explainer_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160662&id=160662&lang=2&reg=6) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r3_labour_codes_claims_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2224027&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_bocw_jk_board_apply](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) | en | 14 | 64% → 64% | official_html (14) |
| [src_r3_eshram_gig_help_2026_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303647&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3c_esic_help](https://esic.gov.in/contact-us) | en | 8 | 62% → 62% | official_html (8) |
| [src_r3c_bonded_scheme_rules](https://www.labour.gov.in/static/uploads/2025/07/7226a7261c4387fb57c7c8f7116a13e8.pdf) | en | 12 | 100% → 100% | pdf_text (12) |
| [src_r3c_bonded_pib_2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2149348&reg=48&lang=2) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3c_rj_vishwakarma_rules_hi](https://vishwakarmapension.rajasthan.gov.in/Home/AboutMore) | hi | 6 | 83% → 83% | official_html (6) |
| [src_r3c_rj_vishwakarma_faq_hi](https://vishwakarmapension.rajasthan.gov.in/Home/faq) | hi | 22 | 36% → 36% | official_html (22) |
| [src_pmsby](https://jansuraksha.gov.in/Forms-PMSBY.aspx?hl=en-IN) | en | 1 | 100% → 100% | official_html (1) |
| [src_dbt](https://www.dbtbharat.gov.in/index.php/static-page-content/spagecont?id=1) | en | 1 | 100% → 100% | official_html (1) |
| [src_jansuraksha_rules](https://jansuraksha.gov.in/Rules.aspx) | en | 1 | 100% → 100% | official_html (1) |
| [src_dbt_adhar_seeding](https://dbtbharat.gov.in/data/aadhaar-uidai/Aadhaar-seeding-process.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_wave1_official_01](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303643&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_02](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259251&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_03](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287200&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_wave1_official_19](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551701.pdf) | en | 4 | 75% → 75% | pdf_text (4) |
| [src_r2_pmjdy_faq](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2303702&lang=2&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2_jansuraksha_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259251&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_r2_pmsby_india_post](https://www.indiapost.gov.in/insurance-services/pmsby) | en | 4 | 50% → 50% | official_html (4) |
| [src_r2_hi_jan_suraksha](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2267143&lang=2&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2c_jan_suraksha_rollout_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2145053&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_apy_official_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259485&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmjdy_bank_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303942&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_jan_suraksha_pricing_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1829927&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_apy_contributions_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158870&id=158870&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_apy_death_exit_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1823756&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_jan_dhan_awareness_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2327546&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_jan_suraksha_finance_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259346&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_pmsby_claim_procedure_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154429&lang=1&reg=37) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_jan_suraksha_latest_hindi](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc2026530879801.pdf) | hi | 2 | 50% → 50% | pdf_text (2) |
| [src_r2c_pmsby_odia_age_account](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1922927&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_jan_suraksha_odia_official](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1823870&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_dbt_payment_system_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2088532&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_dbt_identity_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2330416&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2d_jandhan_annual_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2161510&lang=2&reg=3) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_apy_india_post_scheme](https://www.indiapost.gov.in/insurance-services/apy) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_finance_claims_process_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2237694&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_apy_dfs_factsheet_hi](https://www.pib.gov.in/FactsheetDetails.aspx?Id=150833&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_pmmvy](https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana) | en | 64 | 95% → 95% | official_html (64) |
| [src_poshan_2](https://www.spniwcd.wcd.gov.in/uploads/pdf/Revision_in_Mission_Saksham_Anganwadi_Poshan2.0_Guidelines.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_sukanya_samriddhi](https://www.nsiindia.gov.in/writereaddata/SchemeRules/SukanyaSamriddhiAccountSchemeRule.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_or_mamata_pmmvy](https://wcd.odisha.gov.in/sites/default/files/2025-06/FAQs%20-English.pdf) | en | 8 | 100% → 100% | pdf_text (8) |
| [src_mission_vatsalya](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2291037&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_mamata_nutrition_help](https://wcd.odisha.gov.in/sites/default/files/2025-06/Guidelines%20for%20AWW%20%28English%29%20%281%29.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_mamata_odia](https://wcd.odisha.gov.in/or/ICDS/mamataa) | en | 2 | 100% → 100% | official_html (2) |
| [src_women_child_pib_overview](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157054&id=157054&lang=1&reg=3) | en | 2 | 0% → 0% | official_html (2) |
| [src_rj_palanhar](https://sje.rajasthan.gov.in/Misc/GuidlineofPalanharScheme.pdf) | hi | 2 | 100% → 100% | pdf_kruti_dev_010 (2) |
| [src_ct_kanya_marriage](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-kanya-marriage-scheme/) | en | 4 | 25% → 25% | official_html (4) |
| [src_mission_shakti_pib_centres](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296046&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_subhadra_department](https://wcd.odisha.gov.in/en/node/184943) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_or_mamata_service](https://mamata-pmmvy.odisha.gov.in/) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_poshan_hi_operational](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1847666&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_women_services_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158750&id=158750&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_vatsalya_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1839860&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_poshan_services_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2155338&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_shakti_note_or](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155531&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_odisha_subhadra_cmo_or](https://cm.odisha.gov.in/or/latest-news/saubhadaraa-sahaayataa-raasai-paradaana-kalae-maanayabara-maukhayamanatarai) | or | 4 | 100% → 100% | official_html (4) |
| [src_r2c_nutrition_targets_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179691&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_pmmvy_long_faq_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155086&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_nutrition_rights_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=151866&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_shakti_working_women_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298431&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_shakti_activity_hostels_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2205240&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_shakti_current_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2268296&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_poshan_service_or_2](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1953878&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_poshan_anganwadi_or_3](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2107163&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_poshan_month_2026_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308624&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_poshan_mothers_children_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2050475&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_sukanya_docs_hindi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157020&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_sukanya_docs_odia](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218110&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_sukanya_banks_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2216754&lang=1&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_mamata_contact_or](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) | en | 12 | 8% → 8% | official_html (12) |
| [src_r2d_sukanya_update_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218110&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_poshan_telecare_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2182173&lang=2&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_r2d_maternal_claims_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2301409&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_maternal_provisions_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2167905&lang=2&reg=3) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_poshan_public_field_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1910604&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_poshan_tracking_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1923781&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2d_maternity_benefits_feature_or](https://www.pib.gov.in/FeaturesDeatils.aspx?ModuleId=2&NoteId=154827&id=154827&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_subhadra_cm_public_or](https://cm.odisha.gov.in/index.php/or/latest-news/saubhadaraa-sahaayataa-raasai-paradaana-kalae-maanayabara-maukhayamanatarai) | or | 4 | 100% → 100% | official_html (4) |
| [src_r3_pib_nikshay_nutrition_payment_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288129&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_shakti_onesstop_hi_2026](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2341440&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_poshan_helpline_2026_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2281103&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_anganwadi_early_support_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1980968&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_shakti_component_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2119131&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_mn_vatsalya_sponsorship_form](https://socialwelfare.mn.gov.in/media/filer_public/3c/01/3c01c51a-e240-46ea-9aa6-5714cd5f9d41/sponsorship__form_under_mission_vatsalya.pdf) | en | 1 | 100% → 100% | pdf_text (1) |
| [src_r3_or_malkangiri_sakhi_niwas_documents](https://malkangiri.odisha.gov.in/sites/default/files/2026-03/Regarding%20revised%20uploading%20of%20Notice%20Publication%20for%20Sakhi%20Niwas%20%28Working%20Women%20Hostel%29%2C%20Malkangiri%20in%20the%20District%20portal..pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_r3_pib_vatsalya_child_services_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2245952&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_vatsalya_sponsorship_services_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2239965&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_hp_nalsa_child_support_hi](https://himachalpradesh.nalsa.gov.in/hi/%E0%A4%AC%E0%A4%BE%E0%A4%B2%E0%A4%95-%E0%A4%B8%E0%A4%AE%E0%A5%8D%E0%A4%AC%E0%A4%A8%E0%A5%8D%E0%A4%A7%E0%A5%80-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) | hi | 3 | 67% → 67% | official_html (3) |
| [src_r3_pib_vatsalya_service_access_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238510&lang=1&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_poshan_worker_delivery_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2292461&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_poshan_ration_updates_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296122&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_wcd_poshan_kyc_frs_faq_b](https://wcd.gov.in/documents/uploaded/1768217409_WSYiShub5B.pdf) | en | 8 | 100% → 100% | pdf_text (8) |
| [src_r3_pib_poshan_anganwadi_sept2026_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308589&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r3c_sukanya_help](https://www.indiapost.gov.in/) | en | 19 | 42% → 42% | official_html (19) |
| [src_r3c_ct_mahtari_form_hi](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?type=TQwAi5bC7eg%3D&param=hPUV317g4Q4%3D) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3c_ct_mahtari_apply_hi](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?type=TQwAi5bC7eg%3D&param=mujJ5UYEn30%3D) | hi | 1 | 100% → 100% | official_html (1) |
| [src_nsp](https://scholarships.gov.in/Students) | en | 10 | 60% → 60% | official_html (10) |
| [src_nsp_scholarships_current](https://scholarships.gov.in/All-Scholarships) | en | 32 | 56% → 56% | official_html (32) |
| [src_poshan_school_reply](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290055&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_or_higher_ed_guidelines](https://dhe.odisha.gov.in/en/dhe-schemes-scholarship/guidelines) | en | 1 | 100% → 100% | official_html (1) |
| [src_jh_guruji_credit_card](https://www.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013815092026122014192) | hi | 6 | 0% → 33% | ocr_300_psm6 (2), pdf_text (4) |
| [src_jh_guruji_press](https://cm.jharkhand.gov.in/node/16026) | hi | 2 | 100% → 100% | official_html (2) |
| [src_yasasvi_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287626&lang=1&reg=3) | en | 2 | 100% → 100% | official_html (2) |
| [src_nmmss_pib_extension](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2330936&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_pm_usp_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294003&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_sc_school_scholarships_pib](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346743&lang=1&reg=1) | en | 2 | 50% → 50% | official_html (2) |
| [src_odisha_laptop_2025_call](https://dhe.odisha.gov.in/node/196452) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_nsp_current](https://scholarships.gov.in/ViewMoreAnnouncement) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_nmms_eligibility](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2305633&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_pm_usp_details](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157680&id=157680&lang=1&reg=35) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2_hi_nmmss_latest](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330985&lang=1&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2_hi_nmmss_verify](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2323910&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_nsp_or_workers](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298558&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_nic_nsp_hi](https://www.nic.gov.in/project/national-scholarships-portal/) | en | 10 | 70% → 70% | official_html (10) |
| [src_r2c_rj_nsp_otr_hi](https://sje.rajasthan.gov.in/siteadmin/Uploads/202512091745585843.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_r2c_workers_scholarship_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2268950&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_yasasvi_update_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2086762&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_nsp_public_docs](https://scholarships.gov.in/All-Scholarships) | en | 32 | 56% → 56% | official_html (32) |
| [src_r2d_nsp_helpdesk](https://scholarships.gov.in/nsphelpdesk) | en | 1 | 0% → 0% | official_html (1) |
| [src_r2d_pm_poshan_guidelines_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1887890&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_pm_poshan_current_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290166&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_nmms_raj_school](https://rajshaladarpan.rajasthan.gov.in/sd1/NMMS/howtoapply.aspx) | en | 3 | 67% → 67% | official_html (3) |
| [src_r3_tn_post_matric](https://tnadw.tn.gov.in/scholarships/postmatric) | en | 9 | 56% → 56% | official_html (9) |
| [src_r3_goa_scholarship_checklist](https://cmscholarship.goa.gov.in/flogin.aspx) | en | 44 | 43% → 43% | official_html (44) |
| [src_r3_poshan_school_safe_meals_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082346&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_tn_sc_pre_matric_papers](https://tnadw.tn.gov.in/scholarships/prematric) | en | 10 | 30% → 30% | official_html (10) |
| [src_r3_jh_gscc_official_faq](https://gscc.jharkhand.gov.in/Home/FAQViewAll) | en | 54 | 87% → 87% | official_html (54) |
| [src_r3c_br_bscc_process](https://www.7nishchay-yuvaupmission.bihar.gov.in/resources/Process_Flow_for_BSCC.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_r3c_br_bscc_drcc](https://saran.nic.in/education/drcc/) | en | 3 | 33% → 33% | official_html (3) |
| [src_r3c_jh_guruji_help](https://gscc.jharkhand.gov.in/) | en | 17 | 88% → 88% | official_html (17) |
| [src_nsp_scholarships_current_26465be093](https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_3039_G.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_nsp_scholarships_current_d93d7bd84d](https://scholarships.gov.in/public/schemeGuidelines/AICTE/PM_USPY(SSSJKL)SchemeSpecifications.pdf) | en | 5 | 100% → 100% | pdf_text (5) |
| [src_nsp_scholarships_current_2d29dd0cbc](https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2010_G.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_nsp_scholarships_current_135e2ee9f4](https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2011_G.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_nsp_scholarships_current_fdadcc27d6](https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2013_G.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_nsp_scholarships_current_7ec0140557](https://scholarships.gov.in/public/schemeGuidelines/AICTE/AICTE_2012_G.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_or_higher_ed_guidelines_a423266488](https://dhe.odisha.gov.in/sites/default/files/2024-10/Gopabandhu%20Sikhya%20Sahayata%20Yojana%20Guideline-2020-21%2C%2021-22%2C22-23.pdf) | en | 7 | 100% → 100% | pdf_text (7) |
| [src_vb_g_ram_g](https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_mgnrega](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259703&lang=1&reg=1) | en | 2 | 100% → 100% | official_html (2) |
| [src_pmkvy](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf) | en | 68 | 76% → 76% | pdf_text (68) |
| [src_ddu_gky](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314665&lang=1&reg=48) | en | 2 | 100% → 100% | official_html (2) |
| [src_ncs](https://ncs.gov.in/) | en | 19 | 53% → 53% | official_html (19) |
| [src_rural_employment_transition](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc2026511867701.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_vb_rural_implementation](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290638&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_naps_pib_update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289894&lang=1&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmkvy_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298458&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmkvy_hi_annreport](https://www.msde.gov.in/static/uploads/2024/02/9af9ad7e1c49a4e785a392a595d10273.pdf) | hi | 2 | 100% → 100% | pdf_text (2) |
| [src_r2c_vb_ram_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253971&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_skill_hub_or](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155660&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ddgky_access_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2312347&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_ddgky_targets_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210381&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_ddgky_procedure_note_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157350&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_up_ddu_guide_hi](https://www.upsdm.gov.in/Content/WebAssets/images/resource/DDU-GKY1.pdf) | hi | 1 | 100% → 100% | pdf_kruti_dev_010 (1) |
| [src_r2c_mp_ddu_elig_hi](https://cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=830&pointvalue=2&status=byschemefor) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_ncs_faq_hindi](https://ncs.gov.in) | en | 19 | 53% → 53% | official_html (19) |
| [src_r2c_ncs_citizen_work_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2224031&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ram_access_rollout_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279452&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_ram_act_commencement_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ram_transition_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158512&lang=9&reg=1) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_ram_legal_text_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2204719&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_ram_appeals_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338187&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_ram_access_rules_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2275258&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ram_history_schemes_or](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156568&lang=2&reg=48) | or | 3 | 33% → 33% | official_html (3) |
| [src_r2c_ram_panchayat_rights_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280559&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_ram_dec2026_fact_hi](https://www.pib.gov.in/FactsheetDetails.aspx?ModuleId=16&NoteId=151137&id=151137&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ram_delivery_rights_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2327846&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2d_ram_hindi_rules_release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2d_skill_credentials_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2339804&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r3_nl_ddugky_documents](https://ddugky.nagaland.gov.in/faq/) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3_ram_worker_faq_public](https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=2&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3_ram_registration_guide_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2331400&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_ram_job_card_background_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158526&lang=2&reg=3) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r3_naps_skill_cabinet_eligibility_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2149468&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_rural_jobs_transition_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259707&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_odisha_dtet_apprentice_faq](https://dtet.odisha.gov.in/en/naps-faqs) | en | 21 | 90% → 90% | official_html (21) |
| [src_r3_pib_naps_job_roles_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238700&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3c_ddugky_faq_2022](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/jan/doc2022163601.pdf) | en | 7 | 100% → 100% | pdf_text (7) |
| [src_r3c_br_self_help_allowance](https://saran.nic.in/education/drcc/) | en | 3 | 33% → 33% | official_html (3) |
| [src_pm_svanidhi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338250&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_stand_up_india](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/apr/doc202544534501.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_pm_vishwakarma](https://www.dcmsme.gov.in/PMV-Ebook/PMV.pdf) | en | 52 | 96% → 96% | pdf_text (52) |
| [src_mudra](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240159&lang=2&reg=48) | en | 6 | 83% → 83% | official_html (6) |
| [src_vishwakarma_features](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1959098&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_up_cm_yuva](https://msme1connect.up.gov.in/scheme-list/-mukhyamantri-yuva-udyami-vikas-abhiyan-yojana-%28cm-yuva%29) | en | 6 | 67% → 67% | official_html (6) |
| [src_up_yuva_swarojgar](https://msme1connect.up.gov.in/scheme-list/mukhyamantri-yuva-swarojgar-yojana) | en | 6 | 83% → 83% | official_html (6) |
| [src_ct_saksham_suraksha](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-saksham-suraksha-yojana/) | en | 4 | 50% → 50% | official_html (4) |
| [src_ct_pauni_pasari](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) | en | 4 | 0% → 0% | official_html (4) |
| [src_pmegp_pib_eligibility](https://www.pib.gov.in/newsite/archiveContent.aspx?lang=2&reg=48&relid=286631) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_svanidhi_faq](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158727&lang=1&reg=3) | en | 3 | 33% → 33% | official_html (3) |
| [src_r2_vishwakarma_documents](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) | en | 14 | 64% → 64% | official_html (14) |
| [src_r2_pauni_programme](https://jansampark.cg.gov.in/dprnewsportal/NewsPopup.aspx?param=a2lU8Kk94ls%3D&type=TQwAi5bC7eg%3D) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_vishwakarma_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155221&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_vishwakarma_help](https://champions.gov.in/Ministry-of-MSME/skills%2Cloan%2Ccredit_guarantee%2CPM-atmnirbhar-Economic-Package%2Celigibility_criteria%2Cguidelines_Schemes/query_questions_FAQs.htm) | en | 2 | 50% → 50% | official_html (2) |
| [src_r2c_goa_pmegp](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) | en | 14 | 64% → 64% | official_html (14) |
| [src_r2c_svanidhi_odia_credit](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2268006&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_new_svanidhi_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156608&lang=2&reg=3) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_mp_svanidhi_application_hi](https://www.cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=601&pointvalue=1&status=BySchemeBenifits) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_mudra_parliament_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2250285&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_mudra_coverage_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2120229&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmegp_find_credit_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2278140&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_mudra_categories_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2249946&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmegp_mudra_reply_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2159016&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2c_vishwakarma_odia_launch](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1940316&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_vishwakarma_odia_progress](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1989108&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2c_pmegp_pub_footprint_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160753&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2d_svanidhi_latest_cabinet_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2161324&lang=2&reg=3) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2d_mudra_access_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240225&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_supi_continuation_en](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=48) | en | 2 | 50% → 50% | official_html (2) |
| [src_r3_supi_continuation_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2335024&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_supi_continuation_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2335249&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_jansamarth_applicant_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247079&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_mudra_tg_local_papers](https://peddapalli.telangana.gov.in/mudra/) | en | 6 | 50% → 50% | official_html (6) |
| [src_r3_pib_pm_vishwakarma_application_guide_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153531&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_up_ghaziabad_youth_papers_hi](https://ghaziabad.nic.in/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%AF%E0%A5%81%E0%A4%B5%E0%A4%BE-%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%B0%E0%A5%8B%E0%A4%9C%E0%A4%97/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_balrampur_pauni_status_hi](https://balrampur.gov.in/%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%95%E0%A5%8D%E0%A4%B0%E0%A4%AE-%E0%A4%94%E0%A4%B0-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%82/) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3c_mudra_faq_2021](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2021/dec/doc2021122931.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_r3c_standup_faq_2022](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/apr/doc20224535701.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_r3c_svanidhi_help](https://nulm.gov.in/PDF/Upload_PDF/DAYNULMFortnightlyNewsletterIssueXV.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_r3c_up_pmegp_guide](https://msme1connect.up.gov.in/GovernmentScheme/GovernmentScheme638740881655062171.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_r3c_or_shakti_loan_blis](https://msblis.odisha.gov.in/OMS/UserInterface/Portal/BLIS.aspx) | en | 6 | 67% → 67% | official_html (6) |
| [src_r3c_br_mahila_rojgar_launch](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171342&reg=48&lang=2) | en | 2 | 50% → 50% | official_html (2) |
| [src_pmuy](https://pmuy.gov.in/faq.html) | en | 52 | 81% → 81% | official_html (52) |
| [src_pm_surya_ghar](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025313520001.pdf) | en | 7 | 86% → 86% | pdf_text (7) |
| [src_sbm_g](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc202611750301.pdf) | en | 58 | 97% → 97% | pdf_text (58) |
| [src_jal_jeevan_mission](https://jaljeevanmission.gov.in/node/1445) | en | 1 | 0% → 0% | official_html (1) |
| [src_r3c_sbmg_toilets_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294378&lang=1&reg=3) | en | 1 | 0% → 0% | official_html (1) |
| [src_jjm_hindi_rules](https://jaljeevanmission.gov.in/node/1448) | en | 1 | 0% → 0% | official_html (1) |
| [src_solar_2026_factsheet](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10462_20261113_13064301.pdf) | en | 7 | 71% → 71% | pdf_text (7) |
| [src_mp_lpg_refill](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=965) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2_pmuy_apply](https://www.pmuy.gov.in/ujjwala2.html) | en | 5 | 60% → 60% | official_html (5) |
| [src_r2_solar_eligibility](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290402&lang=1&reg=3) | en | 1 | 100% → 100% | official_html (1) |
| [src_r2_jjm_services](https://jaljeevanmission.gov.in/sites/default/files/2026-05/Jal-Jeevan-Samvad-march-2026.pdf) | en | 9 | 100% → 100% | pdf_text (9) |
| [src_r2c_surya_resco_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2092753&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_surya_digital_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294727&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_surya_progress_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2036082&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_nimi_solar_hi](https://nimi.gov.in/web/Hindi/pmsuryaghar.html) | hi | 8 | 88% → 88% | official_html (8) |
| [src_r2c_solar_official_aug_hi](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc2025819616401.pdf) | hi | 4 | 100% → 100% | pdf_text (4) |
| [src_r2c_jal_quality_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2173462&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_jal_rural_water_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2220601&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r2c_sbm_rural_phase_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1885830&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2c_sbm_odf_quality_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1923167&lang=2&reg=3) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_sbm_services_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1853206&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_jal_rural_referrals_or](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1829070&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ujjwala_migrant_documents_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154363&lang=2&reg=48) | hi | 3 | 33% → 33% | official_html (3) |
| [src_r2c_ujjwala_citizen_process_hi](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155001&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r2c_ujjwala_kyc_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082483&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2c_ujjwala_self_declaration_hi](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2043207&lang=2&reg=48) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_sbm_hindi_ddws](https://www.swachhbharatmission.ddws.gov.in/sites/default/files/Swachhata-Samachar-Hindi/Swachhata_Samachar_Hindi_August_2023_0.pdf) | hi | 3 | 100% → 100% | pdf_text (3) |
| [src_r2d_sbm_delivery_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2089481&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_solar_payment_update_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294727&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r2d_odia_jal_magazine_core](https://newindiasamachar.pib.gov.in/archive/pdf/NIS%20Odia%20November1-15.pdf) | or | 4 | 100% → 100% | pdf_text (4) |
| [src_r2d_jal_village_public_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1760476&lang=2&reg=48) | or | 2 | 100% → 100% | official_html (2) |
| [src_r2d_sbm_public_faq](https://swachhbharatmission.ddws.gov.in/index.php/faq) | en | 49 | 92% → 92% | official_html (49) |
| [src_r2d_sbm_hindi_household](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158750&lang=2&reg=3) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r2d_sbm_odia_services](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1853206&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_wb_surya_documents](https://wb.gov.in/government-schemes-details-pm-surya-ghar-muft-bijli-yojana-scheme.aspx) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3_sbm_uk_application_hi](https://swajal.uk.gov.in/hi/scheme/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B-%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4-%E0%A4%AE%E0%A4%BF%E0%A4%B6%E0%A4%A8-%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A5%80%E0%A4%A3/) | hi | 12 | 75% → 75% | official_html (12) |
| [src_r3_pm_janman_responses_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2318753&lang=1&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_jjm_water_quality_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1954921&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_water_2_0_status_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243592&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_mh_thane_toilet_checklist](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) | en | 28 | 61% → 61% | official_html (28) |
| [src_r3_pib_jjm_eligible_households_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290149&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_jjm_odisha_governance_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2245042&lang=2&reg=48) | or | 2 | 50% → 50% | official_html (2) |
| [src_r3_mp_refill_helpline_service](https://cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=965&pointvalue=0&status=BySchemeFor) | hi | 1 | 100% → 100% | official_html (1) |
| [src_r3_pib_water_gp_maintenance_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310624&lang=2&reg=3) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3_pib_water_handovers_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2316542&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_water_grievance_hi](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2336267&lang=2&reg=48) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3c_surya_status_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2245159&reg=3&lang=2) | en | 1 | 100% → 100% | official_html (1) |
| [src_jjm_hindi_rules_9ddb614a2c](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf) | hi | 194 | 0% → 92% | pdf_text (16), pdfminer (1), mupdf_ligatures (156), ocr_300_psm6 (21) |
| [src_nalsa_legal_aid](https://nalsa.gov.in/legal-aid/) | en | 2 | 50% → 50% | official_html (2) |
| [src_nalsa_victim_compensation](https://nalsa.gov.in/victim-compensation/) | en | 2 | 50% → 50% | official_html (2) |
| [src_hp_legal_aid](https://himachalpradesh.nalsa.gov.in/legal-aid/) | en | 2 | 50% → 50% | official_html (2) |
| [src_nalsa_public_faq](https://nalsa.gov.in/faqs/) | en | 98 | 88% → 88% | official_html (98) |
| [src_nalsa_womens_assistance](https://nalsa.gov.in/womens-assistance/) | en | 10 | 80% → 80% | official_html (10) |
| [src_r2c_hp_nalsa_citizen_hi](https://himachalpradesh.nalsa.gov.in/hi/विधिक-सहायता/) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r3_nalsa_victim_docs_daman_hi](https://damananddiu.nalsa.gov.in/hi/scheme/%E0%A4%AE%E0%A5%81%E0%A4%86%E0%A4%B5%E0%A4%9C%E0%A4%BC%E0%A4%BE-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) | hi | 6 | 83% → 83% | official_html (6) |
| [src_r3_pib_legal_aid_applicant_or](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155950&lang=2&reg=48) | or | 3 | 33% → 33% | official_html (3) |
| [src_r3_pib_legal_aid_applicant_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187756&lang=2&reg=48) | hi | 2 | 50% → 50% | official_html (2) |
| [src_r3c_disha_reply_2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2227723&reg=1&lang=1) | en | 1 | 100% → 100% | official_html (1) |
| [src_r3c_disha2_approval](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2276525&reg=3&lang=1) | en | 2 | 100% → 100% | official_html (2) |
| [src_rail_concession_pwd](https://scr.indianrailways.gov.in/ministry/our-division/preview/1655) | en | 1 | 100% → 100% | official_html (1) |
| [src_od_bus_concession](https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1794567848.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_tn_student_bus_pass](https://mtcbus.tn.gov.in/Home/students/14) | en | 6 | 50% → 50% | official_html (6) |
| [src_railway_train_booking](https://er.indianrailways.gov.in/offerings/schemes-and-services/preview/360) | en | 3 | 33% → 33% | official_html (3) |
| [src_rail_pwd_2025_report](https://rb.indianrailways.gov.in/uploads/directorate/stat_econ/2025/Indian%20Railways%20Annual%20Report%20%20Accounts%202023-24%20-English.pdf) | en | 4 | 100% → 100% | pdf_text (4) |
| [src_southern_rail_forms](https://sr.indianrailways.gov.in/offerings/schemes-and-services/preview/762) | en | 3 | 33% → 33% | official_html (3) |
| [src_khelo_india](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf) | en | 91 | 89% → 89% | pdf_text (91) |
| [src_sportsperson_welfare](https://sports.yas.gov.in/public-file/guidelines/guidelines_20261030170534_e75e33d21978.pdf) | en | 28 | 100% → 100% | pdf_text (28) |
| [src_sportsperson_pension](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1840084&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_or_artist_pension](https://culture.odisha.gov.in/sites/default/files/2022-06/Mukhyamantri-kalakar-yojna.pdf) | en | 10 | 90% → 90% | pdf_text (10) |
| [src_sports_welfare_assistance](https://sports.yas.gov.in/about/our-divisions-groups/8) | en | 8 | 38% → 38% | official_html (8) |
| [src_khelo_india_guidelines_index](https://sports.yas.gov.in/documents/guidelines) | en | 6 | 33% → 33% | official_html (6) |
| [src_r2d_sports_public_services_hi](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1840131&lang=2&reg=3) | hi | 2 | 100% → 100% | official_html (2) |
| [src_r2d_khelo_athlete_pathway](https://dashboard.kheloindia.gov.in/public/front/assets/become_kia/How%20to%20become%20a%20Khelo%20India%20Athlete.pdf) | en | 2 | 100% → 100% | pdf_text (2) |
| [src_r3_artist_odisha_sdg_compendium](https://sdg.odisha.gov.in/uploads/6a3c82c2-ab10-41d2-892d-d60d95d5f36b_70ef39e0-e870-460a-b5ba-be4023540267.pdf) | en | 3 | 33% → 33% | pdf_text (3) |
| [src_pmgdisha](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2037600&lang=2&reg=48) | en | 1 | 100% → 100% | official_html (1) |
| [src_digilocker](https://wb.digilocker.gov.in/web/about/faq) | en | 97 | 90% → 90% | official_html (97) |
| [src_common_service_centres](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202905&lang=1&reg=1) | en | 2 | 100% → 100% | official_html (2) |
| [src_r3_pib_digital_literacy_delivery_or](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2136521&lang=2&reg=48) | or | 1 | 100% → 100% | official_html (1) |
| [src_r3_uk_csc_applicant_hindi](https://cdnbbsr.s3waas.gov.in/s3e9412ee564384b987d086df32d4ce6b7/uploads/2025/01/202501301792739511.pdf) | hi | 2 | 100% → 100% | pdf_kruti_dev_010 (2) |
| [src_r3c_nad_apaar_2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202675912501.pdf) | en | 5 | 80% → 80% | pdf_text (5) |
| [src_rj_senior_pilgrimage](https://janaadhaar.rajasthan.gov.in/content/dam/doitassets/janaadhaar/PDF/State_Schemes_Notified_under_Aadhaar/37.Devasthan%20varishath%20nagrik%20Tirth%20Yatra.pdf) | en | 3 | 100% → 100% | pdf_text (3) |
| [src_or_bntyy_revised](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf) | en | 11 | 91% → 91% | pdf_text (11) |
| [src_or_yatra_portal](https://yatra.odisha.gov.in/) | en | 1 | 100% → 100% | official_html (1) |
| [src_tourism_report_hsrt](https://data.tourism.gov.in/mrd/Uploads/annual-reports/Ministry%20of%20Tourism%20Annual%20Report_2024-25_ENGLISH_0_1.pdf) | en | 6 | 100% → 100% | pdf_text (6) |
| [src_r3c_mp_teerth_chhatarpur](https://chhatarpur.nic.in/en/dharmasva/) | en | 1 | 100% → 100% | official_html (1) |

## Unusable page text

- [src_adip_hi_html_p0001](https://depwd.gov.in/adip-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) · too_short
- [src_adip_hi_orders_p0001](https://depwd.gov.in/%E0%A4%8F%E0%A4%A1%E0%A4%BF%E0%A4%AA/) · too_short
- [src_nsap_nagaland_oct_2014_p0001](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=1) · too_short
- [src_nsap_nagaland_oct_2014_p0002](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_nsap_nagaland_oct_2014_p0045](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=45) · low_letter_density, too_many_long_tokens
- [src_nsap_nagaland_oct_2014_p0046](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=46) · low_letter_density
- [src_nsap_nagaland_oct_2014_p0047](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=47) · low_letter_density, too_many_long_tokens
- [src_nsap_nagaland_oct_2014_p0048](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=48) · low_letter_density, too_many_long_tokens
- [src_nsap_nagaland_oct_2014_p0049](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=49) · low_letter_density
- [src_nsap_nagaland_oct_2014_p0050](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=50) · low_letter_density, too_many_long_tokens
- [src_nsap_nagaland_oct_2014_p0051](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=51) · low_letter_density
- [src_adip_hindi_pib_overview_p0004](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc2024930405901.pdf#page=4) · No source extraction passed the Indic quality gate
- [src_adip_hindi_pib_overview_p0007](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc2024930405901.pdf#page=7) · low_script_token_share, too_many_long_tokens
- [src_adip_hindi_pib_latest_p0011](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025122714001.pdf#page=11) · low_script_token_share, too_many_long_tokens
- [src_adip_hindi_pib_latest_p0012](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025122714001.pdf#page=12) · No source extraction passed the Indic quality gate
- [src_nsap_cabinet_odia_pib_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323552&lang=2&reg=48#Titleh2) · too_short
- [src_udid_scheme_p0001](https://depwd.gov.in/en/udid-scheme/) · too_short
- [src_adip_scheme_p0001](https://depwd.gov.in/en/adip-scheme/) · too_short
- [src_adip_notices_p0001](https://depwd.gov.in/en/adip/) · too_short
- [src_alimco_product_list_p0001](https://alimco.in/content/862_1_Product%20List) · too_short
- [src_alimco_faq_p0001](https://alimco.in/content/5231_1_FAQ) · too_short
- [src_nsap_pib_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=1&reg=3#Titleh2) · too_short
- [src_nsap_pib_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529&lang=2&reg=3#Titleh2) · too_short, low_script_token_share
- [src_post_matric_p0001](https://depwd.gov.in/en/scholarship-post-matric/) · too_short
- [src_scholarship_nsp_p0001](https://scholarships.gov.in/) · too_short
- [src_scholarship_nsp_p0002](https://scholarships.gov.in/) · too_short
- [src_scholarship_nsp_p0003](https://scholarships.gov.in/) · too_short
- [src_scholarship_nsp_p0004](https://scholarships.gov.in/) · too_short
- [src_scholarship_nsp_p0005](https://scholarships.gov.in/) · too_short
- [src_scholarship_nsp_list_p0001](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0004](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0010](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0011](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0012](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0017](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0019](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0020](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0021](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0022](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0025](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0026](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0028](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_list_p0032](https://scholarships.gov.in/All-Scholarships.action) · too_short
- [src_scholarship_nsp_registration_p0001](https://depwd.gov.in/en/national-scholarship-portal-is-now-open-for-students/) · too_short
- [src_udid_rules_2024_p0010](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/20241023621746570.pdf#page=10) · low_script_token_share
- [src_udid_aadhaar_notice_c_p0003](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/202403191325681383.pdf#page=3) · low_script_token_share
- [src_adip_device_schedule_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=4) · low_script_token_share
- [src_adip_device_schedule_p0005](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=5) · low_script_token_share
- [src_adip_device_schedule_p0014](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=14) · low_script_token_share
- [src_adip_device_schedule_p0019](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=19) · low_script_token_share
- [src_adip_device_schedule_p0020](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=20) · low_script_token_share
- [src_adip_device_schedule_p0021](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=21) · low_script_token_share
- [src_adip_device_schedule_p0022](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=22) · low_script_token_share
- [src_adip_device_schedule_p0055](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=55) · low_script_token_share
- [src_adip_device_schedule_p0057](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=57) · low_script_token_share
- [src_adip_device_schedule_p0058](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=58) · low_script_token_share
- [src_adip_device_schedule_p0059](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=59) · low_script_token_share
- [src_adip_device_schedule_p0060](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=60) · low_script_token_share
- [src_adip_device_schedule_p0061](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=61) · low_script_token_share
- [src_adip_device_schedule_p0063](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/07/20240806576348753.pdf#page=63) · low_script_token_share
- [src_adip_aadhaar_children_p0003](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202406281912344122.pdf#page=3) · low_script_token_share
- [src_scholarship_aadhaar_kids_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/20240627464634976.pdf#page=4) · low_script_token_share
- [src_scholarship_aadhaar_adults_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202406271755784991.pdf#page=4) · low_script_token_share
- [src_udid_scheme_hi_p0001](https://depwd.gov.in/udid-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) · too_short
- [src_pre_matric_hi_p0001](https://depwd.gov.in/%E0%A4%A6%E0%A4%BF%E0%A4%B5%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%82%E0%A4%97-%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%82-%E0%A4%95%E0%A5%87-%E0%A4%B2%E0%A4%BF%E0%A4%8F-%E0%A4%AA/) · too_short
- [src_scholarships_hi_p0001](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0002](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0003](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0004](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0005](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0006](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0007](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0008](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0009](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0010](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarships_hi_p0011](https://depwd.gov.in/%E0%A4%9B%E0%A4%BE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B5%E0%A5%83%E0%A4%A4%E0%A5%8D%E0%A4%A4%E0%A4%BF-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_scholarship_merged_hi_p0001](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_scholarship_merged_hi_p0002](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/20231020717585940.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_scholarship_umbrella_hi_p0001](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/10/202406271062600308.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_nsap_pib_hindi_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2326687&lang=2&reg=48#Titleh2) · too_short
- [src_nsap_hindi_background_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=3) · too_short, low_script_token_share
- [src_nsap_hindi_background_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=3) · too_short
- [src_udid_assessment_2026_p0048](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=48) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0052](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=52) · low_letter_density, low_script_token_share
- [src_udid_assessment_2026_p0115](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=115) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0120](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=120) · low_script_token_share
- [src_udid_assessment_2026_p0121](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=121) · too_short
- [src_udid_assessment_2026_p0123](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=123) · too_short
- [src_udid_assessment_2026_p0124](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=124) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0125](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=125) · too_short
- [src_udid_assessment_2026_p0126](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=126) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0127](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=127) · too_short
- [src_udid_assessment_2026_p0128](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=128) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0129](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=129) · too_short
- [src_udid_assessment_2026_p0130](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=130) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0131](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=131) · too_short
- [src_udid_assessment_2026_p0132](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=132) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0133](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=133) · too_short
- [src_udid_assessment_2026_p0134](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=134) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0135](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=135) · too_short
- [src_udid_assessment_2026_p0136](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=136) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0137](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=137) · too_short
- [src_udid_assessment_2026_p0138](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=138) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0139](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=139) · too_short
- [src_udid_assessment_2026_p0140](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=140) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0141](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=141) · too_short
- [src_udid_assessment_2026_p0142](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=142) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0143](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=143) · too_short
- [src_udid_assessment_2026_p0144](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=144) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0145](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=145) · too_short
- [src_udid_assessment_2026_p0146](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=146) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0147](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=147) · too_short
- [src_udid_assessment_2026_p0148](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=148) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0149](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=149) · too_short
- [src_udid_assessment_2026_p0150](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=150) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0151](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=151) · too_short
- [src_udid_assessment_2026_p0152](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=152) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0153](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=153) · too_short
- [src_udid_assessment_2026_p0154](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=154) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0155](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=155) · too_short
- [src_udid_assessment_2026_p0156](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=156) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0158](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=158) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0159](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=159) · too_short
- [src_udid_assessment_2026_p0160](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=160) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0161](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=161) · too_short
- [src_udid_assessment_2026_p0162](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=162) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0163](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=163) · too_short
- [src_udid_assessment_2026_p0164](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=164) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0165](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=165) · too_short
- [src_udid_assessment_2026_p0167](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=167) · too_short
- [src_udid_assessment_2026_p0173](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=173) · too_short
- [src_udid_assessment_2026_p0174](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=174) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0175](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=175) · too_short
- [src_udid_assessment_2026_p0176](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=176) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0177](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=177) · too_short
- [src_udid_assessment_2026_p0178](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=178) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0185](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=185) · No source extraction passed the Indic quality gate
- [src_udid_assessment_2026_p0298](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=298) · too_short
- [src_udid_assessment_2026_p0299](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=299) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0300](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=300) · too_short
- [src_udid_assessment_2026_p0301](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=301) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0302](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=302) · too_short
- [src_udid_assessment_2026_p0303](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=303) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0304](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=304) · too_short
- [src_udid_assessment_2026_p0305](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=305) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0308](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=308) · too_short
- [src_udid_assessment_2026_p0309](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=309) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0310](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=310) · too_short
- [src_udid_assessment_2026_p0311](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=311) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0312](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=312) · too_short
- [src_udid_assessment_2026_p0313](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=313) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0314](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=314) · too_short
- [src_udid_assessment_2026_p0315](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=315) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0316](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=316) · too_short
- [src_udid_assessment_2026_p0317](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=317) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0318](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=318) · too_short
- [src_udid_assessment_2026_p0319](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=319) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0320](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=320) · too_short
- [src_udid_assessment_2026_p0321](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=321) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0322](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=322) · too_short
- [src_udid_assessment_2026_p0323](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=323) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0324](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=324) · too_short
- [src_udid_assessment_2026_p0325](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=325) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0326](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=326) · too_short
- [src_udid_assessment_2026_p0327](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=327) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0328](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=328) · too_short
- [src_udid_assessment_2026_p0329](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=329) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0330](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=330) · too_short
- [src_udid_assessment_2026_p0331](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=331) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0332](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=332) · too_short
- [src_udid_assessment_2026_p0333](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=333) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0334](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=334) · too_short
- [src_udid_assessment_2026_p0335](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=335) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0336](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=336) · too_short
- [src_udid_assessment_2026_p0337](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=337) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0338](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=338) · too_short
- [src_udid_assessment_2026_p0339](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=339) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0340](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=340) · too_short
- [src_udid_assessment_2026_p0341](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=341) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0342](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=342) · too_short
- [src_udid_assessment_2026_p0343](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=343) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0344](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=344) · too_short
- [src_udid_assessment_2026_p0345](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=345) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0346](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=346) · too_short
- [src_udid_assessment_2026_p0347](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=347) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0348](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=348) · too_short
- [src_udid_assessment_2026_p0349](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=349) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0350](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=350) · too_short
- [src_udid_assessment_2026_p0351](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=351) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0352](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=352) · too_short
- [src_udid_assessment_2026_p0353](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=353) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0354](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=354) · too_short
- [src_udid_assessment_2026_p0360](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=360) · too_short
- [src_udid_assessment_2026_p0361](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=361) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0362](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=362) · too_short
- [src_udid_assessment_2026_p0363](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=363) · too_short, low_script_token_share
- [src_udid_assessment_2026_p0364](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=364) · too_short
- [src_udid_assessment_2026_p0365](https://egazette.gov.in/WriteReadData/2026/278066.pdf#page=365) · too_short, low_script_token_share
- [src_udid_assessment_2024_mirror_p0001](https://cdnbbsr.s3waas.gov.in/s31177967c7957072da3dc1db4ceb30e7a/uploads/2024/08/20240830222289752.pdf#page=1) · low_letter_density, low_script_token_share
- [src_udid_assessment_2024_mirror_p0032](https://cdnbbsr.s3waas.gov.in/s31177967c7957072da3dc1db4ceb30e7a/uploads/2024/08/20240830222289752.pdf#page=32) · low_letter_density, low_script_token_share
- [src_udid_assessment_2024_mirror_p0075](https://cdnbbsr.s3waas.gov.in/s31177967c7957072da3dc1db4ceb30e7a/uploads/2024/08/20240830222289752.pdf#page=75) · low_script_token_share
- [src_nsap_eligibility_2025_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210378&lang=1&reg=1#Titleh2) · too_short
- [src_adip_notices_5cbd39366f_p0003](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/20240628430961117.pdf#page=3) · low_script_token_share
- [src_alimco_product_list_e63486615c_p0001](https://alimco.in/WriteReadData/UserFiles/file/10YearsSW6A.pdf#page=1) · low_letter_density, low_script_token_share
- [src_yavatmal_disabled_farm_p0002](https://zpyavatmal.gov.in/en/scheme/social-welfare/) · too_short
- [src_rpwd_rules_p0002](https://depwd.gov.in/en/rules-regulations/#rules-heading) · too_short
- [src_ccpd_faq_p0001](https://ccpd.nic.in/faqs/) · too_short
- [src_ccpd_portal_p0007](https://ccpd.nic.in/) · too_short
- [src_ccpd_portal_p0013](https://ccpd.nic.in/) · too_short
- [src_ccpd_complaints_p0001](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/03/20260318937437154.pdf#page=1) · too_short
- [src_depwd_grievance_p0001](https://depwd.gov.in/en/public-grievance/) · too_short
- [src_rpwd_access_education_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=4) · low_script_token_share
- [src_rpwd_access_education_p0008](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=8) · low_script_token_share
- [src_rpwd_access_education_p0011](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=11) · too_short
- [src_rpwd_access_education_p0014](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=14) · low_script_token_share
- [src_rpwd_access_education_p0021](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=21) · low_script_token_share
- [src_rpwd_access_education_p0029](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=29) · low_script_token_share
- [src_rpwd_access_education_p0035](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=35) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0036](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=36) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0039](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=39) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0048](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=48) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0052](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=52) · low_script_token_share
- [src_rpwd_access_education_p0053](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=53) · low_letter_density, low_script_token_share
- [src_rpwd_access_education_p0059](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=59) · low_script_token_share
- [src_rpwd_access_education_p0060](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=60) · low_script_token_share
- [src_rpwd_access_education_p0063](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=63) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0065](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=65) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0069](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=69) · too_short, low_script_token_share
- [src_rpwd_access_education_p0071](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=71) · low_script_token_share
- [src_rpwd_access_education_p0076](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=76) · low_script_token_share
- [src_rpwd_access_education_p0078](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=78) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0079](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=79) · low_script_token_share
- [src_rpwd_access_education_p0086](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=86) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0087](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=87) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0091](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=91) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0092](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=92) · No source extraction passed the Indic quality gate
- [src_rpwd_access_education_p0117](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=117) · too_short
- [src_rpwd_access_education_p0121](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=121) · too_short
- [src_rpwd_access_education_p0124](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=124) · too_short, low_script_token_share
- [src_rpwd_access_education_p0142](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=142) · too_short
- [src_rpwd_access_education_p0165](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=165) · low_letter_density, low_script_token_share
- [src_rpwd_access_education_p0173](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=173) · low_script_token_share
- [src_rpwd_access_education_p0189](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=189) · too_short
- [src_rpwd_access_education_p0192](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/06/202410102111550415.pdf#page=192) · too_short
- [src_rpwd_access_rail_p0016](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=16) · low_script_token_share
- [src_rpwd_access_rail_p0018](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=18) · low_script_token_share
- [src_rpwd_access_rail_p0019](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=19) · low_script_token_share
- [src_rpwd_access_rail_p0020](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=20) · low_letter_density, low_script_token_share
- [src_rpwd_access_rail_p0021](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=21) · low_script_token_share
- [src_rpwd_access_rail_p0022](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=22) · low_script_token_share
- [src_rpwd_access_rail_p0025](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=25) · low_script_token_share
- [src_rpwd_access_rail_p0026](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=26) · No source extraction passed the Indic quality gate
- [src_rpwd_access_rail_p0041](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=41) · low_letter_density, low_script_token_share
- [src_rpwd_access_rail_p0043](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=43) · low_letter_density, low_script_token_share
- [src_rpwd_access_rail_p0044](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=44) · low_script_token_share
- [src_rpwd_access_rail_p0045](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=45) · No source extraction passed the Indic quality gate
- [src_rpwd_access_rail_p0046](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=46) · low_script_token_share
- [src_rpwd_access_rail_p0047](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=47) · low_script_token_share
- [src_rpwd_access_rail_p0049](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=49) · low_script_token_share
- [src_rpwd_access_rail_p0050](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/03/20240319927986249.pdf#page=50) · low_script_token_share
- [src_rpwd_access_rural_p0003](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301414819462.pdf#page=3) · low_script_token_share
- [src_rpwd_access_rural_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301414819462.pdf#page=4) · No source extraction passed the Indic quality gate
- [src_rpwd_access_health_p0012](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291347281424.pdf#page=12) · No source extraction passed the Indic quality gate
- [src_rpwd_access_bus_p0024](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=24) · low_script_token_share
- [src_rpwd_access_bus_p0063](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=63) · low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0064](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=64) · No source extraction passed the Indic quality gate
- [src_rpwd_access_bus_p0079](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=79) · low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0148](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=148) · low_script_token_share
- [src_rpwd_access_bus_p0149](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=149) · low_script_token_share
- [src_rpwd_access_bus_p0151](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=151) · low_script_token_share
- [src_rpwd_access_bus_p0154](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=154) · low_script_token_share
- [src_rpwd_access_bus_p0156](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=156) · too_short, low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0157](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=157) · low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0159](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=159) · low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0160](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=160) · too_short
- [src_rpwd_access_bus_p0196](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=196) · low_script_token_share
- [src_rpwd_access_bus_p0200](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=200) · low_letter_density, low_script_token_share
- [src_rpwd_access_bus_p0222](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=222) · low_script_token_share
- [src_rpwd_access_bus_p0223](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=223) · low_script_token_share
- [src_rpwd_access_bus_p0224](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=224) · low_script_token_share
- [src_rpwd_access_bus_p0225](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=225) · low_script_token_share
- [src_rpwd_access_bus_p0231](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311301582343149.pdf#page=231) · low_script_token_share
- [src_rpwd_rules_gazette_p0001](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/04/2023040646.pdf#page=1) · low_script_token_share
- [src_rpwd_access_water_p0026](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/01/20240131517680300.pdf#page=26) · No source extraction passed the Indic quality gate
- [src_rpwd_access_ict_p0002](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=2) · low_script_token_share
- [src_rpwd_access_ict_p0006](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=6) · low_script_token_share
- [src_rpwd_access_ict_p0008](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=8) · low_script_token_share
- [src_rpwd_access_ict_p0010](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=10) · low_script_token_share
- [src_rpwd_access_ict_p0011](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=11) · low_script_token_share
- [src_rpwd_access_ict_p0013](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=13) · too_short, low_letter_density
- [src_rpwd_access_ict_p0017](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=17) · too_short, low_letter_density
- [src_rpwd_access_ict_p0067](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=67) · low_script_token_share
- [src_rpwd_access_ict_p0068](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=68) · low_script_token_share
- [src_rpwd_access_ict_p0069](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=69) · low_script_token_share
- [src_rpwd_access_ict_p0070](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=70) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0071](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=71) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0072](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=72) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0073](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=73) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0074](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=74) · low_script_token_share
- [src_rpwd_access_ict_p0075](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=75) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0076](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=76) · low_script_token_share
- [src_rpwd_access_ict_p0077](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=77) · low_script_token_share
- [src_rpwd_access_ict_p0078](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=78) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0081](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=81) · low_letter_density, low_script_token_share
- [src_rpwd_access_ict_p0087](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=87) · too_short, low_letter_density
- [src_rpwd_access_ict_p0088](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=88) · too_short, low_letter_density
- [src_rpwd_access_ict_p0090](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=90) · low_script_token_share
- [src_rpwd_access_ict_p0092](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=92) · low_script_token_share
- [src_rpwd_access_ict_p0093](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=93) · No source extraction passed the Indic quality gate
- [src_rpwd_access_ict_p0169](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=169) · too_many_long_tokens
- [src_rpwd_access_ict_p0170](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2023/11/202311291533057741.pdf#page=170) · No source extraction passed the Indic quality gate
- [src_rpwd_handbook_p0001](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240930824409118.pdf#page=1) · low_script_token_share
- [src_rpwd_handbook_p0002](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240930824409118.pdf#page=2) · too_short
- [src_rpwd_handbook_p0003](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240930824409118.pdf#page=3) · low_letter_density, too_many_long_tokens
- [src_rpwd_handbook_p0004](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/20240930824409118.pdf#page=4) · low_letter_density, too_many_long_tokens
- [src_ccpd_portal_4f24f0bd15_p0001](https://ccpd.nic.in/circular-no-cc-1102241-7-2026-dated-01-06-2026/) · too_short
- [src_od_complaint_p0002](https://sambalpur.odisha.gov.in/en/more/serviceshow-file-complain-disability-commission-0#block-pagetitle) · too_short, too_many_long_tokens
- [src_od_sambalpur_bus_p0003](https://sambalpur.odisha.gov.in/en) · too_short
- [src_od_marriage_bhadrak_form_p0001](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_od_marriage_bhadrak_form_p0002](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_od_marriage_bhadrak_form_p0003](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf#page=3) · No source extraction passed the Indic quality gate
- [src_od_marriage_bhadrak_form_p0004](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf#page=4) · No source extraction passed the Indic quality gate
- [src_od_marriage_bhadrak_form_p0005](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032685.pdf#page=5) · No source extraction passed the Indic quality gate
- [src_od_igndps_or_form_p0001](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032658.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_od_igndps_or_form_p0002](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032658.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_od_mbpy_or_form_p0001](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032655.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_od_mbpy_or_form_p0002](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032655.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_od_banishree_or_form_p0001](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032610.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_od_banishree_or_form_p0002](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032610.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_od_disability_scholarship_or_form_p0001](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032695.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_od_disability_scholarship_or_form_p0002](https://bhadrak.odisha.gov.in/sites/default/files/2023-06/2018032695.pdf#page=2) · No source extraction passed the Indic quality gate
- [src_sipda_p0001](https://depwd.gov.in/en/sipda/) · too_short
- [src_top_class_fellowship_p0001](https://depwd.gov.in/en/scholarship-top-class-fellowship/) · too_short
- [src_niramaya_p0001](https://cdnbbsr.s3waas.gov.in/s3300891a62162b960cf02ce3827bb363c/uploads/2025/12/202512191727137408.pdf#page=1) · low_letter_density, too_many_long_tokens
- [src_alimco_distribution_p0001](https://alimco.in/#overlayModalTitle) · too_short
- [src_alimco_distribution_p0008](https://alimco.in/) · too_short
- [src_alimco_distribution_p0010](https://alimco.in/) · too_short
- [src_alimco_distribution_p0015](https://alimco.in/) · too_short
- [src_alimco_distribution_p0017](https://alimco.in/) · too_short
- [src_alimco_distribution_p0018](https://alimco.in/) · too_short
- [src_depwd_materials_p0001](https://depwd.gov.in/en/dalm-project-2/) · too_short
- [src_depwd_materials_p0008](https://depwd.gov.in/en/dalm-project-2/) · too_many_long_tokens
- [src_depwd_materials_p0009](https://depwd.gov.in/en/dalm-project-2/) · too_short
- [src_depwd_fund_p0001](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/) · too_short
- [src_depwd_fund_p0004](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/) · too_short
- [src_depwd_fund_p0007](https://depwd.gov.in/en/national-fund-for-persons-with-disabilities/) · too_short
- [src_ddrs_guidelines_p0060](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202410081280011808.pdf#page=60) · low_script_token_share
- [src_ddrs_guidelines_p0132](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/09/202410081280011808.pdf#page=132) · low_script_token_share
- [src_ddrc_guidelines_p0001](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf#page=1) · low_script_token_share
- [src_ddrc_guidelines_p0049](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf#page=49) · low_letter_density, low_script_token_share
- [src_ddrc_guidelines_p0071](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf#page=71) · low_letter_density, low_script_token_share
- [src_ddrc_guidelines_p0072](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf#page=72) · low_letter_density, low_script_token_share
- [src_ddrc_guidelines_p0095](https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2026/04/20260401316377355.pdf#page=95) · low_script_token_share
- [src_ag_pk_status_p0002](https://pmkisan.gov.in/BeneficiaryStatus_New.aspx#exampleModalLabel) · too_short
- [src_ag_pk_status_p0003](https://pmkisan.gov.in/BeneficiaryStatus_New.aspx#exampleModalLabelEKYC) · too_short
- [src_ag_pk_hi_note_p0008](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc202581597301.pdf#page=8) · low_script_token_share, too_many_long_tokens
- [src_ag_pk_en_note_p0007](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/feb/doc2025217504301.pdf#page=7) · low_script_token_share, too_many_long_tokens
- [src_ag_kcc_rajasthan_p0001](https://rajkisan.rajasthan.gov.in/WebsiteNew/kcc.html) · too_short
- [src_ag_kcc_rajasthan_p0005](https://rajkisan.rajasthan.gov.in/WebsiteNew/kcc.html) · too_short
- [src_ag_kcc_pib_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157771&id=157771&lang=2&reg=48) · too_short, low_script_token_share
- [src_ag_kcc_pib_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157771&id=157771&lang=2&reg=48) · too_short
- [src_ag_kcc_pib_hi_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2330416&lang=2&reg=48#Titleh2) · too_short
- [src_ag_kcc_pib_en_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238004&lang=1&reg=3#Titleh2) · too_short
- [src_ag_fb_native_hi_more_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48) · too_short, low_script_token_share
- [src_ag_fb_native_hi_more_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158966&lang=2&reg=48) · too_short, low_script_token_share
- [src_ag_kmy_pib_guide_p0005](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc202499390501.pdf#page=5) · too_many_long_tokens
- [src_ag_kmy_pib_recent_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159959&lang=1&reg=48) · too_short
- [src_ag_kmy_pib_recent_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159959&lang=1&reg=48) · too_short
- [src_ag_kmy_pib_recent_hi_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2309204&lang=2&reg=48#Titleh2) · too_short, low_script_token_share
- [src_ag_kmy_pib_hi_mar_p0017](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026327834701.pdf#page=17) · low_script_token_share, too_many_long_tokens
- [src_ag_kmy_pib_hi_mar_p0018](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026327834701.pdf#page=18) · low_script_token_share, too_many_long_tokens
- [src_ag_kmy_release_hi_2_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2309450&lang=2&reg=6#Titleh2) · too_short
- [src_ag_pk_pib_recent_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157883&lang=1&reg=46) · too_short
- [src_ag_pk_pib_recent_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157883&lang=1&reg=46) · too_short
- [src_ag_pk_hi_brief_p0011](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700501.pdf#page=11) · low_script_token_share, too_many_long_tokens
- [src_ag_fb_hi_note_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157951&lang=2&reg=48) · too_short, low_script_token_share
- [src_ag_fb_hi_note_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157951&lang=2&reg=48) · too_short
- [src_ag_fb_pib_2026_hi_p0001](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2304549&lang=2&reg=48#ContentPlaceHolder1_Titleh2) · too_short, low_script_token_share
- [src_ag_fb_pib_2026_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159760&id=159760&lang=1&reg=3) · too_short
- [src_ag_fb_pib_2026_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159760&id=159760&lang=1&reg=3) · too_short
- [src_ag_pk_odia_pib_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156164&id=156164&lang=2&reg=48) · too_short, low_script_token_share
- [src_ag_pk_odia_pib_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156164&id=156164&lang=2&reg=48) · too_short
- [src_ag_odcm_gazette_p0002](https://egazette.odisha.gov.in/extraordinary_archival_dept/79/11) · too_short
- [src_ag_odcm_gazette_p0004](https://egazette.odisha.gov.in/extraordinary_archival_dept/79/11) · too_short
- [src_ag_odcm_gazette_p0005](https://egazette.odisha.gov.in/extraordinary_archival_dept/79/11) · too_short, low_letter_density, low_script_token_share, too_many_long_tokens
- [src_ag_odcm_gazette_p0006](https://egazette.odisha.gov.in/extraordinary_archival_dept/79/11) · too_short
- [src_ag_yavatmal_disabled_farm_p0002](https://zpyavatmal.gov.in/en/scheme/social-welfare/) · too_short
- [src_ag_od_units_p0044](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=44) · low_script_token_share
- [src_ag_od_units_p0053](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=53) · low_script_token_share
- [src_ag_od_units_p0093](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=93) · low_script_token_share
- [src_ag_od_units_p0102](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=102) · low_script_token_share
- [src_ag_od_units_p0121](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=121) · low_script_token_share
- [src_ag_od_units_p0122](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=122) · low_script_token_share
- [src_ag_od_units_p0146](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=146) · low_script_token_share
- [src_ag_od_demarcation_p0007](https://odisharevenueservices.nic.in/Doc/Procedure%20to%20apply%20for%20demarcation%20of%20%20land_Private%20Individual.pdf#page=7) · low_script_token_share
- [src_ag_pdm_prior_p0013](https://pmksy.gov.in/microirrigation/Archive/Revised%20PDMC%20GL%202021.pdf#page=13) · low_letter_density
- [src_ag_smam_uk_p0001](https://agriculture.uk.gov.in/scheme/sub-mission-on-agriculture-mechanization-smam/) · too_short
- [src_ag_smam_uk_p0004](https://agriculture.uk.gov.in/scheme/sub-mission-on-agriculture-mechanization-smam/) · too_short
- [src_ag_smam_uk_p0005](https://agriculture.uk.gov.in/scheme/sub-mission-on-agriculture-mechanization-smam/) · too_short
- [src_ag_smam_uk_p0006](https://agriculture.uk.gov.in/scheme/sub-mission-on-agriculture-mechanization-smam/) · too_short
- [src_ag_enam_registration_p0002](https://enam.gov.in/resources/registration-guideline) · too_short
- [src_ag_enam_registration_p0008](https://enam.gov.in/resources/registration-guideline) · too_short
- [src_ag_od_dist_ag_p0002](https://malkangiri.odisha.gov.in/en/departments/agriculture#block-pagetitle) · too_short
- [src_ag_od_dist_ag_p0005](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short
- [src_ag_od_dist_ag_p0008](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short
- [src_ag_od_dist_ag_p0010](https://malkangiri.odisha.gov.in/en/departments/agriculture) · low_letter_density, low_script_token_share
- [src_ag_od_dist_ag_p0012](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short
- [src_ag_od_dist_ag_p0013](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short, too_many_long_tokens
- [src_ag_od_dist_ag_p0014](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short, too_many_long_tokens
- [src_ag_od_dist_ag_p0016](https://malkangiri.odisha.gov.in/en/departments/agriculture) · too_short, too_many_long_tokens
- [src_ag_soil_manual_p0001](https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf#page=1) · low_script_token_share
- [src_ag_soil_manual_p0003](https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf#page=3) · low_letter_density, too_many_long_tokens
- [src_ag_soil_manual_p0013](https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf#page=13) · low_letter_density, low_script_token_share
- [src_ag_soil_portal_p0008](https://ies.gov.in/arthapedia/concept/soil-health-card-shc) · too_short, too_many_long_tokens
- [src_ag_pkvy_regenerative_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159690&lang=1&reg=3) · too_short
- [src_ag_units_uttarakhand_p0036](https://uaoa.gov.in/sites/default/files/2025-09/Revenue%20Records%20and%20Arrangement%20of%20Holdings.pdf#page=36) · low_letter_density, low_script_token_share
- [src_ag_units_mdds_p0009](https://docs.apisetu.gov.in/document-central/mdds/Annexure.html#b-sample-values-in-code-directories) · low_script_token_share
- [src_ag_pdm_mh_p0003](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0004](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0005](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0006](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0008](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0009](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0010](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0011](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pdm_mh_p0014](https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AC7B56240D6D84F28) · too_short
- [src_ag_pkvy_faq_pib_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=155374&reg=48&lang=2) · too_short, low_script_token_share
- [src_ag_enam_farmers_faq_p0002](https://enam.gov.in/stakeholders-Involved/farmers) · too_short
- [src_ag_enam_farmers_faq_p0010](https://enam.gov.in/stakeholders-Involved/farmers) · too_short
- [src_ag_enam_elearning_p0001](https://elearning.enam.gov.in/local/staticpage/view.php?page=guest) · too_short
- [src_ag_sdrf_rules_p0015](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=15) · low_letter_density, low_script_token_share
- [src_ag_sdrf_rules_p0021](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=21) · low_script_token_share
- [src_ag_sdrf_rules_p0022](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=22) · low_script_token_share
- [src_ag_sdrf_rules_p0027](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=27) · low_script_token_share
- [src_ag_sdrf_rules_p0028](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=28) · low_script_token_share
- [src_ag_sdrf_rules_p0031](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=31) · low_script_token_share
- [src_ag_sdrf_rules_p0033](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=33) · low_script_token_share
- [src_ag_sdrf_rules_p0034](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=34) · low_script_token_share
- [src_ag_sdrf_rules_p0035](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=35) · low_script_token_share
- [src_ag_sdrf_rules_p0036](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=36) · low_script_token_share
- [src_ag_sdrf_rules_p0037](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=37) · low_script_token_share
- [src_ag_sdrf_rules_p0038](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=38) · No source extraction passed the Indic quality gate
- [src_ag_sdrf_rules_p0039](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=39) · too_short, low_script_token_share
- [src_ag_sdrf_rules_p0040](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=40) · low_letter_density, low_script_token_share
- [src_ag_sdrf_rules_p0041](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=41) · low_letter_density, low_script_token_share
- [src_ag_sdrf_rules_p0042](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=42) · No source extraction passed the Indic quality gate
- [src_ag_sdrf_rules_p0043](https://mha.gov.in/files/policies_guidelines_document/DMGuideline_20082024.pdf#page=43) · low_script_token_share
- [src_nsap_family_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160529&lang=1&reg=3) · too_short
- [src_nsap_family_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160529&lang=1&reg=3) · too_short
- [src_or_mbp_pension_p0001](https://ssepd.odisha.gov.in/index.php/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy#block-swftwo-page-title) · too_short
- [src_or_abadana_p0001](https://ssepd.odisha.gov.in/index.php/or/node/180550#block-swftwo-page-title) · too_short
- [src_nsap_welfare_manual_p0001](https://dsw.nagaland.gov.in/wp-content/uploads/2015/11/nsap_guidelines_oct2014.pdf#page=1) · too_short
- [src_nsap_welfare_odia_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2323552&lang=2&reg=48#Titleh2) · too_short
- [src_wave1_official_10_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2312584&lang=1&reg=3#Titleh2) · too_short
- [src_wave1_official_18_p0045](https://www.dord.gov.in/static/uploads/2026/05/2caa23517623f55bf4bc5521b2d3da5e.pdf#page=45) · low_letter_density, low_script_token_share
- [src_rj_old_age_pension_p0019](https://sje.rajasthan.gov.in/Schemes/pension_old_age.pdf#page=19) · No source extraction passed the Indic quality gate
- [src_mp_sc_relief_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=14) · too_short
- [src_mp_unmarried_pension_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=572) · too_short
- [src_mp_samagra_pension_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=355) · too_short
- [src_pm_ajay_pib_oct2026_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160188&id=160188&lang=2&reg=48) · too_short, low_script_token_share
- [src_pm_ajay_pib_oct2026_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160188&id=160188&lang=2&reg=48) · too_short
- [src_r2_mbp_application_p0003](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf#page=3) · low_letter_density, low_script_token_share
- [src_r2_mbp_application_p0004](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf#page=4) · low_letter_density, low_script_token_share
- [src_r2_mbp_application_p0005](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf#page=5) · low_letter_density, low_script_token_share
- [src_r2_mbp_application_p0006](https://ssepd.odisha.gov.in/sites/default/files/2024-04/GUIDELINE%20ON%20MADHU%20BABU%20PENSION%20YOJANA%20%28MBPY%29.pdf#page=6) · low_letter_density, low_script_token_share
- [src_r2_mbp_department_p0001](https://ssepd.odisha.gov.in/en/schemes-programmes/schemes/madhu-babu-pension-yojna-mbpy#block-swftwo-page-title) · too_short
- [src_r2_hi_nsap_access_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294320&lang=2&reg=48#Titleh2) · low_script_token_share
- [src_r2_mbp_eligible_p0004](https://ssepd.odisha.gov.in/or/schemes-programmes/schemes/madhau-baabau-paenasana-yaojanaa) · too_short
- [src_r2c_nsap_hi_policy_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) · too_short, low_script_token_share
- [src_r2c_nsap_hi_policy_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) · too_short
- [src_r2c_nsap_operations_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_nsap_operations_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155929&lang=2&reg=48) · too_short
- [src_r2c_nsap_renamed_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) · too_short, low_script_token_share
- [src_r2c_nsap_renamed_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160536&lang=1&reg=5) · too_short
- [src_r2c_nsap_flexible_disburse_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187330&lang=2&reg=48#Titleh2) · too_short
- [src_r3_nsap_manipur_form_p0001](https://socialwelfare.mn.gov.in/media/filer_public/08/23/08236136-ac0c-46b6-a34e-c48164f59061/nsapapplicationform.pdf#page=1) · low_letter_density, too_many_long_tokens
- [src_r3_jh_social_security_application_checklist_p0001](https://jharsewa.jharkhand.gov.in/getServiceDesc.html?grievDefined=1&serviceId=3590001&state=20) · too_short
- [src_r3_pib_ajay_expansion_application_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2312627&lang=2&reg=48#Titleh2) · too_short
- [src_r3_dosje_samavesh_citizen_services_p0001](https://www.dosje.gov.in/samavesh-citizen-portals/) · too_short
- [src_r3c_bihar_pension_rate_p0001](https://newsonair.gov.in/bihar-govt-hikes-social-security-pensions-by-%E2%82%B9700/) · too_short, low_letter_density, low_script_token_share
- [src_r3c_bihar_pension_rate_p0004](https://newsonair.gov.in/bihar-govt-hikes-social-security-pensions-by-%E2%82%B9700/) · too_short
- [src_r3c_bihar_pension_rate_p0005](https://newsonair.gov.in/bihar-govt-hikes-social-security-pensions-by-%E2%82%B9700/) · too_short
- [src_r3c_bihar_pension_rate_p0006](https://newsonair.gov.in/bihar-govt-hikes-social-security-pensions-by-%E2%82%B9700/) · too_short
- [src_r3c_bihar_family_benefit_hi_p0003](https://darbhangadivision.bih.nic.in/hi/scheme/%E0%A4%AC%E0%A4%BF%E0%A4%B9%E0%A4%BE%E0%A4%B0-%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D/) · too_short
- [src_r3c_bihar_family_benefit_hi_p0004](https://darbhangadivision.bih.nic.in/hi/scheme/%E0%A4%AC%E0%A4%BF%E0%A4%B9%E0%A4%BE%E0%A4%B0-%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D/) · too_short
- [src_r3c_bihar_family_benefit_hi_p0005](https://darbhangadivision.bih.nic.in/hi/scheme/%E0%A4%AC%E0%A4%BF%E0%A4%B9%E0%A4%BE%E0%A4%B0-%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D/) · too_short, too_many_long_tokens
- [src_r3c_up_old_age_lalitpur_hi_p0004](https://lalitpur.nic.in/scheme/%E0%A4%B5%E0%A5%83%E0%A4%A6%E0%A5%8D%E0%A4%A7%E0%A4%BE%E0%A4%B5%E0%A4%B8%E0%A5%8D%E0%A4%A5%E0%A4%BE-%E0%A4%AA%E0%A5%87%E0%A4%82%E0%A4%B6%E0%A4%A8-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) · too_short
- [src_r3c_up_widow_jaunpur_p0004](https://jaunpur.nic.in/scheme/assistant-grant-scheme-for-destitute-women-after-husbands-death/) · too_short
- [src_r3c_up_widow_jaunpur_p0005](https://jaunpur.nic.in/scheme/assistant-grant-scheme-for-destitute-women-after-husbands-death/) · too_short
- [src_r3c_up_help_p0001](https://saharanpur.nic.in/helpline/) · too_short
- [src_r3c_up_help_p0002](https://saharanpur.nic.in/helpline/#post-2780) · low_script_token_share
- [src_r3c_rj_help_p0002](https://home.rajasthan.gov.in/content/homeportal/en/homedepartment/contact-us/Helpline.html) · low_script_token_share
- [src_r3c_ct_help_p0002](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_ct_help_p0003](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_ct_help_p0006](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_ct_help_p0007](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_ct_help_p0008](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_ct_help_p0010](https://cmhelpline.cg.gov.in/) · too_short
- [src_r3c_smile_factsheet_2026_p0008](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/apr/doc2026420851801.pdf#page=8) · too_short, too_many_long_tokens
- [src_r3c_smile_certificate_p0014](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/jun/doc202263068801.pdf#page=14) · low_script_token_share, too_many_long_tokens
- [src_r3c_pm_ajay_page_p0001](https://www.dosje.gov.in/organisation/pradhan-mantri-anusuchit-jaati-abhyuday-yojnapm-ajay/) · too_short
- [src_r3c_pm_ajay_page_p0009](https://www.dosje.gov.in/organisation/pradhan-mantri-anusuchit-jaati-abhyuday-yojnapm-ajay/#db-org-administrative-support-title) · low_script_token_share
- [src_directory_lucknow_p0001](https://lucknow.nic.in/schemes/) · too_short
- [src_directory_lucknow_p0002](https://lucknow.nic.in/schemes/) · too_short
- [src_directory_bhopal_p0001](https://bhopal.nic.in/en/schemes/) · too_short
- [src_directory_bhopal_p0002](https://bhopal.nic.in/en/schemes/) · too_short, too_many_long_tokens
- [src_directory_papumpare_p0001](https://papumpare.nic.in/schemes/) · too_short
- [src_directory_chandigarh_p0001](https://chandigarh.gov.in/public/schemes) · too_short
- [src_directory_chandigarh_p0002](https://chandigarh.gov.in/public/schemes) · too_short
- [src_directory_dmnewdelhi_p0001](https://dmnewdelhi.delhi.gov.in/schemes/) · too_short
- [src_directory_northgoa_p0001](https://northgoa.gov.in/schemes/) · too_short
- [src_directory_hpshimla_p0001](https://hpshimla.nic.in/schemes/) · too_short
- [src_directory_srinagar_p0001](https://srinagar.nic.in/schemes/) · too_short
- [src_directory_bengaluruurban_p0001](https://bengaluruurban.nic.in/en/schemes/) · too_short
- [src_directory_trivandrum_p0001](https://trivandrum.nic.in/en/schemes/) · too_short
- [src_directory_trivandrum_p0002](https://trivandrum.nic.in/en/schemes/) · too_short
- [src_directory_leh_p0001](https://leh.nic.in/schemes/) · too_short
- [src_directory_eastkhasihills_p0001](https://eastkhasihills.gov.in/schemes/) · too_short
- [src_directory_puducherry-dt_p0001](https://puducherry-dt.gov.in/schemes/) · too_short
- [src_directory_hyderabad_p0001](https://hyderabad.telangana.gov.in/schemes/) · too_short
- [src_directory_westtripura_p0001](https://westtripura.nic.in/schemes/) · too_short
- [src_directory_prayagraj_p0001](https://prayagraj.nic.in/schemes/) · too_short
- [src_directory_bhagalpur_p0001](https://bhagalpur.nic.in/schemes/) · too_short
- [src_directory_indore_p0001](https://indore.nic.in/en/schemes/) · too_short
- [src_directory_dhanbad_p0001](https://dhanbad.nic.in/schemes/) · too_short
- [src_directory_bilaspur_p0001](https://bilaspur.gov.in/en/schemes/) · too_short
- [src_directory_bilaspur_p0002](https://bilaspur.gov.in/en/schemes/) · too_short, too_many_long_tokens
- [src_directory_bilaspur_p0003](https://bilaspur.gov.in/en/schemes/) · too_short, too_many_long_tokens
- [src_directory_bilaspur_p0004](https://bilaspur.gov.in/en/schemes/) · too_short, too_many_long_tokens
- [src_directory_bilaspur_p0005](https://bilaspur.gov.in/en/schemes/) · too_short
- [src_directory_bilaspur_p0006](https://bilaspur.gov.in/en/schemes/) · too_short, too_many_long_tokens
- [src_public_schemes_mp_p0001](https://umaria.mp.gov.in/schemes/) · too_short
- [src_public_schemes_mp_p0002](https://umaria.mp.gov.in/schemes/) · too_short, low_script_token_share
- [src_nikshay_poshan_p0002](https://tbcindia.mohfw.gov.in/ni-kshay-poshan-yojana/) · too_short
- [src_wave1_official_06_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2203007&lang=1&reg=3#Titleh2) · too_short
- [src_or_niramaya_medicines_p0001](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0002](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0003](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0005](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0006](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0007](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_niramaya_medicines_p0009](https://www.e-niramaya.odisha.gov.in/FAQ.html) · too_short
- [src_or_gjay_info_p0001](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0002](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes#exampleModalLabel) · too_short
- [src_or_gjay_info_p0003](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes#searchModalLabel) · too_short
- [src_or_gjay_info_p0004](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes#errorModalLabel) · too_short
- [src_or_gjay_info_p0005](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes#exampleModalLabel) · too_short, low_letter_density
- [src_or_gjay_info_p0006](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0009](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0010](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0013](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0014](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0016](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_or_gjay_info_p0018](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes#start-screen) · too_short
- [src_or_gjay_info_p0019](https://scbmch.odisha.gov.in/en/light/subpage/different-government-schemes) · too_short
- [src_ct_slum_health_p0002](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-slum-health-scheme/) · too_short
- [src_ct_slum_health_p0003](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-slum-health-scheme/) · too_short
- [src_ct_slum_health_p0004](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-slum-health-scheme/) · too_short
- [src_r2_hi_health_services_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159179&id=159179&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2_hi_maternal_care_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2_hi_maternal_care_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) · too_short
- [src_r2_hi_cg_slum_health_p0003](https://mohla-manpur-ambagarhchowki.cg.gov.in/scheme/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B8%E0%A5%8D%E0%A4%B2%E0%A4%AE-%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%A5/) · too_short
- [src_r2_hi_cg_slum_health_p0004](https://mohla-manpur-ambagarhchowki.cg.gov.in/scheme/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B8%E0%A5%8D%E0%A4%B2%E0%A4%AE-%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%A5/) · too_short
- [src_r2c_nhm_benefit_access_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&lang=1&reg=48) · too_short, low_script_token_share
- [src_r2c_nhm_benefit_access_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&lang=1&reg=48) · too_short
- [src_r2c_scb_dental_niramaya_p0001](https://scbdental.odisha.gov.in/daily-report-opd-ipd/) · too_short
- [src_r2c_buldhana_jsy_documents_p0001](https://zpbuldhana.maharashtra.gov.in/en/scheme/janani-suraksha-yojana/) · too_short
- [src_r2c_buldhana_jsy_documents_p0003](https://zpbuldhana.maharashtra.gov.in/en/scheme/janani-suraksha-yojana/) · too_short
- [src_r2c_buldhana_jsy_documents_p0004](https://zpbuldhana.maharashtra.gov.in/en/scheme/janani-suraksha-yojana/) · too_short
- [src_r2c_buldhana_jsy_documents_p0005](https://zpbuldhana.maharashtra.gov.in/en/scheme/janani-suraksha-yojana/) · too_short
- [src_r2c_maternal_programme_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_maternal_programme_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158832&id=158832&lang=2&reg=48) · too_short
- [src_r2c_rmncah_service_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154007&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_rmncah_service_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154007&lang=2&reg=48) · too_short
- [src_r2c_or_niramaya_state_hp_p0001](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0002](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0003](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0004](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0005](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ#accessibilityToolLabel) · too_short
- [src_r2c_or_niramaya_state_hp_p0006](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ#searchModalLabel) · too_short
- [src_r2c_or_niramaya_state_hp_p0007](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ#helpLineLable) · too_short, low_letter_density
- [src_r2c_or_niramaya_state_hp_p0009](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0010](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0011](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0012](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0013](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short
- [src_r2c_or_niramaya_state_hp_p0014](https://mentalhealthinstitute-scb.odisha.gov.in/en/light/subpage/oreVwqm0R8jMY3YAD13FM29lbAyjBZ) · too_short, low_script_token_share, too_many_long_tokens
- [src_r3_pmjay_vay_vandana_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082486&lang=2&reg=48#Titleh2) · too_short
- [src_r3_pmjay_vay_vandana_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082304&lang=2&reg=3#Titleh2) · too_short
- [src_wave1_official_16_p0004](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10448_20261112_11530101.pdf#page=4) · low_script_token_share
- [src_wave1_official_17_p0010](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251015667601.pdf#page=10) · low_script_token_share, too_many_long_tokens
- [src_nfsa_region_or_p0001](https://nfsa.gov.in/State/OD) · too_short
- [src_nfsa_region_up_p0001](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0002](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0003](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0004](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0005](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0006](https://nfsa.gov.in/State/UP) · too_short, too_many_long_tokens
- [src_nfsa_region_up_p0007](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0008](https://nfsa.gov.in/State/UP) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_up_p0009](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0011](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0012](https://nfsa.gov.in/State/UP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_up_p0013](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0014](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0015](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0016](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0017](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0018](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0019](https://nfsa.gov.in/State/UP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_up_p0020](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0021](https://nfsa.gov.in/State/UP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_up_p0022](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0023](https://nfsa.gov.in/State/UP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_up_p0024](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0025](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0027](https://nfsa.gov.in/State/UP) · too_short
- [src_nfsa_region_up_p0032](https://nfsa.gov.in/State/UP) · too_many_long_tokens
- [src_nfsa_region_br_p0001](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0002](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0003](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0004](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0005](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0006](https://nfsa.gov.in/State/BR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_br_p0007](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0008](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_br_p0009](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0011](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0012](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0013](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0014](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0015](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0016](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0017](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0018](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0019](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0020](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0021](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0022](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0023](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0024](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0025](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0026](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0027](https://nfsa.gov.in/State/BR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_br_p0028](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0029](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0031](https://nfsa.gov.in/State/BR) · too_short
- [src_nfsa_region_br_p0037](https://nfsa.gov.in/State/BR) · too_many_long_tokens
- [src_nfsa_region_mp_p0001](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0002](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0003](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0004](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0005](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0006](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0007](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0008](https://nfsa.gov.in/State/MP) · too_short, too_many_long_tokens
- [src_nfsa_region_mp_p0009](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0010](https://nfsa.gov.in/State/MP) · too_short, too_many_long_tokens
- [src_nfsa_region_mp_p0011](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0012](https://nfsa.gov.in/State/MP) · too_short, low_letter_density
- [src_nfsa_region_mp_p0013](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0014](https://nfsa.gov.in/State/MP) · too_short, too_many_long_tokens
- [src_nfsa_region_mp_p0015](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0017](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0018](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0019](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0020](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0021](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0022](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0023](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0024](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0025](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0026](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0027](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0028](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0029](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0030](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0031](https://nfsa.gov.in/State/MP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mp_p0032](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0033](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0035](https://nfsa.gov.in/State/MP) · too_short
- [src_nfsa_region_mp_p0041](https://nfsa.gov.in/State/MP) · too_many_long_tokens
- [src_nfsa_region_rj_p0001](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0002](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0003](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0005](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0006](https://nfsa.gov.in/State/RJ) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_rj_p0007](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0008](https://nfsa.gov.in/State/RJ) · too_short, too_many_long_tokens
- [src_nfsa_region_rj_p0009](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0010](https://nfsa.gov.in/State/RJ) · too_short, too_many_long_tokens
- [src_nfsa_region_rj_p0011](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0013](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0014](https://nfsa.gov.in/State/RJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_rj_p0015](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0016](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0017](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0018](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0019](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0020](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0021](https://nfsa.gov.in/State/RJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_rj_p0022](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0023](https://nfsa.gov.in/State/RJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_rj_p0024](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0025](https://nfsa.gov.in/State/RJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_rj_p0026](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0027](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0029](https://nfsa.gov.in/State/RJ) · too_short
- [src_nfsa_region_rj_p0034](https://nfsa.gov.in/State/RJ) · too_many_long_tokens
- [src_nfsa_region_jh_p0001](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0002](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0003](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0004](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0005](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0006](https://nfsa.gov.in/State/JH) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_jh_p0007](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0009](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0010](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0011](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0012](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0013](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0014](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0015](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0016](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0017](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0018](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0019](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0020](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0021](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0022](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0023](https://nfsa.gov.in/State/JH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jh_p0024](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0025](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0027](https://nfsa.gov.in/State/JH) · too_short
- [src_nfsa_region_jh_p0032](https://nfsa.gov.in/State/JH) · too_many_long_tokens
- [src_nfsa_region_ct_p0001](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0002](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0003](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0005](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0006](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0007](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0008](https://nfsa.gov.in/State/CG) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ct_p0009](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0010](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0011](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0013](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0014](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0015](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0016](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0017](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0018](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0019](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0020](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0021](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0022](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0023](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0024](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0025](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0026](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0027](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0028](https://nfsa.gov.in/State/CG) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ct_p0029](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0030](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0032](https://nfsa.gov.in/State/CG) · too_short
- [src_nfsa_region_ct_p0038](https://nfsa.gov.in/State/CG) · too_many_long_tokens
- [src_nfsa_region_an_p0001](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0002](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0003](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0005](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0006](https://nfsa.gov.in/State/AN) · too_short, too_many_long_tokens
- [src_nfsa_region_an_p0007](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0008](https://nfsa.gov.in/State/AN) · too_short, too_many_long_tokens
- [src_nfsa_region_an_p0009](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0011](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0012](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0013](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0014](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0015](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0016](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0017](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0018](https://nfsa.gov.in/State/AN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_an_p0019](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0020](https://nfsa.gov.in/State/AN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_an_p0021](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0022](https://nfsa.gov.in/State/AN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_an_p0023](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0024](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0026](https://nfsa.gov.in/State/AN) · too_short
- [src_nfsa_region_an_p0032](https://nfsa.gov.in/State/AN) · too_many_long_tokens
- [src_nfsa_region_ap_p0001](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0002](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0003](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0004](https://nfsa.gov.in/State/AP) · low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ap_p0005](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0006](https://nfsa.gov.in/State/AP) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ap_p0007](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0008](https://nfsa.gov.in/State/AP) · too_short, too_many_long_tokens
- [src_nfsa_region_ap_p0009](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0011](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0012](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0013](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0014](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0015](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0016](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0017](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0018](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0019](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0020](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0021](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0022](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0023](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0024](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0025](https://nfsa.gov.in/State/AP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ap_p0026](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0027](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0029](https://nfsa.gov.in/State/AP) · too_short
- [src_nfsa_region_ap_p0035](https://nfsa.gov.in/State/AP) · too_many_long_tokens
- [src_nfsa_region_ar_p0001](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0002](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0003](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0004](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0005](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0006](https://nfsa.gov.in/State/AR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ar_p0007](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0008](https://nfsa.gov.in/State/AR) · too_short, too_many_long_tokens
- [src_nfsa_region_ar_p0009](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0010](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0011](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0012](https://nfsa.gov.in/State/AR) · too_short, too_many_long_tokens
- [src_nfsa_region_ar_p0013](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0015](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0016](https://nfsa.gov.in/State/AR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ar_p0017](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0018](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0019](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0020](https://nfsa.gov.in/State/AR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ar_p0021](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0022](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0023](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0024](https://nfsa.gov.in/State/AR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ar_p0025](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0026](https://nfsa.gov.in/State/AR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ar_p0027](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0028](https://nfsa.gov.in/State/AR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ar_p0029](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0030](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0032](https://nfsa.gov.in/State/AR) · too_short
- [src_nfsa_region_ar_p0038](https://nfsa.gov.in/State/AR) · too_many_long_tokens
- [src_nfsa_region_as_p0001](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0002](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0003](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0005](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0006](https://nfsa.gov.in/State/AS) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_as_p0007](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0008](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0009](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0010](https://nfsa.gov.in/State/AS) · too_short, too_many_long_tokens
- [src_nfsa_region_as_p0011](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0012](https://nfsa.gov.in/State/AS) · too_short, too_many_long_tokens
- [src_nfsa_region_as_p0013](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0014](https://nfsa.gov.in/State/AS) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_as_p0015](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0016](https://nfsa.gov.in/State/AS) · too_many_long_tokens
- [src_nfsa_region_as_p0017](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0018](https://nfsa.gov.in/State/AS) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_as_p0019](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0020](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0021](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0022](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0023](https://nfsa.gov.in/State/AS) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_as_p0024](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0025](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0026](https://nfsa.gov.in/State/AS) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_as_p0027](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0028](https://nfsa.gov.in/State/AS) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_as_p0029](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0030](https://nfsa.gov.in/State/AS) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_as_p0031](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0032](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0035](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0036](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0040](https://nfsa.gov.in/State/AS) · too_short
- [src_nfsa_region_as_p0045](https://nfsa.gov.in/State/AS) · too_many_long_tokens
- [src_nfsa_region_ch_p0001](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0002](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0003](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0005](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0006](https://nfsa.gov.in/State/CH) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ch_p0007](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0009](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0010](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0011](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0012](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0013](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0014](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0015](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0016](https://nfsa.gov.in/State/CH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ch_p0017](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0018](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0019](https://nfsa.gov.in/State/CH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ch_p0020](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0021](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0023](https://nfsa.gov.in/State/CH) · too_short
- [src_nfsa_region_ch_p0030](https://nfsa.gov.in/State/CH) · too_many_long_tokens
- [src_nfsa_region_dh_p0001](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0002](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0003](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0004](https://nfsa.gov.in/State/DN) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_dh_p0005](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0006](https://nfsa.gov.in/State/DN) · too_short, too_many_long_tokens
- [src_nfsa_region_dh_p0007](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0008](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0009](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0011](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0012](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0013](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0014](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0015](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0016](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0017](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0018](https://nfsa.gov.in/State/DN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dh_p0019](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0020](https://nfsa.gov.in/State/DN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dh_p0021](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dh_p0022](https://nfsa.gov.in/State/DN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dh_p0023](https://nfsa.gov.in/State/DN) · too_short
- [src_nfsa_region_dl_p0001](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0002](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0003](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0004](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0005](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0006](https://nfsa.gov.in/State/DL) · too_short, low_script_token_share
- [src_nfsa_region_dl_p0007](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0008](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0009](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0011](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0012](https://nfsa.gov.in/State/DL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dl_p0013](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0014](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0015](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0016](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0017](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0018](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0019](https://nfsa.gov.in/State/DL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dl_p0020](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0021](https://nfsa.gov.in/State/DL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dl_p0022](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0023](https://nfsa.gov.in/State/DL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_dl_p0024](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0025](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0027](https://nfsa.gov.in/State/DL) · too_short
- [src_nfsa_region_dl_p0033](https://nfsa.gov.in/State/DL) · too_many_long_tokens
- [src_nfsa_region_ga_p0001](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0002](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0003](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0004](https://nfsa.gov.in/State/GA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ga_p0005](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0006](https://nfsa.gov.in/State/GA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ga_p0007](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0008](https://nfsa.gov.in/State/GA) · too_short, too_many_long_tokens
- [src_nfsa_region_ga_p0009](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0010](https://nfsa.gov.in/State/GA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ga_p0011](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0013](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0014](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0015](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0016](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0017](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0018](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0019](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0020](https://nfsa.gov.in/State/GA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ga_p0021](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0022](https://nfsa.gov.in/State/GA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ga_p0023](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0024](https://nfsa.gov.in/State/GA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ga_p0025](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0026](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0029](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0034](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0036](https://nfsa.gov.in/State/GA) · too_short
- [src_nfsa_region_ga_p0040](https://nfsa.gov.in/State/GA) · too_many_long_tokens
- [src_nfsa_region_gj_p0001](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0002](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0003](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0004](https://nfsa.gov.in/State/GJ) · low_script_token_share
- [src_nfsa_region_gj_p0005](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0006](https://nfsa.gov.in/State/GJ) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_gj_p0007](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0008](https://nfsa.gov.in/State/GJ) · too_short, too_many_long_tokens
- [src_nfsa_region_gj_p0009](https://nfsa.gov.in/State/GJ) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_gj_p0010](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0012](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0013](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0014](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0015](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0016](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0017](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0018](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0019](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0020](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0021](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0022](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0023](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0024](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0025](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0026](https://nfsa.gov.in/State/GJ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_gj_p0027](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0028](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0030](https://nfsa.gov.in/State/GJ) · too_short
- [src_nfsa_region_gj_p0035](https://nfsa.gov.in/State/GJ) · too_many_long_tokens
- [src_nfsa_region_hr_p0001](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0002](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0003](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0004](https://nfsa.gov.in/State/HR) · low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0005](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0006](https://nfsa.gov.in/State/HR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_hr_p0007](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0008](https://nfsa.gov.in/State/HR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_hr_p0009](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0010](https://nfsa.gov.in/State/HR) · too_short, too_many_long_tokens
- [src_nfsa_region_hr_p0011](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0012](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0013](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0015](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0016](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0017](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0018](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0019](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0020](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0021](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0022](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0023](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0024](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0025](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0026](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0027](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0028](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0029](https://nfsa.gov.in/State/HR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hr_p0030](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0031](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0034](https://nfsa.gov.in/State/HR) · too_short
- [src_nfsa_region_hr_p0043](https://nfsa.gov.in/State/HR) · too_many_long_tokens
- [src_nfsa_region_hp_p0001](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0002](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0003](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0004](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0005](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0006](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0007](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0008](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0009](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0010](https://nfsa.gov.in/State/HP) · too_short, too_many_long_tokens
- [src_nfsa_region_hp_p0011](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0013](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0014](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0015](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0016](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0017](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0018](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0019](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0020](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0021](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0022](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0023](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0024](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0025](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0026](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0027](https://nfsa.gov.in/State/HP) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_hp_p0028](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0029](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0031](https://nfsa.gov.in/State/HP) · too_short
- [src_nfsa_region_hp_p0036](https://nfsa.gov.in/State/HP) · too_many_long_tokens
- [src_nfsa_region_jk_p0001](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0002](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0003](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0004](https://nfsa.gov.in/State/JK) · low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0005](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0006](https://nfsa.gov.in/State/JK) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_jk_p0007](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0008](https://nfsa.gov.in/State/JK) · too_short, too_many_long_tokens
- [src_nfsa_region_jk_p0009](https://nfsa.gov.in/State/JK) · too_short, too_many_long_tokens
- [src_nfsa_region_jk_p0010](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0011](https://nfsa.gov.in/State/JK) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_jk_p0012](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0014](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0015](https://nfsa.gov.in/State/JK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0016](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0017](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0018](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0019](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0020](https://nfsa.gov.in/State/JK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0021](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0022](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0023](https://nfsa.gov.in/State/JK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0024](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0025](https://nfsa.gov.in/State/JK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0026](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0027](https://nfsa.gov.in/State/JK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_jk_p0028](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0029](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0032](https://nfsa.gov.in/State/JK) · too_short
- [src_nfsa_region_jk_p0042](https://nfsa.gov.in/State/JK) · too_many_long_tokens
- [src_nfsa_region_ka_p0001](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0002](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0003](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0004](https://nfsa.gov.in/State/KA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ka_p0005](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0006](https://nfsa.gov.in/State/KA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ka_p0007](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0008](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ka_p0009](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0010](https://nfsa.gov.in/State/KA) · too_short, too_many_long_tokens
- [src_nfsa_region_ka_p0011](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0012](https://nfsa.gov.in/State/KA) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ka_p0013](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0015](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0016](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0017](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0018](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0019](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0020](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0021](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0022](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0023](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0024](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0025](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0026](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0027](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0028](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0029](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0030](https://nfsa.gov.in/State/KA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ka_p0031](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0032](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0034](https://nfsa.gov.in/State/KA) · too_short
- [src_nfsa_region_ka_p0039](https://nfsa.gov.in/State/KA) · too_many_long_tokens
- [src_nfsa_region_kl_p0001](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0002](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0003](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0004](https://nfsa.gov.in/State/KL) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_kl_p0005](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0006](https://nfsa.gov.in/State/KL) · too_short, low_letter_density, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_kl_p0007](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0008](https://nfsa.gov.in/State/KL) · low_script_token_share, too_many_long_tokens
- [src_nfsa_region_kl_p0009](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0010](https://nfsa.gov.in/State/KL) · low_script_token_share, too_many_long_tokens
- [src_nfsa_region_kl_p0011](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0012](https://nfsa.gov.in/State/KL) · too_short, too_many_long_tokens
- [src_nfsa_region_kl_p0013](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0015](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0016](https://nfsa.gov.in/State/KL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_kl_p0017](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0018](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0019](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0020](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0021](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0022](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0023](https://nfsa.gov.in/State/KL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_kl_p0024](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0025](https://nfsa.gov.in/State/KL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_kl_p0026](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0027](https://nfsa.gov.in/State/KL) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_kl_p0028](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0029](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0031](https://nfsa.gov.in/State/KL) · too_short
- [src_nfsa_region_kl_p0037](https://nfsa.gov.in/State/KL) · too_many_long_tokens
- [src_nfsa_region_la_p0001](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0002](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0003](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0004](https://nfsa.gov.in/State/LA) · too_many_long_tokens
- [src_nfsa_region_la_p0006](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0007](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0008](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0009](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0010](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0011](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0012](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0013](https://nfsa.gov.in/State/LA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_la_p0014](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0015](https://nfsa.gov.in/State/LA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_la_p0016](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0017](https://nfsa.gov.in/State/LA) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_la_p0018](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_la_p0019](https://nfsa.gov.in/State/LA) · too_short
- [src_nfsa_region_ld_p0001](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0002](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0003](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0004](https://nfsa.gov.in/State/LD) · low_letter_density, low_script_token_share
- [src_nfsa_region_ld_p0005](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0006](https://nfsa.gov.in/State/LD) · too_short, too_many_long_tokens
- [src_nfsa_region_ld_p0007](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0008](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0009](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0010](https://nfsa.gov.in/State/LD) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ld_p0011](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0013](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0014](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0015](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0016](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0017](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0018](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0019](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0020](https://nfsa.gov.in/State/LD) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ld_p0021](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0022](https://nfsa.gov.in/State/LD) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ld_p0023](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0024](https://nfsa.gov.in/State/LD) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ld_p0025](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0026](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0029](https://nfsa.gov.in/State/LD) · too_short
- [src_nfsa_region_ld_p0036](https://nfsa.gov.in/State/LD) · too_many_long_tokens
- [src_nfsa_region_mh_p0001](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0002](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0003](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0004](https://nfsa.gov.in/State/MH) · low_script_token_share
- [src_nfsa_region_mh_p0005](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0006](https://nfsa.gov.in/State/MH) · too_short, low_script_token_share
- [src_nfsa_region_mh_p0007](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0008](https://nfsa.gov.in/State/MH) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_mh_p0009](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0010](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0011](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0013](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0014](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0015](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0016](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0017](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0018](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0019](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0020](https://nfsa.gov.in/State/MH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mh_p0021](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0022](https://nfsa.gov.in/State/MH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mh_p0023](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0024](https://nfsa.gov.in/State/MH) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mh_p0025](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0026](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0028](https://nfsa.gov.in/State/MH) · too_short
- [src_nfsa_region_mh_p0037](https://nfsa.gov.in/State/MH) · too_many_long_tokens
- [src_nfsa_region_mn_p0001](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0002](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0003](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0004](https://nfsa.gov.in/State/MN) · too_many_long_tokens
- [src_nfsa_region_mn_p0005](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0006](https://nfsa.gov.in/State/MN) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_mn_p0007](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0008](https://nfsa.gov.in/State/MN) · too_short, low_script_token_share
- [src_nfsa_region_mn_p0009](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0011](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0012](https://nfsa.gov.in/State/MN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mn_p0013](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0014](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0015](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0016](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0017](https://nfsa.gov.in/State/MN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mn_p0018](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0019](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0020](https://nfsa.gov.in/State/MN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mn_p0021](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0022](https://nfsa.gov.in/State/MN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mn_p0023](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0024](https://nfsa.gov.in/State/MN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mn_p0025](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0026](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0029](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0034](https://nfsa.gov.in/State/MN) · too_short
- [src_nfsa_region_mn_p0039](https://nfsa.gov.in/State/MN) · too_many_long_tokens
- [src_nfsa_region_ml_p0001](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0002](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0003](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0004](https://nfsa.gov.in/State/ML) · too_many_long_tokens
- [src_nfsa_region_ml_p0005](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0006](https://nfsa.gov.in/State/ML) · too_short, too_many_long_tokens
- [src_nfsa_region_ml_p0007](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0008](https://nfsa.gov.in/State/ML) · too_short, too_many_long_tokens
- [src_nfsa_region_ml_p0009](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0010](https://nfsa.gov.in/State/ML) · too_short, low_letter_density
- [src_nfsa_region_ml_p0011](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0012](https://nfsa.gov.in/State/ML) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_ml_p0013](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0015](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0016](https://nfsa.gov.in/State/ML) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ml_p0017](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0018](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0019](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0020](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0021](https://nfsa.gov.in/State/ML) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ml_p0022](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0023](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0024](https://nfsa.gov.in/State/ML) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ml_p0025](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0026](https://nfsa.gov.in/State/ML) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ml_p0027](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0028](https://nfsa.gov.in/State/ML) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_ml_p0029](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0030](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0033](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0034](https://nfsa.gov.in/State/ML) · too_short
- [src_nfsa_region_ml_p0042](https://nfsa.gov.in/State/ML) · too_many_long_tokens
- [src_nfsa_region_mz_p0001](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0002](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0003](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0004](https://nfsa.gov.in/State/MZ) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_mz_p0005](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0006](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_mz_p0007](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0009](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0010](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mz_p0011](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0012](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0013](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0014](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0015](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0016](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mz_p0017](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0018](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mz_p0019](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0020](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mz_p0021](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0022](https://nfsa.gov.in/State/MZ) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_mz_p0023](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0024](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0027](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0028](https://nfsa.gov.in/State/MZ) · too_short
- [src_nfsa_region_mz_p0036](https://nfsa.gov.in/State/MZ) · too_many_long_tokens
- [src_nfsa_region_nl_p0001](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0002](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0003](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0004](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0005](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0006](https://nfsa.gov.in/State/NL) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_nl_p0007](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0008](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0009](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0011](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0012](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0013](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0014](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0015](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0016](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0017](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0018](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0019](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0020](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0021](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0024](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0029](https://nfsa.gov.in/State/NL) · too_short
- [src_nfsa_region_nl_p0034](https://nfsa.gov.in/State/NL) · too_many_long_tokens
- [src_nfsa_region_py_p0001](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0002](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0003](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0004](https://nfsa.gov.in/State/PY) · too_short, too_many_long_tokens
- [src_nfsa_region_py_p0005](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0006](https://nfsa.gov.in/State/PY) · too_short, too_many_long_tokens
- [src_nfsa_region_py_p0007](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0008](https://nfsa.gov.in/State/PY) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_py_p0009](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0011](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0012](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0013](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0014](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0015](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0016](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0017](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0018](https://nfsa.gov.in/State/PY) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_py_p0019](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0020](https://nfsa.gov.in/State/PY) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_py_p0021](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0022](https://nfsa.gov.in/State/PY) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_py_p0023](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0024](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0026](https://nfsa.gov.in/State/PY) · too_short
- [src_nfsa_region_py_p0031](https://nfsa.gov.in/State/PY) · too_many_long_tokens
- [src_nfsa_region_pb_p0001](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0002](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0003](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0004](https://nfsa.gov.in/State/PB) · too_short, too_many_long_tokens
- [src_nfsa_region_pb_p0005](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0006](https://nfsa.gov.in/State/PB) · too_short, too_many_long_tokens
- [src_nfsa_region_pb_p0007](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0008](https://nfsa.gov.in/State/PB) · too_short, too_many_long_tokens
- [src_nfsa_region_pb_p0009](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0011](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0012](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0013](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0014](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0015](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0016](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0017](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0018](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0019](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0020](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0021](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0022](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0023](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0024](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0025](https://nfsa.gov.in/State/PB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_pb_p0026](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0027](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0029](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0033](https://nfsa.gov.in/State/PB) · too_short
- [src_nfsa_region_pb_p0038](https://nfsa.gov.in/State/PB) · too_many_long_tokens
- [src_nfsa_region_sk_p0001](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0002](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0003](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0005](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0006](https://nfsa.gov.in/State/SK) · too_short, too_many_long_tokens
- [src_nfsa_region_sk_p0007](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0008](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0009](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0011](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0012](https://nfsa.gov.in/State/SK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_sk_p0013](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0014](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0015](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0016](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0017](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0018](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0019](https://nfsa.gov.in/State/SK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_sk_p0020](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0021](https://nfsa.gov.in/State/SK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_sk_p0022](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0023](https://nfsa.gov.in/State/SK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_sk_p0024](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0025](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0028](https://nfsa.gov.in/State/SK) · too_short
- [src_nfsa_region_sk_p0036](https://nfsa.gov.in/State/SK) · too_many_long_tokens
- [src_nfsa_region_tn_p0001](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0002](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0003](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0004](https://nfsa.gov.in/State/TN) · too_short, too_many_long_tokens
- [src_nfsa_region_tn_p0005](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0006](https://nfsa.gov.in/State/TN) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_tn_p0007](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0008](https://nfsa.gov.in/State/TN) · too_short, too_many_long_tokens
- [src_nfsa_region_tn_p0009](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0011](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0012](https://nfsa.gov.in/State/TN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tn_p0013](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0014](https://nfsa.gov.in/State/TN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tn_p0015](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0016](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0017](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0018](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0019](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0020](https://nfsa.gov.in/State/TN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tn_p0021](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0022](https://nfsa.gov.in/State/TN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tn_p0023](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0024](https://nfsa.gov.in/State/TN) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tn_p0025](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0026](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0028](https://nfsa.gov.in/State/TN) · too_short
- [src_nfsa_region_tn_p0033](https://nfsa.gov.in/State/TN) · too_many_long_tokens
- [src_nfsa_region_tg_p0001](https://nfsa.gov.in/State/TG) · too_short
- [src_nfsa_region_tr_p0001](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0002](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0003](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0005](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0006](https://nfsa.gov.in/State/TR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_tr_p0007](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0008](https://nfsa.gov.in/State/TR) · too_short, too_many_long_tokens
- [src_nfsa_region_tr_p0009](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0010](https://nfsa.gov.in/State/TR) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_tr_p0011](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0012](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0013](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0015](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0016](https://nfsa.gov.in/State/TR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tr_p0017](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0018](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0019](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0020](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0021](https://nfsa.gov.in/State/TR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tr_p0022](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0023](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0024](https://nfsa.gov.in/State/TR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tr_p0025](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0026](https://nfsa.gov.in/State/TR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tr_p0027](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0028](https://nfsa.gov.in/State/TR) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_tr_p0029](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0030](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0033](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0038](https://nfsa.gov.in/State/TR) · too_short
- [src_nfsa_region_tr_p0043](https://nfsa.gov.in/State/TR) · too_many_long_tokens
- [src_nfsa_region_uk_p0001](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0002](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0003](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0004](https://nfsa.gov.in/State/UK) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_uk_p0005](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0006](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0007](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0008](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0009](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0010](https://nfsa.gov.in/State/UK) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_uk_p0011](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0012](https://nfsa.gov.in/State/UK) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_uk_p0013](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0015](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0016](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0017](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0018](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0019](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0020](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0021](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0022](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0023](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0024](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0025](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0026](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0027](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0028](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0029](https://nfsa.gov.in/State/UK) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_uk_p0030](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0031](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0034](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0037](https://nfsa.gov.in/State/UK) · too_short
- [src_nfsa_region_uk_p0042](https://nfsa.gov.in/State/UK) · too_many_long_tokens
- [src_nfsa_region_wb_p0001](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0002](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0003](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0004](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0005](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0006](https://nfsa.gov.in/State/WB) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_wb_p0007](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0008](https://nfsa.gov.in/State/WB) · too_short, low_script_token_share, too_many_long_tokens
- [src_nfsa_region_wb_p0009](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0010](https://nfsa.gov.in/State/WB) · too_short, too_many_long_tokens
- [src_nfsa_region_wb_p0011](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0012](https://nfsa.gov.in/State/WB) · too_short, too_many_long_tokens
- [src_nfsa_region_wb_p0013](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0015](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0016](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0017](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0018](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0019](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0020](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0021](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0022](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0023](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0024](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0025](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0026](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0027](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0028](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0029](https://nfsa.gov.in/State/WB) · too_short, low_letter_density, low_script_token_share
- [src_nfsa_region_wb_p0030](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0031](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0033](https://nfsa.gov.in/State/WB) · too_short
- [src_nfsa_region_wb_p0038](https://nfsa.gov.in/State/WB) · too_many_long_tokens
- [src_rj_annapurna_rasoi_p0001](https://shreeannapurnarasoi.rajasthan.gov.in/) · too_short
- [src_r2_nfsa_apply_p0001](https://nfsa.gov.in/portal/appl/) · too_short
- [src_r2_odisha_nfsa_form_p0002](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) · too_short
- [src_r2_odisha_nfsa_form_p0003](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) · too_short
- [src_r2_odisha_nfsa_form_p0004](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) · too_short
- [src_r2_odisha_nfsa_form_p0006](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) · too_short
- [src_r2_odisha_nfsa_form_p0007](https://pdsodisha.gov.in/NFSA/CitizenshipEnrollmentNew/CitizenshipEnrollmentNew) · too_short
- [src_r2_odisha_sfss_p0001](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short, low_letter_density, low_script_token_share
- [src_r2_odisha_sfss_p0005](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0023](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0025](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0031](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0033](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0038](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0039](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/) · too_short
- [src_r2_odisha_sfss_p0047](https://blogodishaone.odisha.gov.in/simplifying-ration-card-issuance-process-a-guide-to-sfss-on-odisha-one-portal/#staticBackdropLabel) · too_short
- [src_r2_onorc_factsheet_p0001](https://www.pib.gov.in/FactsheetDetails.aspx?ModuleId=16&NoteId=151177&id=151177&lang=1&reg=5) · too_short
- [src_r2_or_food_services_p0001](https://food.odisha.gov.in/citizen-information/citizen-services) · too_short
- [src_r2_or_food_services_p0002](https://food.odisha.gov.in/citizen-information/citizen-services) · too_short, low_script_token_share
- [src_r2_or_food_services_p0003](https://food.odisha.gov.in/citizen-information/citizen-services) · too_short
- [src_r2_or_food_services_p0004](https://food.odisha.gov.in/citizen-information/citizen-services) · low_script_token_share
- [src_r2_aay_nfsa_p0001](https://www.nfsa.gov.in/portal/Coverage_Entitlements_NFSA_AA) · too_short
- [src_r2_or_free_grain_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179691&lang=2&reg=48#Titleh2) · too_short
- [src_r2_or_food_portability_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2_or_food_portability_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) · too_short
- [src_r2c_or_food_rights_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) · too_short, low_script_token_share
- [src_r2c_or_food_rights_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) · too_short
- [src_r2c_onorc_usage_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1626433&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_fortified_rice_or_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) · too_short, low_script_token_share
- [src_r2c_fortified_rice_or_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155590&lang=2&reg=3) · too_short
- [src_r2c_food_access_or_details_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_food_access_or_details_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155591&lang=2&reg=48) · too_short
- [src_r2c_ration_app_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179520&lang=2&reg=3#Titleh2) · too_short
- [src_r2c_or_food_security_ganjam_p0003](https://ganjam.odisha.gov.in/taxonomy/term/355) · too_short
- [src_r2c_or_food_security_ganjam_p0004](https://ganjam.odisha.gov.in/taxonomy/term/355) · too_short
- [src_r2c_or_ganjam_aahar_provision_p0003](https://ganjam.odisha.gov.in/departments/jailalaa-nagara-unanayana-samsathaa#post-28058) · too_short
- [src_r2c_or_ganjam_aahar_provision_p0004](https://ganjam.odisha.gov.in/departments/jailalaa-nagara-unanayana-samsathaa#post-28058) · too_short, low_script_token_share
- [src_r2c_or_ganjam_aahar_provision_p0005](https://ganjam.odisha.gov.in/departments/jailalaa-nagara-unanayana-samsathaa#post-28058) · too_short
- [src_r2c_or_ganjam_aahar_provision_p0017](https://ganjam.odisha.gov.in/departments/jailalaa-nagara-unanayana-samsathaa#post-28058) · too_short, too_many_long_tokens
- [src_r2c_onorc_phh_fps_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2087143&lang=2&reg=48#Titleh2) · too_short
- [src_r2d_or_nfsa_citizen_access_p0001](https://food.odisha.gov.in/en/citizen-information/citizen-services) · too_short
- [src_r2d_or_nfsa_citizen_access_p0002](https://food.odisha.gov.in/en/citizen-information/citizen-services) · too_short, low_script_token_share
- [src_r2d_or_nfsa_citizen_access_p0003](https://food.odisha.gov.in/en/citizen-information/citizen-services) · too_short
- [src_r2d_or_nfsa_citizen_access_p0004](https://food.odisha.gov.in/en/citizen-information/citizen-services) · too_short, low_script_token_share
- [src_r2d_onorc_portable_public_p0001](https://nfsa.gov.in/portal/know_your_ration_card) · too_short
- [src_r2d_or_pds_balangir_p0001](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana) · too_short
- [src_r2d_or_pds_balangir_p0006](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana#post-22499) · too_short
- [src_r2d_or_pds_balangir_p0008](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana#post-22499) · low_letter_density, low_script_token_share
- [src_r2d_or_pds_balangir_p0009](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana#post-22499) · low_script_token_share
- [src_r2d_or_pds_balangir_p0010](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana#post-22499) · low_script_token_share
- [src_r2d_or_pds_balangir_p0013](https://balangir.odisha.gov.in/departments/khaadaya-yaogaana-ebam-khaautai-kalayaana#post-22499) · too_short
- [src_r2d_puri_aahar_services_p0001](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0003](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0005](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0006](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0010](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0011](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0013](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0015](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0017](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0018](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0019](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0022](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0024](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r2d_puri_aahar_services_p0026](https://pmcpuri.odisha.gov.in/ProgrammeScheme.htm) · too_short
- [src_r3_nfsa_odisha_one_apply_p0001](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short, low_letter_density, low_script_token_share
- [src_r3_nfsa_odisha_one_apply_p0018](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0020](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0026](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0028](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0033](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0034](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/) · too_short
- [src_r3_nfsa_odisha_one_apply_p0042](https://blogodishaone.odisha.gov.in/how-to-apply-for-a-new-ration-card-under-nfsa-through-odisha-one-portal/#staticBackdropLabel) · too_short
- [src_r3_aay_mp_eligibility_documents_p0001](https://cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=109) · too_short
- [src_r3_pib_onorc_interstate_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1847597&lang=2&reg=48#Titleh2) · too_short
- [src_pmay_g_p0001](https://pmayg.dord.gov.in/netiayHome/Uploaded/Guidelines-English_Book_Final.pdf#page=1) · too_short
- [src_pmay_g_p0140](https://pmayg.dord.gov.in/netiayHome/Uploaded/Guidelines-English_Book_Final.pdf#page=140) · too_short
- [src_pmay_g_p0141](https://pmayg.dord.gov.in/netiayHome/Uploaded/Guidelines-English_Book_Final.pdf#page=141) · low_script_token_share
- [src_pmay_g_p0144](https://pmayg.dord.gov.in/netiayHome/Uploaded/Guidelines-English_Book_Final.pdf#page=144) · low_script_token_share
- [src_wave1_official_12_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2291620&lang=1&reg=3#Titleh2) · low_script_token_share
- [src_wave1_official_13_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298078&lang=1&reg=3#Titleh2) · low_letter_density, low_script_token_share
- [src_wave1_official_20_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157973&lang=2&reg=3) · too_short, low_script_token_share
- [src_jh_abua_awas_p0001](https://seraikela.nic.in/scheme/abua-aawash-yojna/) · too_short
- [src_jh_abua_awas_p0002](https://seraikela.nic.in/scheme/abua-aawash-yojna/) · too_short
- [src_jh_abua_awas_p0003](https://seraikela.nic.in/scheme/abua-aawash-yojna/) · too_short
- [src_r2_pmayg_awaa_sop_p0004](https://pmayg.dord.gov.in/netiay/writereaddata/Circulars/SOP_AwaasPlus2024.pdf#page=4) · low_letter_density, low_script_token_share, too_many_long_tokens
- [src_r2_pmayu_faq_p0002](https://pmaymis.gov.in/pmaymis2_2024/faq.html) · too_short
- [src_r2_pmayu_faq_p0003](https://pmaymis.gov.in/pmaymis2_2024/faq.html) · too_short
- [src_r2c_pmay_g_revised_rules_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2080091&lang=2&reg=48#Titleh2) · low_letter_density, low_script_token_share
- [src_r3_uk_pmay_u_apply_hindi_p0001](https://udd.uk.gov.in/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A7%E0%A4%BE%E0%A4%A8-%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%86%E0%A4%B5%E0%A4%BE%E0%A4%B8-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) · too_short, low_script_token_share
- [src_r3c_pmayg_help_p0001](https://pmayg.dord.gov.in/netiayHome/contact.aspx#pageHeading) · too_short
- [src_r3c_pmayg_help_p0002](https://pmayg.dord.gov.in/netiayHome/contact.aspx) · too_short
- [src_r3c_pmayu2_faq_p0002](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingOne) · too_short
- [src_r3c_pmayu2_faq_p0003](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwo) · too_short
- [src_r3c_pmayu2_faq_p0004](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingthree) · too_short
- [src_r3c_pmayu2_faq_p0005](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingfour) · too_short
- [src_r3c_pmayu2_faq_p0009](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingeight) · too_short
- [src_r3c_pmayu2_faq_p0010](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingnine) · too_short
- [src_r3c_pmayu2_faq_p0012](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingeleven) · too_short
- [src_r3c_pmayu2_faq_p0014](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingthirteen) · too_short
- [src_r3c_pmayu2_faq_p0015](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingfourteen) · too_short
- [src_r3c_pmayu2_faq_p0016](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingfifteen) · too_short
- [src_r3c_pmayu2_faq_p0017](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingsixteen) · too_short
- [src_r3c_pmayu2_faq_p0019](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingeighteen) · too_short
- [src_r3c_pmayu2_faq_p0020](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingninteen) · too_short
- [src_r3c_pmayu2_faq_p0023](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentytwo) · too_short
- [src_r3c_pmayu2_faq_p0024](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentythree) · too_short
- [src_r3c_pmayu2_faq_p0025](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtcitywise) · too_short
- [src_r3c_pmayu2_faq_p0026](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentyfive) · too_short
- [src_r3c_pmayu2_faq_p0027](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentysix) · too_short
- [src_r3c_pmayu2_faq_p0028](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentyseven) · too_short
- [src_r3c_pmayu2_faq_p0029](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#panelsStayOpen-headingtwentyeight) · too_short
- [src_r3c_pmayu2_faq_p0043](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiary) · too_short
- [src_r3c_pmayu2_faq_p0047](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiaryFive) · too_short
- [src_r3c_pmayu2_faq_p0048](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiarySix) · too_short
- [src_r3c_pmayu2_faq_p0049](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiarySeven) · too_short
- [src_r3c_pmayu2_faq_p0050](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiaryEight) · too_short
- [src_r3c_pmayu2_faq_p0051](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiaryNine) · too_short
- [src_r3c_pmayu2_faq_p0056](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiaryFourteen) · too_short
- [src_r3c_pmayu2_faq_p0057](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiaryFifteen) · too_short
- [src_r3c_pmayu2_faq_p0059](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingBeneficiarySeventeen) · too_short
- [src_r3c_pmayu2_faq_p0065](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableSix) · too_short
- [src_r3c_pmayu2_faq_p0069](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableTen) · too_short
- [src_r3c_pmayu2_faq_p0070](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableEleven) · too_short
- [src_r3c_pmayu2_faq_p0074](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableFifteen) · too_short
- [src_r3c_pmayu2_faq_p0075](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableSixteen) · too_short
- [src_r3c_pmayu2_faq_p0076](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableSeventeen) · too_short
- [src_r3c_pmayu2_faq_p0077](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableEighteen) · too_short
- [src_r3c_pmayu2_faq_p0078](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableNinteeen) · too_short
- [src_r3c_pmayu2_faq_p0079](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingAffordableTwenety) · too_short
- [src_r3c_pmayu2_faq_p0083](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#h1) · too_short
- [src_r3c_pmayu2_faq_p0085](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading1) · too_short
- [src_r3c_pmayu2_faq_p0086](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading2) · too_short
- [src_r3c_pmayu2_faq_p0088](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading4) · too_short
- [src_r3c_pmayu2_faq_p0089](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading5) · too_short
- [src_r3c_pmayu2_faq_p0090](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading6) · too_short
- [src_r3c_pmayu2_faq_p0091](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading7) · too_short
- [src_r3c_pmayu2_faq_p0092](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading8) · too_short
- [src_r3c_pmayu2_faq_p0093](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading9) · too_short
- [src_r3c_pmayu2_faq_p0095](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading11) · too_short
- [src_r3c_pmayu2_faq_p0097](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#heading13) · too_short
- [src_r3c_pmayu2_faq_p0098](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRental) · too_short
- [src_r3c_pmayu2_faq_p0100](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalthree) · too_short
- [src_r3c_pmayu2_faq_p0102](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalFive) · too_short
- [src_r3c_pmayu2_faq_p0103](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalSix) · too_short
- [src_r3c_pmayu2_faq_p0104](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalSeven) · too_short
- [src_r3c_pmayu2_faq_p0105](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalEight) · too_short
- [src_r3c_pmayu2_faq_p0106](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalNine) · too_short
- [src_r3c_pmayu2_faq_p0107](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalTen) · too_short
- [src_r3c_pmayu2_faq_p0109](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalTweleve) · too_short
- [src_r3c_pmayu2_faq_p0110](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalThirteen) · too_short
- [src_r3c_pmayu2_faq_p0111](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalFourteen) · too_short
- [src_r3c_pmayu2_faq_p0113](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalSixteen) · too_short
- [src_r3c_pmayu2_faq_p0115](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingRentalEighteen) · too_short
- [src_r3c_pmayu2_faq_p0119](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx) · too_short
- [src_r3c_pmayu2_faq_p0121](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx) · too_short
- [src_r3c_pmayu2_faq_p0124](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx) · too_short
- [src_r3c_pmayu2_faq_p0127](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx) · too_short
- [src_r3c_pmayu2_faq_p0135](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologyseventeen) · too_short
- [src_r3c_pmayu2_faq_p0143](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenfive) · too_short
- [src_r3c_pmayu2_faq_p0149](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenthirtyone) · too_short
- [src_r3c_pmayu2_faq_p0156](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenthirtyeight) · too_short
- [src_r3c_pmayu2_faq_p0167](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenthirtyfourtynine) · too_short
- [src_r3c_pmayu2_faq_p0172](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenthirtyfourtyfiftyfour) · too_short
- [src_r3c_pmayu2_faq_p0175](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologytwentyteenthirtyfourtyfiftyseven) · too_short
- [src_r3c_pmayu2_faq_p0187](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologyone) · too_short
- [src_r3c_pmayu2_faq_p0189](https://pmaymis.gov.in/pmaymis2_2024/PmayFAQ.aspx#headingTechnologyFour) · too_short
- [src_r3c_tr_janman_guidelines_p0010](https://panchayat.tripura.gov.in/sites/default/files/2024-09/JANMAN.pdf#page=10) · too_short
- [src_r3c_tr_janman_guidelines_p0011](https://panchayat.tripura.gov.in/sites/default/files/2024-09/JANMAN.pdf#page=11) · too_short
- [src_r3c_tr_janman_guidelines_p0012](https://panchayat.tripura.gov.in/sites/default/files/2024-09/JANMAN.pdf#page=12) · too_short
- [src_pmay_u_guidance_87cb32e2bb_p0003](https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf#page=3) · low_letter_density, low_script_token_share
- [src_pmay_u_guidance_87cb32e2bb_p0013](https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf#page=13) · too_short, low_letter_density, low_script_token_share
- [src_pmay_u_guidance_87cb32e2bb_p0038](https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf#page=38) · low_letter_density, low_script_token_share
- [src_eshram_p0001](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0002](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0003](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0004](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0005](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0006](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0011](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0015](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0017](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0018](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0019](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0021](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0023](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0027](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0031](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0034](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0035](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0036](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0038](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0041](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0042](https://eshram.gov.in/faqs) · too_short
- [src_eshram_p0044](https://eshram.gov.in/faqs) · too_short
- [src_pm_sym_p0006](https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf#page=6) · too_many_long_tokens
- [src_bocw_p0001](https://apps.labour.gov.in/bocw/) · too_short
- [src_bocw_p0002](https://apps.labour.gov.in/bocw/) · too_short
- [src_bocw_p0003](https://apps.labour.gov.in/bocw/) · too_short
- [src_bocw_p0005](https://apps.labour.gov.in/bocw/) · too_short
- [src_bocw_p0008](https://apps.labour.gov.in/bocw/) · too_short
- [src_esic_abvky_p0001](https://esic.gov.in/abvky) · too_short
- [src_esic_abvky_p0002](https://esic.gov.in/abvky) · too_short
- [src_esic_abvky_p0007](https://esic.gov.in/abvky) · too_short
- [src_or_construction_welfare_p0003](https://nirmanshramik.odisha.gov.in/website/welcome) · too_short
- [src_or_construction_welfare_p0004](https://nirmanshramik.odisha.gov.in/website/welcome) · too_short
- [src_or_construction_welfare_p0006](https://nirmanshramik.odisha.gov.in/website/welcome) · too_short
- [src_or_construction_welfare_p0007](https://nirmanshramik.odisha.gov.in/website/welcome) · too_short, low_letter_density
- [src_or_worker_death_funeral_p0008](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/OB%26OCWWB-Death%20%26%20Funeral%20Benefits%20Schemes.pdf#page=8) · low_script_token_share
- [src_or_worker_death_funeral_p0010](https://labourdirectorate.odisha.gov.in/sites/default/files/2022-03/OB%26OCWWB-Death%20%26%20Funeral%20Benefits%20Schemes.pdf#page=10) · low_script_token_share
- [src_eshram_2026_oss_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303053&lang=1&reg=48#Titleh2) · too_short
- [src_or_koraput_labour_office_p0004](https://koraput.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) · too_short, low_script_token_share
- [src_or_koraput_labour_office_p0008](https://koraput.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) · low_script_token_share
- [src_mp_worker_tools_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=882) · too_short
- [src_mp_worker_death_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=336) · too_short
- [src_mp_worker_cycle_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=775) · too_short
- [src_mp_labour_exgratia_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=903) · too_short
- [src_rj_vishwakarma_pension_p0001](https://vishwakarmapension.rajasthan.gov.in/Home/About) · too_short, low_script_token_share
- [src_r2_eshram_faq_p0001](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0002](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0003](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0004](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0005](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0006](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0011](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0015](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0017](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0018](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0019](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0021](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0023](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0027](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0031](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0034](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0035](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0036](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0038](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0041](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0042](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_eshram_faq_p0044](https://beta.eshram.gov.in/faqs) · too_short
- [src_r2_odisha_worker_enrolment_p0001](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short, low_letter_density, low_script_token_share
- [src_r2_odisha_worker_enrolment_p0002](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0023](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0025](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0031](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0033](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0038](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0039](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/) · too_short
- [src_r2_odisha_worker_enrolment_p0047](https://blogodishaone.odisha.gov.in/registration-of-construction-worker/#staticBackdropLabel) · too_short
- [src_r2_or_rayagada_workers_current_p0005](https://rayagada.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) · too_short
- [src_r2_or_rayagada_workers_current_p0009](https://rayagada.odisha.gov.in/departments/sarama-o-karamacaarai-raajaya-baimaa) · too_short
- [src_r2c_labour_code_hi_explainer_p0007](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251121701601.pdf#page=7) · glyph_order
- [src_r2c_labour_code_hi_explainer_p0008](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251121701601.pdf#page=8) · glyph_order
- [src_r2c_labour_code_hi_explainer_p0010](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251121701601.pdf#page=10) · glyph_order
- [src_r2c_pmsym_backgr_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153852&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_pmsym_backgr_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153852&lang=2&reg=48) · too_short
- [src_r2c_bocw_vvgnli_hi_p0001](https://vvgnli.gov.in/hi/code-social-security-2020) · too_short
- [src_r2c_e_shram_integration_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) · too_short, low_script_token_share
- [src_r2c_e_shram_integration_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159705&lang=1&reg=6) · too_short, low_script_token_share
- [src_r2d_maandhan_official_scheme_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2108189&lang=2&reg=3#Titleh2) · too_short
- [src_r2d_od_labor_public_helpline_p0003](https://labourdirectorate.odisha.gov.in/or/node/295) · too_short
- [src_r2d_od_labor_public_helpline_p0004](https://labourdirectorate.odisha.gov.in/or/node/295) · too_short
- [src_r2d_od_labor_public_helpline_p0005](https://labourdirectorate.odisha.gov.in/or/node/295) · low_script_token_share
- [src_r3_labour_codes_explainer_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160662&id=160662&lang=2&reg=6) · too_short, low_script_token_share
- [src_r3_labour_codes_explainer_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160662&id=160662&lang=2&reg=6) · too_short
- [src_r3_bocw_jk_board_apply_p0001](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) · too_short
- [src_r3_bocw_jk_board_apply_p0002](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) · too_short
- [src_r3_bocw_jk_board_apply_p0003](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) · too_short
- [src_r3_bocw_jk_board_apply_p0004](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) · too_short
- [src_r3_bocw_jk_board_apply_p0005](https://jkbocw.gov.in/StaticPages/WorkerInformation.aspx) · too_short, low_script_token_share
- [src_r3_eshram_gig_help_2026_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303647&lang=2&reg=48#Titleh2) · too_short
- [src_r3c_esic_help_p0001](https://esic.gov.in/contact-us) · too_short
- [src_r3c_esic_help_p0002](https://esic.gov.in/contact-us) · too_short
- [src_r3c_esic_help_p0007](https://esic.gov.in/contact-us) · too_short
- [src_r3c_rj_vishwakarma_rules_hi_p0001](https://vishwakarmapension.rajasthan.gov.in/Home/AboutMore) · too_short, low_script_token_share
- [src_r3c_rj_vishwakarma_faq_hi_p0001](https://vishwakarmapension.rajasthan.gov.in/Home/faq) · too_short, low_script_token_share
- [src_r3c_rj_vishwakarma_faq_hi_p0002](https://vishwakarmapension.rajasthan.gov.in/Home/faq) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0003](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_0) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0004](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_1) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0005](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_2) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0007](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_4) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0008](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_5) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0009](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_6) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0010](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_7) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0011](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_8) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0015](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_12) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0016](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_13) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0020](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_17) · too_short
- [src_r3c_rj_vishwakarma_faq_hi_p0021](https://vishwakarmapension.rajasthan.gov.in/Home/faq#headingOne_18) · too_short
- [src_wave1_official_19_p0004](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551701.pdf#page=4) · too_many_long_tokens
- [src_r2_pmjdy_faq_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2303702&lang=2&reg=48#Titleh2) · too_short
- [src_r2_pmsby_india_post_p0001](https://www.indiapost.gov.in/insurance-services/pmsby) · too_short
- [src_r2_pmsby_india_post_p0004](https://www.indiapost.gov.in/insurance-services/pmsby) · too_many_long_tokens
- [src_r2_hi_jan_suraksha_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2267143&lang=2&reg=48#Titleh2) · too_short, low_script_token_share
- [src_r2c_jan_suraksha_rollout_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2145053&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_pmjdy_bank_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2303942&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_apy_contributions_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158870&id=158870&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_pmsby_claim_procedure_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154429&lang=1&reg=37) · too_short, low_script_token_share
- [src_r2c_pmsby_claim_procedure_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154429&lang=1&reg=37) · too_short
- [src_r2c_jan_suraksha_latest_hindi_p0001](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/may/doc2026530879801.pdf#page=1) · legacy_font, glyph_order
- [src_r2c_dbt_identity_hi_p0001](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2330416&lang=2&reg=48#ContentPlaceHolder1_Titleh2) · too_short
- [src_r3_apy_india_post_scheme_p0002](https://www.indiapost.gov.in/insurance-services/apy) · too_many_long_tokens
- [src_pmmvy_p0004](https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana#documet) · too_short
- [src_pmmvy_p0005](https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana#question_0) · too_short
- [src_pmmvy_p0008](https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana#benefit) · too_short
- [src_women_child_pib_overview_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157054&id=157054&lang=1&reg=3) · too_short
- [src_women_child_pib_overview_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157054&id=157054&lang=1&reg=3) · too_short
- [src_ct_kanya_marriage_p0002](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-kanya-marriage-scheme/) · too_short
- [src_ct_kanya_marriage_p0003](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-kanya-marriage-scheme/) · too_short, low_letter_density
- [src_ct_kanya_marriage_p0004](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-kanya-marriage-scheme/) · too_short
- [src_r2c_shakti_note_or_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155531&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_nutrition_targets_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179691&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_pmmvy_long_faq_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155086&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_pmmvy_long_faq_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155086&lang=2&reg=48) · too_short
- [src_r2c_nutrition_rights_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=151866&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_poshan_anganwadi_or_3_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2107163&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_poshan_mothers_children_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2050475&lang=2&reg=48#Titleh2) · too_short
- [src_r2d_mamata_contact_or_p0002](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls#loginModalLabel) · too_short
- [src_r2d_mamata_contact_or_p0003](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0004](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0005](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0006](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0007](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0008](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0009](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0010](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0011](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_mamata_contact_or_p0012](https://mamata-pmmvy.odisha.gov.in/menuInternalPage/contactDtls) · too_short
- [src_r2d_maternity_benefits_feature_or_p0001](https://www.pib.gov.in/FeaturesDeatils.aspx?ModuleId=2&NoteId=154827&id=154827&lang=2&reg=48) · too_short, low_script_token_share
- [src_r3_hp_nalsa_child_support_hi_p0006](https://himachalpradesh.nalsa.gov.in/hi/%E0%A4%AC%E0%A4%BE%E0%A4%B2%E0%A4%95-%E0%A4%B8%E0%A4%AE%E0%A5%8D%E0%A4%AC%E0%A4%A8%E0%A5%8D%E0%A4%A7%E0%A5%80-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE%E0%A4%8F%E0%A4%81/) · too_short
- [src_r3c_sukanya_help_p0005](https://www.indiapost.gov.in/) · too_short
- [src_r3c_sukanya_help_p0006](https://www.indiapost.gov.in/) · too_short
- [src_r3c_sukanya_help_p0008](https://www.indiapost.gov.in/#user-personas-heading) · too_short
- [src_r3c_sukanya_help_p0010](https://www.indiapost.gov.in/#in-social-media-heading) · too_short
- [src_r3c_sukanya_help_p0011](https://www.indiapost.gov.in/#social-twitter-heading) · too_short
- [src_r3c_sukanya_help_p0012](https://www.indiapost.gov.in/#social-youtube-heading) · too_short
- [src_r3c_sukanya_help_p0013](https://www.indiapost.gov.in/#social-facebook-heading) · too_short
- [src_r3c_sukanya_help_p0014](https://www.indiapost.gov.in/#social-instagram-heading) · too_short
- [src_r3c_sukanya_help_p0015](https://www.indiapost.gov.in/#featured-daksewa-heading) · too_short
- [src_r3c_sukanya_help_p0016](https://www.indiapost.gov.in/#help-centre-heading) · too_short
- [src_r3c_sukanya_help_p0018](https://www.indiapost.gov.in/) · too_many_long_tokens
- [src_nsp_p0001](https://scholarships.gov.in/Students) · too_short
- [src_nsp_p0006](https://scholarships.gov.in/Students) · too_short
- [src_nsp_p0007](https://scholarships.gov.in/Students) · too_short
- [src_nsp_p0009](https://scholarships.gov.in/Students) · too_short
- [src_nsp_scholarships_current_p0001](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0004](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0010](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0011](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0012](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0017](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0019](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0020](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0021](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0022](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0026](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0027](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0028](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_nsp_scholarships_current_p0032](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_jh_guruji_credit_card_p0002](https://www.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013815092026122014192#page=2) · No source extraction passed the Indic quality gate
- [src_jh_guruji_credit_card_p0003](https://www.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013815092026122014192#page=3) · No source extraction passed the Indic quality gate
- [src_jh_guruji_credit_card_p0004](https://www.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013815092026122014192#page=4) · No source extraction passed the Indic quality gate
- [src_jh_guruji_credit_card_p0005](https://www.jharkhand.gov.in/PDepartment/ViewDoc?id=D013DO0058SD0013815092026122014192#page=5) · No source extraction passed the Indic quality gate
- [src_sc_school_scholarships_pib_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346743&lang=1&reg=1#Titleh2) · too_short
- [src_r2_pm_usp_details_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157680&id=157680&lang=1&reg=35) · too_short
- [src_r2c_nic_nsp_hi_p0002](https://www.nic.gov.in/project/national-scholarships-portal/) · too_short, low_script_token_share
- [src_r2c_nic_nsp_hi_p0006](https://www.nic.gov.in/project/national-scholarships-portal/) · too_short, low_script_token_share
- [src_r2c_nic_nsp_hi_p0007](https://www.nic.gov.in/project/national-scholarships-portal/) · too_short, low_script_token_share
- [src_r2d_nsp_public_docs_p0001](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0004](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0010](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0011](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0012](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0017](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0019](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0020](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0021](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0022](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0026](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0027](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0028](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_public_docs_p0032](https://scholarships.gov.in/All-Scholarships) · too_short
- [src_r2d_nsp_helpdesk_p0001](https://scholarships.gov.in/nsphelpdesk) · too_many_long_tokens
- [src_r3_nmms_raj_school_p0001](https://rajshaladarpan.rajasthan.gov.in/sd1/NMMS/howtoapply.aspx) · too_short
- [src_r3_tn_post_matric_p0001](https://tnadw.tn.gov.in/scholarships/postmatric) · too_short
- [src_r3_tn_post_matric_p0006](https://tnadw.tn.gov.in/scholarships/postmatric) · low_script_token_share
- [src_r3_tn_post_matric_p0007](https://tnadw.tn.gov.in/scholarships/postmatric) · too_short
- [src_r3_tn_post_matric_p0009](https://tnadw.tn.gov.in/scholarships/postmatric) · too_short
- [src_r3_goa_scholarship_checklist_p0001](https://cmscholarship.goa.gov.in/flogin.aspx#mainHeading) · too_short
- [src_r3_goa_scholarship_checklist_p0002](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading1) · too_short
- [src_r3_goa_scholarship_checklist_p0004](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading2) · too_short
- [src_r3_goa_scholarship_checklist_p0005](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading3) · too_short
- [src_r3_goa_scholarship_checklist_p0006](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading4) · too_short
- [src_r3_goa_scholarship_checklist_p0008](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading2) · too_short
- [src_r3_goa_scholarship_checklist_p0012](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading25) · too_short
- [src_r3_goa_scholarship_checklist_p0014](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading3) · too_short
- [src_r3_goa_scholarship_checklist_p0020](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading4) · too_short
- [src_r3_goa_scholarship_checklist_p0023](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading5) · too_short
- [src_r3_goa_scholarship_checklist_p0026](https://cmscholarship.goa.gov.in/flogin.aspx#innerHeading2_newscm) · too_short
- [src_r3_goa_scholarship_checklist_p0029](https://cmscholarship.goa.gov.in/flogin.aspx) · too_short
- [src_r3_goa_scholarship_checklist_p0030](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading1_new) · too_short
- [src_r3_goa_scholarship_checklist_p0031](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading2_new) · too_short
- [src_r3_goa_scholarship_checklist_p0032](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading3_new) · too_short
- [src_r3_goa_scholarship_checklist_p0033](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading4_new) · too_short
- [src_r3_goa_scholarship_checklist_p0034](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading6_new) · too_short
- [src_r3_goa_scholarship_checklist_p0035](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading7_new) · too_short
- [src_r3_goa_scholarship_checklist_p0036](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading8_new) · too_short
- [src_r3_goa_scholarship_checklist_p0037](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading9_new) · too_short
- [src_r3_goa_scholarship_checklist_p0038](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading24_new) · too_short
- [src_r3_goa_scholarship_checklist_p0039](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading25_new) · too_short
- [src_r3_goa_scholarship_checklist_p0040](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading11_new) · too_short
- [src_r3_goa_scholarship_checklist_p0042](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading13_new) · too_short
- [src_r3_goa_scholarship_checklist_p0043](https://cmscholarship.goa.gov.in/flogin.aspx#nestedHeading16_new) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0001](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0002](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0003](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0007](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0008](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0009](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_tn_sc_pre_matric_papers_p0010](https://tnadw.tn.gov.in/scholarships/prematric) · too_short
- [src_r3_jh_gscc_official_faq_p0001](https://gscc.jharkhand.gov.in/Home/FAQViewAll) · too_short
- [src_r3_jh_gscc_official_faq_p0003](https://gscc.jharkhand.gov.in/Home/FAQViewAll#faq-panel-register) · too_short
- [src_r3_jh_gscc_official_faq_p0011](https://gscc.jharkhand.gov.in/Home/FAQViewAll#faq-panel-loan) · too_short
- [src_r3_jh_gscc_official_faq_p0017](https://gscc.jharkhand.gov.in/Home/FAQViewAll#faq-panel-eligibility) · too_short
- [src_r3_jh_gscc_official_faq_p0035](https://gscc.jharkhand.gov.in/Home/FAQViewAll#faq-panel-bank) · too_short
- [src_r3_jh_gscc_official_faq_p0048](https://gscc.jharkhand.gov.in/Home/FAQViewAll#heading-faq-58) · too_short
- [src_r3_jh_gscc_official_faq_p0051](https://gscc.jharkhand.gov.in/Home/FAQViewAll#faq-panel-portal) · too_short
- [src_r3c_br_bscc_drcc_p0001](https://saran.nic.in/education/drcc/) · too_short
- [src_r3c_br_bscc_drcc_p0003](https://saran.nic.in/education/drcc/#post-31879) · too_short
- [src_r3c_jh_guruji_help_p0001](https://gscc.jharkhand.gov.in/) · too_short
- [src_r3c_jh_guruji_help_p0015](https://gscc.jharkhand.gov.in/#ghToolsHeading) · too_short
- [src_vb_g_ram_g_p0001](https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=48) · too_short
- [src_pmkvy_p0001](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=1) · too_short
- [src_pmkvy_p0002](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=2) · low_letter_density, too_many_long_tokens
- [src_pmkvy_p0003](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=3) · low_letter_density, too_many_long_tokens
- [src_pmkvy_p0006](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=6) · too_short
- [src_pmkvy_p0011](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=11) · too_short
- [src_pmkvy_p0014](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=14) · too_short
- [src_pmkvy_p0018](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=18) · too_short
- [src_pmkvy_p0023](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=23) · too_short
- [src_pmkvy_p0032](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=32) · too_short
- [src_pmkvy_p0035](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=35) · too_short
- [src_pmkvy_p0039](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=39) · too_short
- [src_pmkvy_p0044](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=44) · too_short
- [src_pmkvy_p0047](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=47) · too_short
- [src_pmkvy_p0054](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=54) · too_short
- [src_pmkvy_p0056](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=56) · too_short, low_script_token_share
- [src_pmkvy_p0068](https://www.msde.gov.in/static/uploads/2025/09/20d9aac4ce972a765e83f28682536ee0.pdf#page=68) · too_short
- [src_ncs_p0001](https://ncs.gov.in/) · too_short
- [src_ncs_p0009](https://ncs.gov.in/) · too_short
- [src_ncs_p0010](https://ncs.gov.in/) · too_short
- [src_ncs_p0011](https://ncs.gov.in/) · too_short, low_letter_density, low_script_token_share
- [src_ncs_p0012](https://ncs.gov.in/) · too_short
- [src_ncs_p0013](https://ncs.gov.in/) · too_short
- [src_ncs_p0014](https://ncs.gov.in/) · too_short
- [src_ncs_p0015](https://ncs.gov.in/) · too_short
- [src_ncs_p0016](https://ncs.gov.in/) · too_short
- [src_r2c_skill_hub_or_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155660&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_ddgky_procedure_note_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157350&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_ddgky_procedure_note_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=157350&lang=2&reg=48) · too_short
- [src_r2c_ncs_faq_hindi_p0001](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0009](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0010](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0011](https://ncs.gov.in) · too_short, low_letter_density, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0012](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0013](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0014](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0015](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_faq_hindi_p0016](https://ncs.gov.in) · too_short, low_script_token_share
- [src_r2c_ncs_citizen_work_hi_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2224031&lang=2&reg=3#Titleh2) · too_short
- [src_r2c_ram_act_commencement_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_ram_transition_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158512&lang=9&reg=1) · too_short
- [src_r2c_ram_transition_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158512&lang=9&reg=1) · too_short
- [src_r2c_ram_access_rules_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2275258&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_ram_history_schemes_or_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156568&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_ram_history_schemes_or_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156568&lang=2&reg=48) · too_short
- [src_r2c_ram_dec2026_fact_hi_p0001](https://www.pib.gov.in/FactsheetDetails.aspx?ModuleId=16&NoteId=151137&id=151137&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_ram_delivery_rights_hi_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2327846&lang=2&reg=48#Titleh2) · too_short
- [src_r2d_ram_hindi_rules_release_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259720&lang=2&reg=3#Titleh2) · too_short
- [src_r3_ram_worker_faq_public_p0001](https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=2&reg=48) · too_short, low_script_token_share
- [src_r3_ram_job_card_background_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158526&lang=2&reg=3) · too_short, low_script_token_share
- [src_r3_ram_job_card_background_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158526&lang=2&reg=3) · too_short
- [src_r3_odisha_dtet_apprentice_faq_p0001](https://dtet.odisha.gov.in/en/naps-faqs) · too_short
- [src_r3_odisha_dtet_apprentice_faq_p0002](https://dtet.odisha.gov.in/en/naps-faqs) · too_short
- [src_r3c_br_self_help_allowance_p0001](https://saran.nic.in/education/drcc/) · too_short
- [src_r3c_br_self_help_allowance_p0003](https://saran.nic.in/education/drcc/#post-31879) · too_short
- [src_pm_vishwakarma_p0001](https://www.dcmsme.gov.in/PMV-Ebook/PMV.pdf#page=1) · too_short
- [src_pm_vishwakarma_p0004](https://www.dcmsme.gov.in/PMV-Ebook/PMV.pdf#page=4) · low_letter_density, low_script_token_share
- [src_mudra_p0002](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240159&lang=2&reg=48#Subtitleh3) · too_short
- [src_up_cm_yuva_p0001](https://msme1connect.up.gov.in/scheme-list/-mukhyamantri-yuva-udyami-vikas-abhiyan-yojana-%28cm-yuva%29) · too_short
- [src_up_cm_yuva_p0006](https://msme1connect.up.gov.in/scheme-list/-mukhyamantri-yuva-udyami-vikas-abhiyan-yojana-%28cm-yuva%29) · too_short
- [src_up_yuva_swarojgar_p0001](https://msme1connect.up.gov.in/scheme-list/mukhyamantri-yuva-swarojgar-yojana) · too_short
- [src_ct_saksham_suraksha_p0003](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-saksham-suraksha-yojana/) · too_short
- [src_ct_saksham_suraksha_p0004](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chief-minister-saksham-suraksha-yojana/) · too_short
- [src_ct_pauni_pasari_p0001](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) · too_short
- [src_ct_pauni_pasari_p0002](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) · too_short
- [src_ct_pauni_pasari_p0003](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) · too_short
- [src_ct_pauni_pasari_p0004](https://mohla-manpur-ambagarhchowki.cg.gov.in/en/scheme/chhattisgarh-pauni-pasari-scheme/) · too_short
- [src_r2_svanidhi_faq_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158727&lang=1&reg=3) · too_short
- [src_r2_svanidhi_faq_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=4&NoteId=158727&lang=1&reg=3) · too_short
- [src_r2_vishwakarma_documents_p0002](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) · too_short
- [src_r2_vishwakarma_documents_p0006](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) · too_short
- [src_r2_vishwakarma_documents_p0007](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) · too_short
- [src_r2_vishwakarma_documents_p0008](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) · too_short
- [src_r2_vishwakarma_documents_p0009](https://s3fd5a3f16c2001a93d9d64a1ec1d6196e.s3waas.gov.in/scheme/pm-vishwakarma/) · too_short
- [src_r2c_vishwakarma_help_p0001](https://champions.gov.in/Ministry-of-MSME/skills%2Cloan%2Ccredit_guarantee%2CPM-atmnirbhar-Economic-Package%2Celigibility_criteria%2Cguidelines_Schemes/query_questions_FAQs.htm) · too_short
- [src_r2c_goa_pmegp_p0003](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) · too_short
- [src_r2c_goa_pmegp_p0005](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) · too_short
- [src_r2c_goa_pmegp_p0006](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) · too_short
- [src_r2c_goa_pmegp_p0007](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) · too_short
- [src_r2c_goa_pmegp_p0014](https://msme.goa.gov.in/home/Scheme-Details/Prime-Minister%27s-Employment-Generation-Programme-%28PMEGP%29) · too_short
- [src_r2c_new_svanidhi_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156608&lang=2&reg=3) · too_short, low_script_token_share
- [src_r2c_new_svanidhi_hi_p0003](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156608&lang=2&reg=3) · low_script_token_share, too_many_long_tokens
- [src_r2c_vishwakarma_odia_launch_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1940316&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_pmegp_pub_footprint_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160753&lang=2&reg=48) · too_short, low_script_token_share
- [src_r3_supi_continuation_en_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=48#Titleh2) · too_short
- [src_r3_supi_continuation_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2335024&lang=2&reg=48#Titleh2) · too_short
- [src_r3_supi_continuation_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2335249&lang=2&reg=48#Titleh2) · too_short
- [src_r3_mudra_tg_local_papers_p0001](https://peddapalli.telangana.gov.in/mudra/) · too_short
- [src_r3_mudra_tg_local_papers_p0003](https://peddapalli.telangana.gov.in/mudra/) · low_letter_density, low_script_token_share
- [src_r3_mudra_tg_local_papers_p0004](https://peddapalli.telangana.gov.in/mudra/) · too_many_long_tokens
- [src_r3_pib_pm_vishwakarma_application_guide_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153531&lang=2&reg=48) · too_short, low_script_token_share
- [src_r3c_or_shakti_loan_blis_p0001](https://msblis.odisha.gov.in/OMS/UserInterface/Portal/BLIS.aspx) · too_short
- [src_r3c_or_shakti_loan_blis_p0002](https://msblis.odisha.gov.in/OMS/UserInterface/Portal/BLIS.aspx) · too_short
- [src_r3c_br_mahila_rojgar_launch_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2171342&reg=48&lang=2#Titleh2) · too_short
- [src_pmuy_p0001](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0037](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0041](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0042](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0044](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0045](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0046](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0048](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0049](https://pmuy.gov.in/faq.html) · too_short
- [src_pmuy_p0051](https://pmuy.gov.in/faq.html) · too_short
- [src_pm_surya_ghar_p0007](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025313520001.pdf#page=7) · low_script_token_share, too_many_long_tokens
- [src_sbm_g_p0038](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc202611750301.pdf#page=38) · too_short
- [src_sbm_g_p0042](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc202611750301.pdf#page=42) · too_short
- [src_jal_jeevan_mission_p0001](https://jaljeevanmission.gov.in/node/1445) · too_short
- [src_r3c_sbmg_toilets_2026_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294378&lang=1&reg=3#Titleh2) · low_letter_density, low_script_token_share
- [src_jjm_hindi_rules_p0001](https://jaljeevanmission.gov.in/node/1448) · too_short, low_script_token_share
- [src_solar_2026_factsheet_p0006](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10462_20261113_13064301.pdf#page=6) · too_many_long_tokens
- [src_solar_2026_factsheet_p0007](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10462_20261113_13064301.pdf#page=7) · low_script_token_share, too_many_long_tokens
- [src_mp_lpg_refill_p0001](https://www.cmhelpline.mp.gov.in/Schmedetail.aspx?Schemeid=965) · too_short
- [src_r2_pmuy_apply_p0001](https://www.pmuy.gov.in/ujjwala2.html) · too_short
- [src_r2_pmuy_apply_p0004](https://www.pmuy.gov.in/ujjwala2.html) · too_short
- [src_r2c_surya_digital_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294727&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_nimi_solar_hi_p0003](https://nimi.gov.in/web/Hindi/pmsuryaghar.html) · too_short
- [src_r2c_sbm_odf_quality_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1923167&lang=2&reg=3#Titleh2) · too_short
- [src_r2c_sbm_services_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1853206&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_jal_rural_referrals_or_p0001](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1829070&lang=2&reg=48#Titleh2) · too_short
- [src_r2c_ujjwala_migrant_documents_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154363&lang=2&reg=48) · too_short, low_script_token_share
- [src_r2c_ujjwala_migrant_documents_hi_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154363&lang=2&reg=48) · too_short
- [src_r2c_ujjwala_citizen_process_hi_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155001&lang=2&reg=3) · too_short, low_script_token_share
- [src_r2d_solar_payment_update_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294727&lang=2&reg=48#Titleh2) · too_short
- [src_r2d_sbm_public_faq_p0001](https://swachhbharatmission.ddws.gov.in/index.php/faq#headingOne) · too_short
- [src_r2d_sbm_public_faq_p0002](https://swachhbharatmission.ddws.gov.in/index.php/faq#headingTwo) · too_short
- [src_r2d_sbm_public_faq_p0003](https://swachhbharatmission.ddws.gov.in/index.php/faq#Strategy) · too_short
- [src_r2d_sbm_public_faq_p0019](https://swachhbharatmission.ddws.gov.in/index.php/faq#phase2_1_5) · too_short
- [src_r2d_sbm_odia_services_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1853206&lang=2&reg=48#Titleh2) · too_short
- [src_r3_sbm_uk_application_hi_p0003](https://swajal.uk.gov.in/hi/scheme/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B-%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4-%E0%A4%AE%E0%A4%BF%E0%A4%B6%E0%A4%A8-%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A5%80%E0%A4%A3/) · too_short
- [src_r3_sbm_uk_application_hi_p0007](https://swajal.uk.gov.in/hi/scheme/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B-%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4-%E0%A4%AE%E0%A4%BF%E0%A4%B6%E0%A4%A8-%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A5%80%E0%A4%A3/) · too_short
- [src_r3_sbm_uk_application_hi_p0010](https://swajal.uk.gov.in/hi/scheme/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B-%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4-%E0%A4%AE%E0%A4%BF%E0%A4%B6%E0%A4%A8-%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A5%80%E0%A4%A3/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0001](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0005](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0008](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · low_script_token_share
- [src_r3_mh_thane_toilet_checklist_p0009](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · low_script_token_share
- [src_r3_mh_thane_toilet_checklist_p0010](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · low_script_token_share
- [src_r3_mh_thane_toilet_checklist_p0011](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0012](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0021](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0022](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0024](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_mh_thane_toilet_checklist_p0026](https://zpthane.maharashtra.gov.in/en/district-water-and-sanitation-department/) · too_short
- [src_r3_pib_jjm_eligible_households_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290149&lang=2&reg=48#Titleh2) · too_short
- [src_r3_pib_jjm_odisha_governance_or_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2245042&lang=2&reg=48#Titleh2) · too_short
- [src_r3_pib_water_gp_maintenance_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310624&lang=2&reg=3#Titleh2) · too_short
- [src_jjm_hindi_rules_9ddb614a2c_p0001](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=1) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0004](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=4) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0017](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=17) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0021](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=21) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0022](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=22) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0032](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=32) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0033](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=33) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0047](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=47) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0117](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=117) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0149](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=149) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0195](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=195) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0196](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=196) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0197](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=197) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0198](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=198) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0199](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=199) · No source extraction passed the Indic quality gate
- [src_jjm_hindi_rules_9ddb614a2c_p0200](https://jaljeevanmission.gov.in/sites/default/files/guideline/JJM-Guideline-Hindi.pdf#page=200) · low_script_token_share
- [src_nalsa_legal_aid_p0001](https://nalsa.gov.in/legal-aid/) · too_short
- [src_nalsa_victim_compensation_p0001](https://nalsa.gov.in/victim-compensation/) · too_short
- [src_hp_legal_aid_p0001](https://himachalpradesh.nalsa.gov.in/legal-aid/) · too_short
- [src_nalsa_public_faq_p0001](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0002](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0003](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0010](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0020](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0046](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0051](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0063](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0068](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0070](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0074](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_public_faq_p0094](https://nalsa.gov.in/faqs/) · too_short
- [src_nalsa_womens_assistance_p0001](https://nalsa.gov.in/womens-assistance/) · too_short
- [src_nalsa_womens_assistance_p0002](https://nalsa.gov.in/womens-assistance/) · too_short
- [src_r3_nalsa_victim_docs_daman_hi_p0006](https://damananddiu.nalsa.gov.in/hi/scheme/%E0%A4%AE%E0%A5%81%E0%A4%86%E0%A4%B5%E0%A4%9C%E0%A4%BC%E0%A4%BE-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/) · too_short
- [src_r3_pib_legal_aid_applicant_or_p0001](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155950&lang=2&reg=48) · too_short, low_script_token_share
- [src_r3_pib_legal_aid_applicant_or_p0002](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155950&lang=2&reg=48) · too_short
- [src_r3_pib_legal_aid_applicant_hi_p0001](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187756&lang=2&reg=48#Titleh2) · too_short
- [src_tn_student_bus_pass_p0001](https://mtcbus.tn.gov.in/Home/students/14) · too_short
- [src_tn_student_bus_pass_p0004](https://mtcbus.tn.gov.in/Home/students/14) · too_short
- [src_tn_student_bus_pass_p0006](https://mtcbus.tn.gov.in/Home/students/14) · too_short
- [src_railway_train_booking_p0001](https://er.indianrailways.gov.in/offerings/schemes-and-services/preview/360) · too_short
- [src_railway_train_booking_p0002](https://er.indianrailways.gov.in/offerings/schemes-and-services/preview/360) · too_short
- [src_southern_rail_forms_p0001](https://sr.indianrailways.gov.in/offerings/schemes-and-services/preview/762) · too_short
- [src_southern_rail_forms_p0002](https://sr.indianrailways.gov.in/offerings/schemes-and-services/preview/762) · too_short
- [src_khelo_india_p0003](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=3) · too_short
- [src_khelo_india_p0004](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=4) · too_short
- [src_khelo_india_p0005](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=5) · too_short
- [src_khelo_india_p0007](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=7) · too_short
- [src_khelo_india_p0011](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=11) · too_short
- [src_khelo_india_p0017](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=17) · too_short
- [src_khelo_india_p0023](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=23) · too_short
- [src_khelo_india_p0079](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=79) · too_short
- [src_khelo_india_p0087](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=87) · too_short
- [src_khelo_india_p0093](https://www.sportsauthorityofindia.gov.in/sai_new/public/assets/uploads/news/68e6d141-a3b3-4ffd-aa6f-9f9def076d7d.pdf#page=93) · too_short
- [src_or_artist_pension_p0006](https://culture.odisha.gov.in/sites/default/files/2022-06/Mukhyamantri-kalakar-yojna.pdf#page=6) · low_script_token_share
- [src_sports_welfare_assistance_p0002](https://sports.yas.gov.in/about/our-divisions-groups/8#page-titl) · too_short
- [src_sports_welfare_assistance_p0005](https://sports.yas.gov.in/about/our-divisions-groups/8) · too_short
- [src_sports_welfare_assistance_p0006](https://sports.yas.gov.in/about/our-divisions-groups/8) · too_short
- [src_sports_welfare_assistance_p0007](https://sports.yas.gov.in/about/our-divisions-groups/8) · too_short
- [src_sports_welfare_assistance_p0008](https://sports.yas.gov.in/about/our-divisions-groups/8) · too_short
- [src_khelo_india_guidelines_index_p0003](https://sports.yas.gov.in/documents/guidelines) · too_short
- [src_khelo_india_guidelines_index_p0004](https://sports.yas.gov.in/documents/guidelines) · too_short
- [src_khelo_india_guidelines_index_p0005](https://sports.yas.gov.in/documents/guidelines) · too_short
- [src_khelo_india_guidelines_index_p0006](https://sports.yas.gov.in/documents/guidelines) · too_short
- [src_r3_artist_odisha_sdg_compendium_p0105](https://sdg.odisha.gov.in/uploads/6a3c82c2-ab10-41d2-892d-d60d95d5f36b_70ef39e0-e870-460a-b5ba-be4023540267.pdf#page=105) · too_short
- [src_r3_artist_odisha_sdg_compendium_p0107](https://sdg.odisha.gov.in/uploads/6a3c82c2-ab10-41d2-892d-d60d95d5f36b_70ef39e0-e870-460a-b5ba-be4023540267.pdf#page=107) · too_short
- [src_digilocker_p0002](https://wb.digilocker.gov.in/web/about/faq#faq-content-heading) · too_short
- [src_digilocker_p0003](https://wb.digilocker.gov.in/web/about/faq#faq-group-about) · too_short
- [src_digilocker_p0016](https://wb.digilocker.gov.in/web/about/faq#faq-group-sign-in-sign-up) · too_short
- [src_digilocker_p0040](https://wb.digilocker.gov.in/web/about/faq#faq-group-documents) · too_short
- [src_digilocker_p0058](https://wb.digilocker.gov.in/web/about/faq#faq-group-authentication) · too_short
- [src_digilocker_p0070](https://wb.digilocker.gov.in/web/about/faq#faq-group-automatic-form-filling) · too_short
- [src_digilocker_p0077](https://wb.digilocker.gov.in/web/about/faq#faq-group-electricity-bill-vc) · too_short
- [src_digilocker_p0083](https://wb.digilocker.gov.in/web/about/faq#faq-group-uidai-digital-aadhaar) · too_short
- [src_digilocker_p0094](https://wb.digilocker.gov.in/web/about/faq#faq-group-cbse) · too_short
- [src_digilocker_p0096](https://wb.digilocker.gov.in/web/about/faq#faq-group-issuer-requester) · too_short
- [src_r3c_nad_apaar_2026_p0005](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202675912501.pdf#page=5) · too_many_long_tokens
- [src_or_bntyy_revised_p0015](https://dot.odisha.gov.in/sites/default/files/2022-06/Baristha%20Nagarika%20Tirtha%20Yatra%20Yojana%20%28BNTYY%29%20Revised%20Guideline%202018.pdf#page=15) · too_short

## Baseline retrieval before the repair

| Language | Source hit @5 | Answerable |
| --- | ---: | ---: |
| en | 16 | 26 |
| hi | 7 | 26 |
| hinglish | 16 | 26 |
| or | 18 | 26 |
