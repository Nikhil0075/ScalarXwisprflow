"""Attach explicitly reviewed, page-pinned evidence to welfare scheme cards."""
import re
from collections import defaultdict
from urllib.parse import unquote, urlsplit

from .clean import language
from .common import INPUT, cite, official, read_json
from .sector import LEGACY

FIELDS = ("eligibility", "documents", "where_to_apply", "portal", "helpline", "department", "benefit_summary")
OFFICIAL_PHONE = re.compile(r"(?<!\d)(?:1800(?:[ -]?\d){6,8}|1[0-9]{2,5})(?!\d)")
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
