import { ensureCorpus } from "@/lib/knowledge/corpus.server";
import { searchKnowledge } from "@/lib/knowledge/search";

export const runtime = "nodejs";

const LANGS = new Set(["hi", "en", "or"]);

/**
 * Built-in search over the official passages, with no AI model: used for questions on scholarship and
 * child-scheme screens (kept off Gemini) and when the agent is unavailable. Nothing is stored or logged.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 2_000) return Response.json({ error: "too_large" }, { status: 413 });
  let b: { q?: unknown; lang?: unknown; domain?: unknown; region?: unknown; scheme?: unknown };
  try {
    b = JSON.parse(raw);
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  const q = typeof b.q === "string" ? b.q.trim().slice(0, 300) : "";
  const lang = LANGS.has(String(b.lang)) ? (b.lang as "hi" | "en" | "or") : "hi";
  const str = (v: unknown) => (typeof v === "string" && /^[A-Za-z0-9_-]{1,60}$/.test(v) ? v : undefined);
  if (!q) return Response.json({ error: "bad_request" }, { status: 400 });
  ensureCorpus();
  const hits = searchKnowledge(q, { lang, k: 2, domain: str(b.domain), region: str(b.region), scheme: str(b.scheme) });
  return Response.json({ hits: hits.map((h) => ({ text: h.text, url: h.source_url })) }, { headers: { "Cache-Control": "no-store" } });
}
