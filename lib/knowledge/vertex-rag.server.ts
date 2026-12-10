/**
 * Knowledge search through Vertex AI RAG Engine: one corpus per sector (disability, agriculture, and
 * every sector added later), filled from official documents in Cloud Storage by `npm run rag:setup`.
 *
 * Each document in the corpus is one official source, stored as gs://<bucket>/rag/<sector>/<source_id>.txt,
 * so every passage that comes back can name its official URL (looked up in knowledge/sources.jsonl).
 * Any error or timeout returns nothing and the caller uses the built-in search instead.
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { accessToken, gcpProject, vertexBase } from "../gcp.server";
import type { Hit } from "./search";

const TIMEOUT_MS = Number(process.env.RAG_TIMEOUT_MS) || 3_000;

/** RAG_CORPORA = {"disability":"projects/…/ragCorpora/…","agriculture":"…"} */
export function ragCorpora(): Record<string, string> {
  const raw = process.env.RAG_CORPORA?.trim();
  if (!raw) return {};
  try {
    const j = JSON.parse(raw) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(j).filter((e): e is [string, string] => typeof e[1] === "string" && e[1].includes("/ragCorpora/")));
  } catch {
    console.error("[rag] RAG_CORPORA is not valid JSON");
    return {};
  }
}

export const vertexRagEnabled = () => !!gcpProject() && Object.keys(ragCorpora()).length > 0 && process.env.VERTEX_RAG !== "0";

type Source = { url: string; title: string; scheme_ids?: string[] };
let sources: Map<string, Source> | null = null;
function sourceInfo(id: string): Source | undefined {
  if (!sources) {
    sources = new Map();
    try {
      for (const line of fs.readFileSync(path.join(process.cwd(), "knowledge/sources.jsonl"), "utf8").split("\n")) {
        if (!line.trim()) continue;
        const s = JSON.parse(line) as Source & { source_id: string };
        sources.set(s.source_id, { url: s.url, title: s.title, scheme_ids: s.scheme_ids });
      }
    } catch {
      /* a document added straight to Cloud Storage may have no entry: its gs:// name is used */
    }
  }
  return sources.get(id);
}

/** gs://bucket/rag/disability/src_adip_hi_guide.txt → src_adip_hi_guide */
export const sourceIdOf = (uri: string) => uri.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") ?? uri;

type Context = { sourceUri?: string; sourceDisplayName?: string; text?: string; score?: number };

/** Turn a retrieveContexts response into the same Hit shape the built-in search returns. */
export function toHits(contexts: Context[], k: number): Hit[] {
  const seen = new Set<string>();
  const hits: Hit[] = [];
  for (const c of contexts) {
    const text = (c.text ?? "").replace(/\s+/g, " ").trim();
    if (!text || seen.has(text)) continue;
    seen.add(text);
    const id = sourceIdOf(c.sourceUri ?? c.sourceDisplayName ?? "");
    const src = sourceInfo(id);
    hits.push({
      id: `rag:${id}:${hits.length}`,
      scheme: src?.scheme_ids?.[0] ?? "",
      topic: "overview",
      text: text.length > 700 ? `${text.slice(0, 700)}…` : text,
      source_url: src?.url ?? c.sourceUri ?? "",
      last_verified: "",
      score: typeof c.score === "number" ? Math.round(c.score * 1000) / 1000 : 0,
    });
    if (hits.length >= k) break;
  }
  return hits;
}

async function retrieve(corpus: string, query: string, k: number, token: string): Promise<Context[]> {
  const r = await fetch(`${vertexBase()}:retrieveContexts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      vertexRagStore: { ragResources: [{ ragCorpus: corpus }] },
      query: { text: query, ragRetrievalConfig: { topK: k } },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!r.ok) throw new Error(`retrieveContexts ${r.status}: ${(await r.text()).slice(0, 160)}`);
  const j = (await r.json()) as { contexts?: { contexts?: Context[] } };
  return j.contexts?.contexts ?? [];
}

/** Search the sector's corpus (or every corpus before the sector is known). */
export async function searchVertexRag(query: string, opts: { domain?: string; k?: number }): Promise<Hit[]> {
  const k = opts.k ?? 3;
  const all = ragCorpora();
  const corpora = opts.domain && all[opts.domain] ? [all[opts.domain]] : Object.values(all);
  if (!corpora.length || !query.trim()) return [];
  const token = await accessToken();
  const results = await Promise.all(corpora.map((c) => retrieve(c, query, k, token)));
  // One corpus: keep its order. Several: take the best of each in turn.
  const merged: Context[] = [];
  for (let i = 0; i < k; i++) for (const r of results) if (r[i]) merged.push(r[i]);
  return toHits(merged, k);
}
