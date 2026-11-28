from collections import Counter
from html import escape

from .common import MB, ROOT, write

CSS = """
:root{font-family:system-ui,sans-serif;color:#1d2729;background:#f8faf9;line-height:1.55}
body{max-width:66rem;margin:0 auto;padding:2.2rem 1.3rem}h1,h2,h3{line-height:1.23}
h1{font-size:clamp(2rem,5vw,3rem);margin-bottom:.5rem}a{color:#005951;text-underline-offset:.17em}
nav{display:flex;flex-wrap:wrap;gap:1rem;margin:1.5rem 0}
section,details{background:white;border:1px solid #dbe5e2;border-radius:.65rem;margin:.8rem 0;padding:1rem}
summary{cursor:pointer;font-weight:620}li{margin:.4rem 0}small,.muted{color:#47615d}
input{font:inherit;padding:.55rem .7rem;border:1px solid #7b9993;border-radius:.4rem;width:min(92%,23rem)}
article{white-space:pre-wrap;margin-top:.75rem}img{max-width:min(100%,36rem);height:auto;border-radius:.45rem}
:focus-visible{outline:3px solid #bd5911;outline-offset:3px}
"""


def h(item):
    return escape(str(item), quote=True)


def a(url, title):
    return f'<a href="{h(url)}">{h(title)}</a>'


def shell(title, content):
    return f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{h(title)} · Sahayak Setu</title><style>{CSS}</style>
<main>{content}</main></html>\n"""


def viewer(sources, pages, media, schemes):
    source_pages, per_scheme, per_page_media = {}, {}, {}
    for page in pages:
        source_pages.setdefault(page["source_id"], []).append(page)
    for item in media:
        per_page_media.setdefault(item["page_id"], []).append(item)
    for source in sources.values():
        for scheme in source["scheme_ids"] or ["other"]:
            per_scheme.setdefault((source["domain"], scheme), []).append(source)
        local = source["local_path"]
        source_parts = []
        for page in source_pages.get(source["source_id"], []):
            ordinal = page["page"]
            locator = a(page["url"], "Official source")
            if local and source["format"] == "pdf":
                locator += " · " + a("../" + local.removeprefix("knowledge/") + f"#page={ordinal}", "Offline PDF page")
            link_items = [f'<li>{a(link["url"], link["text"])}</li>' for link in page["links"]]
            media_items = []
            for asset in per_page_media.get(page["page_id"], []):
                image_path = asset.get("local_path")
                markup = a(asset["asset_url"], asset["caption"])
                if image_path:
                    src = h("../" + image_path.removeprefix("knowledge/"))
                    markup += f'<br><img src="{src}" alt="{h(asset["caption"])}" loading="lazy">'
                media_items.append(f"<li>{markup}</li>")
            extra = f'<ul>{"".join(link_items + media_items)}</ul>' if link_items or media_items else ""
            source_parts.append(
                f'<details id="{h(page["page_id"])}"><summary>{h("Page" if source["format"] in {"pdf", "pdf_excerpt"} else "Section")} {ordinal} · '
                f'{h(page["title"])}</summary><p>{locator}</p>{extra}'
                f'<article>{h(page["display"] or "No searchable text on this page.")}</article></details>'
            )
        info = " · ".join(h(x) for x in (source["publisher"], source["jurisdiction"], source["issue_date"] or "Issue date unavailable",
                                         source["policy_state"].replace("_", " ")))
        body = f'<nav>{a("../index.html", "Back to sources")}</nav><h1>{h(source["title"])}</h1><p class="muted">{info}</p>'
        body += f'<p>{a(source["url"], "Official original")}</p>'
        if source.get("superseded_by_url"):
            body += f'<p>Later policy document: {a(source["superseded_by_url"], "Official superseding notification")}</p>'
        if source.get("superseded_by") in sources:
            newer = sources[source["superseded_by"]]
            body += f'<p>Later policy document: {a(newer["source_id"] + ".html", newer["title"])}</p>'
        body += "".join(source_parts)
        body += "<script>const p=document.getElementById(location.hash.slice(1)); if(p) p.open=true;</script>"
        write(f'viewer/{source["source_id"]}.html', shell(source["title"], body))
    body = """<h1>Sahayak Setu knowledge base</h1>
<p>Browse government disability benefits by scheme, source, and page or section.</p>
<label for="source-search">Find a scheme or source</label><br>
<input id="source-search" type="search" placeholder="For example, UDID or Banishree">
"""
    names = {s["scheme_id"]: s["name"]["en"] for s in schemes}
    body += '<nav><a href="#disability">Disability benefits</a><a href="#agriculture">Farmer schemes</a></nav>'
    current_domain = None
    for (domain, key), references in sorted(per_scheme.items(), key=lambda kv: (kv[0][0] != "disability", kv[0][1] == "other", names.get(kv[0][1], kv[0][1]))):
        if current_domain != domain:
            current_domain = domain
            heading = "Disability benefits" if domain == "disability" else "Farmer schemes"
            body += f'<h2 id="{h(domain)}">{heading}</h2>'
        title = ("Rights, grievance routes and other sources" if domain == "disability" else "Land records and other farm sources") if key == "other" else names.get(key, key.replace("_", " ").title())
        rows = "".join(
            f'<li>{a("viewer/" + source["source_id"] + ".html", source["title"])} '
            f'<small>· {h(source["language"])} · {source["pages"]} {"pages" if source["format"] in {"pdf", "pdf_excerpt"} else "sections"}</small></li>'
            for source in references
        )
        body += f"<section><h2>{h(title)}</h2><ul>{rows}</ul></section>"
    body += f'<nav>{a("reports/validation.md", "Validation")}{a("reports/missing.md", "Source gaps")}{a("reports/stats.md", "Corpus statistics")}</nav>'
    body += """
