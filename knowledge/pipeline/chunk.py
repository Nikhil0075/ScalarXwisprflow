from __future__ import annotations

import re
from collections import defaultdict

from .clean import NOISE, PAGE_NUMBER, clean_text, language, remove_contacts, separate_languages
from .common import cite, sha
from .quality import OCR_REPAIRS, editorial_noise, usable
from .sector import LEGACY
from .tag import tags

MIN = 150
MAX = 450
TARGET = 325
OVERLAP = 42
NUMERIC_CLAIM = re.compile(r"\d|[%₹]")


def retrieval_blocks(page):
    if page.get("extraction_method") not in OCR_REPAIRS:
        yield from page["blocks"]
        return
    # Recognisable words do not verify figures. Keep the entire transcription in
    # the page viewer and index only prose without OCR-derived figures.
    for block in page["blocks"]:
        sentences = re.split(r"(?<=[।!?])\s+|(?<=\.)\s+(?=[A-Z\u0900-\u097f\u0b00-\u0b7f])", block["text"])
        safe = []
        for sentence in sentences:
            if NUMERIC_CLAIM.search(sentence):
                if safe:
                    yield {**block, "text": "\n".join(safe)}
                    safe = []
            elif sentence.strip():
                safe.append(sentence)
        if safe:
            yield {**block, "text": "\n".join(safe)}


def split_long(text):
    words = text.split()
    if len(words) <= MAX:
        return [text]
    spans = []
    start = 0
    while len(words) - start > MAX:
        limit = start + TARGET
        end = next(
            (i + 1 for i in range(limit - 1, start + 250, -1) if re.search(r"[.!?।;]$", words[i])),
            limit,
        )
        spans.append(" ".join(words[start:end]))
        start = end - OVERLAP
    return spans + [" ".join(words[start:])]


def page_fragments(page, seed):
    heading = page["title"]
    parts = []
    blocks = retrieval_blocks(page)
    paragraphs = set()
    if seed.get("article_layout"):
        blocks = list(blocks)
        paragraphs = {remove_contacts(clean_text(block["text"])) for block in blocks
                      if block["kind"] == "paragraph" and len(block["text"]) >= 96}
    for block in blocks:
        text = remove_contacts(clean_text(block["text"]))
        if paragraphs and block["kind"] == "row" and len(text) >= 750 and sum(p in text for p in paragraphs) >= 2:
            # Some official article templates repeat the body inside a layout table.
            continue
        if not text or PAGE_NUMBER.fullmatch(text) or NOISE.match(text):
            continue
        if seed["domain"] not in LEGACY and editorial_noise(text):
            continue
        kind = block["kind"]
        if kind == "margin":
            continue
        if kind == "heading":
            if not page["ocr"] and seed.get("notice_heading") and re.search(seed["notice_heading"], text, re.I):
                yield heading, text, language(text, seed["language"]), "notice_heading"
            if len(parts) and (len(" ".join(p[2] for p in parts).split()) >= MIN or seed["doc_type"] == "act"):
                yield from pack(parts, heading, page, seed)
                parts = []
            heading = text
            continue
        if kind == "row":
            text = ". ".join(v.strip(" .") for v in text.split("|") if v.strip(" .")) + "." if "|" in text else text
        if len(text.split()) > MAX:
            if parts:
                yield from pack(parts, heading, page, seed)
                parts = []
            for span in split_long(text):
                yield (heading, span, language(span, seed["language"]), "long_paragraph")
        else:
            for segment in separate_languages(text) if len(text) > 80 else (text,):
                parts.append((kind, language(segment, seed["language"]), segment))
    if parts:
        yield from pack(parts, heading, page, seed)


def pack(parts, heading, page, seed):
    line = []
    word_count = 0
    lang = None
    last_kind = None
    for kind, part_lang, item in parts:
        size = len(item.split())
        if line and (
            word_count + size > MAX or (part_lang != lang and size >= 5)
            or (last_kind != kind and word_count >= MIN) or (word_count >= TARGET)
        ):
            yield heading, "\n".join(line), lang, last_kind
            line = []
            word_count = 0
        lang = part_lang if not line else lang
        line.append(item)
        word_count += size
        last_kind = kind
    if line:
        yield heading, "\n".join(line), lang, last_kind


