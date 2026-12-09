import { sarvamConfig, sarvamFetch, sarvamKey, sarvamLocale } from "@/lib/sarvam.server";
import { cleanKeyterms } from "@/lib/speech/keyterms";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BYTES = 2_000_000;

/**
 * Browsers label recordings with codec parameters ("audio/webm;codecs=opus"),
 * which Sarvam's allow-list rejects. Strip them and give the file a matching extension.
 */
const EXT: Record<string, string> = {
  "audio/webm": "webm",
  "video/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "video/mp4": "m4a",
  "audio/x-m4a": "m4a",
  "audio/aac": "aac",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/wave": "wav",
};

async function normalizeAudio(file: Blob): Promise<{ blob: Blob; name: string } | null> {
  let type = (file.type || "audio/webm").split(";")[0].trim().toLowerCase();
  if (type === "video/mp4") type = "audio/mp4"; // Safari
  const ext = EXT[type];
  if (!ext) return null;
  return { blob: new Blob([await file.arrayBuffer()], { type }), name: `speech.${ext}` };
}

/** Sarvam's error message only — never the request body or audio. */
async function upstreamMessage(r: Response): Promise<string> {
  const body = (await r.json().catch(() => null)) as { error?: { message?: string } } | null;
  return body?.error?.message?.slice(0, 200) ?? r.statusText;
}

/** Short utterance (≤ ~10 s) → Sarvam speech-to-text. Audio is never stored or logged. */
export async function POST(req: Request) {
  if (!sarvamKey()) return Response.json({ error: "sarvam_unavailable" }, { status: 503 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof Blob) || file.size === 0) return Response.json({ error: "no_audio" }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "too_large" }, { status: 413 });

  const lang = String(form?.get("lang") ?? "hi");
  const cfg = sarvamConfig();
  const audio = await normalizeAudio(file);
  if (!audio) return Response.json({ error: "bad_type" }, { status: 415 });
  const out = new FormData();
  out.append("file", audio.blob, audio.name);
  out.append("model", cfg.sttModel);
  out.append("language_code", sarvamLocale(lang));
  if (cfg.sttMode) out.append("mode", cfg.sttMode);
  // Expected words for this question (scheme names, units, yes/no) — saaras:v4 only.
  const keyterms = cleanKeyterms(form?.get("keyterms"));
  if (keyterms.length && process.env.SARVAM_KEYTERMS !== "0" && cfg.sttModel === "saaras:v4") out.append("keyterms", JSON.stringify(keyterms));

  try {
    const r = await sarvamFetch("/speech-to-text", { method: "POST", body: out });
    if (!r.ok) {
      const detail = await upstreamMessage(r);
      console.error(`[stt] Sarvam ${r.status}: ${detail} (type=${file.type}, bytes=${file.size})`);
      return Response.json({ error: "upstream", status: r.status, detail }, { status: 502 });
    }
    const data = (await r.json()) as { transcript?: string; language_code?: string };
    return Response.json({ transcript: data.transcript ?? "", language: data.language_code ?? null });
  } catch (e) {
    const timeout = e instanceof Error && e.name === "TimeoutError";
    console.error(`[stt] ${timeout ? "timeout" : "request failed"}: ${e instanceof Error ? e.message : e}${e instanceof Error && e.cause ? ` (${String((e.cause as { code?: string }).code ?? e.cause)})` : ""}`);
    return Response.json({ error: timeout ? "timeout" : "network" }, { status: timeout ? 504 : 502 });
  }
}
