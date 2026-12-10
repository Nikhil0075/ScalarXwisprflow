"""Serving-quality rule for passages — the same rule as the app's lib/knowledge/quality.ts `usable()`.
Gold only holds passages that pass it, so the Vertex AI search and the built-in search serve the same text.
tests/test_quality_parity.py checks both implementations agree on the whole corpus."""
from __future__ import annotations

import re
import unicodedata

LEGACY_FONT = re.compile(r"(^|[\s(])दद|[क-ह]जज|ाजज|अजध|जनयम|जकया|जलए|ाररता|ाजजक")
BROKEN_I = re.compile(r"ऄ|त्त[हनपवकमय]")
SYMBOL_BLOCKS = re.compile(r"[ᬀ-᳿꣠-ꣿ]")
LEADING_SIGN = re.compile(r"(^|\s)[ा-ौ]")
SCRIPT = {"en": re.compile(r"[A-Za-z]"), "hi": re.compile(r"[ऀ-ॿ]"), "or": re.compile(r"[଀-୿]")}


def _is_letter(ch: str) -> bool:
    return unicodedata.category(ch)[0] in "LM"


def _js_len(s: str) -> int:
    """String length as JavaScript counts it (UTF-16 code units), so limits match the TypeScript rule."""
    return sum(2 if ord(c) > 0xFFFF else 1 for c in s)


def usable(c: dict) -> bool:
    if c.get("trust") and c["trust"] != "official":
        return False
    t = c.get("text") or ""
    toks = t.split()
    if len(toks) < 12 and c.get("level") not in ("L0", "L1"):
        return False
    letters = sum(1 for ch in t if _is_letter(ch))
    visible = _js_len(re.sub(r"\s", "", t)) or 1
    if letters / visible < 0.6:
        return False
    script = SCRIPT.get(c.get("lang"))
    if script is None:
        return False
    good = 0
    for w in toks:
        core = "".join(ch for ch in w if _is_letter(ch))
        if 2 <= _js_len(core) <= 22 and script.search(core):
            good += 1
    if not toks or good / len(toks) < 0.55:
        return False
    if sum(1 for w in toks if _js_len(w) > 25) / len(toks) > 0.08:
        return False
    if c.get("lang") == "hi":
        if len(LEGACY_FONT.findall(t)) >= 2:
            return False
        if len(BROKEN_I.findall(t)) >= 3:
            return False
        if SYMBOL_BLOCKS.search(t) or len(LEADING_SIGN.findall(t)) >= 3:
            return False
    return True
