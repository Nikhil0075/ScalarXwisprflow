from __future__ import annotations

import hashlib
import json
import os
import re
import time
from datetime import datetime, timezone
from itertools import zip_longest
from pathlib import Path
from urllib.parse import urlsplit

import yaml

ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / "pipeline"
RAW = ROOT / "raw"
BUILD = ROOT / ".build"
MB = 1_000_000
FINANCE_HOSTS = {"rbi.org.in", "www.rbi.org.in", "nabard.org", "www.nabard.org", "licindia.in", "www.licindia.in",
                 "sbi.co.in", "www.sbi.co.in", "bank.sbi", "www.bankofbaroda.in", "pnbindia.in", "www.pnbindia.in",
                 "pfrda.org.in", "www.pfrda.org.in"}

CATEGORIES = set("certificate devices pension education employment travel health housing financial_aid legal_rights grievance accessibility general".split())
STAGES = set("eligibility documents apply track_status receive_benefit renew grievance appeal".split())
FIELDS = set("age disability_percent monthly_income annual_income bpl study_class residence_state has_certificate".split())
P0 = {"udid", "adip", "pension", "pre_matric", "post_matric"}


AG_P0 = {"pm_kisan", "pmfby", "kcc", "pm_kmy"}
AG_CATEGORIES = set("income_support crop_insurance credit farmer_pension soil_health irrigation equipment_subsidy inputs_subsidy market animal_husbandry fisheries disaster_relief land_records general".split())
AG_FIELDS = set("age residence_state owns_cultivable_land landholding_hectares farmer_category income_tax_payer govt_employee_or_pensioner monthly_pension_inr institutional_landholder constitutional_post_holder registered_professional bank_account_aadhaar_seeded crop_season notified_crop_and_area has_kcc is_fisher rears_livestock".split())
AG_STAGES = {"ekyc", "land_seeding", "bank_aadhaar_linking"}


def official(url: str) -> bool:
    try:
        parts = urlsplit(url)
        host = parts.hostname or ""
        return (
            parts.scheme in {"https", "http"}
            and host != "myscheme.gov.in" and not host.endswith(".myscheme.gov.in")
            and not parts.username and not parts.password
            and parts.port in {None, 80, 443}
            and (host.endswith((".gov.in", ".nic.in", ".alimco.in")) or host == "alimco.in" or host in FINANCE_HOSTS)
        )
    except ValueError:
        return False


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def load_yaml(name):
    return yaml.safe_load((INPUT / name).read_text(encoding="utf-8"))


def sectors():
    """The sector registry (pipeline/sectors.yaml): one entry per knowledge domain."""
    return load_yaml("sectors.yaml")["sectors"]


def sector_ids():
    return tuple(s["id"] for s in sectors())


def read_json(path, default=None):
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def replace_output(temp, destination):
    if os.name == "nt":
        for delay in (0.05, 0.1, 0.2, 0.4, 0.8, 1.6):
            try:
                temp.replace(destination)
                return
            except PermissionError as exc:
                if exc.winerror not in {5, 32}:
                    raise
                # File viewers and Windows scanning can briefly hold the destination.
                time.sleep(delay)
    temp.replace(destination)


def write(path, content):
    path = ROOT / path
    if path.is_file() and path.read_text(encoding="utf-8") == content:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_name(path.name + ".tmp")
    temp.write_text(content, encoding="utf-8", newline="\n")
    replace_output(temp, path)


def json_file(path, data):
    write(path, json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def jsonl(path, rows):
    destination = ROOT / path
    destination.parent.mkdir(parents=True, exist_ok=True)
    temp = destination.with_name(destination.name + ".tmp")
    with temp.open("w", encoding="utf-8", newline="\n") as stream:
        for row in rows:
            stream.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + "\n")
    if destination.is_file():
        with temp.open(encoding="utf-8") as generated, destination.open(encoding="utf-8") as existing:
            unchanged = all(before == after for before, after in zip_longest(existing, generated))
        if unchanged:
            temp.unlink()
            return
    replace_output(temp, destination)


def read_jsonl(path):
    with (ROOT / path).open(encoding="utf-8") as stream:
        return [json.loads(line) for line in stream if line.strip()]


def cite(source, page=None):
    return {
        "source_id": source["source_id"],
        "url": page["url"] if page else source["url"],
        "fetched_at": source["fetched_at"],
        "sha256": source["sha256"],
    }


def plain(value):
    return re.sub(r"\s+", " ", value).strip()
