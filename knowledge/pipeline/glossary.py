from collections import defaultdict
from pathlib import Path
import re

from .common import cite, load_yaml, sha
from .retrieval_names import add_term_variants, variants
from .sector import input_path, sector_data

NUMBERS_OR = (
    "ଶୂନ ଏକ ଦୁଇ ତିନି ଚାରି ପାଞ୍ଚ ଛଅ ସାତ ଆଠ ନଅ ଦଶ ଏଗାର ବାର ତେର ଚଉଦ ପନ୍ଦର ଷୋଳ ସତର ଅଠର ଊଣେଇଶ "
    "କୋଡ଼ିଏ ଏକୋଇଶ ବାଇଶ ତେଇଶ ଚବିଶ ପଚିଶ ଛବିଶ ସତେଇଶ ଅଠେଇଶ ଅଣତିରିଶ ତିରିଶ ଏକତିରିଶ ବତିଶ ତେତିଶ ଚଉତିରିଶ "
    "ପଇଁତିରିଶ ଛତିଶ ସଇଁତିରିଶ ଅଠତିରିଶ ଅଣଚାଳିଶ ଚାଳିଶ ଏକଚାଳିଶ ବୟାଳିଶ ତେୟାଳିଶ ଚଉରାଳିଶ ପଇଁଚାଳିଶ ଛୟାଳିଶ ସତଚାଳିଶ "
    "ଅଠଚାଳିଶ ଅଣଚାଶ ପଚାଶ ଏକାବନ ବାଉନ ତେପନ ଚଉବନ ପଞ୍ଚାବନ ଛପନ ସତାବନ ଅଠାବନ ଅଣଷଠି ଷାଠିଏ ଏକଷଠି ବାଷଠି ତେଷଠି ଚଉଷଠି "
    "ପଞ୍ଚଷଠି ଛଅଷଠି ସତଷଠି ଅଠଷଠି ଅଣସ୍ତରି ସତୁରି ଏକସ୍ତରି ବାସ୍ତରି ତେସ୍ତରି ଚଉସ୍ତରି ପଞ୍ଚସ୍ତରି ଛଅସ୍ତରି ସତସ୍ତରି ଅଠସ୍ତରି "
    "ଅଣାଅଶୀ ଅଶୀ ଏକାଅଶୀ ବୟାଅଶୀ ତେୟାଅଶୀ ଚଉରାଅଶୀ ପଞ୍ଚାଅଶୀ ଛୟାଅଶୀ ସତାଅଶୀ ଅଠାଅଶୀ ଅଣାନବେ ନବେ ଏକାନବେ ବୟାନବେ ତେୟାନବେ "
    "ଚଉରାନବେ ପଞ୍ଚାନବେ ଛୟାନବେ ସତାନବେ ଅଠାନବେ ଅନେଶତ ଶହ"
).split()


def speech(sources):
    source = next((sources[s] for s in ("src_odia_numeracy", "src_od_ssepd_or", "src_od_madhu_or", "src_od_bhadrak_forms") if s in sources), None)
    return {
        "numbers": {str(i): v for i, v in enumerate(NUMBERS_OR)} | {"1000": "ହଜାର", "100000": "ଲକ୍ଷ"},
        "digits": dict(zip("୦୧୨୩୪୫୬୭୮୯", range(10))),
        "responses": {"yes": ["ହଁ"], "no": ["ନା", "ନାହିଁ"], "unknown": ["ଜାଣିନି", "ମୁଁ ଜାଣିନି"]},
        "machine_translated": True, "reviewed": False, "provenance": cite(source) if source else None,
        "provenance_note": "Draft spoken-language aliases; the optional source anchors Odia usage, not every variant.",
    }


