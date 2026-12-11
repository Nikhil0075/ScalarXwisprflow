"""Language quality checks mirrored from the Node corpus loader."""

import re
import unicodedata
from collections import Counter

from .sector import LEGACY as LEGACY_DOMAINS

SCRIPT = {
    "en": re.compile(r"[A-Za-z]"),
    "hi": re.compile(r"[\u0900-\u097f]"),
    "or": re.compile(r"[\u0b00-\u0b7f]"),
}
LEGACY = re.compile(r"(^|[\s(])दद|[क-ह]जज|ाजज|अजध|जनयम|जकया|जलए|ाररता|ाजजक")
STRAY = re.compile(r"[\u1b00-\u1cff\ua8e0-\ua8ff]")
LEADING_VOWEL = re.compile(r"(^|\s)[\u093e-\u094c]")
OCR_REPAIRS = {"ocr_300_psm6", "ocr_300_mupdf"}

# Round 1 counts before reviewing the expanded sectors. A draft explanation or
# non-English OCR is not a new native source passage for the serving corpus.
NATIVE_BASELINE = {"hi": 264, "or": 5}
NATIVE_ADDITIONS = {"hi": 600, "or": 300}
EDITORIAL_NOISE = {
    "gazette_routing": re.compile(r"^\W*(?:memo.{0,45}\s+)?copy along with (?:its|the) soft copy forwarded to (?:the )?(?:director|superintendent)", re.I),
    "tender_notice": re.compile(r"^\W*(?:notice inviting (?:e[- ]?)?tenders?|invitation for bids|request for proposals)\b", re.I),
    "course_schedule": re.compile(r"^\W*(?:course (?:timetable|calendar|roster)|training (?:timetable|calendar))\b", re.I),
    "financial_administration": re.compile(
        r"^\W*(?:(?:procedure|conditions|prerequisites) for (?:fund releases?|release of funds)|"
        r"release of (?:the )?(?:first|second|central) instalment (?:to (?:the )?states?|of central funds)|"
        r"(?:internal|statutory) audit (?:procedure|report|requirements))\b", re.I
    ),
}


def editorial_noise(text):
    """Drop administrative blocks before packing citizen-facing excerpts."""
    return next((name for name, pattern in EDITORIAL_NOISE.items() if pattern.match(text)), None)


def metrics(text, lang):
    words = text.split()
    if not words or lang not in SCRIPT:
        return 0, 0.0, 0.0, 0.0
    cores = ["".join(c for c in word if unicodedata.category(c)[0] in "LM") for word in words]
    return (
        len(words),
        sum(map(len, cores)) / sum(map(len, words)),
        sum(2 <= len(c) <= 22 and SCRIPT[lang].search(c) is not None for c in cores) / len(words),
        sum(len(w) > 25 for w in words) / len(words),
    )


def reasons(row, *, allow_repaired_ocr=True):
    if row.get("trust") != "official":
        return ("unofficial",)
    text, lang = row.get("text", ""), row.get("lang")
    count, density, recognizable, long_words = metrics(text, lang)
    failures = []
    if row.get("ocr") and lang != "en" and (
        not allow_repaired_ocr or row.get("extraction_method") not in OCR_REPAIRS
    ):
        failures.append("unverified_indic_ocr")
    if not count or (count < 12 and row.get("level") not in {"L0", "L1"}):
        failures.append("too_short")
    if density < 0.60:
        failures.append("low_letter_density")
    if recognizable < 0.55:
        failures.append("low_script_token_share")
    if long_words > 0.08:
        failures.append("too_many_long_tokens")
    if lang == "hi":
        if len(LEGACY.findall(text)) >= 2:
            failures.append("legacy_font")
        if STRAY.search(text) or len(LEADING_VOWEL.findall(text)) >= 3:
            failures.append("glyph_order")
    return tuple(failures)


def usable(row, *, allow_repaired_ocr=True):
    return not reasons(row, allow_repaired_ocr=allow_repaired_ocr)


def measure_page(text, lang, ocr=False, method=None):
    row = {"text": text, "lang": lang, "trust": "official", "ocr": ocr, "extraction_method": method}
    bad = reasons(row)
    return len(bad), bad


def native_welfare_counts(rows):
    return Counter(row["lang"] for row in rows
                   if row["domain"] not in LEGACY_DOMAINS and row["lang"] in NATIVE_BASELINE
                   and row["level"] in {"L0", "L2", "L3"}
                   and not row.get("machine_translated") and not row.get("ocr")
                   and usable(row, allow_repaired_ocr=False))


def distribution(rows):
    return dict(Counter(r["lang"] for r in rows if usable(r, allow_repaired_ocr=False)))
