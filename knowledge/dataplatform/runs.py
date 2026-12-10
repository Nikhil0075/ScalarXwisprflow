"""Run log (sahayak_ops.runs) and quality results (sahayak_ops.quality_checks)."""
from __future__ import annotations

import json
import secrets
from datetime import datetime, timezone

from google.cloud import bigquery

from . import config
from .gcp import bq

RUNS = f"`{config.PROJECT}.{config.OPS}.runs`"


def new_run_id() -> str:
    return datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ") + "-" + secrets.token_hex(2)


def _params(**kw):
    out = []
    for k, v in kw.items():
        # counts travel as JSON text and are parsed in SQL (a JSON-typed parameter would store a JSON string).
        out.append(bigquery.ScalarQueryParameter(k, "STRING", json.dumps(v, default=str) if k == "counts" else v))
    return bigquery.QueryJobConfig(query_parameters=out)


def start(run_id: str, trigger: str, mode: str, tiers: str, sectors: str) -> None:
    bq().query(f"""INSERT INTO {RUNS} (run_id, trigger, mode, tiers, sectors, started_at, status, stage, counts)
                   VALUES (@run_id, @trigger, @mode, @tiers, @sectors, CURRENT_TIMESTAMP(), 'running', 'start', JSON '{{}}')""",
               job_config=_params(run_id=run_id, trigger=trigger, mode=mode, tiers=tiers, sectors=sectors)).result()


def progress(run_id: str, stage: str, counts: dict) -> None:
    bq().query(f"UPDATE {RUNS} SET stage = @stage, counts = PARSE_JSON(@counts) WHERE run_id = @run_id",
               job_config=_params(run_id=run_id, stage=stage, counts=counts)).result()


def finish(run_id: str, status: str, stage: str, counts: dict, message: str = "") -> None:
    bq().query(f"""UPDATE {RUNS} SET status = @status, stage = @stage, counts = PARSE_JSON(@counts), message = @message,
                   finished_at = CURRENT_TIMESTAMP() WHERE run_id = @run_id""",
               job_config=_params(run_id=run_id, status=status, stage=stage, counts=counts, message=message[:2000])).result()


def record_checks(run_id: str, checks: list[dict]) -> None:
    now = datetime.now(timezone.utc).isoformat()
    rows = [{"run_id": run_id, "checked_at": now, **c} for c in checks]
    if rows:
        bq().load_table_from_json(rows, f"{config.PROJECT}.{config.OPS}.quality_checks").result()
