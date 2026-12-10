"""Names of everything the platform owns. One place, so the job, the setup and the docs agree."""
from __future__ import annotations

import os
from pathlib import Path

KNOWLEDGE = Path(__file__).resolve().parents[1]
REPO = KNOWLEDGE.parent


def _load_dotenv() -> None:
    """Local runs read GCP_* from the repo's .env (values are never printed). Cloud Run sets real env vars."""
    env = REPO / ".env"
    if not env.is_file():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            key, value = line.split("=", 1)
            key = key.strip()
            if key.startswith(("GCP_", "RAG_", "GOOGLE_")) and key not in os.environ:
                os.environ[key] = value.strip().strip('"').strip("'")


_load_dotenv()

PROJECT = os.environ.get("GCP_PROJECT_ID", "").strip()
REGION = os.environ.get("GCP_LOCATION", "").strip() or "asia-south1"  # Mumbai: data stays in India

# Cloud Storage: one lake bucket (bronze + run files + working cache), one small serving bucket for gold
# exports (the app may read it), and the RAG bucket the Vertex AI search stores import from.
LAKE_BUCKET = os.environ.get("LAKE_BUCKET", "").strip() or f"{PROJECT}-sahayak-lake"
GOLD_BUCKET = os.environ.get("GOLD_BUCKET", "").strip() or f"{PROJECT}-sahayak-gold"
RAG_BUCKET = os.environ.get("RAG_BUCKET", "").strip() or f"{PROJECT}-sahayak-rag"

# BigQuery: one dataset per layer, plus ops for the run log and quality checks.
BRONZE = "sahayak_bronze"
SILVER = "sahayak_silver"
GOLD = "sahayak_gold"
OPS = "sahayak_ops"

RAG_EMBEDDING = os.environ.get("RAG_EMBEDDING_MODEL", "").strip() or "text-multilingual-embedding-002"
RAG_PREFIX = "sahayak-"
GLOSSARY_ID = "sahayak-setu"

# Working state the pipeline reuses between runs (download cache, extraction cache, previous outputs).
# Mirrored to gs://LAKE/workspace/ so a fresh container continues where the last run stopped.
WORKSPACE = [
    "raw",
    ".build/downloads",
    ".build/extracted",
    ".build/indic_repair",
    ".build/repair-baseline",
    ".build/excluded.json",
    ".build/fetch_errors.json",
    "sources.jsonl",
    "processed",
    "catalog",
    "glossary",
    "eval",
    "reports",
]


def require_project() -> str:
    if not PROJECT:
        raise SystemExit("Set GCP_PROJECT_ID (in .env locally, or on the Cloud Run job).")
    return PROJECT
