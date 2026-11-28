from collections import Counter
import re

from .catalog import find_quote
from .common import INPUT, cite, json_file, load_yaml, write
from .glossary import term_record


def terms(sources, pages):
    groups = {}
    for page in pages:
        source = sources[page["source_id"]]
        if source["domain"] != "agriculture" or page.get("unusable_reason"):
            continue
        for category in source["categories"]:
            groups.setdefault(category, []).append((page, source, page["evidence"].casefold()))
        groups.setdefault("any", []).append((page, source, page["evidence"].casefold()))
    result = {}
    for list_path in sorted(INPUT.glob("farm_terms*.psv")):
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
                    row = term_record(("ag_" + identifier, kind, category, en, hi, spoken, or_, aliases), source, page)
                    row["domain"] = "agriculture"
                    result[identifier] = row
                    break
    for key, spec in load_yaml("agriculture_catalog.yaml")["schemes"].items():
        source = next((sources[s] for s in spec["sources"] if s in sources), None)
        if source and key not in result:
            en, hi, or_ = spec["name"]
            row = term_record(("ag_" + key, "scheme", source["categories"][0], en, hi,
                               spec.get("spoken", en), or_, spec.get("aliases", "")), source)
            row["domain"] = "agriculture"
            result[key] = row
    return list(result.values())


def land_units(sources, pages):
    by_source = {}
    for page in pages:
        by_source.setdefault(page["source_id"], []).append(page)
    output = []
    definitions = load_yaml("land_units.yaml")
    for unit, aliases in definitions["units"].items():
        entries = []
        for label, region, value, ids, evidence in definitions["conversions"].get(unit, []):
            match = find_quote(ids, evidence, by_source, sources)
            if match:
                entries.append({"region": region, "hectares_per_unit": value, "interpretation": label, **match})
        output.append({
            "unit": unit, "aliases": aliases, "verified_conversions": entries,
            "local_unit_warning": "Check the applicable state and district before converting."
            if unit in {"bigha", "biswa", "katha", "guntha", "kanal", "marla"} else None,
        })
    json_file("glossary/land_units.json", {"domain": "agriculture", "units": output})
    return output


def report(schemes, sources, pages, chunks, terms, questions, missing, conflicts):
    land = land_units(sources, pages)
    farm_chunks = [ch for ch in chunks if ch["domain"] == "agriculture"]
    farm_sources = [s for s in sources.values() if s["domain"] == "agriculture"]
    farm_terms = [t for t in terms if t["domain"] == "agriculture"]
    qs = [q for q in questions if q["domain"] == "agriculture"]
    lines = ["# Agriculture knowledge base", "",
             f"{len(farm_sources)} sources, {len(farm_chunks)} usable chunks, {len(farm_terms)} glossary terms and {len(qs)} evaluation questions.",
             "", "| Language | Chunks |", "| --- | ---: |"]
    lines.extend(f"| {lang} | {count} |" for lang, count in sorted(Counter(ch["lang"] for ch in farm_chunks).items()))
    lines += ["", "## Scheme coverage", "", "| Scheme | Status | Usable chunks | Hindi | Odia | Sources |",
              "| --- | --- | ---: | ---: | ---: | ---: |"]
    for scheme in (s for s in schemes if s["domain"] == "agriculture"):
        key = scheme["scheme_id"]
        covers = [ch for ch in farm_chunks if key in ch["scheme_ids"]]
        lines.append(f"| {key} | {scheme['status']} | {len(covers)} | {sum(c['lang']=='hi' for c in covers)} | "
                     f"{sum(c['lang']=='or' for c in covers)} | {len({c['source_id'] for c in covers})} |")
    lines += ["", "## Eligibility evidence", "", "| Scheme | Field | Operator | Value | Exact quote and source |",
              "| --- | --- | --- | --- | --- |"]
    for scheme in (s for s in schemes if s["domain"] == "agriculture"):
        for r in scheme["eligibility_evidence"]:
            excerpt = r["quote"].replace("|", r"\|")
            lines.append(f"| {scheme['scheme_id']} | {r['field']} | {r['op']} | {r['value']} | {excerpt} [{r['source_id']}]({r['url']}) |")
    lines += ["", "## Land units", "", "| Unit | Verified hectares per unit | Source |", "| --- | --- | --- |"]
    for row in land:
        if not row["verified_conversions"]:
            lines.append(f"| {row['unit']} | Unverified | Check the applicable land-record authority |")
        for rule in row["verified_conversions"]:
            lines.append(f"| {row['unit']} ({rule['region']}) | {rule['hectares_per_unit']} | [{rule['source_id']}]({rule['url']}) |")
    lines += ["", "## Odisha scheme status", ""]
    od_change = sources.get("src_ag_odcm_gazette") or sources.get("src_ag_odcm_notice_or")
    if od_change:
        lines.append(f"The Odisha Gazette or department notice records the KALIA to CM-KISAN name change. [{od_change['title']}]({od_change['url']})")
    else:
        lines.append("The official Gazette index for the KALIA to CM-KISAN name change still needs direct intake.")
    lines += ["", "## Cross-sector evidence", ""]
    cross = [ch for ch in chunks if ch["domain"] == "disability" and bool({"pm_kmy", "mh_disabled_farm_support"}.intersection(ch["scheme_ids"]))]
    if cross:
        lines.extend(f"- [{ch['title']}]({ch['url']}) · {ch['chunk_id']}" for ch in cross)
    else:
        lines.append("Cross-sector candidate under review: PM-KMY provisions for a subscriber who becomes permanently disabled.")
    lines += ["", "## Conflicts and open policy questions", ""]
    lines.extend(f"- {c['scheme_id']} · {c['field']} · {c['note']}" for c in conflicts if any(
        s in sources and sources[s]["domain"] == "agriculture" for s in c["source_ids"]))
    lines += ["- Check current seasonal district notifications before applying crop-insurance deadlines.",
              "- Keep campaign dates and older interest-subvention circulars as dated evidence."]
    extension = sources.get("src_ag_kusum_extension_2026")
    if extension:
        lines.append(f"- MNRE extended the completion schedule for qualifying existing PM-KUSUM projects. Fresh applications require confirmation from the state implementing agency. [{extension['title']}]({extension['url']})")
    fish_july = sources.get("src_ag_pmmsy_july_2026")
    fish_august = sources.get("src_ag_pmmsy_august_2026")
    if fish_july and fish_august:
        lines.append(f"- The July PMMSY reply dates the continuation of the existing form to September 2026. The August reply gives a 2026–27 programme period. Verify the application window and component locally. [July reply]({fish_july['url']}) [August reply]({fish_august['url']})")
    lines += ["", "## Priority missing originals", ""]
    farm_gaps = [(seed, err) for seed, err in missing if seed.get("domain") == "agriculture"]
    unique = {}
    for seed, err in farm_gaps:
        unique.setdefault(seed["url"], (seed, err))
    lines.extend(f"- [{s['title']}]({s['url']}) · {err}" for s, err in list(unique.values())[:15])
    write("reports/agriculture_summary.md", "\n".join(lines) + "\n")
