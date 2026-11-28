import { sarvamConfig, sarvamFetch, sarvamKey, sarvamLocale } from "@/lib/sarvam.server";

export const runtime = "nodejs";
export const maxDuration = 30;

/** Short reviewed sentence → Sarvam Bulbul speech, returned as binary MP3. */
export async function POST(req: Request) {
  if (!sarvamKey()) return Response.json({ error: "sarvam_unavailable" }, { status: 503 });

  const body = (await req.json().catch(() => null)) as { text?: unknown; lang?: unknown; pace?: unknown } | null;
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 1500) return Response.json({ error: "bad_text" }, { status: 400 });
  const pace = typeof body?.pace === "number" ? Math.min(1.2, Math.max(0.6, body.pace)) : 0.9;

  const cfg = sarvamConfig();
  try {
    const r = await sarvamFetch("/text-to-speech", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_language_code: sarvamLocale(String(body?.lang ?? "hi")),
        model: cfg.ttsModel,
        speaker: cfg.ttsSpeaker,
        pace,
        speech_sample_rate: 22050,
        output_audio_codec: "mp3",
      }),
    });
    if (!r.ok) {
      const err = (await r.json().catch(() => null)) as { error?: { message?: string } } | null;
      console.error(`[tts] Sarvam ${r.status}: ${err?.error?.message?.slice(0, 200) ?? r.statusText}`);
      return Response.json({ error: "upstream", status: r.status }, { status: 502 });
    }
    const data = (await r.json()) as { audios?: string[] };
    const b64 = data.audios?.[0];
    if (!b64) return Response.json({ error: "no_audio" }, { status: 502 });
    return new Response(Buffer.from(b64, "base64"), {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  } catch (e) {
    const timeout = e instanceof Error && e.name === "TimeoutError";
    console.error(`[tts] ${timeout ? "timeout" : "request failed"}: ${e instanceof Error ? e.message : e}${e instanceof Error && e.cause ? ` (${String((e.cause as { code?: string }).code ?? e.cause)})` : ""}`);
    return Response.json({ error: timeout ? "timeout" : "network" }, { status: timeout ? 504 : 502 });
  }
}
