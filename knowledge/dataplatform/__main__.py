"""Sahayak Setu data platform.

  python -m dataplatform setup                         # APIs, buckets, datasets, tables (safe to repeat)
  python -m dataplatform run --mode offline --trigger bootstrap   # first load from this machine's cache
  python -m dataplatform run --tiers P0                 # daily: re-check core sources on official sites
  python -m dataplatform run                            # weekly: re-check everything
  python -m dataplatform catalog                        # glossary + descriptions only
  python -m dataplatform status                         # rewrite the /data status file

A run:  lock → pull workspace → extraction pipeline (fetch changed sources, extract, chunk, catalog)
        → bronze (archive originals, fetch log) → silver (stage + history merge)
        → gold candidates → quality gates → promote → Vertex AI RAG publish → catalog → status → push workspace.
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import time
import traceback

from . import bronze, catalog, config, gold, publish, runs, setup, silver

PYTHON = sys.executable
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8")
    except AttributeError:
        pass


def _log(stage: str, detail: object = "") -> None:
    print(f"[{time.strftime('%H:%M:%S')}] {stage} {json.dumps(detail, ensure_ascii=False, default=str) if detail else ''}",
          flush=True)


def build(mode: str, tiers: str, sectors: str) -> dict:
    env = {**os.environ, "SAHAYAK_REFRESH_PRIORITIES": tiers if tiers != "all" else "",
           "SAHAYAK_REFRESH_SECTORS": sectors if sectors != "all" else "", "PYTHONIOENCODING": "utf-8"}
    args = [PYTHON, "run_all.py", "--offline" if mode == "offline" else "--refresh", "--allow-partial"]
    started = time.time()
    proc = subprocess.run(args, cwd=config.KNOWLEDGE, env=env, capture_output=True, text=True, encoding="utf-8")
    tail = (proc.stdout or "").strip().splitlines()[-1:] or [""]
    if proc.returncode not in (0, 2):
        raise RuntimeError(f"extraction pipeline failed ({proc.returncode}): {(proc.stderr or proc.stdout)[-1500:]}")
    return {"seconds": round(time.time() - started), "summary": tail[0][:300]}


def run(args) -> int:
    config.require_project()
    run_id = runs.new_run_id()
    counts: dict = {}
    stage = "start"
    checked = {"*"} if args.mode == "refresh" and args.tiers == "all" else (
        set(args.tiers.upper().split(",")) if args.mode == "refresh" else set())
    with bronze.Lock(run_id):
        runs.start(run_id, args.trigger, args.mode, args.tiers, args.sectors)
        _log("run", {"run_id": run_id, "mode": args.mode, "tiers": args.tiers, "trigger": args.trigger})
        try:
            stage = "workspace_pull"
            if not args.local_workspace:
                counts[stage] = bronze.pull()
                _log(stage, counts[stage])
            previous = silver.previous_versions()

            stage = "extract"
            # --skip-extract: load the processed files already in the repo (reviewed and tested) as they are.
            counts[stage] = {"skipped": True} if args.skip_extract else build(args.mode, args.tiers, args.sectors)
            _log(stage, counts[stage])
            sources = silver._read_jsonl("sources.jsonl")

            stage = "bronze"
            uris, archived = bronze.archive(run_id, sources)
            counts[stage] = {**archived, "fetch": bronze.fetch_log(run_id, sources, previous, uris, checked)}
            _log(stage, counts[stage])

            stage = "silver"
            counts["silver_staged"] = silver.load_stage(run_id)
            counts[stage] = silver.merge(run_id)
            _log(stage, counts[stage])
            runs.progress(run_id, stage, counts)

            stage = "gold_candidates"
            counts[stage] = gold.build_candidates()
            _log(stage, counts[stage])

            stage = "quality_gates"
            checks = gold.gates(run_id, args.mode)
            runs.record_checks(run_id, checks)
            blocking = [c for c in checks if c["severity"] == "block" and not c["passed"]]
            counts[stage] = {"checks": len(checks), "blocking_failed": len(blocking),
                             "warnings": sum(1 for c in checks if c["severity"] == "warn" and not c["passed"])}
            _log(stage, counts[stage])
            if blocking:
                msg = "; ".join(f"{c['check_name']}: {c['detail']}" for c in blocking)
                if not args.local_workspace:
                    bronze.push()
                runs.finish(run_id, "blocked", stage, counts, msg)
                _refresh_status(run_id, None, None)
                _log("BLOCKED — gold unchanged", msg)
                return 3

            stage = "gold"
            counts[stage] = gold.promote()
            _log(stage, counts[stage])

            rag = None
            if not args.skip_publish:
                stage = "publish_rag"
                rag = publish.publish_rag()
                counts[stage] = {k: v for k, v in rag.items() if k != "corpora"}
                _log(stage, counts[stage])

            glossary_location = None
            if not args.skip_catalog:
                stage = "catalog"
                counts[stage] = catalog.sync(run_id, sources, rag)
                glossary_location = (counts[stage].get("glossary") or {}).get("location")
                _log(stage, counts[stage])

            if not args.local_workspace:
                stage = "workspace_push"
                counts[stage] = bronze.push()
                _log(stage, counts[stage])

            runs.finish(run_id, "succeeded", "done", counts)
            _refresh_status(run_id, glossary_location, (rag or {}).get("corpora"))
            _log("done", {"run_id": run_id})
            return 0
        except Exception as exc:
            runs.finish(run_id, "failed", stage, counts, f"{type(exc).__name__}: {exc}\n{traceback.format_exc()[-1200:]}")
            _log("FAILED", f"{stage}: {exc}")
            raise


def _refresh_status(run_id: str, glossary_location, corpora) -> None:
    try:
        doc = publish.status(glossary_location, corpora)
        uri = publish.write_status(doc, run_id)
        snapshot = config.REPO / "public" / "data-status.json"
        if snapshot.parent.is_dir() and os.environ.get("SAHAYAK_WRITE_SNAPSHOT", "1") == "1":
            snapshot.write_text(json.dumps(doc, ensure_ascii=False, indent=1), encoding="utf-8")
        _log("status", uri)
    except Exception as exc:
        _log("status error", str(exc)[:300])


def main() -> int:
    parser = argparse.ArgumentParser(prog="python -m dataplatform", description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("setup")
    r = sub.add_parser("run")
    r.add_argument("--mode", choices=["refresh", "offline"], default="refresh",
                   help="refresh: re-check official sites (HTTP validators); offline: use cached copies only")
    r.add_argument("--tiers", default="all", help="Priority tiers to re-check, e.g. P0 or P0,P1 (default all)")
    r.add_argument("--sectors", default="all", help="Sectors to re-check, e.g. agriculture (default all)")
    r.add_argument("--trigger", default="manual")
    r.add_argument("--skip-extract", action="store_true",
                   help="Load the committed processed files as they are (no re-extraction from the cache)")
    r.add_argument("--skip-publish", action="store_true", help="Do not update the Vertex AI RAG stores")
    r.add_argument("--skip-catalog", action="store_true", help="Do not sync Knowledge Catalog")
    r.add_argument("--local-workspace", action="store_true",
                   help="Use this machine's cache as is (no pull/push of gs://LAKE/workspace)")
    sub.add_parser("catalog")
    sub.add_parser("status")
    sub.add_parser("push-workspace")
    args = parser.parse_args()
    if args.cmd == "setup":
        setup.run()
    elif args.cmd == "run":
        return run(args)
    elif args.cmd == "catalog":
        _log("catalog", catalog.sync("manual-catalog", silver._read_jsonl("sources.jsonl"), None))
    elif args.cmd == "status":
        _refresh_status("manual-status", None, None)
    elif args.cmd == "push-workspace":
        _log("workspace", bronze.push())
    return 0


if __name__ == "__main__":
    sys.exit(main())
