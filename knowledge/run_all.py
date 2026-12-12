from __future__ import annotations

import argparse
from concurrent.futures import ProcessPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile

from pipeline import agriculture, catalog, expansion, glossary, media, report, retrieval_names, validate
from pipeline.repair import repair_pages
from pipeline.quality import OCR_REPAIRS, usable
from pipeline.repair_report import report as report_repairs
from pipeline.chunk import NUMERIC_CLAIM, DuplicateCheck, build_chunks
from pipeline.clean import AADHAAR, PHONE, clean_text, language, remove_contacts
from pipeline.common import BUILD, MB, RAW, ROOT, cite, json_file, jsonl, load_yaml, read_jsonl, sector_ids, sha, write
from pipeline.eval_set import questions
from pipeline.extract import ExtractionError, extract
from pipeline.fetch import Fetcher, collect
from pipeline.retrieval_eval import report_retrieval
from pipeline.sector import LEGACY, apply_routing, routing, sector_data, slug

os.environ.setdefault("OMP_THREAD_LIMIT", "1")


def unpack(entry):
    seed, meta, body, is_pdf, error = entry
    if error:
        return None, None, error
    try:
        if meta.get("excerpt_format"):
            excerpt = json.loads(body)["pages"]
            if seed.get("domain", "disability") not in LEGACY:
                return excerpt, meta["excerpt_format"], None
            return repair_pages(seed, meta, None, excerpt, "excerpt"), meta["excerpt_format"], None
        pages, fmt = extract(seed, meta, body, is_pdf)
        if seed.get("only_matching_blocks"):
            matcher = re.compile(seed["only_matching_blocks"], re.I)
            pages = [
                {**page, "blocks": [block for block in page["blocks"] if matcher.search(clean_text(block["text"]))]}
                for page in pages
            ]
            pages = [page for page in pages if page["blocks"]]
            if not pages:
                return None, None, "specific disability provision not located in official page text"
        return repair_pages(seed, meta, body, pages, fmt), fmt, None
    except (ExtractionError, ValueError, RuntimeError, OSError) as exc:
        return None, None, str(exc)


def canonical_order(entries):
    """Prefer priority, reviewed font decoding and source ID for identical welfare files.

    Keep the authored order of distinct sources and of legacy sectors because
    near-duplicate excerpt selection uses that order.
    """
    positions = {}
    for i, (seed, meta, _, _, error) in enumerate(entries):
        domain = seed.get("domain", "disability")
        if not error and domain not in LEGACY:
            key = (domain, routing(seed, meta["url"])["state"], meta["sha256"])
            positions.setdefault(key, []).append(i)
    ordered = list(entries)
    for indexes in positions.values():
        ranked = sorted(
            (entries[i] for i in indexes),
            key=lambda entry: (entry[0]["priority"], not entry[0].get("decode_kruti_dev_010"), entry[0]["id"]),
        )
        for i, entry in zip(indexes, ranked):
            ordered[i] = entry
    return ordered


