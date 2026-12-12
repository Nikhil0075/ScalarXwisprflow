"""Attach explicitly reviewed, page-pinned evidence to welfare scheme cards."""
import re
from collections import defaultdict
from urllib.parse import unquote, urlsplit

from .clean import language
from .common import INPUT, cite, official, read_json
from .sector import LEGACY

FIELDS = ("eligibility", "documents", "where_to_apply", "portal", "helpline", "department", "benefit_summary")
OFFICIAL_PHONE = re.compile(r"(?<!\d)(?:1800(?:[ -]?\d){6,8}|0[0-9]{2,4}[ -]{1,3}[0-9]{6,8}|1[0-9]{2,5})(?!\d)")
NOT_PUBLIC = re.compile(r"\[(?:contact|identifier|bank identifier) omitted\]")
PORTAL_ARTICLE = re.compile(r"\.(?:pdf|docx?|xlsx?)(?:$|/)|pressrelease|pressnote|factsheetdetails|archivecontent|/uploads/", re.I)
DOCUMENT_LABELS = {
    "passport_photo": ("Passport-size photo", "पासपोर्ट साइज़ फोटो", "ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ"),
    "identity_proof": ("Identity proof", "पहचान प्रमाण", "ପରିଚୟ ପ୍ରମାଣ"),
    "address_proof": ("Address proof", "पते का प्रमाण", "ଠିକଣା ପ୍ରମାଣ"),
    "mobile_number": ("Mobile number", "मोबाइल नंबर", "ମୋବାଇଲ୍ ନମ୍ବର"),
    "bank_statement": ("Bank statement for the period asked", "मांगी गई अवधि का बैंक स्टेटमेंट", "ମଗାଯାଇଥିବା ସମୟର ବ୍ୟାଙ୍କ ଷ୍ଟେଟମେଣ୍ଟ"),
    "child_aadhaar": ("The child’s Aadhaar card", "बच्चे का आधार कार्ड", "ପିଲାର ଆଧାର କାର୍ଡ"),
    "child_enrolment_proof": ("Proof that the child is enrolled at an anganwadi or school", "बच्चे के आंगनवाड़ी या स्कूल में होने का प्रमाण", "ପିଲା ଅଙ୍ଗନୱାଡ଼ି ବା ସ୍କୁଲରେ ଥିବାର ପ୍ରମାଣ"),
    "eshram_uan": ("e-Shram number (UAN)", "ई-श्रम नंबर (यूएएन)", "ଇ-ଶ୍ରମ ନମ୍ବର (UAN)"),
    "aadhaar_self_husband": ("Aadhaar card, yours and your husband’s", "अपना और पति का आधार कार्ड", "ନିଜର ଓ ସ୍ୱାମୀଙ୍କ ଆଧାର କାର୍ଡ"),
    "marriage_proof": ("Marriage certificate", "विवाह प्रमाण पत्र", "ବିବାହ ପ୍ରମାଣପତ୍ର"),
    "medical_fitness_certificate": ("Medical certificate that you are fit to travel", "यात्रा के लिए स्वस्थ होने का चिकित्सा प्रमाण पत्र", "ଯାତ୍ରା ପାଇଁ ସୁସ୍ଥ ଥିବାର ଡାକ୍ତରୀ ପ୍ରମାଣପତ୍ର"),
    "bonded_release_certificate": ("Release certificate from the district authority", "जिला प्रशासन से मुक्ति प्रमाण पत्र", "ଜିଲ୍ଲା ପ୍ରଶାସନଠାରୁ ମୁକ୍ତି ପ୍ରମାଣପତ୍ର"),
    "aadhaar_student_coapplicant": ("Aadhaar of the student and co-applicant, if available", "छात्र और सह-आवेदक का आधार, अगर हो", "ଛାତ୍ର ଓ ସହ-ଆବେଦନକାରୀଙ୍କ ଆଧାର, ଯଦି ଥାଏ"),
    "pan_student_coapplicant": ("PAN card of the student and co-applicant", "छात्र और सह-आवेदक का पैन कार्ड", "ଛାତ୍ର ଓ ସହ-ଆବେଦନକାରୀଙ୍କ PAN କାର୍ଡ"),
    "class_10_12_marksheets": ("Class 10 and 12 certificates and marksheets", "10वीं और 12वीं के प्रमाण पत्र और अंकपत्र", "ଦଶମ ଓ ଦ୍ୱାଦଶ ପ୍ରମାଣପତ୍ର ଓ ମାର୍କସିଟ୍"),
    "admission_proof": ("Proof of admission", "प्रवेश का प्रमाण", "ନାମଲେଖାର ପ୍ରମାଣ"),
    "fee_schedule": ("Fee schedule from the institution", "संस्थान की फीस सूची", "ଶିକ୍ଷାନୁଷ୍ଠାନର ଫି ତାଲିକା"),
    "rural_area_certificate": ("Rural area certificate", "ग्रामीण क्षेत्र प्रमाण पत्र", "ଗ୍ରାମାଞ୍ଚଳ ପ୍ରମାଣପତ୍ର"),
    "no_pucca_house_affidavit": ("Affidavit that you do not own a pucca house, if you are building on your own land", "अपनी ज़मीन पर घर बना रहे हैं तो पक्का घर न होने का शपथ पत्र", "ନିଜ ଜମିରେ ଘର କରୁଥିଲେ ପକ୍କା ଘର ନଥିବାର ସତ୍ୟପାଠ"),
    "ddugky_one_identity": ("One identity paper, such as a birth certificate, BPL card, job card or Antyodaya card", "एक पहचान पत्र, जैसे जन्म प्रमाण पत्र, बीपीएल कार्ड, जॉब कार्ड या अंत्योदय कार्ड", "ଗୋଟିଏ ପରିଚୟ କାଗଜ, ଯେମିତି ଜନ୍ମ ପ୍ରମାଣପତ୍ର, BPL କାର୍ଡ, ଜବ୍ କାର୍ଡ ବା ଅନ୍ତ୍ୟୋଦୟ କାର୍ଡ"),
    "csc_uk_tec": ("TEC certificate or number for Uttarakhand CSC operator applicants", "उत्तराखंड में सीएससी संचालक के लिए टीईसी प्रमाणपत्र या नंबर", "ଉତ୍ତରାଖଣ୍ଡରେ ସିଏସ୍‌ସି ସଞ୍ଚାଳକ ପାଇଁ ଟିଇସି ପ୍ରମାଣପତ୍ର ବା ନମ୍ବର"),
    "csc_uk_aadhaar": ("Aadhaar number and registered mobile for Uttarakhand CSC operator registration", "उत्तराखंड में सीएससी संचालक पंजीकरण के लिए आधार नंबर और मोबाइल", "ଉତ୍ତରାଖଣ୍ଡରେ ସିଏସ୍‌ସି ସଞ୍ଚାଳକ ପଞ୍ଜୀକରଣ ପାଇଁ ଆଧାର ନମ୍ବର ଓ ମୋବାଇଲ୍"),
    "pmgdisha_uk_legacy_aadhaar": ("Aadhaar and mobile number used for past PMGDISHA training registration in Uttarakhand", "उत्तराखंड में पुराने पीएमजीदिशा प्रशिक्षण पंजीकरण के लिए आधार और मोबाइल नंबर", "ଉତ୍ତରାଖଣ୍ଡରେ ପୁରୁଣା ପିଏମ୍‌ଜିଦିଶା ତାଲିମ ପଞ୍ଜୀକରଣରେ ଆଧାର ଓ ମୋବାଇଲ୍ ନମ୍ବର"),
    "avyay_rvy_identity": ("For the Rashtriya Vayoshri assistive-device component, Aadhaar, enrolment acknowledgement, or an accepted alternative ID", "राष्ट्रीय वयोश्री के सहायक उपकरण घटक के लिए आधार, नामांकन पावती या अन्य मान्य पहचान", "ରାଷ୍ଟ୍ରୀୟ ବୟୋଶ୍ରୀ ସହାୟକ ଉପକରଣ ପାଇଁ ଆଧାର, ନାମଲେଖା ରସିଦ ବା ଅନ୍ୟ ଗ୍ରହଣଯୋଗ୍ୟ ପରିଚୟପତ୍ର"),
    "jh_social_aadhaar": ("Self-attested Aadhaar copy for Jharkhand pension applications", "झारखंड पेंशन आवेदन के लिए आधार की स्वप्रमाणित प्रति", "ଝାଡ଼ଖଣ୍ଡ ପେନସନ୍ ଆବେଦନ ପାଇଁ ଆଧାରର ସ୍ୱପ୍ରମାଣିତ ନକଲ"),
    "jh_social_residence": ("Self-attested residence certificate copy for Jharkhand pension applications", "झारखंड पेंशन आवेदन के लिए निवास प्रमाणपत्र की स्वप्रमाणित प्रति", "ଝାଡ଼ଖଣ୍ଡ ପେନସନ୍ ଆବେଦନ ପାଇଁ ବାସିନ୍ଦା ପ୍ରମାଣପତ୍ରର ସ୍ୱପ୍ରମାଣିତ ନକଲ"),
    "jh_social_age": ("Self-attested proof of age for the Jharkhand old-age pension", "झारखंड वृद्धावस्था पेंशन के लिए उम्र के प्रमाण की स्वप्रमाणित प्रति", "ଝାଡ଼ଖଣ୍ଡ ବାର୍ଦ୍ଧକ୍ୟ ଭତ୍ତା ପାଇଁ ବୟସ ପ୍ରମାଣର ସ୍ୱପ୍ରମାଣିତ ନକଲ"),
    "jh_social_passbook": ("Self-attested bank or post office passbook copy for Jharkhand pension applications", "झारखंड पेंशन आवेदन के लिए बैंक या डाकघर पासबुक की स्वप्रमाणित प्रति", "ଝାଡ଼ଖଣ୍ଡ ପେନସନ୍ ଆବେଦନ ପାଇଁ ବ୍ୟାଙ୍କ କିମ୍ବା ଡାକଘର ପାସ୍‌ବୁକ୍‌ର ସ୍ୱପ୍ରମାଣିତ ନକଲ"),
    "gzb_swarojgar_high_school": ("Class 10 marksheet or certificate on the Ghaziabad checklist", "गाज़ियाबाद की सूची के अनुसार दसवीं की अंकतालिका या प्रमाणपत्र", "ଗାଜିଆବାଦ ତାଲିକା ଅନୁସାରେ ଦଶମ ଶ୍ରେଣୀ ମାର୍କସିଟ୍ ବା ପ୍ରମାଣପତ୍ର"),
    "gzb_swarojgar_identity": ("Aadhaar and residence certificate on the Ghaziabad checklist", "गाज़ियाबाद की सूची के अनुसार आधार और निवास प्रमाणपत्र", "ଗାଜିଆବାଦ ତାଲିକା ଅନୁସାରେ ଆଧାର ଓ ବାସିନ୍ଦା ପ୍ରମାଣପତ୍ର"),
    "gzb_swarojgar_passbook": ("Bank passbook on the Ghaziabad checklist", "गाज़ियाबाद की सूची के अनुसार बैंक पासबुक", "ଗାଜିଆବାଦ ତାଲିକା ଅନୁସାରେ ବ୍ୟାଙ୍କ ପାସ୍‌ବୁକ୍"),
    "gzb_swarojgar_photo": ("Recent colour photo on the Ghaziabad checklist", "गाज़ियाबाद की सूची के अनुसार हाल की रंगीन फोटो", "ଗାଜିଆବାଦ ତାଲିକା ଅନୁସାରେ ନିକଟର ରଙ୍ଗିନ ଫଟୋ"),
    "gzb_swarojgar_lease": ("Registered lease deed if renting project land in Ghaziabad", "गाज़ियाबाद में परियोजना के लिए किराये की जमीन हो तो पंजीकृत लीज डीड", "ଗାଜିଆବାଦରେ ପ୍ରକଳ୍ପ ପାଇଁ ଭଡ଼ା ଜମି ହେଲେ ପଞ୍ଜିକୃତ ଲିଜ୍ ଦଲିଲ"),
    "naps_identity_apprentice": ("Aadhaar number or designated alternative ID under the apprenticeship registration rules", "प्रशिक्षु पंजीकरण के नियमों के अनुसार आधार नंबर या निर्धारित वैकल्पिक पहचान", "ଶିକ୍ଷାନବିଶ ପଞ୍ଜୀକରଣ ନିୟମ ଅନୁଯାୟୀ ଆଧାର ନମ୍ବର ବା ନିର୍ଦ୍ଧାରିତ ବିକଳ୍ପ ପରିଚୟ"),
    "poshan_thr_kyc_identity": ("Aadhaar number and registered mobile for take-home ration e-KYC", "घर ले जाने वाले राशन की ई-केवाईसी के लिए आधार नंबर और पंजीकृत मोबाइल", "ଘରକୁ ନେବା ରାସନର ଇ-କେୱାଇସି ପାଇଁ ଆଧାର ନମ୍ବର ଓ ପଞ୍ଜିକୃତ ମୋବାଇଲ୍"),
    "digilocker_verification_gov_id": ("Aadhaar or another supported government ID for account verification", "खाते के सत्यापन के लिए आधार या कोई अन्य मान्य सरकारी पहचानपत्र", "ଆକାଉଣ୍ଟ ଯାଞ୍ଚ ପାଇଁ ଆଧାର ବା ଅନ୍ୟ ଗ୍ରହଣଯୋଗ୍ୟ ସରକାରୀ ପରିଚୟପତ୍ର"),
    "abua_dhanbad_form": ("Completed Abua Awas application form for Dhanbad", "धनबाद के लिए भरा हुआ अबुआ आवास आवेदन पत्र", "ଧାନବାଦ ପାଇଁ ପୂରଣ କରାଯାଇଥିବା ଆବୁଆ ଆବାସ ଆବେଦନପତ୍ର"),
    "abua_dhanbad_land": ("Land ownership copy on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार अपनी जमीन के कागज की प्रति", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ନିଜ ଜମି କାଗଜର ନକଲ"),
    "abua_dhanbad_aadhaar": ("Aadhaar copy on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार आधार की प्रति", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ଆଧାରର ନକଲ"),
    "abua_dhanbad_job_card": ("Job card copy on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार जॉब कार्ड की प्रति", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ଜବ୍ କାର୍ଡର ନକଲ"),
    "abua_dhanbad_bank": ("Bank account details on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार बैंक खाते का विवरण", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ବ୍ୟାଙ୍କ ଖାତାର ବିବରଣୀ"),
    "abua_dhanbad_consent": ("Beneficiary consent form on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार लाभार्थी का सहमति पत्र", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ହିତାଧିକାରୀଙ୍କ ସମ୍ମତିପତ୍ର"),
    "abua_dhanbad_photo": ("Photo showing the applicant and old house on the Dhanbad Abua Awas checklist", "धनबाद अबुआ आवास की सूची के अनुसार आवेदक और पुराने घर की फोटो", "ଧାନବାଦ ଆବୁଆ ଆବାସ ତାଲିକା ଅନୁସାରେ ଆବେଦକ ଓ ପୁରୁଣା ଘରର ଫଟୋ"),
    "gscc_student_aadhaar": ("Student’s Aadhaar card for Jharkhand’s Guruji loan", "झारखंड गुरुजी ऋण के लिए छात्र का आधार कार्ड", "ଝାଡ଼ଖଣ୍ଡ ଗୁରୁଜୀ ଋଣ ପାଇଁ ଛାତ୍ରଙ୍କ ଆଧାର କାର୍ଡ"),
    "gscc_class_10": ("Class 10 certificate for Jharkhand’s Guruji loan", "झारखंड गुरुजी ऋण के लिए दसवीं का प्रमाणपत्र", "ଝାଡ଼ଖଣ୍ଡ ଗୁରୁଜୀ ଋଣ ପାଇଁ ଦଶମ ଶ୍ରେଣୀ ପ୍ରମାଣପତ୍ର"),
    "gscc_admission_receipt": ("Admission receipt for Jharkhand’s Guruji loan", "झारखंड गुरुजी ऋण के लिए दाखिले की रसीद", "ଝାଡ଼ଖଣ୍ଡ ଗୁରୁଜୀ ଋଣ ପାଇଁ ନାମଲେଖା ରସିଦ"),
    "gscc_institute_fees": ("Institution’s prospectus or fee certificate for Jharkhand’s Guruji loan", "झारखंड गुरुजी ऋण के लिए संस्थान की विवरणिका या शुल्क प्रमाणपत्र", "ଝାଡ଼ଖଣ୍ଡ ଗୁରୁଜୀ ଋଣ ପାଇଁ ଶିକ୍ଷାନୁଷ୍ଠାନର ବିବରଣୀ ପୁସ୍ତିକା ବା ଶୁଳ୍କ ପ୍ରମାଣପତ୍ର"),
    "mudra_peddapalli_kyc": ("Aadhaar and PAN on Peddapalli’s indicative Mudra checklist", "पेद्दापल्ली की मुद्रा ऋण की उदाहरण सूची में आधार और पैन", "ପେଦ୍ଦାପଲ୍ଲୀର ମୁଦ୍ରା ଋଣ ନମୁନା ତାଲିକାରେ ଆଧାର ଓ ପ୍ୟାନ୍"),
    "mudra_peddapalli_passbook": ("Bank details and passbook copy on Peddapalli’s indicative Mudra checklist", "पेद्दापल्ली की मुद्रा ऋण की उदाहरण सूची में बैंक विवरण और पासबुक की प्रति", "ପେଦ୍ଦାପଲ୍ଲୀର ମୁଦ୍ରା ଋଣ ନମୁନା ତାଲିକାରେ ବ୍ୟାଙ୍କ ବିବରଣୀ ଓ ପାସ୍‌ବୁକ୍‌ର ନକଲ"),
    "mudra_peddapalli_plan": ("Business plan or project report on Peddapalli’s indicative Mudra checklist", "पेद्दापल्ली की मुद्रा ऋण की उदाहरण सूची में व्यवसाय योजना या परियोजना रिपोर्ट", "ପେଦ୍ଦାପଲ୍ଲୀର ମୁଦ୍ରା ଋଣ ନମୁନା ତାଲିକାରେ ବ୍ୟବସାୟ ଯୋଜନା ବା ପ୍ରକଳ୍ପ ରିପୋର୍ଟ"),
    "pre_matric_tn_community": ("Community certificate for Tamil Nadu pre-matric applications", "तमिलनाडु प्री-मैट्रिक आवेदन के लिए समुदाय प्रमाणपत्र", "ତାମିଲନାଡୁ ପ୍ରି-ମାଟ୍ରିକ ଆବେଦନ ପାଇଁ ସମ୍ପ୍ରଦାୟ ପ୍ରମାଣପତ୍ର"),
    "pre_matric_tn_income_component1": ("Income certificate for Tamil Nadu Component 1", "तमिलनाडु घटक 1 के लिए आय प्रमाणपत्र", "ତାମିଲନାଡୁ ଘଟକ ୧ ପାଇଁ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "pre_matric_tn_parent_occupation_component2": ("Parent’s occupation proof for Tamil Nadu Component 2", "तमिलनाडु घटक 2 के लिए माता या पिता के काम का प्रमाण", "ତାମିଲନାଡୁ ଘଟକ ୨ ପାଇଁ ମାଆ ବା ବାପାଙ୍କ ପେଶାର ପ୍ରମାଣ"),
    "pre_matric_tn_marks": ("Previous year’s marksheet for Tamil Nadu pre-matric applications", "तमिलनाडु प्री-मैट्रिक आवेदन के लिए पिछले साल की अंकतालिका", "ତାମିଲନାଡୁ ପ୍ରି-ମାଟ୍ରିକ ଆବେଦନ ପାଇଁ ଗତ ବର୍ଷର ମାର୍କସିଟ୍"),
    "aay_goa_aadhaar_family": ("Aadhaar cards of household members for a new Goa ration card", "गोवा में नए राशन कार्ड के लिए परिवार के सदस्यों के आधार कार्ड", "ଗୋଆରେ ନୂଆ ରାସନ କାର୍ଡ ପାଇଁ ପରିବାର ସଦସ୍ୟଙ୍କ ଆଧାର କାର୍ଡ"),
    "aay_goa_income": ("Income certificate for a new Goa ration card", "गोवा में नए राशन कार्ड के लिए आय प्रमाणपत्र", "ଗୋଆରେ ନୂଆ ରାସନ କାର୍ଡ ପାଇଁ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "aay_goa_household_head_photo": ("Passport-size photo of the family head for a new Goa ration card", "गोवा में नए राशन कार्ड के लिए परिवार के मुखिया का पासपोर्ट आकार का फोटो", "ଗୋଆରେ ନୂଆ ରାସନ କାର୍ଡ ପାଇଁ ପରିବାର ମୁଖ୍ୟଙ୍କ ପାସପୋର୍ଟ ଆକାରର ଫଟୋ"),
    "thane_sbm_house_record": ("Thane toilet grant: Gram Panchayat house record certificate (Form 8)", "ठाणे शौचालय अनुदान के लिए ग्राम पंचायत का मकान अभिलेख प्रमाणपत्र (फॉर्म 8)", "ଠାଣେ ଶୌଚାଳୟ ସହାୟତା ପାଇଁ ଗ୍ରାମ ପଞ୍ଚାୟତ ଘର ରେକର୍ଡ ପ୍ରମାଣପତ୍ର (ଫର୍ମ ୮)"),
    "thane_sbm_no_toilet_declaration": ("Thane toilet grant: declaration that you have no toilet and are absent from the earlier list", "ठाणे शौचालय अनुदान के लिए घोषणा कि शौचालय नहीं है और नाम पिछली सूची में नहीं है", "ଠାଣେ ଶୌଚାଳୟ ସହାୟତା ପାଇଁ ଶୌଚାଳୟ ନଥିବା ଏବଂ ପୁରୁଣା ତାଲିକାରେ ନାମ ନଥିବା ଘୋଷଣାପତ୍ର"),
    "thane_sbm_bank_passbook": ("Bank passbook for the Thane toilet grant", "ठाणे शौचालय अनुदान के लिए बैंक पासबुक", "ଠାଣେ ଶୌଚାଳୟ ସହାୟତା ପାଇଁ ବ୍ୟାଙ୍କ ପାସ୍‌ବୁକ୍"),
    "vatsalya_mn_child_age": ("Proof of the child's age for sponsorship in Manipur", "मणिपुर में प्रायोजन के लिए बच्चे की उम्र का प्रमाण", "ମଣିପୁରରେ ପ୍ରାୟୋଜନ ପାଇଁ ଶିଶୁର ବୟସ ପ୍ରମାଣ"),
    "vatsalya_mn_residence": ("Domicile or residence certificate for sponsorship in Manipur", "मणिपुर में प्रायोजन के लिए मूल निवास या आवास प्रमाणपत्र", "ମଣିପୁରରେ ପ୍ରାୟୋଜନ ପାଇଁ ଅଧିବାସ ବା ବାସିନ୍ଦା ପ୍ରମାଣପତ୍ର"),
    "vatsalya_mn_income": ("Parent or guardian income certificate for sponsorship in Manipur", "मणिपुर में प्रायोजन के लिए माता-पिता या अभिभावक का आय प्रमाणपत्र", "ମଣିପୁରରେ ପ୍ରାୟୋଜନ ପାଇଁ ମାଆ, ବାପା ବା ଅଭିଭାବକଙ୍କ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "sakhi_malkangiri_form": ("Malkangiri Sakhi Niwas application form and passport photograph", "मलकानगिरी सखी निवास के लिए आवेदन पत्र और पासपोर्ट आकार का फोटो", "ମାଲକାନଗିରି ସଖୀ ନିବାସ ପାଇଁ ଆବେଦନପତ୍ର ଓ ପାସପୋର୍ଟ ଆକାରର ଫଟୋ"),
    "sakhi_malkangiri_medical": ("Medical fitness certificate for Malkangiri Sakhi Niwas", "मलकानगिरी सखी निवास के लिए चिकित्सकीय फिटनेस प्रमाणपत्र", "ମାଲକାନଗିରି ସଖୀ ନିବାସ ପାଇଁ ଡାକ୍ତରୀ ସୁସ୍ଥତା ପ୍ରମାଣପତ୍ର"),
    "sakhi_malkangiri_identity": ("Identity proof for Malkangiri Sakhi Niwas", "मलकानगिरी सखी निवास के लिए पहचान प्रमाण", "ମାଲକାନଗିରି ସଖୀ ନିବାସ ପାଇଁ ପରିଚୟ ପ୍ରମାଣ"),
    "sakhi_malkangiri_income": ("Employer certification and salary statement for Malkangiri Sakhi Niwas", "मलकानगिरी सखी निवास के लिए नियोक्ता का प्रमाणपत्र और वेतन विवरण", "ମାଲକାନଗିରି ସଖୀ ନିବାସ ପାଇଁ ନିଯୁକ୍ତିଦାତାଙ୍କ ସାର୍ଟିଫିକେଟ୍ ଓ ଦରମା ବିବରଣୀ"),
    "rj_old_age_pension_form": ("Rajasthan old-age pension application form", "राजस्थान वृद्धावस्था पेंशन का निर्धारित आवेदन पत्र", "ରାଜସ୍ଥାନ ବାର୍ଦ୍ଧକ୍ୟ ଭତ୍ତା ପାଇଁ ନିର୍ଦ୍ଧାରିତ ଆବେଦନପତ୍ର"),
    "pmgkay_existing_nfsa_card": ("Existing NFSA ration card or Aadhaar card when collecting through ration portability", "राशन पोर्टेबिलिटी से अनाज लेते समय मौजूदा एनएफएसए राशन कार्ड या आधार कार्ड", "ରାସନ ପୋର୍ଟେବିଲିଟିରେ ଖାଦ୍ୟଶସ୍ୟ ନେବାବେଳେ ଥିବା ଏନ୍‌ଏଫ୍‌ଏସ୍‌ଏ ରାସନ କାର୍ଡ କିମ୍ବା ଆଧାର କାର୍ଡ"),
    "rail_vision_concession_form": ("Railway concession certificate for visual impairment, when applying under that category", "दृष्टिबाधिता श्रेणी में आवेदन के लिए रेलवे रियायत प्रमाणपत्र", "ଦୃଷ୍ଟିବାଧିତ ବର୍ଗରେ ଆବେଦନ ପାଇଁ ରେଳ ରିହାତି ପ୍ରମାଣପତ୍ର"),
    "od_bus_authorised_proof": ("Identity card or authenticated proof issued by an authority listed in the Odisha order", "ओडिशा आदेश में दिए गए सक्षम अधिकारी का पहचान पत्र या प्रमाणित दस्तावेज", "ଓଡ଼ିଶା ଆଦେଶରେ ଦର୍ଶାଯାଇଥିବା କ୍ଷମତାପ୍ରାପ୍ତ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ପରିଚୟ ପତ୍ର ବା ପ୍ରମାଣିତ ଦଲିଲ"),
    "apy_post_subscriber_form": ("APY subscriber registration form for Post Office enrolment", "डाकघर में नामांकन के लिए एपीवाई अभिदाता पंजीकरण फॉर्म", "ଡାକଘରରେ ନାମଲେଖା ପାଇଁ ଏପିୱାଇ ଗ୍ରାହକ ପଞ୍ଜୀକରଣ ଫର୍ମ"),
    "nfsa_od_proof_birth": ("Proof of date of birth for a new NFSA ration card through Odisha One", "ओडिशा वन से नया एनएफएसए राशन कार्ड बनवाने के लिए जन्मतिथि का प्रमाण", "ଓଡ଼ିଶା ୱାନ୍‌ରେ ନୂଆ ଏନ୍‌ଏଫ୍‌ଏସ୍‌ଏ ରାସନ କାର୍ଡ ପାଇଁ ଜନ୍ମତାରିଖ ପ୍ରମାଣ"),
    "nfsa_od_address_proof": ("Address proof for Odisha One, such as a water or electricity bill", "ओडिशा वन के लिए पते का प्रमाण, जैसे पानी या बिजली का बिल", "ଓଡ଼ିଶା ୱାନ୍ ପାଇଁ ଠିକଣା ପ୍ରମାଣ, ଯଥା ପାଣି କିମ୍ବା ବିଦ୍ୟୁତ୍ ବିଲ୍"),
    "nfsa_od_family_photo": ("Passport-size family group photograph for Odisha One", "ओडिशा वन के लिए परिवार का पासपोर्ट आकार का समूह फोटो", "ଓଡ଼ିଶା ୱାନ୍ ପାଇଁ ପରିବାରର ପାସପୋର୍ଟ ଆକାରର ଗୋଷ୍ଠୀ ଫଟୋ"),
    "nfsa_od_aadhaar": ("Aadhaar card listed in the Odisha One checklist", "ओडिशा वन की सूची में दिया गया आधार कार्ड", "ଓଡ଼ିଶା ୱାନ୍ ତାଲିକାରେ ଥିବା ଆଧାର କାର୍ଡ"),
    "bocw_jk_age_proof": ("Age proof for J&K registration, such as a school certificate or birth certificate", "जम्मू-कश्मीर पंजीकरण के लिए आयु प्रमाण, जैसे स्कूल प्रमाणपत्र या जन्म प्रमाणपत्र", "ଜମ୍ମୁ ଓ କାଶ୍ମୀର ପଞ୍ଜୀକରଣ ପାଇଁ ବୟସ ପ୍ରମାଣ, ଯଥା ସ୍କୁଲ ପ୍ରମାଣପତ୍ର କିମ୍ବା ଜନ୍ମ ପ୍ରମାଣପତ୍ର"),
    "bocw_jk_identity_and_address": ("Identity and address proof for J&K registration", "जम्मू-कश्मीर पंजीकरण के लिए पहचान और पते का प्रमाण", "ଜମ୍ମୁ ଓ କାଶ୍ମୀର ପଞ୍ଜୀକରଣ ପାଇଁ ପରିଚୟ ଓ ଠିକଣା ପ୍ରମାଣ"),
    "bocw_jk_employment_certificate": ("Attested employment certificate for J&K registration", "जम्मू-कश्मीर पंजीकरण के लिए सत्यापित रोजगार प्रमाणपत्र", "ଜମ୍ମୁ ଓ କାଶ୍ମୀର ପଞ୍ଜୀକରଣ ପାଇଁ ସତ୍ୟାପିତ କାର୍ଯ୍ୟ ପ୍ରମାଣପତ୍ର"),
    "bocw_jk_bank_passbook": ("Bank passbook for J&K registration", "जम्मू-कश्मीर पंजीकरण के लिए बैंक पासबुक", "ଜମ୍ମୁ ଓ କାଶ୍ମୀର ପଞ୍ଜୀକରଣ ପାଇଁ ବ୍ୟାଙ୍କ ପାସ୍‌ବୁକ୍"),
    "artist_income_certificate": ("Annual income certificate from the competent authority for Odisha artist assistance", "ओडिशा कलाकार सहायता के लिए सक्षम अधिकारी का वार्षिक आय प्रमाणपत्र", "ଓଡ଼ିଶା କଳାକାର ସହାୟତା ପାଇଁ କ୍ଷମତାପ୍ରାପ୍ତ ଅଧିକାରୀଙ୍କ ବାର୍ଷିକ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "legal_aid_id_and_category": ("Identity proof and, where applicable, proof or affidavit for the legal-aid eligibility category", "विधिक सहायता के लिए पहचान प्रमाण और, जहाँ लागू हो, पात्रता श्रेणी का प्रमाणपत्र या शपथपत्र", "ଆଇନ ସହାୟତା ପାଇଁ ପରିଚୟ ପ୍ରମାଣ ଏବଂ ପ୍ରଯୁଜ୍ୟ ହେଲେ ଯୋଗ୍ୟତା ବର୍ଗ ପ୍ରମାଣପତ୍ର ବା ସତ୍ୟପାଠ"),
    "jssk_mp_hospital_registration": ("Hospital registration record if available for JSSK in Madhya Pradesh", "मध्य प्रदेश में जेएसएसके के लिए अस्पताल पंजीकरण रिकॉर्ड, यदि उपलब्ध हो", "ମଧ୍ୟପ୍ରଦେଶରେ ଜେଏସ୍‌ଏସ୍‌କେ ପାଇଁ ଉପଲବ୍ଧ ଥିଲେ ଡାକ୍ତରଖାନା ପଞ୍ଜୀକରଣ ରେକର୍ଡ"),
    "housing_undertaking": ("Undertaking for housing verification", "आवास सत्यापन का वचन-पत्र", "ଆବାସ ଯାଞ୍ଚ ପାଇଁ ଅଙ୍ଗୀକାର ପତ୍ର"),
    "pan_or_form_60": ("PAN or Form 60", "पैन या फॉर्म 60", "ପାନ୍ କିମ୍ବା ଫର୍ମ ୬୦"),
    "income_affidavit": ("Income affidavit when claiming income-based legal aid", "आय के आधार पर विधिक सहायता के लिए आय का शपथपत्र", "ଆୟ ଆଧାରରେ ଆଇନ ସହାୟତା ଦାବି ପାଇଁ ଆୟ ଶପଥପତ୍ର"),
    "prescription": ("Prescription", "डॉक्टर की पर्ची", "ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପ୍‌ସନ୍"),
    "aadhaar_linked_bank": ("Aadhaar-linked bank account", "आधार से जुड़ा बैंक खाता", "ଆଧାର ସହ ଯୋଡ଼ା ବ୍ୟାଙ୍କ ଖାତା"),
    "aadhaar_linked_bank_account": ("Aadhaar-linked bank or post office account details", "आधार से जुड़े बैंक या डाकघर खाते का विवरण", "ଆଧାର ସହ ଯୋଡ଼ା ବ୍ୟାଙ୍କ କିମ୍ବା ଡାକଘର ଖାତା ବିବରଣୀ"),
    "employment_certificate": ("Employment certificate", "रोजगार प्रमाणपत्र", "କାର୍ଯ୍ୟ ପ୍ରମାଣପତ୍ର"),
    "ration_card": ("Ration card", "राशन कार्ड", "ରାସନ କାର୍ଡ"),
    "death_certificate": ("Death certificate", "मृत्यु प्रमाणपत्र", "ମୃତ୍ୟୁ ପ୍ରମାଣପତ୍ର"),
    "caste_certificate": ("Caste certificate", "जाति प्रमाणपत्र", "ଜାତି ପ୍ରମାଣପତ୍ର"),
    "domicile_certificate": ("Domicile certificate", "निवास प्रमाणपत्र", "ବାସିନ୍ଦା ପ୍ରମାଣପତ୍ର"),
    "consent_form": ("Signed consent form", "हस्ताक्षरित सहमति पत्र", "ସହି ହୋଇଥିବା ସମ୍ମତି ପତ୍ର"),
    "job_card": ("Job card", "जॉब कार्ड", "ଜବ୍ କାର୍ଡ"),
    "school_certificate": ("School certificate", "स्कूल का प्रमाणपत्र", "ସ୍କୁଲ ପ୍ରମାଣପତ୍ର"),
    "birth_certificate": ("Birth certificate", "जन्म प्रमाणपत्र", "ଜନ୍ମ ପ୍ରମାଣପତ୍ର"),
    "worker_registration": ("Worker registration card", "श्रमिक पंजीकरण कार्ड", "ଶ୍ରମିକ ପଞ୍ଜୀକରଣ କାର୍ଡ"),
    "application_form": ("Application form", "आवेदन पत्र", "ଆବେଦନ ପତ୍ର"),
    "electricity_bill": ("Electricity bill", "बिजली बिल", "ବିଦ୍ୟୁତ ବିଲ୍"),
    "land_ownership_document": ("Land ownership papers", "ज़मीन के मालिकाना कागज़", "ଜମି ମାଲିକାନା କାଗଜ"),
    "purchase_receipt": ("Purchase receipt", "खरीद की रसीद", "କ୍ରୟ ରସିଦ"),
    "maternal_health_card": ("Mother and child health card", "माँ और बच्चे का स्वास्थ्य कार्ड", "ମାଆ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ"),
    "vending_certificate_or_letter": ("Vending certificate or recommendation letter", "वेंडिंग प्रमाणपत्र या सिफारिश पत्र", "ବିକ୍ରୟ ପ୍ରମାଣପତ୍ର କିମ୍ବା ସୁପାରିଶ ପତ୍ର"),
    "ration_card_or_family_details": ("Ration card or family details", "राशन कार्ड या परिवार का विवरण", "ରାସନ କାର୍ଡ କିମ୍ବା ପରିବାର ବିବରଣୀ"),
    "udid_or_railway_certificate": ("UDID or railway concession certificate", "यूडीआईडी या रेल रियायत प्रमाणपत्र", "ୟୁଡିଆଇଡି କିମ୍ବା ରେଳ ରିହାତି ପ୍ରମାଣପତ୍ର"),
    "age_proof": ("Proof of age", "उम्र का प्रमाण", "ବୟସ ପ୍ରମାଣ"),
    "training_certificate": ("Training certificate", "प्रशिक्षण प्रमाणपत्र", "ତାଲିମ ପ୍ରମାଣପତ୍ର"),
    "project_report": ("Project report", "परियोजना रिपोर्ट", "ପ୍ରକଳ୍ପ ରିପୋର୍ଟ"),
    "transgender_certificate": ("Transgender certificate", "ट्रांसजेंडर प्रमाणपत्र", "ଟ୍ରାନ୍ସଜେଣ୍ଡର ପ୍ରମାଣପତ୍ର"),
    "sports_retirement_undertaking": ("Undertaking that you have retired from active sport", "सक्रिय खेल से संन्यास लेने का वचन-पत्र", "ସକ୍ରିୟ କ୍ରୀଡ଼ାରୁ ଅବସର ନେବାର ଅଙ୍ଗୀକାର ପତ୍ର"),
    "prior_assistance_details": ("Details of other assistance received for the same purpose", "उसी उद्देश्य के लिए मिली अन्य सहायता का विवरण", "ସମାନ ଉଦ୍ଦେଶ୍ୟ ପାଇଁ ପାଇଥିବା ଅନ୍ୟ ସହାୟତାର ବିବରଣୀ"),
    "income_certificate": ("Income certificate", "आय प्रमाणपत्र", "ଆୟ ପ୍ରମାଣପତ୍ର"),
    "legal_heir_certificate": ("Legal heir certificate if no nominee is recorded", "नामित व्यक्ति दर्ज न होने पर कानूनी वारिस प्रमाणपत्र", "ନାମନିର୍ଦ୍ଦେଶ ନଥିଲେ ଆଇନଗତ ଉତ୍ତରାଧିକାରୀ ପ୍ରମାଣପତ୍ର"),
    "cancelled_cheque": ("Cancelled cheque", "रद्द किया हुआ चेक", "ବାତିଲ ହୋଇଥିବା ଚେକ୍"),
    "aadhaar_or_enrolment_id": ("Aadhaar or Aadhaar enrolment ID for portal registration", "पोर्टल पंजीकरण के लिए आधार या आधार नामांकन आईडी", "ପୋର୍ଟାଲ ପଞ୍ଜୀକରଣ ପାଇଁ ଆଧାର କିମ୍ବା ଆଧାର ନାମଲେଖା ଆଇଡି"),
    "nsp_otr": ("National Scholarship Portal One Time Registration number", "राष्ट्रीय छात्रवृत्ति पोर्टल की वन टाइम रजिस्ट्रेशन संख्या", "ଜାତୀୟ ଛାତ୍ରବୃତ୍ତି ପୋର୍ଟାଲର ଏକକାଳୀନ ପଞ୍ଜୀକରଣ ନମ୍ବର"),
    "sports_achievement_records": ("Sports achievement records or certificates", "खेल उपलब्धियों के रिकॉर्ड या प्रमाणपत्र", "କ୍ରୀଡ଼ା ସଫଳତାର ରେକର୍ଡ କିମ୍ବା ପ୍ରମାଣପତ୍ର"),
    "course_enrolment_proof": ("Course enrolment certificate or proof of admission", "पाठ्यक्रम नामांकन प्रमाणपत्र या प्रवेश का प्रमाण", "ପାଠ୍ୟକ୍ରମ ପଞ୍ଜୀକରଣ ପ୍ରମାଣପତ୍ର କିମ୍ବା ଭର୍ତ୍ତିର ପ୍ରମାଣ"),
    "nmms_rj_parent_income": ("Parents’ income certificate for the Rajasthan NMMS exam", "राजस्थान एनएमएमएस परीक्षा के लिए माता-पिता का आय प्रमाणपत्र", "ରାଜସ୍ଥାନ ଏନ୍‌ଏମ୍‌ଏମ୍‌ଏସ୍ ପରୀକ୍ଷା ପାଇଁ ବାପାମାଆଙ୍କ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "nmms_rj_class7_marks": ("Class 7 government-school marksheet for the Rajasthan NMMS exam", "राजस्थान एनएमएमएस परीक्षा के लिए सरकारी स्कूल की कक्षा 7 की अंकतालिका", "ରାଜସ୍ଥାନ ଏନ୍‌ଏମ୍‌ଏମ୍‌ଏସ୍ ପରୀକ୍ଷା ପାଇଁ ସରକାରୀ ସ୍କୁଲର ସପ୍ତମ ଶ୍ରେଣୀ ମାର୍କସିଟ୍"),
    "postmatric_tn_community": ("Community certificate for Tamil Nadu applications", "तमिलनाडु में आवेदन के लिए समुदाय प्रमाणपत्र", "ତାମିଲନାଡୁରେ ଆବେଦନ ପାଇଁ ସମ୍ପ୍ରଦାୟ ପ୍ରମାଣପତ୍ର"),
    "postmatric_tn_income": ("Income certificate for Tamil Nadu applications", "तमिलनाडु में आवेदन के लिए आय प्रमाणपत्र", "ତାମିଲନାଡୁରେ ଆବେଦନ ପାଇଁ ଆୟ ପ୍ରମାଣପତ୍ର"),
    "postmatric_tn_previous_marks": ("Previous year’s marksheet for Tamil Nadu applications", "तमिलनाडु में आवेदन के लिए पिछले साल की अंकतालिका", "ତାମିଲନାଡୁରେ ଆବେଦନ ପାଇଁ ଗତବର୍ଷର ମାର୍କସିଟ୍"),
    "postmatric_tn_bonafide": ("Bonafide certificate from the institution for Tamil Nadu applications", "तमिलनाडु में आवेदन के लिए संस्थान से बोनाफाइड प्रमाणपत्र", "ତାମିଲନାଡୁରେ ଆବେଦନ ପାଇଁ ଶିକ୍ଷାନୁଷ୍ଠାନର ବୋନାଫାଇଡ୍ ପ୍ରମାଣପତ୍ର"),
    "jsy_goa_mcp": ("Mother and Child Protection Card for Goa applications", "गोवा में आवेदन के लिए मातृ एवं शिशु सुरक्षा कार्ड", "ଗୋଆରେ ଆବେଦନ ପାଇଁ ମାଆ ଓ ଶିଶୁ ସୁରକ୍ଷା କାର୍ଡ"),
    "jsy_goa_bpl_or_aay": ("Copy of BPL or Antyodaya ration card for Goa BPL applicants", "गोवा में बीपीएल आवेदकों के लिए बीपीएल या अंत्योदय राशन कार्ड की प्रति", "ଗୋଆର ବିପିଏଲ୍ ଆବେଦକଙ୍କ ପାଇଁ ବିପିଏଲ୍ କିମ୍ବା ଅନ୍ତ୍ୟୋଦୟ ରାସନ କାର୍ଡର ନକଲ"),
    "jsy_goa_scst": ("Proof of SC or ST status for Goa applicants claiming that category", "गोवा में एससी या एसटी श्रेणी का दावा करने वालों के लिए श्रेणी का प्रमाण", "ଗୋଆରେ ଏସ୍‌ସି କିମ୍ବା ଏସ୍‌ଟି ବର୍ଗରେ ଆବେଦନ କଲେ ବର୍ଗର ପ୍ରମାଣ"),
    "ddugky_nl_id_examples": ("One accepted proof for Nagaland enrolment, such as a birth certificate or household BPL card", "नागालैंड में नामांकन के लिए एक मान्य प्रमाण, जैसे जन्म प्रमाणपत्र या परिवार का बीपीएल कार्ड", "ନାଗାଲାଣ୍ଡରେ ନାମଲେଖା ପାଇଁ ଗୋଟିଏ ମାନ୍ୟ ପ୍ରମାଣ, ଯଥା ଜନ୍ମ ପ୍ରମାଣପତ୍ର କିମ୍ବା ପରିବାରର ବିପିଏଲ୍ କାର୍ଡ"),
    "surya_wb_electricity_bill": ("Electricity bill generally requested in West Bengal", "पश्चिम बंगाल में आम तौर पर माँगा जाने वाला बिजली बिल", "ପଶ୍ଚିମବଙ୍ଗରେ ସାଧାରଣତଃ ମଗାଯାଉଥିବା ବିଦ୍ୟୁତ ବିଲ୍"),
    "surya_wb_identity": ("Identity proof generally requested in West Bengal", "पश्चिम बंगाल में आम तौर पर माँगा जाने वाला पहचान प्रमाण", "ପଶ୍ଚିମବଙ୍ଗରେ ସାଧାରଣତଃ ମଗାଯାଉଥିବା ପରିଚୟ ପ୍ରମାଣ"),
    "surya_wb_bank_account": ("Bank account details generally requested in West Bengal", "पश्चिम बंगाल में आम तौर पर माँगी जाने वाली बैंक खाते की जानकारी", "ପଶ୍ଚିମବଙ୍ଗରେ ସାଧାରଣତଃ ମଗାଯାଉଥିବା ବ୍ୟାଙ୍କ ଖାତା ବିବରଣୀ"),
    "surya_wb_occupancy": ("Proof of ownership or occupancy generally requested in West Bengal", "पश्चिम बंगाल में आम तौर पर माँगा जाने वाला मकान के स्वामित्व या इस्तेमाल का प्रमाण", "ପଶ୍ଚିମବଙ୍ଗରେ ସାଧାରଣତଃ ମଗାଯାଉଥିବା ମାଲିକାନା କିମ୍ବା ଦଖଲର ପ୍ରମାଣ"),
    "ram_written_work_request": ("Form 6 if asking for work in writing", "लिखित रूप से काम माँगने के लिए फॉर्म 6", "ଲିଖିତ ଭାବରେ କାମ ମାଗିଲେ ଫର୍ମ ୬"),
    "rj_pilgrimage_id_pending_aadhaar": ("Rajasthan pilgrimage: while awaiting Aadhaar and Jan Aadhaar, take both enrolment slips if enrolled and one listed ID, such as a photo passbook", "राजस्थान तीर्थ यात्रा: आधार और जन आधार बन रहे हों, तो नामांकन के बाद दोनों पर्चियाँ और सूची से एक पहचान पत्र, जैसे फोटो वाली पासबुक, ले जाएँ", "ରାଜସ୍ଥାନ ତୀର୍ଥଯାତ୍ରା: ଆଧାର ଓ ଜନ ଆଧାର ଅପେକ୍ଷାରେ ଥିଲେ, ନାମଲେଖା ପରେ ଉଭୟ ରସିଦ ଓ ତାଲିକାରୁ ଗୋଟିଏ ପରିଚୟ ପ୍ରମାଣ, ଯେପରିକି ଫଟୋ ଥିବା ପାସ୍‌ବୁକ୍‌, ନିଅନ୍ତୁ"),
    "nalsa_survivor_compensation_support": ("NALSA women's survivor compensation: attach the FIR, medical report and, if the case has ended, the decision or recommendation", "नालसा महिला पीड़ित मुआवजा योजना: एफआईआर, मेडिकल रिपोर्ट और मामला निपट गया हो तो निर्णय या सिफारिश की प्रति संलग्न करें", "ନାଲସା ମହିଳା ପୀଡ଼ିତା କ୍ଷତିପୂରଣ: ଏଫ୍‌ଆଇଆର୍‌, ଡାକ୍ତରୀ ରିପୋର୍ଟ ଓ ମାମଲା ଶେଷ ହୋଇଥିଲେ ନିଷ୍ପତ୍ତି ବା ସୁପାରିସର ନକଲ ସଂଲଗ୍ନ କରନ୍ତୁ"),
    "nsap_mn_form": ("Manipur NSAP pension application form", "मणिपुर एनएसएपी पेंशन आवेदन पत्र", "ମଣିପୁର ଏନ୍‌ଏସ୍‌ଏପି ପେନସନ ଆବେଦନ ଫର୍ମ"),
    "mbpy_or_disability_gajapati": ("Medical board disability certificate for the disability pension in Gajapati", "गजपति में दिव्यांगता पेंशन के लिए मेडिकल बोर्ड का दिव्यांगता प्रमाणपत्र", "ଗଜପତିରେ ଭିନ୍ନକ୍ଷମ ଭତ୍ତା ପାଇଁ ମେଡିକାଲ ବୋର୍ଡର ଭିନ୍ନକ୍ଷମ ପ୍ରମାଣପତ୍ର"),
}


def is_portal(url):
    return bool(url and official(url) and not PORTAL_ARTICLE.search(unquote(urlsplit(url).path)))


def department_name(value):
    return value if value and "." not in value.split()[0] and not value.startswith("http") else None


def localized(words):
    return dict(zip(("en", "hi", "or"), words, strict=True))


class CardEvidence:
    def __init__(self, sources, pages):
        self.sources = sources
        self.pages = {(p["source_id"], p["page"]): p for p in pages}
        folder = INPUT / "round2_cards"
        self.cards = {}
        for path in sorted(folder.glob("*.json")):
            if path.stem != "public_helplines":
                self.cards.update(read_json(path))
        self.public_helplines = read_json(folder / "public_helplines.json", {})

    def proof(self, pin, reference_ids, *, field=None):
        source_id, number, quote = pin
        page = self.pages.get((source_id, number))
        if source_id not in reference_ids or not page or page["ocr"] or not quote or NOT_PUBLIC.search(quote):
            return None
        if quote not in page["evidence"] and not (
            field == "helpline" and quote in page.get("public_contact_evidence", [])
        ):
            return None
        url = page["url"]
        fragment = urlsplit(url).fragment
        # PDFs keep their actual page anchors. HTML without an anchor marks the
        # cited extraction section while retaining the canonical source URL.
        if not fragment:
            fragment = f"section-{number}"
        return {**cite(self.sources[source_id], page), "page_id": page["page_id"],
                "url_fragment": "#" + fragment, "quote": quote, "lang": language(quote)}

    def apply(self, scheme, docs, warnings):
        if scheme["domain"] in LEGACY:
            return
        key = scheme["scheme_id"]
        config = self.cards.get(key, {})
        if not is_portal(scheme["portal"]):
            scheme["portal"] = None
        scheme["department"] = department_name(scheme["department"])
        scheme["where_to_apply"] = None
        ids = set(scheme["source_ids"])
        proofs = []
        for field, entries in config.items():
            if field in {"eligibility", "documents"}:
                continue
            evidence = self.proof(entries["evidence"], ids, field=field)
            if not evidence:
                warnings.append(f"{key} · {field}: pinned quote does not match accepted source evidence")
                continue
            value = entries["value"]
            if field == "portal" and not is_portal(value):
                # The Labour Ministry explicitly designates this enrolment service.
                if not (key == "pm_sym" and value == "https://maandhan.in/" and value in evidence["quote"]):
                    warnings.append(f"{key} · portal: no scheme home or application page")
                    continue
            if field == "helpline":
                public = self.public_helplines.get(evidence["source_id"], [])
                if value["number"] not in public or not any(
                    re.sub(r"\D", "", m.group()) == re.sub(r"\D", "", value["number"])
                    for m in OFFICIAL_PHONE.finditer(evidence["quote"])
                ):
                    warnings.append(f"{key} · helpline: number is not on the source-specific official allowlist")
                    continue
                value = {**value, "source_id": evidence["source_id"]}
            if field in {"where_to_apply", "benefit_summary"}:
                value = localized(value)
            scheme[field] = value
            proofs.append({**evidence, "field": field})
        for i, entry in enumerate(config.get("eligibility", []), 1):
            evidence = self.proof(entry["evidence"], ids)
            if not evidence:
                warnings.append(f"{key} · eligibility: pinned quote does not match accepted source evidence")
                continue
            rule = {**evidence, "rule_id": f"{key}_eligibility_{i}", "text_en": entry["text_en"],
                    "field": "eligibility_note", "op": "describes", "value": entry["text_en"],
                    "policy_state": "historical" if scheme["status"] == "historical" else "evidence"}
            scheme["eligibility"].append(rule)
            scheme["eligibility_evidence"].append(rule)
        for entry in config.get("documents", []):
            evidence = self.proof(entry["evidence"], ids)
            label = docs.get(entry["doc_id"])
            if not label and entry["doc_id"] in DOCUMENT_LABELS:
                label = localized(DOCUMENT_LABELS[entry["doc_id"]])
            if not evidence or not label:
                warnings.append(f"{key} · documents · {entry['doc_id']}: unavailable label or pinned quote")
                continue
            scheme["documents"].append({"doc_id": entry["doc_id"], "label": label, **evidence})
        scheme["citations"].extend(proofs)


def card_counts(schemes):
    groups = defaultdict(list)
    for scheme in schemes:
        if scheme["domain"] not in LEGACY:
            groups[scheme["domain"]].append(scheme)
            groups["All expanded sectors"].append(scheme)
    return {domain: (len(rows), {field: sum(bool(s[field]) for s in rows) for field in FIELDS})
            for domain, rows in groups.items()}
