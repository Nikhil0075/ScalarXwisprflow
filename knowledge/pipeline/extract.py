from __future__ import annotations

import argparse
import hashlib
import os
import re
from urllib.parse import unquote, urljoin, urlsplit

import pymupdf
from lxml import html

from .clean import AADHAAR, clean_text, language, repeated_margins
from .common import BUILD, RAW, json_file, plain, read_json, sha
from .fetch import SKIP, link_records

EXTRACTOR_VERSION = 8
HEAD = re.compile(r"^(?:chapter\s+[ivx\d]+\b|the schedule\b|schedule\s+[ivx\d]+\b|annex(?:ure)?\s*[-:\dIVX]+|"
                  r"(?:(?:rule|section)\s+)?\d{1,3}(?:\.\d{1,3})*\.?\s+[A-Z][^:]{4,105}?(?:[.—:]|$))", re.I)
PRIVATE_LIST = re.compile(r"(?:list|detail|record)s? of (?:beneficiaries|selected candidates|scholars|applicants)|"
                          r"(?:candidate|beneficiary|applicant)\s+name.{0,120}(?:mobile|account no|aadhaar|registration number)", re.I | re.S)
USEFUL_LINK = re.compile(r"apply|application|track|register|portal|guideline|manual|notice|circular|faq|"
                         r"appeal|grievance|complaint|renew|status|benefit|scholarship|pension|certificate|"
                         r"download|\.pdf\b|video|concession|disabil|department|form|wheelchair|devices|dss[oO]|"
                         r"अधिसूचना|योजना|आवेदन|दिव्यांग|ପେନସନ|ଯୋଜନା|ଆବେଦନ|ଭିନ୍ନକ୍ଷମ", re.I)
MEDIA_NOISE = re.compile(r"logo|icon|twitter|facebook|g20|footer|header|profile|minister|flag|"
                         r"president|avatar|inauguration|banner|captcha|directory|officer|beneficiar", re.I)


class ExtractionError(Exception):
    pass