def stable_sources(entries):
    sources, pages, seed_by_id, missing, aliases = {}, [], {}, [], []
    seen, manifest = {}, {}
    order = {domain: i for i, domain in enumerate(sector_ids())}
    entries = sorted(entries, key=lambda item: (order[item[0].get("domain", "disability")], item[0]["priority"]))
    entries = canonical_order(entries)
    with ProcessPoolExecutor(max_workers=4) as workers:
        unpacked = workers.map(unpack, entries, chunksize=1)
        for entry, result in zip(entries, unpacked):
            seed, meta, body, _, _ = entry
            fragments, fmt, error = result
            if error:
                missing.append((seed, error))
                continue
            sid = seed["id"]
            digest = meta["sha256"]
            domain = seed.get("domain", "disability")
            region = routing(seed, meta["url"])
            version = (domain, None if domain in LEGACY else region["state"], digest)
            if version in seen:
                aliases.append((sid, seen[version], meta["url"]))
                retained = sources[seen[version]]
                retained["scheme_ids"] = sorted(set(retained["scheme_ids"]) | set(seed["schemes"]))
                if retained["local_path"]:
                    manifest[seed["url"]] = {
                        "fetch": meta, "path": retained["local_path"].removeprefix("knowledge/raw/"),
                    }
                continue
            path = None
            if domain not in LEGACY and meta.get("excerpt_format"):
                pass  # The intake worker wrote the cleared snapshot with fetch validators.
            elif fmt in {"pdf_excerpt", "directory"}:
                snapshot_meta = {key: value for key, value in meta.items() if key != "excerpt_format"}
                clean_fragments = [
                    {**page, "blocks": [{**block, "text": remove_contacts(block["text"])} for block in page["blocks"]]}
                    for page in fragments
                ]
                json_file(f"raw/evidence/{sid}.json", {
                    "fetch": snapshot_meta, "pages": clean_fragments,
                    "page_allowlist": seed.get("page_allowlist"), "format": fmt,
                })
            else:
                dest = RAW / "originals" / f"{sid}.{fmt}"
                dest.parent.mkdir(exist_ok=True, parents=True)
                if not dest.exists() or sha(dest.read_bytes()) != digest:
                    dest.write_bytes(body)
                path = dest.relative_to(ROOT.parent).as_posix()
                manifest[seed["url"]] = {"fetch": meta, "path": dest.relative_to(RAW).as_posix()}
            seen[version] = sid
            evidence = "\n".join(clean_text(b["text"]) for p in fragments for b in p["blocks"])
            latest = seed.get("effective_date")
            source = {
                "source_id": sid, "url": meta["url"], "title": seed["title"], "publisher": seed["publisher"],
                **region, "doc_type": seed["doc_type"],
                "priority": seed["priority"], "scheme_ids": list(seed["schemes"]),
                "categories": seed["categories"],
                "language": language(evidence, seed["language"]), "trust": "official",
                "issue_date": seed.get("issue_date"),
                "effective_date": latest, "superseded_by": seed.get("superseded_by"),
                "fetched_at": meta["fetched_at"], "sha256": digest, "bytes": meta["bytes"],
                "district_office": seed.get("district_office"),
                "domain": seed.get("domain", "disability"),
                **{k: seed[k] for k in ("alternate_of", "local_example") if k in seed},
                **{k: meta[k] for k in ("fetched_via", "robots_note") if k in meta},
                **({"excluded_pages": meta["excluded_pages"]} if meta.get("excluded_pages") else {}),
                "pages": len(fragments), "ocr": any(p["ocr"] for p in fragments),
                "local_path": path, "format": fmt,
                "license_note": seed.get("license_note", "Public government document; publisher attribution retained"),
                "policy_state": seed.get("policy_state", "dated_source"),
            }
            sources[sid] = source
            seed_by_id[sid] = seed
            for page in fragments:
                page.update(cite(source, page), domain=source["domain"])
                page["page_id"] = f'{sid}_p{page["page"]:04d}'
                page["title"] = remove_contacts(page["title"])
                page["evidence"] = remove_contacts(clean_text("\n".join(b["text"] for b in page["blocks"])))
                page["display"] = "\n".join(remove_contacts(clean_text(b["text"])) for b in page["blocks"] if b["kind"] != "margin")
                page["links"] = [
                    link for link in page["links"]
                    if not (AADHAAR.search(link["text"]) or PHONE.search(link["text"]))
                ]
                pages.append(page)
                if page.get("warning"):
                    missing.append((seed, f'page {page["page"]}: {page["warning"]}'))
            print(f'{sid}: {len(fragments)} pages or sections, {len(body) / MB:.2f} MB', flush=True)
    for source in sources.values():
        if source["superseded_by"] and source["superseded_by"] not in sources:
            source["superseded_by"] = None
            if source["source_id"] in {"src_udid_assessment_2024_mirror", "src_udid_assessment_2024_depwd"}:
                source["superseded_by_url"] = "https://egazette.gov.in/WriteReadData/2026/278066.pdf"
    json_file("raw/fetch_manifest.json", manifest)
    return sources, pages, seed_by_id, missing, aliases


def restore_unchanged_ids(chunks, old):
    def key(row):
        return row["source_id"], row["lang"], row["level"], row["text"]

    known = {key(row): row["chunk_id"] for row in old}
    replaced = {}
    for row in chunks:
        prior = known.get(key(row))
        if prior and prior != row["chunk_id"]:
            replaced[row["chunk_id"]] = prior
            row["chunk_id"] = prior
    for row in chunks:
        if row.get("derived_from") in replaced:
            row["derived_from"] = replaced[row["derived_from"]]


