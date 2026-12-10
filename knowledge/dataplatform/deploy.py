"""Deploy the platform as two Cloud Run jobs on a schedule (Cloud Scheduler), in GCP_LOCATION.

  python -m dataplatform.deploy            # build image, create/update service account, jobs and schedules
  python -m dataplatform.deploy --dry-run  # print the gcloud commands only

* sahayak-data-daily   — 02:30 IST every day: re-checks core (P0) sources on official sites.
* sahayak-data-weekly  — 03:30 IST Sunday: re-checks every source.
Both run the same image; each run is incremental (unchanged sources are not re-processed downstream).

The jobs run as sahayak-data-platform@<project>.iam.gserviceaccount.com with only what they need:
BigQuery data editor + job user, object admin on the platform's buckets, Vertex AI user (RAG),
Knowledge Catalog editor, Data Lineage producer. Cloud Scheduler uses the same account to start the jobs.
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import time

from . import config

SA_NAME = "sahayak-data-platform"
REPO = "sahayak"
IMAGE = "data-platform"
JOBS = {
    "sahayak-data-daily": {"args": ["run", "--tiers", "P0", "--trigger", "scheduled-daily"], "schedule": "30 2 * * *",
                           "timeout": "3600s"},
    "sahayak-data-weekly": {"args": ["run", "--trigger", "scheduled-weekly"], "schedule": "30 3 * * 0",
                            "timeout": "7200s"},
}
APIS = ["run.googleapis.com", "cloudbuild.googleapis.com", "artifactregistry.googleapis.com",
        "cloudscheduler.googleapis.com", "iam.googleapis.com"]
PROJECT_ROLES = ["roles/bigquery.dataEditor", "roles/bigquery.jobUser", "roles/aiplatform.user",
                 "roles/dataplex.catalogEditor", "roles/datalineage.producer"]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--image", help="Deploy an image that is already built (skips the build)")
    args = ap.parse_args()
    P, R = config.require_project(), config.REGION
    gcloud = shutil.which("gcloud") or shutil.which("gcloud.cmd")
    sa = f"{SA_NAME}@{P}.iam.gserviceaccount.com"
    image = f"{R}-docker.pkg.dev/{P}/{REPO}/{IMAGE}:{time.strftime('%Y%m%d-%H%M%S')}"
    number = subprocess.run([gcloud, "projects", "describe", P, "--format=value(projectNumber)"],
                            capture_output=True, text=True, check=True).stdout.strip()

    def g(*a, check=True, quiet_fail=False):
        cmd = [gcloud, *a, f"--project={P}"]
        print("$ gcloud " + " ".join(a), flush=True)
        if args.dry_run:
            return 0
        r = subprocess.run(cmd, capture_output=quiet_fail, text=True)
        if check and r.returncode != 0 and not quiet_fail:
            raise SystemExit(f"gcloud failed: {' '.join(a[:3])}")
        return r.returncode

    g("services", "enable", *APIS)
    g("artifacts", "repositories", "create", REPO, "--repository-format=docker", f"--location={R}",
      "--description=Sahayak Setu images", check=False, quiet_fail=True)
    if args.image:
        image = args.image
    else:
        g("builds", "submit", str(config.KNOWLEDGE), f"--tag={image}", f"--region={R}", "--timeout=3600s")

    g("iam", "service-accounts", "create", SA_NAME, "--display-name=Sahayak Setu data platform",
      check=False, quiet_fail=True)
    for role in PROJECT_ROLES:
        g("projects", "add-iam-policy-binding", P, f"--member=serviceAccount:{sa}", f"--role={role}",
          "--condition=None", "--quiet")
    for bucket in (config.LAKE_BUCKET, config.GOLD_BUCKET):
        g("storage", "buckets", "add-iam-policy-binding", f"gs://{bucket}", f"--member=serviceAccount:{sa}",
          "--role=roles/storage.objectAdmin")
    # The RAG bucket also needs IAM admin so a new sector's search store can be granted read access.
    g("storage", "buckets", "add-iam-policy-binding", f"gs://{config.RAG_BUCKET}", f"--member=serviceAccount:{sa}",
      "--role=roles/storage.admin")

    env = ",".join(f"{k}={v}" for k, v in {
        "GCP_PROJECT_ID": P, "GCP_LOCATION": R, "GCP_PROJECT_NUMBER": number, "SAHAYAK_WRITE_SNAPSHOT": "0"}.items())
    for name, spec in JOBS.items():
        g("run", "jobs", "deploy", name, f"--image={image}", f"--region={R}", f"--service-account={sa}",
          "--cpu=4", "--memory=8Gi", f"--task-timeout={spec['timeout']}", "--max-retries=1",
          f"--set-env-vars={env}", f"--args={','.join(spec['args'])}", "--labels=platform=sahayak-setu")
        g("run", "jobs", "add-iam-policy-binding", name, f"--region={R}", f"--member=serviceAccount:{sa}",
          "--role=roles/run.invoker")
        uri = f"https://run.googleapis.com/v2/projects/{P}/locations/{R}/jobs/{name}:run"
        common = [f"--location={R}", f"--schedule={spec['schedule']}", "--time-zone=Asia/Kolkata", f"--uri={uri}",
                  "--http-method=POST", f"--oauth-service-account-email={sa}"]
        if g("scheduler", "jobs", "describe", name, f"--location={R}", check=False, quiet_fail=True) == 0:
            g("scheduler", "jobs", "update", "http", name, *common)
        else:
            g("scheduler", "jobs", "create", "http", name, *common,
              "--description=Sahayak Setu data platform refresh")
    print(f"\n✓ deployed {image}\n  Run now:  gcloud run jobs execute sahayak-data-daily --region={R} --project={P}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
