"""Google Cloud clients, created once. Credentials come from ADC (local) or the job's service account."""
from __future__ import annotations

import functools
import time

import google.auth
from google.auth.transport.requests import AuthorizedSession
from google.cloud import bigquery, storage

from . import config


@functools.cache
def bq() -> bigquery.Client:
    return bigquery.Client(project=config.require_project(), location=config.REGION)


@functools.cache
def gcs() -> storage.Client:
    return storage.Client(project=config.require_project())


@functools.cache
def http() -> AuthorizedSession:
    creds, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/cloud-platform"])
    session = AuthorizedSession(creds)
    session.headers["x-goog-user-project"] = config.require_project()
    return session


def rest(method: str, url: str, ok=(200,), **kw):
    """JSON REST call with retries on 429/5xx. Returns (status, body)."""
    for attempt in range(5):
        r = http().request(method, url, timeout=120, **kw)
        if r.status_code in (429, 500, 502, 503, 504) and attempt < 4:
            time.sleep(2 ** attempt)
            continue
        body = r.json() if r.content and "json" in r.headers.get("content-type", "") else {}
        if r.status_code not in ok:
            raise RuntimeError(f"{method} {url.split('?')[0]} → {r.status_code}: {str(body or r.text)[:400]}")
        return r.status_code, body
    raise RuntimeError("unreachable")


def wait_operation(op: dict, base: str, what: str, timeout_s: int = 3600) -> dict:
    """Poll a long-running operation (Vertex AI / Dataplex) until done."""
    start = time.time()
    while not op.get("done"):
        if time.time() - start > timeout_s:
            raise RuntimeError(f"{what}: still running after {timeout_s // 60} min")
        time.sleep(5)
        _, op = rest("GET", f"{base}/{op['name']}")
    if op.get("error"):
        raise RuntimeError(f"{what} failed: {str(op['error'])[:400]}")
    return op.get("response", {})


@functools.cache
def project_number() -> str:
    import os
    if os.environ.get("GCP_PROJECT_NUMBER", "").strip():
        return os.environ["GCP_PROJECT_NUMBER"].strip()
    _, body = rest("GET", f"https://cloudresourcemanager.googleapis.com/v1/projects/{config.require_project()}")
    return body["projectNumber"]


def query(sql: str, params: dict | None = None) -> list[dict]:
    """Run SQL (with @named parameters) and return rows as dicts."""
    job_config = bigquery.QueryJobConfig(query_parameters=[
        bigquery.ScalarQueryParameter(k, _bq_type(v), v) for k, v in (params or {}).items()
    ])
    return [dict(row) for row in bq().query(sql, job_config=job_config).result()]


def _bq_type(v) -> str:
    if isinstance(v, bool):
        return "BOOL"
    if isinstance(v, int):
        return "INT64"
    if isinstance(v, float):
        return "FLOAT64"
    return "STRING"