def explain(chunks, duplicates):
    by_source = {}
    for chunk in chunks:
        by_source.setdefault(chunk["source_id"], []).append(chunk)
    outputs = []
    for group in (group for domain in sector_ids() for group in sector_data(domain, "explainers.yaml")):
        parent = next((
            ch for sid in group["sources"] for ch in by_source.get(sid, [])
            if re.search(group["evidence"], ch["text"], re.I | re.S)
            and ("scheme" not in group or group["scheme"] in ch["scheme_ids"])
        ), None)
        if parent is None:
            continue
        for lang, text in zip(("en", "hi", "or"), group["text"]):
            domain = parent["domain"]
            checker = duplicates["disability" if domain in LEGACY else domain]
            if text and len(text.split()) <= 80 and checker.accept(text):
                outputs.append({
                    **{k: v for k, v in parent.items() if k != "length_exception"},
                    "chunk_id": "ch_" + sha((parent["chunk_id"] + text).encode())[:18],
                    "text": text, "facts": [], "level": "L1",
                    "lang": lang, "machine_translated": lang != "en",
                    "derived_from": parent["chunk_id"], "reviewed": False,
                    "scheme_ids": [group["scheme"]] if group.get("scheme") else parent["scheme_ids"],
                    **({"draft": True, "review": group.get("review", {})} if group.get("draft") else {}),
                })
    return outputs


def small_definitions(terms, sources, pages, duplicates):
    page_by_url = {p["url"]: p for p in pages}
    for term in terms:
        simple = term["en"].get("simple")
        if not simple or not duplicates.accept(simple):
            continue
        source = sources[term["source_id"]]
        page = page_by_url.get(term["url"]) or next(p for p in pages if p["source_id"] == source["source_id"])
        yield {
            **cite(source, page),
            "chunk_id": "ch_" + sha((term["term_id"] + simple).encode())[:18],
            "page_id": page["page_id"], "page_start": page["page"], "page_end": page["page"],
            "title": term["concept"], "section_path": [source["title"], page["title"]],
            "lang": "en", "text": simple, "level": "L0", "category": [term["category"]],
            "process_stage": [], "scheme_ids": source["scheme_ids"], "disability_types": ["any"],
            "jurisdiction": source["jurisdiction"], "facts": [], "effective_date": source["effective_date"],
            "policy_state": source["policy_state"], "trust": "official", "machine_translated": False,
            "reviewed": False, "ocr": page["ocr"], "term_id": term["term_id"],
        }


def cache_files(sources, media_records, aliases):
    paths = {RAW / name: None for name in ("fetch_manifest.json", "fetch_errors.json", "excluded.json")}
    for sid, source in sources.items():
        if source["local_path"]:
            paths[ROOT.parent / source["local_path"]] = sid
        elif source["format"] in {"pdf_excerpt", "directory", "html_excerpt"}:
            paths[RAW / "evidence" / f"{sid}.json"] = sid
    for sid, _, _ in aliases:
        paths[RAW / "evidence" / f"{sid}.json"] = sid
    paths.update((path, None) for path in (RAW / "tooling").rglob("*") if path.is_file())
    for item in media_records:
        if item["local_path"]:
            paths[ROOT.parent / item["local_path"]] = item["source_id"]
            paths[RAW / "media" / "cache.json"] = None
    return {path: paths[path] for path in sorted(paths) if path.is_file()}


def write_cache_manifest(paths):
    rows = []
    for path, source_id in paths.items():
        with path.open("rb") as stream:
            digest = hashlib.file_digest(stream, "sha256").hexdigest()
        rows.append({"path": path.relative_to(RAW).as_posix(), "sha256": digest,
                     "bytes": path.stat().st_size, "source_id": source_id})
    jsonl("raw/MANIFEST.jsonl", rows)


def package_files(sources, media_records, aliases=()):
    paths = [ROOT / "index.html", ROOT / "run_all.py", ROOT / "sources.jsonl", ROOT / "manual_inbox" / "README.md", ROOT / "manual_inbox" / ".gitignore"]
    for directory in ("pipeline", "tests", "processed", "glossary", "catalog", "eval", "reports"):
        paths.extend(p for p in (ROOT / directory).rglob("*") if p.is_file() and not p.suffix in {".pyc", ".tmp"})
    paths.extend(ROOT / "viewer" / f"{sid}.html" for sid in sources)
    paths.extend(cache_files(sources, media_records, aliases))
    paths.append(RAW / "MANIFEST.jsonl")
    return sorted(set(p for p in paths if p.is_file()))


