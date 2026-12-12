/**
 * Google Cloud (Vertex AI) settings. Everything here is optional: with no GCP_PROJECT_ID the app uses
 * the Gemini API key (if any) and the built-in knowledge search, exactly as before.
 *
 *   GCP_PROJECT_ID            your project (enables Vertex)
 *   GCP_LOCATION              RAG Engine region (default asia-south1, Mumbai)
 *   GEMINI_VERTEX_LOCATION    region for Gemini calls (default "global"; newest models are served there)
 *   GEMINI_VERTEX_BACKUP_LOCATION  asked too when that region is slow or failing (default "global"; "off" = never)
 *   GCP_SERVICE_ACCOUNT_KEY   service-account JSON (raw or base64) — for hosts without gcloud (Vercel).
 *                             Locally, `gcloud auth application-default login` is enough.
 *   VERTEX_GEMINI=0           keep using the Gemini API key even when a project is set
 *   RAG_CORPORA               {"disability":"projects/…/ragCorpora/…","farm":"…"} from `npm run rag:setup`
 */
import "server-only";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { GoogleAuth } from "google-auth-library";

export const gcpProject = () => process.env.GCP_PROJECT_ID?.trim() || null;
export const gcpLocation = () => process.env.GCP_LOCATION?.trim() || "asia-south1";
export const geminiVertexLocation = () => process.env.GEMINI_VERTEX_LOCATION?.trim() || "global";
/** The backup region for Gemini, or null when there is none. */
export const geminiBackupLocation = () => {
  const l = process.env.GEMINI_VERTEX_BACKUP_LOCATION?.trim() || "global";
  return l === "off" || l === "0" || l === geminiVertexLocation() ? null : l;
};
export const vertexGeminiEnabled = () => !!gcpProject() && process.env.VERTEX_GEMINI !== "0";

let adcReady = false;
/** Hosts without gcloud: put the service-account key where Google's libraries look for it (never logged). */
export function ensureCredentials() {
  if (adcReady) return;
  adcReady = true;
  const raw = process.env.GCP_SERVICE_ACCOUNT_KEY?.trim();
  if (!raw || process.env.GOOGLE_APPLICATION_CREDENTIALS) return;
  const json = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  try {
    JSON.parse(json);
  } catch {
    console.error("[gcp] GCP_SERVICE_ACCOUNT_KEY is not valid JSON (or base64 JSON)");
    return;
  }
  const file = join(tmpdir(), "sahayak-gcp-sa.json");
  writeFileSync(file, json, { mode: 0o600 });
  process.env.GOOGLE_APPLICATION_CREDENTIALS = file;
}

let auth: GoogleAuth | null = null;
/** OAuth token for Vertex REST calls (cached and refreshed by google-auth-library). */
export async function accessToken(): Promise<string> {
  ensureCredentials();
  auth ??= new GoogleAuth({ scopes: ["https://www.googleapis.com/auth/cloud-platform"] });
  const t = await auth.getAccessToken();
  if (!t) throw new Error("gcp_no_token");
  return t;
}

/** Base URL for regional Vertex AI REST calls. */
export const vertexBase = (location = gcpLocation()) =>
  `https://${location === "global" ? "" : `${location}-`}aiplatform.googleapis.com/v1/projects/${gcpProject()}/locations/${location}`;
