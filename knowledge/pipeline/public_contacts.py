"""Record only explicitly approved public toll-free labels from official pages."""

import re

from .clean import clean_text
from .common import INPUT, read_json

LABEL = r"(?<!\w)(?:(?:national|scheme|public)\s+)?(?:toll[ -]free(?:\s+(?:number|no\.?))?|helpline(?:\s+number)?(?:\s*\([^()\d]{1,40}\))?|call centre available|helpdesk|टोल[ -]फ्री(?:\s+नंबर)?|हेल्पलाइन(?:\s+नंबर)?|ଟୋଲ[ -]ଫ୍ରି|ହେଲ୍ପଲାଇନ)"
TOLL_FREE = re.compile(r"1800[0-9]{6,8}\Z")


def public_numbers(source_id):
    return read_json(INPUT / "round2_cards" / "public_helplines.json", {}).get(source_id, [])


def toll_free_numbers(source_id):
    return sorted({digits for n in public_numbers(source_id)
                   if TOLL_FREE.fullmatch(digits := re.sub(r"[^0-9]", "", n))})


def extract_public_quotes(text, numbers):
    """Match the public label and only the single explicitly approved number."""
    normalized = clean_text(text)
    quotes = []
    for number in numbers:
        if not TOLL_FREE.fullmatch(number):
            continue
        printed = r"[ -]?".join(number)
        pattern = rf"{LABEL}\s*[:–-]{{0,2}}[\s|]*{printed}(?![0-9])"
        for match in re.finditer(pattern, normalized, re.I):
            if match[0] not in quotes:
                quotes.append(match[0])
    return quotes
