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
