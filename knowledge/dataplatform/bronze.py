"""BRONZE: the raw layer.

* workspace — the pipeline's working cache (downloads, extraction cache, previous outputs) mirrored to
  gs://LAKE/workspace/ so every run, on any machine or container, continues from the last one.
* archive — every version of every official original, content-addressed and never overwritten:
  gs://LAKE/bronze/archive/<sector>/<source_id>/<sha256>.<ext>  (+ BigQuery sahayak_bronze.originals)
* fetch log — one row per source per run in sahayak_bronze.fetch_log: new / changed / unchanged / error.
"""
from __future__ import annotations

import base64
import hashlib
import json
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

from google.api_core.exceptions import PreconditionFailed

from . import config
from .gcp import bq, gcs

WS = "workspace/"
EXT = {"application/pdf": ".pdf", "text/html": ".html", "application/json": ".json"}


def _md5(path: Path) -> str:
    h = hashlib.md5()
    with path.open("rb") as fh:
        for block in iter(lambda: fh.read(1 << 20), b""):
            h.update(block)
    return base64.b64encode(h.digest()).decode()


def _local_files() -> dict[str, Path]:
    out = {}
    for rel in config.WORKSPACE:
        p = config.KNOWLEDGE / rel
        if p.is_file():
            out[rel] = p
        elif p.is_dir():
            for f in p.rglob("*"):
                if f.is_file() and "__pycache__" not in f.parts:
                    out[f.relative_to(config.KNOWLEDGE).as_posix()] = f
    return out


def _remote_files() -> dict[str, object]:
    bucket = gcs().bucket(config.LAKE_BUCKET)
    return {b.name[len(WS):]: b for b in gcs().list_blobs(bucket, prefix=WS) if not b.name.endswith("/.lock")}


def pull() -> dict:
    """Bring the workspace down from the lake (only files that differ)."""
    remote = _remote_files()
    local = _local_files()
    todo = [(rel, blob) for rel, blob in remote.items() if rel not in local or _md5(local[rel]) != blob.md5_hash]

    def get(item):
        rel, blob = item
        dest = config.KNOWLEDGE / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        blob.download_to_filename(str(dest))

    with ThreadPoolExecutor(16) as pool:
        list(pool.map(get, todo))
    return {"workspace_files": len(remote), "downloaded": len(todo)}


def push() -> dict:
    """Send the workspace back to the lake (only files that changed)."""
    remote = _remote_files()
    bucket = gcs().bucket(config.LAKE_BUCKET)
    todo = [(rel, p) for rel, p in _local_files().items() if rel not in remote or remote[rel].md5_hash != _md5(p)]

    def put(item):
        rel, p = item
        bucket.blob(WS + rel).upload_from_filename(str(p))

    with ThreadPoolExecutor(16) as pool:
        list(pool.map(put, todo))
    return {"uploaded": len(todo)}


class Lock:
    """Only one run at a time (a daily and a weekly schedule could overlap). Stale after 3 hours."""

    def __init__(self, run_id: str):
        self.blob = gcs().bucket(config.LAKE_BUCKET).blob(WS + ".lock")
        self.run_id = run_id

    def __enter__(self):
        try:
            self.blob.upload_from_string(self.run_id, if_generation_match=0)
        except PreconditionFailed:
            self.blob.reload()
            age = (datetime.now(timezone.utc) - self.blob.updated).total_seconds()
            if age < 3 * 3600:
                raise SystemExit(f"Another run holds the lock ({self.blob.download_as_text()}, {age / 60:.0f} min old).")
            self.blob.upload_from_string(self.run_id)  # take over a stale lock
        return self

    def __exit__(self, *exc):
        try:
            self.blob.delete()
        except Exception:
            pass


def _pipeline_sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _original_bytes(source: dict) -> tuple[bytes | None, str]:
    """Find the exact fetched bytes for this source version in the pipeline cache."""
    from pipeline.common import sha  # same key function the fetcher uses

    meta_path = config.KNOWLEDGE / ".build" / "downloads" / (sha(source["url"].encode()) + ".json")
    if meta_path.is_file():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        blob = meta_path.with_suffix(".bin")
        if meta.get("sha256") == source["sha256"] and blob.is_file():
            return blob.read_bytes(), meta.get("content_type", "")
    local = source.get("local_path")
    if local:
        p = config.REPO / local
        if p.is_file():
            data = p.read_bytes()
            if _pipeline_sha(data) == source["sha256"]:
                return data, "application/pdf" if p.suffix == ".pdf" else ""
    excerpt = config.KNOWLEDGE / "raw" / "evidence" / (source["source_id"] + ".json")
    if excerpt.is_file():
        return excerpt.read_bytes(), "application/json"
    return None, ""