<script>
const input = document.getElementById('source-search');
input.addEventListener('input', () => {
  const query = input.value.trim().toLowerCase();
  for (const section of document.querySelectorAll('section')) {
    const all = section.querySelector('h2').textContent.toLowerCase().includes(query);
    const rows = [...section.querySelectorAll('li')];
    for (const row of rows) row.hidden = !all && !row.textContent.toLowerCase().includes(query);
    section.hidden = rows.every(row => row.hidden);
  }
});
</script>
"""
    write("index.html", shell("Offline source index", body))


def write_reports(sources, pages, chunks, terms, schemes, offices, links, media, missing, conflicts, warnings, duplicate_urls):
    raw = sum(s["bytes"] for s in sources.values() if s["local_path"])
    stats = [
        "# Corpus statistics", "",
        f"- Official sources retained: **{len(sources)}**",
        f"- Raw source payload: **{raw / MB:.2f} MB**",
        f"- RAG chunks: **{len(chunks):,}** · **{(ROOT / 'processed/chunks.jsonl').stat().st_size / MB:.2f} MB**",
        f"- Page/section records: **{len(pages):,}** · OCR: **{sum(p['ocr'] for p in pages):,}**",
        f"- Glossary concepts: **{len(terms):,}**",
        f"- Schemes: **{len(schemes)}** · Office entries: **{len(offices)}**",
        f"- Useful links: **{len(links):,}** · Media references: **{len(media):,}** · Local visual files: **{sum(bool(m.get('local_path')) for m in media)}**",
        f"- Open policy conflicts: **{len(conflicts)}**",
        f"- Byte-identical source aliases: **{len(duplicate_urls)}**",
        "",
    ]
    for name, counter in (
        ("Language", Counter(ch["lang"] for ch in chunks)),
        ("Level", Counter(ch["level"] for ch in chunks)),
        ("Scheme", Counter(s for ch in chunks for s in ch["scheme_ids"])),
        ("Category", Counter(c for ch in chunks for c in ch["category"])),
        ("Source priority", Counter(s["priority"] for s in sources.values())),
    ):
        stats.extend([f"## {name}", "", "| Value | Count |", "| --- | ---: |"] +
                     [f"| {key} | {value:,} |" for key, value in sorted(counter.items())] + [""])
    stats += ["## Fetched sources", ""] + [
        f'- [{s["title"]}]({s["url"]}) · {s["source_id"]} · {s["bytes"]:,} bytes · {s["fetched_at"]}'
        for s in sources.values()
    ]
    write("reports/stats.md", "\n".join(stats) + "\n")
    gaps = ["# Sources and evidence still to verify", "",
            "- Check the central pension implementing guidelines and effective date after the Cabinet decision.",
            "- Verify ADIP continuation beyond the period stated in the previous scheme order.",
            "- Verify current Odisha travel concession terms and any disability unemployment allowance.",
            "- Check effective dates and compare benefit schedules in the Odisha Madhu Babu Pension Rules, 2026.",
            "- Seek additional official Odia forms, district office records, and scheme help pages.",
            "", "## Intake and extraction", ""]
    gaps += [f'- {seed["title"]} · {seed["id"]} · {error} · [{seed["url"]}]({seed["url"]})' for seed, error in missing]
    gaps += ["", "## Official excerpts", ""] + [f'- {s["title"]} · selected page extracts from [{s["source_id"]}]({s["url"]})' for s in sources.values() if s["format"] == "pdf_excerpt"]
    gaps += ["", "## Quote and catalog coverage", ""] + ["- " + item for item in warnings]
    gaps += ["", "## Duplicate originals", ""] + [f"- {alias} uses {retained} · [{url}]({url})" for alias, retained, url in duplicate_urls]
    write("reports/missing.md", "\n".join(gaps) + "\n")
    inventory = ["# Draft language inventory", "", "Review the generated language before using it for benefit guidance.", "",
                 "## Retrieval chunks", ""]
    inventory += [f'- {ch["chunk_id"]} · {ch["lang"]} · [{ch["source_id"]}]({ch["url"]})' for ch in chunks if ch["machine_translated"]]
    inventory += ["", "## Glossary concepts", ""] + [
        f'- {t["term_id"]} · {", ".join(k for k, v in t["machine_translated"].items() if v)} · [{t["source_id"]}]({t["url"]})'
        for t in terms if any(t["machine_translated"].values())
    ]
    inventory += ["", "## Scheme catalog", ""] + [f'- {s["scheme_id"]} · Hindi and Odia draft labels' for s in schemes]
    inventory += ["", "The separate Odia speech file and all question paraphrases are draft language assets."]
    write("reports/translations.md", "\n".join(inventory) + "\n")
