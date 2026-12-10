"""One-time (and safe to repeat) infrastructure: APIs, buckets, datasets and tables."""
from __future__ import annotations

from google.api_core.exceptions import Conflict, NotFound
from google.cloud import bigquery

from . import config
from .gcp import bq, gcs, rest
from .schemas import BRONZE_TABLES, ENTITIES, LAYER_DESCRIPTIONS, OPS_TABLES, history_schema

APIS = ["bigquery.googleapis.com", "storage.googleapis.com", "aiplatform.googleapis.com", "dataplex.googleapis.com",
        "datalineage.googleapis.com", "cloudresourcemanager.googleapis.com"]


def enable_apis() -> None:
    """gcloud handles enabling (the REST Service Usage API is often not enabled on new projects)."""
    import shutil
    import subprocess

    gcloud = shutil.which("gcloud") or shutil.which("gcloud.cmd")
    if not gcloud:
        print("  · gcloud not found: enable these APIs in the console: " + ", ".join(APIS))
        return
    subprocess.run([gcloud, "services", "enable", *APIS, f"--project={config.PROJECT}"], check=True)


def _bucket(name: str, versioning: bool, lifecycle: list[dict]) -> None:
    client = gcs()
    try:
        bucket = client.get_bucket(name)
    except NotFound:
        bucket = client.bucket(name)
        bucket.iam_configuration.uniform_bucket_level_access_enabled = True
        bucket.iam_configuration.public_access_prevention = "enforced"
        bucket = client.create_bucket(bucket, location=config.REGION)
        print(f"✓ created gs://{name} ({config.REGION}, private)")
    bucket.versioning_enabled = versioning
    bucket.lifecycle_rules = lifecycle
    bucket.labels = {"platform": "sahayak-setu"}
    bucket.patch()


def buckets() -> None:
    _bucket(config.LAKE_BUCKET, versioning=True, lifecycle=[
        # Run files in silver/runs/ are re-creatable from bronze; keep 90 days for audits.
        {"action": {"type": "Delete"}, "condition": {"age": 90, "matchesPrefix": ["silver/runs/"]}},
        # Old versions of the working cache (not of bronze/archive, which is never overwritten).
        {"action": {"type": "Delete"}, "condition": {"daysSinceNoncurrentTime": 30, "matchesPrefix": ["workspace/"]}},
    ])
    _bucket(config.GOLD_BUCKET, versioning=False, lifecycle=[
        {"action": {"type": "Delete"}, "condition": {"age": 180, "matchesPrefix": ["status/runs/"]}},
    ])
    try:
        gcs().get_bucket(config.RAG_BUCKET)
    except NotFound:
        _bucket(config.RAG_BUCKET, versioning=False, lifecycle=[])


def _table(dataset: str, name: str, schema, desc: str, cluster: list[str] | None = None) -> None:
    table = bigquery.Table(f"{config.PROJECT}.{dataset}.{name}", schema=schema)
    table.description = desc
    table.labels = {"layer": dataset.split("_")[-1], "platform": "sahayak-setu"}
    if cluster:
        table.clustering_fields = cluster
    try:
        bq().create_table(table)
        print(f"✓ table {dataset}.{name}")
    except Conflict:
        existing = bq().get_table(table.reference)
        known = {f.name for f in existing.schema}
        added = [f for f in schema if f.name not in known]
        if added:  # schema evolution: new columns are appended (BigQuery allows adding NULLABLE/REPEATED)
            existing.schema = list(existing.schema) + added
            bq().update_table(existing, ["schema"])
            print(f"✓ table {dataset}.{name}: added {', '.join(f.name for f in added)}")


def datasets_and_tables() -> None:
    for ds_id, desc in LAYER_DESCRIPTIONS.items():
        ds = bigquery.Dataset(f"{config.PROJECT}.{ds_id}")
        ds.location = config.REGION
        ds.description = desc
        ds.labels = {"layer": ds_id.split("_")[-1], "platform": "sahayak-setu"}
        bq().create_dataset(ds, exists_ok=True)
    for name, (desc, schema) in BRONZE_TABLES.items():
        _table(config.BRONZE, name, schema, desc, ["domain", "source_id"] if name != "fetch_log" else ["run_id", "domain"])
    for entity, spec in ENTITIES.items():
        hist = entity + ("_history" if spec["kind"] == "scd2" else "")
        cluster = ["domain"] + [k for k in spec["key"] if k != "domain"][:2]
        _table(config.SILVER, hist, history_schema(entity), spec["desc"], cluster)
    for name, (desc, schema) in OPS_TABLES.items():
        _table(config.OPS, name, schema, desc, ["run_id"])


def run() -> None:
    config.require_project()
    enable_apis()
    print("✓ APIs enabled")
    buckets()
    datasets_and_tables()
    print("✓ setup complete")
