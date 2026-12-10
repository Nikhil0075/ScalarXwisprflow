"""Data platform: conforming rows for silver, stable hashes, catalog IDs, and quality-rule parity with the app."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path

import pytest

os.environ.setdefault("GCP_PROJECT_ID", "test-project")

from dataplatform import catalog, quality, silver  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]


def test_row_hash_ignores_fetch_time_but_not_content():
    a = {"source_id": "s", "text": "x", "fetched_at": "2026-01-01T00:00:00Z"}
    b = {**a, "fetched_at": "2026-02-01T00:00:00Z"}
    assert silver._row_hash(a) == silver._row_hash(b)
    assert silver._row_hash(a) != silver._row_hash({**a, "text": "y"})


def test_conform_types_and_record():
    src = {"s1": {"domain": "agriculture", "sha256": "abc"}}
    rec = {"chunk_id": "c1", "source_id": "s1", "page_id": "p1", "lang": "en", "level": "L3", "text": "hello",
           "scheme_ids": ["pm_kisan"], "ocr": "True", "reviewed": {"hi": False}, "trust": "official"}
    row = silver._conform("chunks", rec, src, "run1")
    assert row["domain"] == "agriculture" and row["sha256"] == "abc"
    assert row["ocr"] is True and row["reviewed"] is False
    assert row["scheme_ids"] == ["pm_kisan"] and row["record"] == rec and row["run_id"] == "run1"
    assert row["serving_quality"] is False  # too short to serve


def test_link_key_is_stable():
    rec = {"source_id": "s", "page_id": "p", "target_url": "https://x.gov.in", "label": "Form"}
    assert silver._conform("links", rec, {}, "r")["link_key"] == silver._conform("links", dict(rec), {}, "r2")["link_key"]


@pytest.mark.parametrize("raw,ok", [("disability-udid", "disability-udid"), ("t_UDID card", "t-udid-card"),
                                    ("9-lives", "t-9-lives"), ("a" * 80, "a" * 63)])
def test_catalog_ids_follow_naming_rules(raw, ok):
    assert catalog._slug(raw) == ok


def test_quality_rule_matches_the_app():
    """gold.passages and the app's built-in search must serve the same passages."""
    node = shutil.which("node")
    jiti = ROOT / "node_modules" / "jiti" / "lib" / "jiti-cli.mjs"
    if not node or not jiti.is_file():
        pytest.skip("node / jiti not installed")
    script = ROOT / "knowledge" / "tests" / "usable_parity.ts"
    out = subprocess.run([node, str(jiti), str(script)], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True)
    ts = set(json.loads(out.stdout))
    chunks = [json.loads(l) for l in (ROOT / "knowledge" / "processed" / "chunks.jsonl").read_text(encoding="utf-8").splitlines() if l]
    py = {c["chunk_id"] for c in chunks if quality.usable(c)}
    assert py == ts, f"only python: {sorted(py - ts)[:5]}, only app: {sorted(ts - py)[:5]}"
    assert len(py) > 1000