def html_content(data, seed, url, *, parser=None):
    tree = html.fromstring(data, parser=parser)
    containers = tree.xpath(
        "//main|//*[@role='main']|//*[@id='main-content']|//*[@id='content']|"
        "//*[contains(concat(' ', normalize-space(@class), ' '), ' inner-content ')]|"
        "//*[contains(concat(' ', normalize-space(@class), ' '), ' page-content ')]"
    )
    if not containers:
        containers = tree.xpath("//article|//body")
    if not containers:
        raise ExtractionError("no HTML body")
    main = containers[0]
    for node in main.xpath(".//script|.//style|.//nav|.//header|.//footer|.//noscript|.//aside|.//svg|.//select"):
        node.drop_tree()
    if seed.get("office_directory"):
        offices = []
        for label, dest, _ in link_records(main, url):
            if re.search(r"district social security offic", label, re.I) and not SKIP.search(label):
                offices.append({"text": label, "url": dest, "kind": "office"})
        if not offices:
            raise ExtractionError("no public-authority desk entries")
        sections = [{
            "page": 1, "url": url, "title": seed["title"], "ocr": False,
            "blocks": [{"text": x["text"], "kind": "row"} for x in offices], "links": offices, "media": [],
        }]
        return sections, "directory"

    sections = []
    current = {"page": 1, "url": url, "title": seed["title"], "ocr": False, "blocks": [], "links": [], "media": []}
    sections.append(current)
    seen = set()
    for node in main.iter():
        if not isinstance(node.tag, str):
            continue
        tag = node.tag.lower()
        if tag == "img" and seed.get("visual_resources"):
            title = plain(node.get("alt") or node.get("title") or "")
            source = node.get("data-src") or node.get("src")
            ancestor = node.xpath("ancestor::figure[1]")
            if ancestor:
                caption = ancestor[0].xpath(".//figcaption")
                if caption:
                    title = clean_text(caption[0].text_content()) or title
            if source and (title or seed.get("publisher") == "PIB") and not MEDIA_NOISE.search(f"{title} {source}"):
                dest = urljoin(url, source)
                if urlsplit(dest).scheme in {"http", "https"}:
                    current["media"].append({
                        "url": dest, "caption": title or "Illustration in the official pension release",
                        "kind": "image", "reuse_policy": seed.get("media_license"),
                    })
            continue
        if tag == "a":
            for label, dest, _ in link_records(node, url):
                if USEFUL_LINK.search(f"{label} {dest}") and not SKIP.search(f"{label} {dest}"):
                    current["links"].append({"url": dest, "text": label[:300], "kind": "link"})
        if tag not in {"h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "tr", "dt", "dd", "blockquote", "figcaption"}:
            continue
        if next(node.iterancestors("tr", "li", "blockquote"), None) is not None:
            continue
        if tag == "tr":
            cols = [clean_text(c.text_content()) for c in node.xpath("./th|./td")]
            text = " | ".join(v for v in cols if v)
            if seed.get("narrow_tables") and not re.search(r"disabil|divyang|registration|OTR", text, re.I):
                continue
        else:
            text = clean_text(node.text_content())
        if len(text) < 4 or text in seen:
            continue
        seen.add(text)
        if re.fullmatch(r"h[1-6]", tag):
            if current["blocks"]:
                current = {"page": len(sections) + 1, "url": url, "title": text, "ocr": False, "blocks": [], "links": [], "media": []}
                sections.append(current)
            else:
                current["title"] = text
            anchor = node.get("id") or (node.getparent().get("id") if node.getparent() is not None else None)
            if anchor and re.fullmatch(r"[-\w:.]+", anchor):
                current["url"] = url.split("#")[0] + "#" + anchor
            current["blocks"].append({"kind": "heading", "text": text})
        else:
            current["blocks"].append({"kind": "row" if tag == "tr" else "paragraph", "text": text})
    n = sum(len(b["text"]) for p in sections for b in p["blocks"])
    if n < 75:
        # Old MVC portals sometimes place prose directly in div elements.
        for section in main.xpath(".//div[not(.//div)]"):
            line = clean_text(section.text_content())
            if len(line) >= 80 and line not in seen:
                seen.add(line)
                sections[0]["blocks"].append({"kind": "paragraph", "text": line})
    if sum(len(b["text"]) for p in sections for b in p["blocks"]) < 75 and not any(p["links"] for p in sections):
        raise ExtractionError("no accessible public body or links")
    return sections, "html"


def pdf_images(page, seed, text):
    if seed["priority"] == "P3":
        return []
    if re.search(r"filled.in|sample beneficiary|photograph of beneficiary", text, re.I):
        return []
    kinds = []
    if re.search(r"application form|application proforma|form of application|प्रपत्र|ଆବେଦନ ଫର୍ମ", text, re.I):
        kinds.append(("form", "Official blank form or its instructions"))
    if re.search(r"figure\s+\d|diagram|flow chart|screenshot|(?:wheelchair|hearing aid).{0,30}(?:fig|image)", text, re.I):
        kinds.append(("diagram", "Illustration or diagram in the official document"))
    if "manual" in seed["title"].lower() and "video" not in seed["title"].lower():
        kinds.append(("walkthrough", "Official application walkthrough page"))
    if "device" in seed["title"].lower() and re.search(r"wheelchair|tricycle|prosthes|hearing aid|cane", text, re.I):
        kinds.append(("device_list", "Assistive devices shown or listed on this page"))
    image_count = sum(item["bbox"][2] - item["bbox"][0] >= 95 for item in page.get_image_info()) if kinds else 0
    return [{"kind": kind, "caption": caption, "inline_images_on_page": image_count} for kind, caption in kinds]


def pdf_content(data, seed, url):
    pages = []
    tessdata = os.environ.get("TESSDATA_PREFIX") or str(RAW / "tooling" / "tessdata")
    ocr_available = all(os.path.isfile(os.path.join(tessdata, name + ".traineddata")) for name in ("eng", "hin", "ori"))
    section = seed["title"]
    with pymupdf.open(stream=data, filetype="pdf") as doc:
        if doc.is_encrypted or len(doc) > 650:
            raise ExtractionError("encrypted PDF or above 650-page limit")
        selected = set(seed.get('page_allowlist', []))
        for num, page in enumerate(doc, start=1):
            if selected and num not in selected:
                continue
            raw = page.get_text()
            significant = len(re.findall(r"[A-Za-z\u0900-\u097f\u0b00-\u0b7f]", raw))
            expected = seed["language"]
            unusable = significant < 75 or raw.count("\ufffd") > max(4, significant * 0.13)
            unusable |= expected in {"hi", "or"} and significant > 75 and bool(re.search(r"[ûþ¤Þ]{3,}", raw))
            ocr = False
            textpage = None
            warning = None
            if not seed.get("skip_initial_ocr") and unusable and (page.get_images() or len(raw.strip()) < 30):
                if ocr_available:
                    try:
                        langs = {"hi": "hin+eng", "or": "ori+eng+hin"}.get(expected, "eng+hin+ori")
                        textpage = page.get_textpage_ocr(language=langs, dpi=200, full=True, tessdata=tessdata)
                        ocr = True
                    except (RuntimeError, ValueError) as exc:
                        warning = "OCR failed: " + type(exc).__name__
                else:
                    warning = "OCR models missing"
            blocks = []
            links = []
            loc = f"{url.split('#')[0]}#page={num}"
            blocks_with_position = []
            table_boxes = []
            if seed["id"] == "src_adip_device_schedule" and not ocr:
                for table in page.find_tables().tables:
                    if table.col_count < 3:
                        continue
                    extracted = table.extract()
                    if not extracted:
                        continue
                    table_boxes.append(pymupdf.Rect(table.bbox))
                    for row_index, values in enumerate(extracted):
                        cells = [clean_text(cell) for cell in values if cell and clean_text(cell)]
                        if len(cells) >= 2:
                            blocks_with_position.append((
                                table.bbox[1] + row_index / max(1, len(extracted)),
                                {"kind": "row", "text": " | ".join(cells)},
                            ))
            method = None
            if seed.get("decode_kruti_dev_010"):
                from .legacy_hindi import decoded_blocks

                try:
                    native_blocks, decoded = decoded_blocks(page)
                except ImportError as exc:
                    raise ExtractionError("Kruti Dev 010 decoder requires the optional repair dependencies") from exc
                if decoded:
                    method = "pdf_kruti_dev_010"
            else:
                native_blocks = page.get_text("blocks", sort=True, textpage=textpage)
            for item in native_blocks:
                box = pymupdf.Rect(item[:4])
                if box.get_area() and any((box & bounds).get_area() / box.get_area() > 0.80 for bounds in table_boxes):
                    continue
                rawblock = item[4].strip()
                if len(rawblock) < 2:
                    continue
                lines = rawblock.splitlines()
                if len(lines) > 1 and HEAD.match(clean_text(lines[0])) and len(lines[0].split()) <= 13:
                    candidates = [lines[0], "\n".join(lines[1:])]
                else:
                    candidates = [rawblock]
                for candidate in candidates:
                    t = clean_text(candidate)
                    is_head = len(t.split()) <= 16 and (HEAD.match(t) or (len(t.split()) >= 2 and t.isupper()))
                    if is_head:
                        section = t
                    kind = "heading" if is_head else "row" if "\t" in candidate else "paragraph"
                    blocks_with_position.append((item[1], {"kind": kind, "text": candidate}))
            blocks = [block for _, block in sorted(blocks_with_position, key=lambda item: item[0])]
            for link in page.get_links():
                target = link.get("uri", "")
                if urlsplit(target).scheme in {"http", "https"} and not SKIP.search(unquote(target)):
                    links.append({"url": target, "text": target, "kind": "link"})
            text = " ".join(b["text"] for b in blocks)
            pages.append({
                "page": num, "url": loc, "title": section, "ocr": ocr, "warning": warning,
                "blocks": blocks, "links": links, "media": pdf_images(page, seed, text),
                **({"extraction_method": method} if method else {}),
            })
    margins = repeated_margins(pages)
    for p in pages:
        for block in p["blocks"]:
            if clean_text(block["text"]).casefold() in margins:
                block["kind"] = "margin"
    return pages, "pdf"


def extract(seed, meta, data, is_pdf, compare_only=False):
    relevant = {k: seed.get(k) for k in ("title", "language", "office_directory", "visual_resources",
                                         "narrow_tables", "media_license", "publisher", "priority", "page_allowlist")}
    if seed.get("skip_initial_ocr"):
        relevant["skip_initial_ocr"] = True
    device_tables = ("row-position-v1",) if seed["id"] == "src_adip_device_schedule" else ()

    def cache_path(options):
        key = sha(repr((meta["sha256"], meta["url"], options, EXTRACTOR_VERSION, *device_tables)).encode())
        return BUILD / "extracted" / (key + ".json")

    path = cache_path(relevant)
    portable = RAW / "tooling" / "extracted" / path.name
    cached = read_json(portable) if is_pdf else None
    if not cached:
        cached = read_json(path)
        if not cached and not seed.get("skip_initial_ocr"):
            cached = read_json(cache_path({**relevant, "skip_initial_ocr": seed.get("skip_initial_ocr")}))
    if cached and not compare_only:
        if is_pdf and not portable.is_file():
            json_file(portable, cached)
        return cached["pages"], cached["format"]
    pages, fmt = (pdf_content if is_pdf else html_content)(data, seed, meta["url"])
    if is_pdf and seed.get("page_allowlist"):
        fmt = "pdf_excerpt"
    body = "\n".join(clean_text(b["text"]) for p in pages for b in p["blocks"])
    if any(AADHAAR.search(line) for p in pages for b in p['blocks'] for line in b['text'].splitlines()):
        raise ExtractionError("potential Aadhaar-like identifier; excluded for privacy review")
    if PRIVATE_LIST.search(body[:1400]) and not re.search(r"guidelines|rules|scheme|manual|frequently asked", seed["title"], re.I):
        raise ExtractionError("potential per-person record; excluded for privacy review")
    if is_pdf and not any(p["blocks"] for p in pages):
        raise ExtractionError("PDF has no extracted text")
    json_file(portable if is_pdf and not compare_only else path, {"pages": pages, "format": fmt})
    return pages, fmt
