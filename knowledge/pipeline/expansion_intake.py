
"""Keep cleared page evidence for new welfare sources, using in-memory originals."""
import re
from urllib.parse import parse_qsl, unquote, urlsplit

from lxml import html

from .clean import AADHAAR, PHONE
from .common import official, sha
from .public_contacts import extract_public_quotes, toll_free_numbers
from .sector import LEGACY, slug

NAME_LIST = re.compile(
    r"(?:beneficiar(?:y|ies)|applicant|candidate|student|scholar|recipient|awardee|employee)"
    r"(?:[\s_-]+(?:wise|merit|selection|registration|contact))?[\s_-]+(?:list|register|roster|directory|details|records)\b"
    r"|(?:merit|selection|shortlist(?:ed)?|waiting|attendance|seniority)[\s_-]+list"
    r"|(?:list|names|details|directory)\s+of\s+(?:selected|shortlisted|beneficiaries|students|applicants|candidates|awardees|officers|employees)"
    r"|(?:name of (?:the )?(?:applicant|beneficiary|student|candidate|member)|(?:beneficiary|student|applicant|candidate) name)"
    r".{0,180}(?:bank account|account no|aadhaar|date of birth|mobile|phone|father.s name|roll number)"
    r"|(?:लाभार्थी|आवेदक|विद्यार्थी|उम्मीदवार|चयनित)\s*(?:की|के)?\s*(?:नामों की|नामावली|सूची)"
    r"|(?:ହିତାଧିକାରୀ|ଆବେଦନକାରୀ|ପ୍ରାର୍ଥୀ)ଙ୍କ\s*(?:ନାମ|ତାଲିକା)",
    re.I | re.S,
)
BANK = re.compile(r"\b((?:bank\s+)?(?:account|a/c)\s*(?:number|no\.?|#)?|ifsc(?:\s+code)?)\s*[:=–-]?\s*(?:\d[ \t-]?){7,}(?!\d)|\b[A-Z]{4}0[A-Z0-9]{6}\b", re.I)
EXTRA_CONTACT = re.compile(r"(?<!\d)(?:\+?91[ .()-]*)?(?:\d[ .()-]*){9}\d(?!\d)|[\w.+'-]+@[\w.-]+\.[A-Za-z]{2,}")
PRIVATE_QUERY = {"aadhaar", "account", "accountnumber", "mobile", "phone", "applicantid", "beneficiaryid", "email", "name"}
PRIVATE_PATH = re.compile(r"beneficiar(?:y|ies)[_/-]*(?:list|detail|data)|applicant[_/-]*(?:list|detail)|merit[_/-]*list|staff[_/-]*directory|personal[_/-]*detail", re.I)


def redact(value):
    return EXTRA_CONTACT.sub("[contact omitted]", BANK.sub("[bank identifier omitted]",
        PHONE.sub("[contact omitted]", AADHAAR.sub("[identifier omitted]", value))))


def safe_link(url):
    parts = urlsplit(url)
    return (official(url) and not PRIVATE_PATH.search(unquote(parts.path))
            and not {key.casefold() for key, _ in parse_qsl(parts.query)} & PRIVATE_QUERY
            and not EXTRA_CONTACT.search(unquote(parts.fragment)))


def html_parser(data):
    try:
        data.decode("utf-8")
    except UnicodeDecodeError:
        return None
    return html.HTMLParser(encoding="utf-8")


def select_sections(pages, sections):
    """Keep complete blocks between verified section headings on a source page."""
    selected = []
    for page in pages:
        blocks = page["blocks"]
        kept = set()
        for start, stop in sections.get(str(page["page"]), []):
            opening = next((i for i, block in enumerate(blocks) if block["text"].startswith(start)), None)
            if opening is None:
                continue
            closing = next((i for i in range(opening + 1, len(blocks)) if blocks[i]["text"].startswith(stop)), None)
            if closing is not None:
                kept.update(range(opening, closing))
        if kept:
            selected.append({**page, "blocks": [block for i, block in enumerate(blocks) if i in kept],
                             "links": [], "media": []})
    return selected


