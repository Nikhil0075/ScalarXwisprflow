import { sarvamConfig, sarvamKey, sarvamLocale } from "@/lib/sarvam.server";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * Streaming text-to-speech: relays Sarvam's chunked MP3 so the phone starts playing the first words
 * while the rest is still being generated. Errors come back as JSON (status ≠ 200) → client falls back.
 */
export async function POST(req: Request) {
  const key = sarvamKey();
  if (!key) return Response.json({ error: "sarvam_unavailable" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { text?: unknown; lang?: unknown; pace?: unknown } | null;
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 1500) return Response.json({ error: "bad_text" }, { status: 400 });
  const pace = typeof body?.pace === "number" ? Math.min(1.2, Math.max(0.6, body.pace)) : 0.9;
  const cfg = sarvamConfig();
  try {
    const r = await fetch("https://api.sarvam.ai/text-to-speech/stream", {
      method: "POST",
      headers: { "api-subscription-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        language_code: sarvamLocale(String(body?.lang ?? "hi")),
        model: cfg.ttsModel,
        speaker: cfg.ttsSpeaker,
        pace,
        speech_sample_rate: 22050,
        output_audio_codec: "mp3",
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!r.ok || !r.body) {
      const detail = await r.text().catch(() => "");
      console.error(`[tts-stream] Sarvam ${r.status}: ${detail.slice(0, 200)}`);
      return Response.json({ error: "upstream", status: r.status }, { status: 502 });
    }
    return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (e) {
    console.error(`[tts-stream] request failed: ${e instanceof Error ? e.message : e}`);
    return Response.json({ error: "network" }, { status: 502 });
  }
}
