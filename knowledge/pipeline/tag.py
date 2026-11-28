import re

AG_PROCESS = {
    "ekyc": r"e[ -]?kyc|ई[ -]?केवाईसी|ଇ[ -]?କେୱାଇସି",
    "land_seeding": r"land (?:seed|verif)|भूमि (?:सीड|सत्यापन)|ଜମି (?:ରେକର୍ଡ.{0,20}ଯାଞ୍ଚ|ଯାଞ୍ଚ)",
    "bank_aadhaar_linking": r"aadhaar.{0,22}bank|bank.{0,22}aadhaar|NPCI|आधार.{0,22}बैंक|बैंक.{0,22}आधार|ଆଧାର.{0,22}ବ୍ୟାଙ୍କ",
}

STAGE_PATTERNS = {
    "eligibility": r"eligib|benchmark|criteria|income ceiling|पात्र|योग्यता|ଯୋଗ୍ୟ",
    "documents": r"document|certificate|enclos|proof|aadhaar|आधार|प्रमाण पत्र|ପ୍ରମାଣପତ୍ର",
    "apply": r"\bappl(?:y|icant|ication)|registration|online portal|आवेदन|पंजीकरण|ଆବେଦନ",
    "track_status": r"\btrack|check.{0,15}status|application status|स्थिति|ଆବେଦନ ସ୍ଥିତି",
    "receive_benefit": r"disburse|payment|installment|benefit amount|subsid|scale of assistance|भुगतान|ପେନସନ",
    "renew": r"renew|revalidat|नवीकरण|ନବୀକରଣ",
    "grievance": r"grievance|complain|redress|शिकायत|ଅଭିଯୋଗ",
    "appeal": r"\bappeal|appellate|re.assess|अपील|ଆବେଦନ ଅପିଲ",
}
SCHOLARSHIP = {
    "pre_matric": r"pre[\s-]*matric|प्री[\s-]*मैट्रिक|पूर्व[\s-]*(?:मैट्रिक|माध्यमिक)",
    "post_matric": r"post[\s-]*matric|पोस्ट[\s-]*मैट्रिक|मैट्रिकोत्तर|उत्तर[\s-]*मैट्रिक",
}


def tags(seed, section, text, disabilities):
    context = section + " " + text
    schemes = list(seed["schemes"])
    if {"pre_matric", "post_matric"} <= set(schemes):
        explicit = [key for key, regex in SCHOLARSHIP.items() if re.search(regex, text, re.I)]
        contextual = [key for key, regex in SCHOLARSHIP.items() if re.search(regex, section, re.I)]
        if explicit or contextual:
            schemes = explicit or contextual
        if not (explicit or contextual) and re.search(r"top class|national fellowship|overseas scholarship", section, re.I):
            schemes = []
    patterns = STAGE_PATTERNS | AG_PROCESS if seed.get("domain") == "agriculture" else STAGE_PATTERNS
    return {
        "scheme_ids": schemes,
        "category": seed["categories"],
        "process_stage": [key for key, pat in patterns.items() if re.search(pat, context, re.I)],
        "disability_types": [
            disability["id"] for disability in disabilities
            if re.search(disability["pattern"], text, re.I)
        ] or ["any"],
    }