def normalize_hash(text):
    return sha(re.sub(r"[\W_]+", " ", text.casefold()).strip().encode())


class DuplicateCheck:
    def __init__(self):
        self.exact = {}
        self.buckets = defaultdict(list)
        self.removed = []

    def accept(self, text, item=None):
        norm_hash = normalize_hash(text)
        if norm_hash in self.exact:
            self.record_duplicate(item, self.exact[norm_hash])
            return False
        tokens = re.findall(r"\S+", text.casefold())
        if len(tokens) >= 65:
            hashes = {sha(" ".join(tokens[i:i + 5]).encode())[:12] for i in range(len(tokens) - 4)}
            signatures = sorted(hashes)[:8]
            compared = set()
            for value in signatures:
                for candidate_id, previous in self.buckets[value]:
                    if candidate_id in compared or min(len(hashes), len(previous)) < 0.90 * max(len(hashes), len(previous)):
                        continue
                    compared.add(candidate_id)
                    if len(hashes & previous) >= 0.92 * len(hashes | previous):
                        self.record_duplicate(item, self.exact[candidate_id])
                        return False
            for value in signatures:
                self.buckets[value].append((norm_hash, hashes))
        self.exact[norm_hash] = item
        return True

    def record_duplicate(self, item, original):
        if item and original and item["chunk_id"] != original["chunk_id"]:
            self.removed.append({**item, "duplicate_of": original["chunk_id"]})


def build_chunks(seed, source, pages, disabilities, duplicate_check):
    if (seed["priority"] == "P3" and seed.get("domain") != "agriculture") or seed.get("index_only") or seed.get("office_directory"):
        return []
    rows = []
    legacy = source["domain"] in LEGACY
    for page in pages:
        if seed.get("index_pages") and page["page"] not in seed["index_pages"]:
            continue
        if page.get("garble_score") and page.get("extraction_lang") in {"hi", "or"}:
            continue
        for heading, text, lang, kind in page_fragments(page, seed):
            count = len(text.split())
            lang = language(text, lang)
            short_official = (bool(seed.get("only_matching_blocks")) or kind == "notice_heading") and 5 <= count < 12
            if (count < 12 and not short_official) or legacy and not duplicate_check.accept(text):
                continue
            labels = tags(seed, heading, text, disabilities)
            level = "L3"
            direct_procedure = any(stage in labels["process_stage"] for stage in ("apply", "documents", "track_status", "renew", "appeal"))
            operative = re.search(
                r"\b(?:procedure|steps|apply|application|shall submit|shall furnish|have to submit|"
                r"is required to submit|should submit|can visit|may apply|where to apply|shall provide|"
                r"payment will|payment is|bank account|rural development department)\b", text, re.I
            )
            if seed["doc_type"] in {"portal_page", "faq", "form", "catalog_page"} or seed.get("procedural") or (
                seed["priority"] == "P0" and seed["doc_type"] not in {"act", "rules", "gazette"}
                and direct_procedure and operative
            ):
                level = "L2"
            if short_official:
                level = "L0"
            block_id = sha(f"{source['source_id']}\n{page['page']}\n{level}\n{text}".encode())[:18]
            row = {
                **cite(source, page),
                **labels,
                "domain": source["domain"],
                "chunk_id": "ch_" + block_id,
                "page_id": page["page_id"],
                "title": source["title"],
                "section_path": list(dict.fromkeys([source["title"], heading])),
                "page_start": page["page"], "page_end": page["page"],
                "lang": lang, "text": text, "level": level,
                "jurisdiction": source["jurisdiction"],
                "facts": [], "effective_date": source["effective_date"],
                "policy_state": source["policy_state"], "trust": source["trust"],
                "machine_translated": False, "reviewed": False, "ocr": page["ocr"],
            }
            if count < MIN:
                row["length_exception"] = "page or section boundary"
            if not legacy:
                if page.get("extraction_method") in OCR_REPAIRS and NUMERIC_CLAIM.search(text):
                    continue
                if not usable({**row, "extraction_method": page.get("extraction_method")}) or not duplicate_check.accept(text, {
                    k: row[k] for k in ("domain", "chunk_id", "source_id", "page_id", "url")
                }):
                    continue
            rows.append(row)
    return rows