def archive(run_id: str, sources: list[dict]) -> tuple[dict[str, str], dict]:
    """Archive each source version that is not archived yet. Returns {source_id: uri} and counts."""
    bucket = gcs().bucket(config.LAKE_BUCKET)
    existing = {b.name for b in gcs().list_blobs(bucket, prefix="bronze/archive/")}
    by_prefix = {}
    for name in existing:
        by_prefix[name.rsplit(".", 1)[0]] = name
    uris, rows, missing = {}, [], 0
    now = datetime.now(timezone.utc).isoformat()

    def one(s):
        nonlocal missing
        base = f"bronze/archive/{s.get('domain') or 'general'}/{s['source_id']}/{s['sha256']}"
        if base in by_prefix:
            return s["source_id"], f"gs://{config.LAKE_BUCKET}/{by_prefix[base]}", None
        data, ctype = _original_bytes(s)
        if data is None:
            missing += 1
            return s["source_id"], None, None
        ctype = ctype.split(";")[0].strip() or ("application/pdf" if data[:5] == b"%PDF-" else "text/html")
        name = base + EXT.get(ctype, ".bin")
        blob = bucket.blob(name)
        blob.metadata = {"source_id": s["source_id"], "url": s["url"], "fetched_at": s.get("fetched_at") or "", "run_id": run_id}
        try:
            blob.upload_from_string(data, content_type=ctype, if_generation_match=0)  # never overwrite
        except PreconditionFailed:
            pass
        row = {"source_id": s["source_id"], "domain": s.get("domain"), "sha256": s["sha256"],
               "uri": f"gs://{config.LAKE_BUCKET}/{name}", "url": s["url"], "bytes": len(data), "content_type": ctype,
               "fetched_at": s.get("fetched_at"), "archived_at": now, "run_id": run_id}
        return s["source_id"], row["uri"], row

    with ThreadPoolExecutor(16) as pool:
        for sid, uri, row in pool.map(one, [s for s in sources if s.get("sha256")]):
            if uri:
                uris[sid] = uri
            if row:
                rows.append(row)
    if rows:
        bq().load_table_from_json(rows, f"{config.PROJECT}.{config.BRONZE}.originals").result()
    return uris, {"archived_new_versions": len(rows), "archived_total": len(uris), "not_in_cache": missing}


def fetch_log(run_id: str, sources: list[dict], previous: dict[str, str], uris: dict[str, str], checked: set[str]) -> dict:
    """One row per source: new / changed / unchanged (and cached when this run did not re-check it), plus errors."""
    now = datetime.now(timezone.utc).isoformat()
    rows, counts = [], {"new": 0, "changed": 0, "unchanged": 0, "cached": 0, "error": 0}
    manifest = _fetch_meta()
    for s in sources:
        prev = previous.get(s["source_id"])
        status = "new" if prev is None else "changed" if prev != s["sha256"] else (
            "unchanged" if s.get("priority") in checked or "*" in checked else "cached")
        counts[status] += 1
        meta = manifest.get(s["url"], {})
        rows.append({"run_id": run_id, "checked_at": now, "source_id": s["source_id"], "domain": s.get("domain"),
                     "priority": s.get("priority"), "url": s["url"], "status": status, "sha256": s["sha256"],
                     "previous_sha256": prev, "bytes": s.get("bytes"), "content_type": meta.get("content_type"),
                     "etag": meta.get("etag"), "last_modified": meta.get("last_modified"),
                     "note": meta.get("refresh_note"), "archive_uri": uris.get(s["source_id"])})
    errors_file = config.KNOWLEDGE / ".build" / "fetch_errors.json"
    if errors_file.is_file() and checked:
        known = {s["url"] for s in sources}
        for url, err in json.loads(errors_file.read_text(encoding="utf-8")).items():
            if url in known:
                continue
            counts["error"] += 1
            rows.append({"run_id": run_id, "checked_at": now, "source_id": None, "domain": None, "priority": None,
                         "url": url, "status": "error", "sha256": None, "previous_sha256": None, "bytes": None,
                         "content_type": None, "etag": None, "last_modified": None, "note": str(err)[:500],
                         "archive_uri": None})
    bq().load_table_from_json(rows, f"{config.PROJECT}.{config.BRONZE}.fetch_log").result()
    return counts


def _fetch_meta() -> dict[str, dict]:
    from pipeline.common import sha

    out = {}
    downloads = config.KNOWLEDGE / ".build" / "downloads"
    for meta in downloads.glob("*.json") if downloads.is_dir() else []:
        try:
            m = json.loads(meta.read_text(encoding="utf-8"))
            if m.get("url"):
                out[m["url"]] = m
            if m.get("requested_url"):
                out[m["requested_url"]] = m
        except (OSError, ValueError):
            continue
    manifest = config.KNOWLEDGE / "raw" / "fetch_manifest.json"
    if manifest.is_file():
        for url, entry in json.loads(manifest.read_text(encoding="utf-8")).items():
            out.setdefault(url, entry.get("fetch", {}))
    _ = sha
    return out
