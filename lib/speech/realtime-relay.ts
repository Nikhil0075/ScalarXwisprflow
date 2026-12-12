/**
 * Live transcription relay: browser ⇄ this server ⇄ Sarvam realtime STT (WebSocket).
 * The Sarvam key stays on the server. Audio is relayed, never stored or logged.
 *
 * Browser → server:  first a JSON text frame {"type":"start","lang":"hi"|"en"|"or","silenceMs":number,"keyterms"?:string[]},
 *                    then binary frames of 16 kHz mono 16-bit PCM (~100 ms each),
 *                    and optionally {"type":"end"} when the client gives up.
 * Server → browser:  {"type":"ready"} | {"type":"speech_start"} | {"type":"speech_end"}
 *                    | {"type":"partial","text"} | {"type":"final","text"} | {"type":"error","code"}
 *
 * Used by app/api/stt-live/route.ts (Vercel) and scripts/stt-gateway.ts (local testing).
 * No "server-only" import so the local script can load it too — never import this from client code.
 */
import WebSocket from "ws";
import { cleanKeyterms } from "./keyterms";

const SARVAM_WS = "wss://api.sarvam.ai/speech-to-text-realtime/ws";
/** The realtime endpoint uses ISO "or-IN" for Odia (the REST endpoints use "od-IN"). */
const realtimeLocale = (lang: string) => (lang === "en" ? "en-IN" : lang === "or" ? "or-IN" : "hi-IN");
const MAX_SESSION_MS = 60_000; // one utterance, never an open mic

export function sarvamRealtimeUrl(lang: string, silenceMs: number, keyterms: string[] = []) {
  const q = new URLSearchParams({
    language_code: realtimeLocale(lang),
    model: process.env.SARVAM_STT_MODEL || "saaras:v4",
    mode: process.env.SARVAM_STT_MODE || "codemix",
    // "balanced" partials are a little slower than "fast" but more accurate on phone audio.
    stream_type: process.env.SARVAM_STT_STREAM_TYPE || "balanced",
    encoding: "linear16",
    sample_rate: "16000",
    endpointing: "vad",
    silence_duration_ms: String(Math.round(Math.min(3000, Math.max(400, silenceMs || 900)))),
  });
  // Expected words (scheme names, units, yes/no) — saaras:v4 only; set SARVAM_KEYTERMS=0 to switch off.
  if (keyterms.length && process.env.SARVAM_KEYTERMS !== "0" && q.get("model") === "saaras:v4") q.set("keyterms", JSON.stringify(keyterms));
  return `${SARVAM_WS}?${q}`;
}

type Client = Pick<WebSocket, "send" | "close" | "on" | "readyState">;

export function relayToSarvam(client: Client, key: string | null) {
  const send = (o: object) => client.readyState === WebSocket.OPEN && client.send(JSON.stringify(o));
  if (!key) {
    send({ type: "error", code: "sarvam_unavailable" });
    return client.close(1011, "unavailable");
  }
  let upstream: WebSocket | null = null;
  let pending: Buffer[] = [];
  let closed = false;
  let ending = false; // client said "done": close right after the next final
  const finish = (code = 1000) => {
    if (closed) return;
    closed = true;
    clearTimeout(cap);
    try {
      if (!ending && upstream?.readyState === WebSocket.OPEN) upstream.send(JSON.stringify({ event: "end" }));
      upstream?.close();
    } catch {}
    if (client.readyState === WebSocket.OPEN) client.close(code);
  };
  const cap = setTimeout(() => finish(1000), MAX_SESSION_MS);

  const forward = (pcm: Buffer) => {
    // Sarvam accepts ≤ 500 ms (16 000 bytes) per frame.
    for (let i = 0; i < pcm.length; i += 16000) {
      upstream!.send(JSON.stringify({ event: "audio_input", audio: pcm.subarray(i, i + 16000).toString("base64") }));
    }
  };

  client.on("message", (data: WebSocket.RawData, isBinary: boolean) => {
    if (closed) return;
    if (!isBinary) {
      let msg: { type?: string; lang?: string; silenceMs?: number; keyterms?: unknown } = {};
      try {
        msg = JSON.parse(String(data));
      } catch {
        return;
      }
      if (msg.type === "start" && !upstream) {
        upstream = new WebSocket(sarvamRealtimeUrl(String(msg.lang ?? "hi"), Number(msg.silenceMs), cleanKeyterms(msg.keyterms)), {
          headers: { "api-subscription-key": key },
        });
        upstream.on("open", () => {
          for (const p of pending) forward(p);
          pending = [];
          send({ type: "ready" });
        });
        upstream.on("message", (raw) => {
          let ev: { event?: string; type?: string; message?: { text?: string }; text?: string; code?: string; is_fatal?: boolean };
          try {
            ev = JSON.parse(String(raw));
          } catch {
            return;
          }
          const name = ev.event ?? ev.type;
          const text = (ev.message?.text ?? ev.text ?? "").trim();
          if (name === "vad.speech_start") send({ type: "speech_start" });
          else if (name === "vad.speech_end") send({ type: "speech_end" });
          else if (name === "transcript.partial" && text) send({ type: "partial", text });
          else if (name === "transcript.final") {
            send({ type: "final", text });
            if (ending) setTimeout(() => finish(), 150);
          }
          else if (name === "error") {
            send({ type: "error", code: ev.code ?? "upstream" });
            if (ev.is_fatal !== false) finish(1011);
          }
        });
        upstream.on("error", () => {
          send({ type: "error", code: "upstream" });
          finish(1011);
        });
        upstream.on("close", () => finish());
      } else if (msg.type === "end") {
        // "flush" only works with manual endpointing; in vad mode a graceful "end" makes Sarvam finalize
        // the words still in its buffer. Keep the socket open until it closes or the last final arrives.
        if (upstream?.readyState === WebSocket.OPEN) upstream.send(JSON.stringify({ event: "end" }));
        else return finish();
        ending = true;
        setTimeout(() => finish(), 2500);
      }
      return;
    }
    const pcm = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
    if (!pcm.length || pcm.length > 64_000) return;
    if (upstream?.readyState === WebSocket.OPEN) forward(pcm);
    else if (pending.length < 120) pending.push(pcm); // ~12 s while Sarvam connects
  });
  client.on("close", () => finish());
  client.on("error", () => finish());
}