def term_record(row, source, page=None):
    identifier, kind, category, en, hi, hinglish, or_, variants = row
    simple = None
    if "/" in variants:
        variants, simple = variants.split("/", 1)
    entry = {
        "term_id": "t_" + identifier, "concept": en, "category": category,
        "record_kind": kind, "source_ids": [source["source_id"]], **cite(source, page),
        "citations": [cite(source, page)], "related": [],
        "en": {"canonical": en, "variants": [value.strip() for value in variants.split(",") if value.strip()]},
        "hi": {"canonical": hi or None, "variants": [], "simple": None},
        "hinglish": {"canonical": hinglish or None, "variants": [en] if hinglish else [], "spoken": [hinglish] if hinglish else []},
        "or": {"canonical": or_ or None, "variants": [], "spoken": [or_] if or_ else [], "simple": None},
        "machine_translated": {"hi": bool(hi), "or": bool(or_)}, "reviewed": False,
    }
    if simple:
        entry["en"]["simple"] = simple.strip()
    return entry


def cards(sources, pages, disabilities):
    output = {}
    by_source = defaultdict(list)
    for page in pages:
        by_source[page["source_id"]].append(page)
    files = [input_path("disability", "pinned_terms.tsv")]
    for file in files:
        for line in file.read_text(encoding="utf-8").splitlines():
            if not line or line.startswith("#"):
                continue
            identifier, kind, category, source_ids, rest = [part.strip() for part in line.split(chr(124), 4)]
            pattern, en, hi, hinglish, or_, *variants = [part.strip() for part in rest.rsplit(chr(124), 5)]
            for source_id in source_ids.split(","):
                if source_id not in sources:
                    continue
                page = next((p for p in by_source[source_id] if re.search(pattern or re.escape(en), p["evidence"], re.I)), None)
                if page:
                    output[identifier] = term_record(
                        (identifier, kind, category, en, hi, hinglish, or_, variants[0] if variants else ""), sources[source_id], page,
                    )
                    break

    seen_labels = {record["en"]["canonical"].casefold() for record in output.values()}
    searchable = {page["page_id"]: page["evidence"].casefold() for page in pages}
    category = None
    for line in input_path("disability", "terms.psv").read_text(encoding="utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        if line.startswith("@"):
            category = line.removeprefix("@")
            eligible = [
                (page, sources[page["source_id"]]) for page in pages
                if category in sources[page["source_id"]]["categories"] or
                category == "health" and (
                    page["source_id"].startswith(("src_rpwd_access_health", "src_niramaya", "src_ddrc")) or
                    "rehabilitation" in sources[page["source_id"]]["title"].casefold()
                )
            ]
            continue
        en, hi, spoken, odia = line.split("|")
        identifier = re.sub(r"[^a-z0-9]+", "_", en.lower()).strip("_")
        if en.casefold() in seen_labels or identifier in output:
            continue
        phrase = r"[-‐–\s]+".join(re.escape(word) for word in en.replace("-", " ").split())
        pattern = re.compile(r"(?<!\w)" + phrase + r"(?:s|es)?(?!\w)", re.I)
        first = en.casefold().split()[0].split("-")[0]
        for page, source in eligible:
            if first in searchable[page["page_id"]] and pattern.search(page["evidence"]):
                output[identifier] = term_record(
                    (identifier, "concept", category, en.title(), hi, spoken, odia, ""), source, page,
                )
                seen_labels.add(en.casefold())
                break

    for disability in disabilities:
        anchor = disability["citations"][0]
        source = sources[anchor["source_id"]]
        page = next((p for p in by_source[source["source_id"]] if p["url"] == anchor["url"]), None)
        output[disability["id"]] = term_record(
            (disability["id"], "disability", "legal_rights", disability["name"], disability["hi"], disability["hinglish"], disability["or"], ""),
            source, page,
        )
    for scheme, spec in sector_data("disability", "catalog.yaml")["schemes"].items():
        if scheme in output:
            continue
        source = next((sources[s] for s in spec.get("sources", []) if s in sources), None)
        if source:
            en, hi, or_ = spec["name"]
            category = {"udid": "certificate", "adip": "devices", "pension": "pension", "pre_matric": "education", "post_matric": "education"}.get(scheme, "general")
            output[scheme] = term_record((scheme, "scheme", category, en, hi, en, or_, ""), source)
    related = {"udid": ["certificate", "medical_board", "disability_percent"],
               "wheelchair": ["adip", "device_fitting", "motor_wheelchair"],
               "pension": ["bpl", "monthly_pension", "gram_panchayat"],
               "pre_matric": ["csc", "academic_year"], "post_matric": ["csc", "hosteller"]}
    for identifier, terms in related.items():
        if identifier in output:
            output[identifier]["related"] = ["t_" + key for key in terms if key in output]
    return list(output.values())


def taxonomy(sources, pages):
    guide = load_yaml("disabilities.yaml")
    ranked_sources = [sid for sid in guide["sources"] if sid in sources]
    result = []
    for identifier, label, hi, or_, spoken, pattern in guide["items"]:
        candidates = [
            page for page in pages if page["source_id"] in ranked_sources and re.search(pattern, page["evidence"], re.I)
        ]
        if candidates:
            page = min(candidates, key=lambda p: (
                ranked_sources.index(p["source_id"]),
                not ("schedule" in (p["title"] + p["evidence"]).casefold()),
                -p["page"] if "act" in p["source_id"] else p["page"],
            ))
            result.append({
                "id": identifier, "name": label, "hi": hi, "or": or_, "hinglish": spoken,
                "pattern": pattern, "citations": [cite(sources[page["source_id"]], page)],
                "machine_translated": {"hi": True, "or": True}, "reviewed": False,
            })
    return result

def sector_cards(domain, sources, pages):
    groups = {}
    for page in pages:
        source = sources[page["source_id"]]
        if source["domain"] != domain or page.get("unusable_reason"):
            continue
        for category in source["categories"]:
            groups.setdefault(category, []).append((page, source, page["evidence"].casefold()))
        groups.setdefault("any", []).append((page, source, page["evidence"].casefold()))
    result = {}
    prefix = "ag" if domain == "agriculture" else domain
    for list_path in (input_path(domain, "terms.psv"),):
        category = "general"
        for line in list_path.read_text(encoding="utf8").splitlines():
            if not line or line.startswith("#"):
                continue
            if line.startswith("@"):
                category = line[1:]
                continue
            en, hi, spoken, or_, *detail = line.split("|")
            kind = detail[0] if detail else "concept"
            identifier = re.sub(r"[^a-z0-9]+", "_", en.lower()).strip("_")
            if identifier in result:
                continue
            phrase = r"[-\s]+".join(map(re.escape, en.replace("-", " ").split()))
            expression = re.compile(r"(?<!\w)" + phrase + r"(?:s|es)?(?!\w)", re.I)
            first = en.lower().split()[0].split("-")[0]
            pool = groups.get(category, []) + groups.get("any", [])
            for page, source, body in pool:
                if first in body and expression.search(body):
                    aliases = detail[1] if len(detail) > 1 else ""
                    row = term_record((prefix + "_" + identifier, kind, category, en, hi, spoken, or_, aliases), source, page)
                    row["domain"] = domain
                    result[identifier] = row
                    break
    for key, spec in sector_data(domain, "catalog.yaml")["schemes"].items():
        source = next((sources[s] for s in spec.get("sources", []) if s in sources), None)
        if source and key not in result:
            en, hi, or_ = spec["name"]
            spoken = variants().get(key, {}).get("hinglish", [])
            row = term_record((prefix + "_" + key, "scheme", source["categories"][0], en, hi,
                               spec.get("spoken", spoken[0] if spoken else en), or_, spec.get("aliases", "")), source)
            row["domain"] = domain
            result[key] = row
        if key in result:
            add_term_variants(result[key], key)
    return list(result.values())
