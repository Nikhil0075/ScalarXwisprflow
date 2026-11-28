"""Language quality checks mirrored from the Node corpus loader."""

import re
import unicodedata
from collections import Counter

SCRIPT = {
    "en": re.compile(r"[A-Za-z]"),
    "hi": re.compile(r"[\u0900-\u097f]"),
    "or": re.compile(r"[\u0b00-\u0b7f]"),
}
LEGACY = re.compile(r"(^|[\s(])दद|[क-ह]जज|ाजज|अजध|जनयम|जकया|जलए|ाररता|ाजजक")
STRAY = re.compile(r"[\u1b00-\u1cff\ua8e0-\ua8ff]")
LEADING_VOWEL = re.compile(r"(^|\s)[\u093e-\u094c]")
OCR_REPAIRS = {"ocr_300_psm6", "ocr_300_mupdf"}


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


def distribution(rows):
    return dict(Counter(r["lang"] for r in rows if usable(r, allow_repaired_ocr=False)))