def clear_pages(data, seed, url, pdf):
    # Unlike the legacy extractor, this does not save unscreened extraction output.
    from .extract import ExtractionError, html_content, pdf_content
    from .repair import repair_pages

    if NAME_LIST.search(seed["title"]) or not safe_link(url):
        raise ExtractionError("privacy-sensitive source title or address")
    native_only = seed.get("native_only", False)
    settings = {**seed, "skip_initial_ocr": native_only or seed.get("skip_initial_ocr", seed["language"] == "en")}
    if pdf:
        pages, _ = pdf_content(data, settings, url)
    else:
        pages, _ = html_content(data, settings, url, parser=html_parser(data))
    excluded = []
    if sections := seed.get("sections"):
        selected = select_sections(pages, sections)
        excluded = sorted({page["page"] for page in pages} - {page["page"] for page in selected})
        pages = selected
    safe = []
    for page in pages:
        text = "\n".join(block["text"] for block in page["blocks"])
        if NAME_LIST.search(page["title"] + "\n" + text):
            excluded.append(page["page"])
            continue
        if text.strip() or pdf:
            safe.append(page)
    repaired = repair_pages(seed, {"sha256": sha(data)}, data, safe, "pdf" if pdf else "html",
                            cache=False, allow_repair=not native_only)
    output = []
    allowed_numbers = toll_free_numbers(seed.get('id'))
    for page in repaired:
        text = "\n".join(block["text"] for block in page["blocks"])
        if NAME_LIST.search(text) or not text.strip() or (pdf and not page["ocr"] and
            not re.search(r"[\w\u0900-\u097F\u0B00-\u0B7F]{3,}", text)):
            excluded.append(page["page"])
            continue
        if seed.get("match_language") and (page["extraction_lang"] != seed["language"] or page["garble_score"]):
            excluded.append(page["page"])
            continue
        if not safe_link(page["url"]):
            page["url"] = url
        if allowed_numbers and not page["ocr"]:
            quotes = extract_public_quotes(text, allowed_numbers)
            if quotes:
                page["public_contact_evidence"] = quotes
        page["title"] = redact(page["title"])
        page["blocks"] = [{**block, "text": redact(block["text"])} for block in page["blocks"]]
        page["links"] = [{**link, "text": redact(link["text"])} for link in page["links"] if safe_link(link["url"])
                         and not NAME_LIST.search(link["text"])]
        page["media"] = [{**asset, "caption": redact(asset["caption"])} for asset in page["media"]
                         if safe_link(asset.get("url", url)) and not NAME_LIST.search(asset["caption"])]
        output.append(page)
    if not output:
        if seed.get("match_language"):
            raise ExtractionError("no public scheme text passed the language and privacy checks")
        raise ExtractionError("no public scheme text passed the privacy screen")
    if seed.get("content_pattern") and not any(
        re.search(seed["content_pattern"], "\n".join(block["text"] for block in page["blocks"]), re.I)
        for page in output
    ):
        raise ExtractionError("named scheme not found in the cleared official text")
    return output, sorted(set(excluded))


def directory_links(data, seed, url):
    """Discover named scheme pages only from designated official indexes."""
    from .fetch import select_links

    tree = html.fromstring(data, parser=html_parser(data))
    scoped = tree.xpath("//main|//*[@id='main-content']|//*[@role='main']")
    for link in select_links(scoped[0] if scoped else tree, url, seed["discover"], seed.get("limit", 40), ("services", "schemeid")):
        label = link["title"].strip(" .:-")
        if len(label) < 10 or NAME_LIST.search(label) or not safe_link(link["url"]):
            continue
        parts = urlsplit(link["url"])
        if seed.get("scheme_directory") and not (re.search(r"/(?:scheme|schemes|service|services)/[^/]+/?$", parts.path, re.I)
                or parts.path.lower().rstrip("/").endswith("/scheme") and parts.query.lower().startswith("services=")):
            continue
        yield {**link, "title": redact(label)}


def route_candidate(link, seed, registry):
    label = link["title"]
    domains = [row for row in registry if row.get("discovery_pattern")]
    domain = next((row["id"] for row in domains if re.search(row["discovery_pattern"], label, re.I)), None)
    if not domain:
        return None
    # URL-derived fallback retains a stable key on Hindi-only cards.
    stem = slug(label)[:65].strip("_") or sha(link["url"].encode())[:14]
    scheme = f"{seed['state'][3:].lower()}_{stem}"
    return {**link, "domain": domain, "schemes": [scheme], "discovered_scheme": True}


def is_expansion(seed):
    return seed.get("domain", "disability") not in LEGACY
