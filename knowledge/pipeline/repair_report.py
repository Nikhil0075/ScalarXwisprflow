from collections import Counter, defaultdict

from .common import BUILD, P0, RAW, jsonl, read_jsonl, write
from .quality import distribution


def report(sources, pages, chunks):
    directory = RAW / "tooling" / "repair-baseline"
    if not directory.is_dir():
        directory = BUILD / "repair-baseline"
    old = read_jsonl(directory / "chunks.jsonl") if (directory / "chunks.jsonl").exists() else []
    new_by_id = {row["chunk_id"]: row for row in chunks}
    by_text = defaultdict(list)
    by_page = defaultdict(list)
    for row in chunks:
        by_text[(row["source_id"], row["text"])].append(row["chunk_id"])
        by_page[(row["source_id"], row["page_start"], row["lang"], row["level"])].append(row["chunk_id"])
    changes = []
    for row in old:
        if row["chunk_id"] in new_by_id:
            continue
        candidates = by_text.get((row["source_id"], row["text"])) or by_page.get(
            (row["source_id"], row["page_start"], row["lang"], row["level"])
        ) or []
        changes.append({
            "old_chunk_id": row["chunk_id"], "new_chunk_ids": candidates,
            "source_id": row["source_id"], "page_start": row["page_start"],
            "reason": "same text reanchored" if by_text.get((row["source_id"], row["text"]))
            else "page rechunked" if candidates else "excluded or no passing replacement",
        })
    jsonl("reports/repairs.jsonl", changes)
    before = distribution(old)
    after = distribution([r for r in chunks if r.get("domain", "disability") == "disability"])
    # The builder has already applied the gate with each page's extraction method.
    extended = Counter(r["lang"] for r in chunks if r.get("domain", "disability") == "disability")
    lines = ["# Indic extraction quality", "",
             "The current Node loader rejects all non-English OCR. The pipeline accepts 300 DPI repair OCR only after the text gate passes.",
             "Repaired OCR figures remain visible in the page transcription and are omitted from its retrieval excerpts.",
             "", "| Language | Before (Node) | After (Node) | After (pipeline) |",
             "| --- | ---: | ---: | ---: |"]
    for lang in ("en", "hi", "or"):
        lines.append(f"| {lang} | {before.get(lang, 0)} | {after.get(lang, 0)} | {extended[lang]} |")
    grouped = defaultdict(list)
    for page in pages:
        grouped[page["source_id"]].append(page)
    repaired = Counter(p["extraction_method"] for p in pages if p.get("garble_before") and not p.get("garble_score"))
    lines += ["", "## Successful page repairs", "", "| Method | Pages |", "| --- | ---: |"]
    lines.extend(f"| {method} | {count} |" for method, count in repaired.most_common())
    lines += ["", "## Core disability scheme language coverage", "",
              "| Scheme | Hindi | Odia | Official Odia evidence |", "| --- | ---: | ---: | --- |"]
    for scheme in sorted(P0):
        scheme_chunks = Counter(row["lang"] for row in chunks if scheme in row["scheme_ids"])
        odia_pages = sum(p.get("extraction_lang") == "or" and scheme in sources[p["source_id"]]["scheme_ids"] for p in pages)
        status = f"{odia_pages} source pages" if odia_pages else "No official Odia text located in this build"
        lines.append(f"| {scheme} | {scheme_chunks['hi']} | {scheme_chunks['or']} | {status} |")
    lines += ["", "## Sources", "", "| Source | Language | Pages | Usable pages before → after | Methods |",
              "| --- | --- | ---: | --- | --- |"]
    for sid, group in grouped.items():
        before_pass = sum(p.get("garble_before") == 0 for p in group)
        after_pass = sum(p.get("garble_score") == 0 for p in group)
        methods = Counter(p.get("extraction_method", p.get("format", "original")) for p in group)
        items = ", ".join(f"{method} ({count})" for method, count in methods.items())
        frac = f"{before_pass/len(group):.0%} → {after_pass/len(group):.0%}"
        lines.append(f"| [{sid}]({sources[sid]['url']}) | {sources[sid]['language']} | {len(group)} | {frac} | {items} |")
    lines += ["", "## Unusable page text", ""]
    lines.extend(f"- [{p['page_id']}]({p['url']}) · {p['unusable_reason']}" for p in pages if p.get("unusable_reason"))
    old_retrieval = directory / "retrieval.md"
    if old_retrieval.exists():
        lines += ["", "## Baseline retrieval before the repair", "",
                  "| Language | Source hit @5 | Answerable |", "| --- | ---: | ---: |"] + [
            line for line in old_retrieval.read_text(encoding="utf8").splitlines()
            if line.startswith(("| en |", "| hi |", "| hinglish |", "| or |"))
        ]
    write("reports/extraction_quality.md", "\n".join(lines) + "\n")