def archive(paths, complete):
    package_name = "sahayak-setu-welfare-expansion" if len(sector_ids()) > 2 else "sahayak-setu-multisector"
    target = ROOT / "out" / (package_name + (".zip" if complete else "-preview.zip"))
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = target.with_suffix(".tmp")
    with ZipFile(tmp, "w", compression=ZIP_DEFLATED, compresslevel=5) as bundle:
        for path in paths:
            bundle.write(path, path.relative_to(ROOT.parent).as_posix())
    tmp.replace(target)
    return target


def run(args):
    if args.setup_ocr and not args.offline:
        from pipeline.ocr_setup import setup
        setup()
    fetcher = Fetcher(refresh=args.refresh, offline=args.offline, recover=args.recover_missing)
    if args.sectors and not args.offline:
        collect(fetcher, expand=True, only=args.sectors)
        fetcher = Fetcher(offline=True)
    sources, pages, seed_by_id, missing, aliases = stable_sources(collect(fetcher, expand=True))
    disability_sources = {sid: src for sid, src in sources.items() if src["domain"] == "disability"}
    disability_pages = [p for p in pages if p["domain"] == "disability"]
    disabilities = glossary.taxonomy(disability_sources, disability_pages)
    duplicate_by_domain = {domain: DuplicateCheck() for domain in sector_ids()}
    duplicates = duplicate_by_domain["disability"]
    chunks = []
    page_by_id = {p["page_id"]: p for p in pages}
    pages_by_source = {}
    for page in pages:
        pages_by_source.setdefault(page["source_id"], []).append(page)
    for sid, source in sources.items():
        seed = {**seed_by_id[sid], "schemes": source["scheme_ids"]}
        chunks.extend(build_chunks(seed, source, pages_by_source.get(sid, []), disabilities, duplicate_by_domain[source["domain"]]))
    chunks = [row for row in chunks if usable({**row, "extraction_method": page_by_id[row["page_id"]]["extraction_method"]})]
    # Build the authored view before adding glossary short definitions.
    terms = glossary.cards(disability_sources, disability_pages, disabilities)
    for domain in sector_ids():
        if domain != "disability":
            terms.extend(glossary.sector_cards(domain, sources, pages))
    baseline = RAW / "tooling" / "repair-baseline" / "chunks.jsonl"
    if not baseline.is_file():
        baseline = BUILD / "repair-baseline" / "chunks.jsonl"
    previous = ROOT / "processed" / "chunks.jsonl"
    prior = read_jsonl(previous) if previous.exists() else []
    if baseline.exists():
        prior.extend(read_jsonl(baseline))
    restore_unchanged_ids(chunks, prior)
    chunks.extend(explain(chunks, duplicate_by_domain))
    chunks.extend(small_definitions(terms, sources, pages, duplicates))
    for chunk in chunks:
        chunk.setdefault("domain", sources[chunk["source_id"]]["domain"])
    chunks = [
        row for row in chunks
        if usable({**row, "extraction_method": page_by_id[row["page_id"]]["extraction_method"]})
        and not (page_by_id[row["page_id"]]["extraction_method"] in OCR_REPAIRS and NUMERIC_CLAIM.search(row["text"]))
    ]
    restore_unchanged_ids(chunks, prior)
    for term in terms:
        term.setdefault("domain", sources[term["source_id"]]["domain"])
    discovered = expansion.discovered_catalog(sources, seed_by_id, chunks)
    schemes, documents, offices, conflicts, warnings = catalog.build_catalog(sources, pages, chunks, terms, discovered)
    first_page = {p["source_id"]: p for p in reversed(pages)}
    for sid, seed in seed_by_id.items():
        if not seed.get("office_type"):
            continue
        source = sources[sid]
        offices.append({"office_id": "office_" + slug(sid), "type": seed["office_type"], "name": source["title"],
                        "state": source["state"], "district": source["district"], "address": None, "phone": None,
                        "office_url": source["url"], **cite(source, first_page[sid])})
    scheme_ids = {row["scheme_id"] for row in schemes}
    for chunk in chunks:
        chunk["scheme_ids"] = [sid for sid in chunk["scheme_ids"] if sid in scheme_ids]
    retrieval_names.add_labels(chunks, schemes)
    for item in [*documents, *offices]:
        item["domain"] = sources[item["source_id"]]["domain"]
    apply_routing(sources, pages, schemes, chunks, offices)
    eval_questions = [item for domain in sector_ids() for item in questions(scheme_ids, sources, domain)]
    links, seen = [], set()
    for page in pages:
        for link in page["links"]:
            key = (page["source_id"], link["url"], link["text"])
            if key not in seen:
                seen.add(key)
                links.append({
                    **cite(sources[page["source_id"]], page), "page_id": page["page_id"], "domain": page["domain"],
                    "target_url": link["url"], "label": link["text"], "kind": link["kind"],
                })
    media_rows, _ = media.collect_media(sources, pages, fetcher)
    for item in media_rows:
        item["domain"] = sources[item["source_id"]]["domain"]
    jsonl("sources.jsonl", sources.values())
    jsonl("processed/chunks.jsonl", chunks)
    jsonl("processed/pages.jsonl", ({k: v for k, v in page.items() if k not in {"blocks", "links", "media", "display"}} for page in pages))
    jsonl("processed/links.jsonl", links)
    jsonl("processed/media.jsonl", media_rows)
    jsonl("glossary/terms.jsonl", terms)
    json_file("glossary/disability_types.json", [{k: v for k, v in d.items() if k != "pattern"} for d in disabilities])
    json_file("glossary/odia_speech.json", glossary.speech(sources))
    jsonl("catalog/schemes.jsonl", schemes)
    jsonl("catalog/documents.jsonl", documents)
    jsonl("catalog/offices.jsonl", offices)
    jsonl("eval/questions.jsonl", (
        {k: v for k, v in q.items() if k != "intent" or q["domain"] not in LEGACY} for q in eval_questions
    ))
    jsonl("reports/conflicts.jsonl", conflicts)
    jsonl("reports/duplicates.jsonl", (
        row for checker in duplicate_by_domain.values() for row in checker.removed
    ))
    expansion.write_exports(schemes, chunks, terms)
    report_repairs(sources, pages, chunks)
    agriculture.report(schemes, sources, pages, chunks, terms, eval_questions, missing, conflicts)
    retrieval = report_retrieval(chunks, terms, eval_questions, schemes)
    expansion.report(sources, seed_by_id, chunks, schemes, terms, eval_questions, missing, retrieval)
    report.viewer(sources, pages, media_rows, schemes)
    report.write_reports(sources, pages, chunks, terms, schemes, offices, links, media_rows, missing, conflicts, warnings, aliases)
    checks = validate.validate(sources, pages, chunks, terms, schemes, documents, offices, disabilities, eval_questions, conflicts, links, media_rows, retrieval)
    write("reports/validation.md", "")
    write_cache_manifest(cache_files(sources, media_rows, aliases))
    size = sum(p.stat().st_size for p in package_files(sources, media_rows, aliases))
    complete = validate.save(checks, size)
    paths = package_files(sources, media_rows, aliases)
    payload = sum(p.stat().st_size for p in paths)
    if args.archive:
        print(archive(paths, complete), flush=True)
    print(f"{len(sources)} sources, {len(chunks)} chunks, {payload / MB:.2f} MB unpacked. "
          f"Validation: {'complete' if complete else 'coverage gaps remain'}.", flush=True)
    return 0 if complete or args.allow_partial else 2


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build the Sahayak Setu knowledge base.")
    network = parser.add_mutually_exclusive_group()
    network.add_argument("--offline", action="store_true", help="Only use existing snapshots")
    network.add_argument("--refresh", action="store_true", help="Revalidate network snapshots using HTTP validators")
    parser.add_argument("--setup-ocr", action="store_true", help="Install the pinned OCR models into the corpus cache")
    parser.add_argument("--recover-missing", action="store_true", help="Retry missing public originals with OS trust fallback")
    parser.add_argument("--archive", action="store_true", help="Write a portable ZIP to knowledge/out")
    parser.add_argument("--allow-partial", action="store_true", help="Return success while reporting coverage gaps")
    parser.add_argument("--sectors", type=lambda value: set(value.split(",")), help="Refresh selected sectors, then rebuild combined files from the cache")
    args = parser.parse_args()
    if args.sectors and args.sectors - set(sector_ids()):
        parser.error("Unknown sectors: " + ", ".join(sorted(args.sectors - set(sector_ids()))))
    raise SystemExit(run(args))
