/**
 * Status of the data platform for the /data page. Live from gs://<project>-sahayak-gold/status/latest.json
 * (written by every platform run) when Google credentials are set; otherwise the snapshot bundled at
 * public/data-status.json, so the page also works with no keys.
 */
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { accessToken, gcpProject } from "./gcp.server";

export type Row = Record<string, string | number | boolean | null | string[]>;
export interface PlatformStatus {
  generated_at: string;
  project_region: string;
  sectors: Row[];
  registry: { id: string; name: string; description: string; schedule: string }[];
  runs: Row[];
  quality: Row[];
  sources: Row[];
  glossary: Row[];
  history: Row[];
  layers: Row[];
  glossary_location: string | null;
  rag_corpora: Record<string, string>;
}

export async function loadStatus(): Promise<{ status: PlatformStatus | null; live: boolean }> {
  const project = gcpProject();
  if (project && process.env.DATA_STATUS_LIVE !== "0") {
    try {
      const bucket = process.env.GOLD_BUCKET?.trim() || `${project}-sahayak-gold`;
      const r = await fetch(`https://storage.googleapis.com/storage/v1/b/${bucket}/o/status%2Flatest.json?alt=media`, {
        headers: { Authorization: `Bearer ${await accessToken()}` },
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(4000),
      });
      if (r.ok) return { status: (await r.json()) as PlatformStatus, live: true };
      console.error(`[data] live status unavailable: ${r.status}`);
    } catch (e) {
      console.error(`[data] live status unavailable: ${e instanceof Error ? e.message : e}`);
    }
  }
  try {
    const text = await readFile(join(process.cwd(), "public", "data-status.json"), "utf8");
    return { status: JSON.parse(text) as PlatformStatus, live: false };
  } catch {
    return { status: null, live: false };
  }
}
