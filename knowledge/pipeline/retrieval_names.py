"""Link translated search labels to the catalog without altering citation text."""

import re
import unicodedata
from functools import lru_cache

from .common import INPUT
from .sector import LEGACY

LANGUAGES = ("en", "hi", "hinglish", "or")


@lru_cache
def variants():
    result = {}
    for raw in (INPUT / "retrieval_names.psv").read_text(encoding="utf-8").splitlines():
        if not raw or raw.startswith("#"):
            continue
        scheme, *fields = raw.split("|")
        result[scheme] = {
            lang: [label.strip() for label in values.split(",") if label.strip()]
            for lang, values in zip(LANGUAGES, fields, strict=True)
        }
    return result


def catalog_aliases(key, entry):
    labels = [*entry.get("aliases", "").split(","), entry.get("spoken", "")]
    labels.extend(label for words in variants().get(key, {}).values() for label in words)
    return list(dict.fromkeys(label.strip() for label in labels if label.strip()))


def add_term_variants(row, key):
    for lang, labels in variants().get(key, {}).items():
        row[lang]["variants"] = list(dict.fromkeys(row[lang]["variants"] + labels))
    if spoken := variants().get(key, {}).get("hinglish"):
        row["hinglish"]["spoken"] = spoken


def normalized_name(label):
    nfc = unicodedata.normalize("NFC", label).casefold()
    return " ".join("".join(c if c.isalnum() or unicodedata.category(c)[0] == "M" else " " for c in nfc).split())


def add_labels(chunks, schemes):
    expanded = {s["scheme_id"]: s for s in schemes if s["domain"] not in LEGACY}
    names = {
        key: {normalized_name(label) for label in [*scheme["name"].values(), *scheme["aliases"]] if label}
        for key, scheme in expanded.items()
    }
    for chunk in chunks:
        if chunk["domain"] in LEGACY or not chunk["scheme_ids"]:
            continue
        keys = [key for key in chunk["scheme_ids"] if key in expanded]
        if len(keys) > 1:
            text = " " + normalized_name(chunk["text"]) + " "
            explicit = [key for key in keys if any(f" {label} " in text for label in names[key] if label)]
            if explicit:
                chunk["scheme_ids"] = keys = explicit
        if len(keys) == 1:
            scheme = expanded[keys[0]]
            alternate = variants().get(keys[0], {})
            labels = list(dict.fromkeys([
                *scheme["name"].values(), *alternate.get("en", []),
                *alternate.get("hi", [])[:2], *alternate.get("or", [])[:2],
            ]))
            chunk["title"] = " · ".join([chunk["title"], *(label for label in labels if label not in chunk["title"])])
