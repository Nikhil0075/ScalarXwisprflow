
"""Build sharded local exports and coverage reports for welfare expansion."""
from collections import Counter, defaultdict
from math import ceil

from .common import BUILD, RAW, read_json, read_jsonl, sectors, json_file, jsonl, write
from .sector import LEGACY, STATES, input_path
from .scheme_cards import FIELDS as CARD_FIELDS, card_counts

LANGS = ("en", "hi", "hinglish", "or")


def discovered_catalog(sources, seeds, chunks):
    """An official scheme page can supply a provisional catalog entry."""
    with_passages = {chunk["source_id"] for chunk in chunks}
    catalog = {}
    for sid, source in sources.items():
        if sid not in with_passages or not seeds[sid].get("discovered_scheme"):
            continue
        for key in source["scheme_ids"]:
            if key in catalog:
                catalog[key]["sources"].append(sid)
            else:
                title = source["title"]
                hints = seeds[sid]
                catalog[key] = {"name": [title, None, None], "sources": [sid], "status": "unverified",
                                "portal": source["url"],
                                **{k: hints[k] for k in ("audience", "life_events", "minor_likely") if k in hints}}
    return catalog


def write_exports(schemes, chunks, terms):
    by_domain = {row["id"]: {"schemes": [], "chunks": [], **{lang: [] for lang in LANGS}} for row in sectors()}
    counts = Counter()
    index_records = {}
    for scheme in schemes:
        domain, state, jurisdiction = (scheme[k] for k in ("domain", "state", "jurisdiction"))
        by_domain[domain]["schemes"].append(scheme)
        counts[(domain, state, jurisdiction)] += 1
        index_records[scheme["scheme_id"]] = {k: scheme[k] for k in (
            "domain", "state", "jurisdiction", "audience", "minor_likely", "states_applicable")}
    for chunk in chunks:
        by_domain[chunk["domain"]]["chunks"].append(chunk)
    for term in terms:
        domain = by_domain[term["domain"]]
        for lang in LANGS:
            lane = term[lang]
            domain[lang].extend(word for word in (lane.get("canonical"), *lane.get("spoken", []), *lane.get("variants", [])) if word)
    trigger_map = {}
    for domain, data in by_domain.items():
        jsonl(f"catalog/{domain}/schemes.jsonl", data["schemes"])
        jsonl(f"processed/{domain}/chunks.jsonl", data["chunks"])
        overrides = input_path(domain, "triggers.json")
        preferred = read_json(overrides, {})
        trigger_map[domain] = {
            lang: list(dict.fromkeys([*preferred.get(lang, []), *data[lang]])) for lang in LANGS
        }
        trigger_map[domain]["review"] = {"or": "native_speaker_needed"}
    json_file("catalog/index.json", {
        "counts": [{"domain": d, "state": s, "jurisdiction": j, "count": n}
                   for (d, s, j), n in sorted(counts.items())],
        "schemes": index_records,
    })
    json_file("glossary/sector_triggers.json", trigger_map)


def legacy_comparison(sources, schemes, chunks, terms):
    baseline = RAW / "tooling" / "expansion-baseline"
    if not baseline.is_dir():
        baseline = BUILD / "expansion-baseline"
    if not baseline.is_dir():
        return ["The legacy comparison snapshot is local to the development workspace."]
    output = ["| Output | Stable IDs before | After | Removed | Added | Legacy value changes |",
              "| --- | ---: | ---: | ---: | ---: | ---: |"]
    for fname, key, rows in (
        ("sources.jsonl", "source_id", sources.values()), ("schemes.jsonl", "scheme_id", schemes),
        ("chunks.jsonl", "chunk_id", chunks), ("terms.jsonl", "term_id", terms),
    ):
        before = {row[key]: row for row in read_jsonl(baseline / fname)}
        after = {row[key]: row for row in rows if row["domain"] in LEGACY}
        changes = sum(any(after[id_].get(field) != value for field, value in old.items()
                          if field not in {"jurisdiction", "state", "district"})
                      for id_, old in before.items() if id_ in after)
        output.append(f"| {fname} | {len(before)} | {len(after)} | {len(before.keys() - after.keys())} | "
                      f"{len(after.keys() - before.keys())} | {changes} |")
    output += ["", "Jurisdiction values are normalized to central or state. The state code preserves the regional distinction."]
    return output


