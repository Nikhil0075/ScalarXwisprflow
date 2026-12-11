from __future__ import annotations

import json

from collections import Counter
from urllib.parse import urlsplit

from .chunk import DuplicateCheck
from .clean import AADHAAR, PHONE, language
from .common import AG_CATEGORIES, AG_FIELDS, AG_P0, AG_STAGES, CATEGORIES, FIELDS, MB, P0, ROOT, STAGES, official, sector_ids, sha, write
from .quality import NATIVE_ADDITIONS, NATIVE_BASELINE, native_welfare_counts, usable
from .scheme_cards import card_counts
from .sector import AUDIENCE, LEGACY, STATE_CODES


def validate(sources, pages, chunks, terms, schemes, documents, offices, disabilities, questions, conflicts, links, media, retrieval=None):
    checks = []

    def add(label, passed, detail=""):
        checks.append((label, bool(passed), detail))

    valid_sources = set(sources)
    page_evidence = {page["page_id"]: page for page in pages}
    dtypes = {d["id"] for d in disabilities} | {"any"}
    scheme_ids = {item["scheme_id"] for item in schemes}

    def check_citation(item):
        source = sources.get(item.get("source_id"))
        return bool(source and item.get("fetched_at") == source["fetched_at"]
                    and item.get("sha256") == source["sha256"]
                    and urlsplit(item.get("url", "")).scheme in {"http", "https"})

    def check_quote(record, page_id):
        page = page_evidence.get(page_id)
        return bool(page and (record["quote"] in page["evidence"] or
                              record.get("field") == "helpline" and
                              record["quote"] in page.get("public_contact_evidence", [])))

    add("Official source hosts and provenance", all(official(s["url"]) and s["trust"] == "official" for s in sources.values()) and bool(sources))
    bad_hashes = []
    for source in sources.values():
        if source["local_path"]:
            path = ROOT.parent / source["local_path"]
            if not path.is_file() or path.stat().st_size != source["bytes"] or sha(path.read_bytes()) != source["sha256"]:
                bad_hashes.append(source["source_id"])
    add("Original file SHA-256 and size", not bad_hashes, ", ".join(bad_hashes))
    rows = [*chunks, *terms, *schemes, *documents, *offices, *pages, *links, *media]
    add("Record citations resolve to source and hash", all(check_citation(row) for row in rows))
    add("Glossary, catalog, and disability cross-references", all(
        all(check_citation(citation) for citation in row.get("citations", []))
        and all(s in valid_sources for s in row.get("source_ids", []))
        for row in [*terms, *schemes, *documents, *offices, *disabilities, *conflicts]
    ))
    add("Closed taxonomies, scheme and page IDs", all(
        set(ch["category"]) <= (AG_CATEGORIES if ch["domain"] == "agriculture" else CATEGORIES)
        and set(ch["process_stage"]) <= (STAGES | AG_STAGES if ch["domain"] == "agriculture" else STAGES)
        and set(ch["scheme_ids"]) <= scheme_ids and set(ch["disability_types"]) <= dtypes
        and ch["page_id"] in page_evidence for ch in chunks
    ))
    bad_lengths, duplicates, bad_languages = [], [], []
    short = 0
    repeat = {d: DuplicateCheck() for d in sector_ids()}
    for ch in chunks:
        n = len(ch["text"].split())
        level = ch["level"]
        if level in {"L2", "L3"} and n < 150:
            short += 1
        if n < 1 or (level == "L0" and n > 50) or (level == "L1" and n > 80) or (
            level in {"L2", "L3"} and (n > 450 or n < 150 and "length_exception" not in ch)
        ):
            bad_lengths.append(ch["chunk_id"])
        if not repeat[ch["domain"]].accept(ch["text"]):
            duplicates.append(ch["chunk_id"])
        if language(ch["text"], ch["lang"]) != ch["lang"]:
            bad_languages.append(ch["chunk_id"])
    add("Chunk word limits and documented short clauses", not bad_lengths, f"{short:,} short page/section exceptions")
    add("Duplicate and near-duplicate chunks", not duplicates, f"{len(duplicates)} duplicates")
    add("Chunk script agrees with language", not bad_languages, f"{len(bad_languages)} mismatches")
    add("Verbatim chunk, eligibility and conflict quotes", all(
        fact["field"] in FIELDS | AG_FIELDS | {"owns_pucca_house"} and check_quote(fact, ch["page_id"]) for ch in chunks for fact in ch["facts"]
    ) and all(
        (rule["field"] in (AG_FIELDS if scheme["domain"] == "agriculture" else FIELDS | {"owns_pucca_house"})
         or scheme["domain"] not in LEGACY and rule["field"] == "eligibility_note"
         and bool(rule.get("rule_id") and rule.get("text_en") and rule.get("url_fragment") and rule.get("lang")))
        and check_citation(rule) and check_quote(rule, rule["page_id"])
        for scheme in schemes for key in ("eligibility", "eligibility_evidence") for rule in scheme[key]
    ) and all(
        check_quote(side, side["page_id"]) for conflict in conflicts for side in conflict["evidence"]
    ))
    expanded = [s for s in schemes if s["domain"] not in LEGACY]
    add("Verbatim scheme card field and document quotes", all(
        check_citation(row) and check_quote(row, row["page_id"])
        for item in expanded for row in [*item["documents"], *(c for c in item["citations"] if "quote" in c)]
    ))
    counts = card_counts(expanded)
    for sector, (total, filled) in counts.items():
        label = "scheme card completeness" if sector == "All expanded sectors" else f"scheme card completeness · {sector}"
        detail = ", ".join(f"{field} {n}/{total} ({n / total:.0%})" for field, n in filled.items())
        thresholds = {"eligibility": .9, "documents": .9, "where_to_apply": .9}
        if sector == "All expanded sectors":
            thresholds.update(portal=.9, helpline=.6)
        add(label, all(filled[key] / total >= floor for key, floor in thresholds.items()), detail)
    native = native_welfare_counts(chunks)
    for lang, target in NATIVE_ADDITIONS.items():
        growth = native[lang] - NATIVE_BASELINE[lang]
        add(f"Round 2 native passage growth · {lang}", growth >= target,
            f"{growth:+,} net native additions of {target:,} required; {native[lang]:,} in expanded sectors")
    chunk_ids = {ch["chunk_id"]: ch for ch in chunks}
    add("Plain-language parent and translation flags", all(
        ch.get("level") != "L1" or (
            ch.get("derived_from") in chunk_ids and chunk_ids[ch["derived_from"]]["source_id"] == ch["source_id"]
            and chunk_ids[ch["derived_from"]]["level"] in {"L2", "L3"}
            and (ch["lang"] == "en" or ch["machine_translated"] and not ch["reviewed"])
        ) for ch in chunks
    ))
    privacy_fields = [ch["text"] for ch in chunks] + [p["evidence"] for p in pages] + [m["caption"] for m in media]
    add("Aadhaar-like identifiers or unapproved phone strings in extracted text", not any(
        AADHAAR.search(field) or PHONE.search(field) for field in privacy_fields
    ))
    quality = [{**ch, "extraction_method": page_evidence[ch["page_id"]]["extraction_method"]} for ch in chunks]
    registered = set(sector_ids())
    add("Chunk usability gate and domain", all(usable(ch) and ch["domain"] in registered for ch in quality))
    add("Routing state and jurisdiction", all(r["state"] in STATE_CODES and r["jurisdiction"] == (
        "central" if r["state"] == "IN" else "state") for r in [*sources.values(), *schemes, *chunks]))
    add("Audience and child routing", all(set(r["audience"]) <= AUDIENCE and isinstance(r["minor_likely"], bool)
        for r in [*schemes, *chunks]))
    for scheme in sorted(P0 | AG_P0):
        subset = [ch for ch in chunks if scheme in ch["scheme_ids"]]
        langs = {ch["lang"] for ch in subset}
        levels = {ch["level"] for ch in subset}
        srcs = {ch["source_id"] for ch in subset}
        hindi = sum(ch["lang"] == "hi" for ch in subset)
        odia = sum(ch["lang"] == "or" for ch in subset)
        is_farm = scheme in AG_P0
        add(f"P0 depth · {scheme}", len(subset) >= (40 if is_farm else 25)
            and len(srcs) >= (3 if is_farm else 2) and {"L1", "L2", "L3"} <= levels
            and {"en", "hi"} <= langs and hindi >= (10 if is_farm else 15),
            f"{len(subset):,} chunks, {len(srcs)} sources, {hindi} Hindi, {odia} Odia, levels {', '.join(sorted(levels))}")
        if not is_farm:
            odia_pages = any(scheme in sources[p["source_id"]]["scheme_ids"] and p.get("extraction_lang") == "or" for p in pages)
            add(f"P0 Odia coverage · {scheme}", odia >= 3 or not odia_pages,
                f"{odia} usable chunks" if odia_pages else "No official Odia text located in this build")
    ag_questions = [q for q in questions if q["domain"] == "agriculture"]
    ag_terms = [t for t in terms if t["domain"] == "agriculture"]
    add("Agriculture glossary depth", len(ag_terms) >= 300, f"{len(ag_terms)} source-linked concepts")
    add("Agriculture question depth", len(ag_questions) >= 140
        and min(Counter(q["lang"] for q in ag_questions).values(), default=0) >= 30
        and sum(q.get("intent") == "payment_status_correction" for q in ag_questions) >= 30
        and sum(q["scope"] == "out_of_scope" for q in ag_questions) >= 15, f"{len(ag_questions)} fixtures")
    for scheme in ("soil_health_card", "pm_kusum", "smam", "pdmc", "pkvy", "pmmsy", "enam"):
        count = sum(scheme in ch["scheme_ids"] for ch in chunks)
        add(f"Agriculture catalog depth · {scheme}", count >= 10, f"{count} chunks")
    hindi_total = sum(ch["domain"] == "disability" and ch["lang"] == "hi" for ch in quality)
    odia_total = sum(ch["domain"] == "disability" and ch["lang"] == "or" for ch in quality)
    add("Disability Hindi coverage target", hindi_total >= 400, f"{hindi_total} usable chunks")
    add("Disability Odia coverage target", odia_total >= 80, f"{odia_total} usable chunks")
    add("Requested record domains", all(r.get("domain") in registered for r in
        [*sources.values(), *pages, *chunks, *terms, *schemes, *documents, *offices, *questions, *links, *media]))
    for domain in sorted(registered - LEGACY):
        fixtures = [q for q in questions if q["domain"] == domain]
        add(f"Welfare evaluation fixtures · {domain}", len(fixtures) >= 40 and any(q["scope"] == "out_of_scope" for q in fixtures)
            and {q["lang"] for q in fixtures} == {"en", "hi", "hinglish", "or"}
            and all(q.get("review") == "native_speaker_needed" for q in fixtures if q["lang"] == "or")
            and {"eligibility", "papers_or_office", "status_or_complaint", "state_specific", "out_of_scope"}
            <= {q.get("intent") for q in fixtures}, f"{len(fixtures)} questions with independent language rows")
        for lang in ("en", "hi", "hinglish", "or"):
            hits, total = (retrieval or {}).get((domain, lang), (0, 0))
            add(f"Top-five source coverage · {domain} · {lang}", bool(total and hits / total >= .85), f"{hits}/{total}")
    questions = [q for q in questions if q["domain"] == "disability"]
    terms = [t for t in terms if t["domain"] == "disability"]
    add("21 Schedule disability types", len(disabilities) == 21, f"{len(disabilities)} verified labels")
    add("300 glossary concepts with all four language labels", len(terms) >= 300 and all(
        all(term[lang]["canonical"] for lang in ("en", "hi", "hinglish", "or")) for term in terms
    ), f"{len(terms)} glossary concepts")
    by_language = Counter(q["lang"] for q in questions)
    out_of_scope = sum(q["scope"] == "out_of_scope" for q in questions)
    unanswered = sum(not q["answerable"] for q in questions)
    add("120 questions, 30 per language, around 15 out of scope", len(questions) >= 120 and all(
        by_language[lang] >= 30 for lang in ("en", "hi", "hinglish", "or")
    ) and 12 <= out_of_scope <= 20, f"{len(questions)} questions, {out_of_scope} designed out of scope, {unanswered} unanswerable in this build")
    add("Answerable question references resolve", all(
        not q["answerable"] or (q["expected_source_ids"] and set(q["expected_source_ids"]) <= valid_sources)
        for q in questions
    ))
    return checks


def save(checks, payload_size):
    values = list(checks)
    values.append(("Unpacked package size recorded", payload_size > 0, f"{payload_size / MB:.2f} MB"))
    passed = all(status for _, status, _ in values)
    # Machine-readable copy for the data platform's run log (ops.quality_checks).
    write("reports/validation.json", json.dumps(
        [{"check": label, "passed": bool(status), "detail": str(details)} for label, status, details in values],
        ensure_ascii=False, indent=1))
    body = "\n".join(f"| {'PASS' if status else 'GAP'} | {label} | {details} |" for label, status, details in values)
    write("reports/validation.md", f"# Build validation\n\n**{'Corpus checks passed' if passed else 'Coverage gaps remain'}**\n\n| Status | Check | Detail |\n| --- | --- | --- |\n{body}\n")
    return passed
