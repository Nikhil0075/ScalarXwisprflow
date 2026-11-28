import re
import unicodedata
from collections import Counter

SCRIPT = {
    "hi": re.compile(r"[\u0900-\u097f]"),
    "or": re.compile(r"[\u0b00-\u0b7f]"),
    "en": re.compile(r"[A-Za-z]"),
}
MARKS = r"\u0900-\u0903\u093a-\u094d\u0951-\u0957\u0962-\u0963\u0b01-\u0b03\u0b3c-\u0b4d\u0b55-\u0b57\u0b62-\u0b63"
AADHAAR = re.compile(r"(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)")
PHONE = re.compile(r"(?<![\d\w])(?:\+91[ -]?)?(?:[6-9]\d{9}|[6-9]\d{4}[ -]\d{5}|0\d{2,4}[ -]\d{6,8}|1800(?:[ -]?\d){6,8})(?!\d)")
PAGE_NUMBER = re.compile(r"^(?:[-– ]*\d{1,3}[-– ]*|(?:page|पृष्ठ) \d{1,3}(?: of \d{1,3})?)$", re.I)
NOISE = re.compile(r"^(?:skip to main content|screen reader access|toggle navigation|javascript is required|last updated on|back to top)\b", re.I)


def clean_text(text):
    text = text.replace("\u00ad", "").replace("\ufeff", "").replace("\u200b", "")
    text = re.sub(r"([A-Za-z]{2,})-\n(?=[a-z]{2,})", r"\1", text)
    text = re.sub(rf"(?<=[\u0900-\u097f\u0b00-\u0b7f])[ \t]+(?=[{MARKS}])", "", text)
    text = re.sub(r"(?<=[\u094d\u0b4d])[ \t]+(?=[\u0915-\u0939\u0b15-\u0b39])", "", text)
    return unicodedata.normalize("NFC", re.sub(r"\s+", " ", text)).strip()


def language(text, hint="en"):
    counts = {lang: len(expression.findall(text)) for lang, expression in SCRIPT.items()}
    if counts[hint] and counts[hint] >= max(counts.values()) * 0.65:
        return hint
    return max(counts, key=counts.get)


def separate_languages(text):
    runs = []
    for part in re.split(r"(?<=[.!?।])\s+|\n", text):
        if not part.strip():
            continue
        lang = language(part)
        if runs and (runs[-1][0] == lang or len(part.split()) <= 3):
            runs[-1][1].append(part)
        else:
            runs.append((lang, [part]))
    return (" ".join(parts) for _, parts in runs)


def repeated_margins(pages):
    if len(pages) < 3:
        return set()
    seen = Counter()
    for page in pages:
        if page["blocks"]:
            margins = {clean_text(b["text"]).casefold() for b in page["blocks"][:2] + page["blocks"][-2:]}
            seen.update(t for t in margins if 2 <= len(t.split()) <= 18)
    return {line for line, count in seen.items() if count >= max(3, len(pages) * 0.43)}


def remove_contacts(text):
    return AADHAAR.sub("[identifier omitted]", PHONE.sub("[contact omitted]", text))