def report(sources, seeds, chunks, schemes, terms, questions, missing, retrieval):
    registered = sectors()
    lines = ["# Welfare corpus expansion", "", "Only cleared excerpts are retained for new sources. Each receipt records the URL, publisher and SHA-256 of the original response.", "",
             "## Existing corpus comparison", "", *legacy_comparison(sources, schemes, chunks, terms), "",
             "## Sector coverage", "",
             "| Sector | Candidate sources | Retained | Failed | Schemes | Passages | Languages | Draft language review |",
             "| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |"]
    sizes = ["# Corpus size", "", "Embedding tokens are rough estimates from text length, at four characters per token. Original response bytes and retained excerpt bytes measure different things.", "",
             "| Sector | Official response bytes | Retained originals and excerpts | Passages | Estimated tokens |",
             "| --- | ---: | ---: | ---: | ---: |"]
    c_by_domain = defaultdict(list)
    s_by_domain = defaultdict(list)
    for chunk in chunks:
        c_by_domain[chunk["domain"]].append(chunk)
    for source in sources.values():
        s_by_domain[source["domain"]].append(source)
    missing_source = {}
    for seed, reason in missing:
        # Page-level errors are counted separately from failed source intake.
        if seed["id"] not in sources:
            missing_source[(seed.get("domain", "disability"), seed["id"])] = (seed, reason)
    for entry in registered:
        d = entry["id"]
        ds = s_by_domain[d]
        cs = c_by_domain[d]
        catalogs = [s for s in schemes if s["domain"] == d]
        failed = sum(domain == d for domain, _ in missing_source)
        coverage = ", ".join(f"{l} {n:,}" for l, n in sorted(Counter(c["lang"] for c in cs).items())) or "—"
        drafts = sum(c.get("draft") and c["lang"] in {"hi", "or"} for c in cs if c.get("draft"))
        lines.append(f"| {d} | {len(ds) + failed} | {len(ds)} | {failed} | {len(catalogs)} | {len(cs)} | {coverage} | {drafts} localized explainers |")
        kept = 0
        for source in ds:
            snapshot = RAW.parent.parent / source["local_path"] if source["local_path"] else RAW / "evidence" / (source["source_id"] + ".json")
            if snapshot.is_file():
                kept += snapshot.stat().st_size
        sizes.append(f"| {d} | {sum(s['bytes'] for s in ds):,} | {kept:,} | {len(cs):,} | {sum(ceil(len(c['text'])/4) for c in cs):,} |")
    lines += ["", "## State and union territory coverage", "",
              "| Region | Official sources | Schemes | Wave 1 schemes | Passages |", "| --- | ---: | ---: | ---: | ---: |"]
    wave1 = {"social_welfare", "health", "food_security", "housing", "labour", "banking_insurance"}
    for code, name in (("IN", "Central"), *(("IN-" + code, name) for code, name in STATES.items())):
        state_schemes = [s for s in schemes if s["state"] == code]
        lines.append(f"| {name} ({code}) | {sum(s['state']==code for s in sources.values())} | {len(state_schemes)} | "
                     f"{sum(s['domain'] in wave1 for s in state_schemes)} | {sum(c['state']==code for c in chunks)} |")
    lines += ["", "Wave 1 targets are 25 central schemes and 10 per launch and priority state. The table counts jurisdiction-specific schemes with retained evidence. A state with a directory alone can have zero scheme passages.",
              "", "## Retrieval checks", "", "Counts include all questions declared in scope. A missing expected source counts as a miss.",
              "", "| Sector | English | Hindi | Hinglish | Odia |", "| --- | ---: | ---: | ---: | ---: |"]
    for entry in registered:
        d = entry["id"]
        values = [f"{retrieval.get((d, l), (0,0))[0]}/{retrieval.get((d,l),(0,0))[1]}" for l in LANGS]
        lines.append(f"| {d} | {' | '.join(values)} |")
    lines += ["", "## Gaps and review", "", "- The intake gap list records source URL, outcome and extraction or access reason. [Full source gap list](missing.md)",
              "- Draft Hindi and Odia explainers require review against the cited page. Odia glossary and trigger entries require native-speaker review.",
              "- An unverified catalog status indicates that current availability has yet to be confirmed. Null summaries, offices, documents and eligibility rules identify where publishable evidence or localization is incomplete.",
              "- District directories and publisher indexes establish scope for discovery. District publications can describe central schemes or local implementation details. Check the original jurisdiction and date before treating them as state eligibility rules.",
              "", "## Scheme card fields", "",
              "| Sector | Schemes | " + " | ".join(CARD_FIELDS) + " |",
              "| --- | ---: | " + " | ".join(["---:"] * len(CARD_FIELDS)) + " |"]
    for domain, (total, counts) in card_counts(schemes).items():
        lines.append(f"| {domain} | {total} | " + " | ".join(f"{counts[field] / total:.0%}" for field in CARD_FIELDS) + " |")
    reasons = {
        "eligibility": "An applicable eligibility clause still needs a pinned source quote.",
        "documents": "An official applicant checklist still needs a pinned quote.",
        "where_to_apply": "The public application channel still needs a pinned quote.",
        "portal": "A scheme home or application URL still needs verification.",
        "helpline": "A number explicitly published for this scheme still needs verification.",
        "department": "The responsible department still needs a source citation.",
        "benefit_summary": "A short multilingual summary still needs a source citation.",
    }
    for scheme in schemes:
        if scheme["domain"] in LEGACY:
            continue
        missing_fields = [field for field in CARD_FIELDS if not scheme[field]]
        if missing_fields:
            lines.append("")
            lines.append(f"- `{scheme['scheme_id']}` · " + " ".join(reasons[field] for field in missing_fields))
    lines += [
              "", "## Needs app/platform change", "",
              "- Wire domain, state, district and scheme filters into retrieval using the local catalog index and shards.",
              "- Import audience, minor_likely, life events, applicable states and language availability into the serving schemas. Route child and scholarship journeys as required by the application safeguards.",
              "- Extend the existing typed cloud import schemas for state routing and draft review flags. Confirm the platform can preserve excerpt receipts and activate stores for registered sectors.",
              "- The existing Node gate excludes non-English OCR and the application owns domain routing. Review repaired passages before enabling them in serving.",
              "- Expanded scheme cards can carry document objects and prose-only eligibility evidence. Legacy document IDs and structured rule records remain available with their current types.",
              "- Cloud publication is a separate handoff."]
    write("reports/expansion.md", "\n".join(lines) + "\n")
    write("reports/size.md", "\n".join(sizes) + "\n")
