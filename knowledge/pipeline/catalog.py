from collections import defaultdict
import re

from .clean import clean_text, remove_contacts
from .common import cite, official
from .retrieval_names import catalog_aliases
from .scheme_cards import CardEvidence
from .sector import configurations, metadata

LANGS = ("en", "hi", "or")


def find_quote(source_ids, pattern, pages_by_source, sources):
    for source_id in source_ids:
        if source_id not in sources:
            continue
        for page in pages_by_source.get(source_id, []):
            if page["ocr"]:
                continue
            hit = re.search(pattern, page["evidence"], re.I)
            if hit and "[contact omitted]" not in hit[0]:
                return {
                    **cite(sources[source_id], page),
                    "page_id": page["page_id"],
                    "quote": hit[0],
                }
    return None


def localize(words):
    return dict(zip(LANGS, words))


def build_catalog(sources, pages, chunks, glossary_terms, discovered=None):
    pages_by_source = defaultdict(list)
    for page in pages:
        pages_by_source[page["source_id"]].append(page)
    inputs = configurations()
    config = {"schemes": {}, "rules": [], "conflicts": []}
    for section in inputs.values():
        overlap = set(config["schemes"]) & set(section["schemes"])
        if overlap:
            raise ValueError(f"Scheme IDs must be globally unique: {sorted(overlap)}")
        config["schemes"].update(section["schemes"])
        config["rules"].extend(section.get("rules", []))
        config["conflicts"].extend(section.get("conflicts", []))
    config["schemes"].update(discovered or {})
    warnings = []
    rules_by_scheme = defaultdict(list)
    for scheme, field, op, value, source_ids, pattern, state in config["rules"]:
        anchor = find_quote(source_ids, pattern, pages_by_source, sources)
        if not anchor:
            warnings.append(f"{scheme} · {field} · {state}: no verified verbatim match")
            continue
        rule = {"field": field, "op": op, "value": value, **anchor, "policy_state": state}
        rules_by_scheme[scheme].append(rule)
        candidates = [
            ch for ch in chunks if ch["page_id"] == anchor["page_id"] and scheme in ch["scheme_ids"]
            and ch["level"] in {"L2", "L3"} and anchor["quote"].casefold() in clean_text(ch["text"]).casefold()
        ]
        if candidates:
            candidates[0]["facts"].append({
                "field": field, "value": value, "op": op,
                "unit": {"age": "years", "disability_percent": "%", "annual_income": "INR/year", "monthly_income": "INR/month"}.get(field),
                "quote": anchor["quote"], "policy_state": state,
            })
    conflicts = []
    for scheme, field, left, right, note in config["conflicts"]:
        a = find_quote([left[0]], left[1], pages_by_source, sources)
        b = find_quote([right[0]], right[1], pages_by_source, sources)
        if a and b:
            conflicts.append({
                "scheme_id": scheme, "field": field, "source_ids": [a["source_id"], b["source_id"]],
                "evidence": [a, b], "status": "open", "note": note,
            })
        else:
            warnings.append(f"{scheme} · {field}: conflict report awaits evidence on both sides")
    docs = []
    offices = []
    for term in glossary_terms:
        if term.get("record_kind") == "document":
            docs.append({
                "document_id": term["term_id"].removeprefix("t_"),
                "name": {lang: term[lang]["canonical"] for lang in LANGS},
                **{k: term[k] for k in ("source_id", "url", "fetched_at", "sha256", "citations", "machine_translated", "reviewed")},
            })
        if term.get("record_kind") == "office":
            identifier = term["term_id"].removeprefix("t_")
            offices.append({
                "office_id": "office_type_" + identifier, "type": identifier,
                "name": term["en"]["canonical"], "state": None, "district": None, "address": None, "phone": None,
                **{k: term[k] for k in ("source_id", "url", "fetched_at", "sha256", "citations")},
            })
    for page in pages:
        source = sources[page["source_id"]]
        if source.get("district_office") and page["page"] == 1:
            district = source["district_office"]
            offices.append({
                "office_id": "dsso_" + re.sub(r"[^a-z]+", "_", district.lower()).strip("_"),
                "type": "dsso", "name": "District Social Security Office", "state": "Odisha",
                "district": district, "address": None, "phone": None, "office_url": source["url"],
                **cite(source, page),
            })
        for link in page.get("links", []):
            if link["kind"] != "office" or not official(link["url"]):
                continue
            district = re.sub(r"^.*district social security offic(?:er|e)[\s,()\-]*", "", link["text"], flags=re.I)
            district = re.sub(r"\(\s*\d+\s*\)\s*$", "", district).strip(" ,()-")
            if not district or not re.fullmatch(r"[A-Za-z .-]{3,45}", district):
                continue
            offices.append({
                "office_id": "dsso_" + re.sub(r"[^a-z]+", "_", district.lower()).strip("_"),
                "type": "dsso", "name": "District Social Security Office",
                "state": "Odisha", "district": district, "address": None, "phone": None,
                "office_url": link["url"], **cite(source, page),
            })

    schemes = []
    exists = {doc["document_id"] for doc in docs}
    labels = {d["document_id"]: d["name"] for d in docs}
    card_evidence = CardEvidence(sources, pages)
    refs_by_scheme = defaultdict(list)
    for src in sources.values():
        for key in src["scheme_ids"]:
            refs_by_scheme[key].append(src["source_id"])
    for key, entry in config["schemes"].items():
        refs = list(dict.fromkeys(entry.get("sources", []) + refs_by_scheme[key]))
        available = [sources[sid] for sid in refs if sid in sources]
        if not available:
            warnings.append(f"{key}: no accepted official source for catalog entry")
            continue
        primary = available[0]
        available.sort(key=lambda src: src["source_id"])
        qualifying = rules_by_scheme[key]
        # Policy candidates are separate from the rules that an importer can evaluate.
        active_rules = [r for r in qualifying if r["policy_state"] == "operational" and entry["status"] == "active"]
        schemes.append({
            "scheme_id": key, "name": localize(entry["name"]), "jurisdiction": primary["jurisdiction"], "domain": primary["domain"],
            "department": entry.get("department", primary["publisher"]),
            "benefit_summary": localize(entry["summary"]) if entry.get("summary") else None,
            "where_to_apply": localize(entry["where"]) if entry.get("where") else None,
            "portal": entry.get("portal"), "helpline": entry.get("helpline") if entry.get("helpline_evidence") and find_quote([entry["helpline_evidence"][0]], entry["helpline_evidence"][1], pages_by_source, sources) else None,
            "documents": [doc_id for doc_id in entry.get("docs", []) if doc_id in exists],
            "eligibility": active_rules,
            "eligibility_evidence": qualifying,
            "last_verified": max(src["fetched_at"][:10] for src in available),
            "status": entry["status"],
            "source_ids": [src["source_id"] for src in available],
            "citations": [cite(src) for src in available], **cite(primary),
            "machine_translated": {"hi": True, "or": True}, "reviewed": False,
            **({"aliases": catalog_aliases(key, entry)}
               if primary["domain"] not in {"disability", "agriculture"} else {}),
            **metadata(primary["domain"], key, entry),
        })
        card_evidence.apply(schemes[-1], labels, warnings)
    for scheme in schemes:
        for doc in scheme["documents"]:
            if not isinstance(doc, dict) or doc["doc_id"] in exists:
                continue
            exists.add(doc["doc_id"])
            citation = {k: doc[k] for k in ("source_id", "url", "fetched_at", "sha256")}
            docs.append({"document_id": doc["doc_id"], "name": doc["label"], **citation,
                         "citations": [citation], "machine_translated": {"hi": True, "or": True},
                         "reviewed": False})
    by_id = {office["office_id"]: office for office in offices}
    return schemes, docs, list(by_id.values()), conflicts, warnings
