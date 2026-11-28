/**
 * Speech adapter. One interface, three tiers:
 *   1. Sarvam (when the server has a key)  — /api/stt, /api/tts
 *   2. Browser Web Speech API              — SpeechRecognition + speechSynthesis
 *   3. None                                — the UI falls back to tap + text
 * Any Sarvam failure silently drops to the browser tier for that turn.
 */
import type { Lang } from "../core/types";
import { phraseKey, type FillerKind } from "../audio/phrases";
import type { Endpointing } from "../conversation/endpoint-policy";

const DEFAULT_ENDPOINT: Endpointing = { silenceMs: 1200, maxMs: 12_000, startTimeoutMs: 6_000 };

export class SpeechError extends Error {
  constructor(public code: "no-speech" | "not-allowed" | "unavailable" | "aborted" | "network") {
    super(code);
  }
}

const locale = (lang: Lang) => (lang === "hi" ? "hi-IN" : lang === "or" ? "or-IN" : "en-IN");

let sarvamAvailable: boolean | null = null;
export async function detectSarvam(): Promise<boolean> {
  if (sarvamAvailable !== null) return sarvamAvailable;
  try {
    const r = await fetch("/api/capabilities", { cache: "no-store" });
    sarvamAvailable = Boolean((await r.json()).sarvam);
  } catch {
    sarvamAvailable = false;
  }
  return sarvamAvailable;
}

type AnyRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function getRecognitionCtor(): (new () => AnyRecognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => AnyRecognition) | null;
}

export function browserSttAvailable() {
  return getRecognitionCtor() !== null;
}

export function canRecordAudio() {
  return typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";
}

// ---------------------------------------------------------------- speaking

let currentAudio: HTMLAudioElement | null = null;
let speakToken = 0;

export function stopSpeaking() {
  speakToken++;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}

function voicesReady(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const v = speechSynthesis.getVoices();
    if (v.length) return resolve(v);
    const done = () => resolve(speechSynthesis.getVoices());
    speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1200);
  });
}

async function browserSpeak(text: string, lang: Lang, rate: number, token: number): Promise<void> {
  if (typeof speechSynthesis === "undefined") return;
  const voices = await voicesReady();
  if (token !== speakToken) return;
  const loc = locale(lang);
  const voice =
    voices.find((v) => v.lang === loc) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ??
    (lang === "en" ? voices.find((v) => v.lang.startsWith("en")) : undefined);
  // Few browsers ship an Odia voice; reading Odia script with another voice is gibberish, so stay quiet (text is on screen).
  if (lang === "or" && !voice) return;
  await new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = loc;
    u.rate = rate;
    if (voice) u.voice = voice;
    const finish = () => {
      clearTimeout(guard);
      resolve();
    };
    // Some Android builds never fire onend — don't hang the conversation.
    const guard = setTimeout(finish, 2500 + text.length * 120);
    u.onend = finish;
    u.onerror = finish;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  });
}

/** Can this browser play an MP3 while it is still downloading (MediaSource)? iOS Safari often can't. */
function canStreamMp3(): boolean {
  return typeof window !== "undefined" && "MediaSource" in window && MediaSource.isTypeSupported("audio/mpeg");
}

/**
 * Streaming TTS: start playing the first words while Sarvam is still generating the rest.
 * Throws on any problem before audio starts, so the caller can fall back to the whole-file path.
 */
async function sarvamStreamSpeak(text: string, lang: Lang, rate: number, token: number): Promise<void> {
  const r = await fetch("/api/tts/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, lang, pace: rate }),
  });
  if (!r.ok || !r.body) throw new SpeechError("network");
  if (token !== speakToken) return void r.body.cancel();
  const ms = new MediaSource();
  const url = URL.createObjectURL(ms);
  const a = new Audio(url);
  currentAudio = a;
  try {
    await new Promise<void>((res) => ms.addEventListener("sourceopen", () => res(), { once: true }));
    const sb = ms.addSourceBuffer("audio/mpeg");
    const append = (chunk: Uint8Array) =>
      new Promise<void>((res, rej) => {
        sb.addEventListener("updateend", () => res(), { once: true });
        sb.addEventListener("error", () => rej(new SpeechError("network")), { once: true });
        sb.appendBuffer(chunk as BufferSource);
      });
    const finished = new Promise<void>((res) => {
      a.onended = () => res();
      a.onerror = () => res();
      a.onpause = () => res(); // stopSpeaking() pauses → done
    });
    const reader = r.body.getReader();
    let started = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (token !== speakToken) {
        void reader.cancel();
        break;
      }
      if (done) break;
      if (value?.length) await append(value);
      if (!started) {
        started = true;
        void a.play().catch(() => {});
      }
    }
    if (ms.readyState === "open" && !sb.updating) ms.endOfStream();
    if (started) await finished;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function sarvamSpeak(text: string, lang: Lang, rate: number, token: number): Promise<void> {
  const r = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, lang, pace: rate }),
  });
  if (!r.ok) throw new SpeechError("network");
  const blob = await r.blob();
  if (token !== speakToken) return;
  const url = URL.createObjectURL(blob);
  await new Promise<void>((resolve, reject) => {
    const a = new Audio(url);
    currentAudio = a;
    a.onended = () => resolve();
    a.onerror = () => reject(new SpeechError("network"));
    a.onpause = () => resolve();
    a.play().catch(reject);
  }).finally(() => URL.revokeObjectURL(url));
}

// ---------------------------------------------------------------- pre-recorded clips (public/audio)

interface Clip {
  key: string;
  lang: string;
  kind: "filler" | "prompt";
  filler?: FillerKind;
  file: string;
}

let clips: Promise<Clip[]> | null = null;
function loadClips(): Promise<Clip[]> {
  clips ??= fetch("/audio/manifest.json", { cache: "force-cache" })
    .then((r) => (r.ok ? r.json() : { entries: [] }))
    .then((j: { entries?: Clip[] }) => j.entries ?? [])
    .catch(() => []);
  return clips;
}
if (typeof window !== "undefined") void loadClips(); // warm the manifest early

function playUrl(url: string, rate: number, token: number): Promise<void> {
  if (token !== speakToken) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const a = new Audio(url);
    currentAudio = a;
    a.playbackRate = rate;
    a.onended = () => resolve();
    a.onerror = () => resolve();
    a.onpause = () => resolve();
    a.play().catch(() => resolve());
  });
}

/** Instant playback for sentences the app always says the same way (no TTS round trip, works without a key). */
async function cachedClip(text: string, lang: Lang): Promise<Clip | undefined> {
  const key = phraseKey(lang, text);
  return (await loadClips()).find((c) => c.key === key);
}

const lastFiller: Partial<Record<string, string>> = {};
/**
 * A short pre-recorded "one moment…" while the agent works. Resolves when it finishes (or at once if
 * there are no clips). Never repeats the previous filler back-to-back.
 */
export async function playFiller(lang: Lang, kind: FillerKind, opts: { slow?: boolean } = {}): Promise<void> {
  const all = (await loadClips()).filter((c) => c.kind === "filler" && c.lang === lang && c.filler === kind);
  if (!all.length) return;
  const pool = all.length > 1 ? all.filter((c) => c.file !== lastFiller[`${lang}-${kind}`]) : all;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  lastFiller[`${lang}-${kind}`] = pick.file;
  stopSpeaking();
  await playUrl(`/audio/${pick.file}`, opts.slow ? 0.85 : 1, speakToken);
}

export async function speak(text: string, lang: Lang, opts: { sarvam: boolean; slow?: boolean }): Promise<void> {
  stopSpeaking();
  const token = speakToken;
  const rate = opts.slow ? 0.7 : 0.9;
  const clip = await cachedClip(text, lang);
  if (token !== speakToken) return;
  if (clip) return playUrl(`/audio/${clip.file}`, opts.slow ? 0.8 : 1, token);
  if (opts.sarvam) {
    try {
      if (canStreamMp3()) {
        try {
          return await sarvamStreamSpeak(text, lang, rate, token);
        } catch {
          if (token !== speakToken) return;
          /* fall through to the whole-file path */
        }
      }
      return await sarvamSpeak(text, lang, rate, token);
    } catch {
      /* fall through to browser voice */
    }
  }
  if (token === speakToken) await browserSpeak(text, lang, rate, token);
}

// ---------------------------------------------------------------- listening

let activeRecognition: AnyRecognition | null = null;
let activeRecorderStop: (() => void) | null = null;

export function stopListening() {
  activeRecognition?.abort();
  activeRecognition = null;
  activeRecorderStop?.();
  activeRecorderStop = null;
}

function browserListen(lang: Lang, onInterim?: (text: string) => void): Promise<string> {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return Promise.reject(new SpeechError("unavailable"));
  return new Promise((resolve, reject) => {
    const rec = new Ctor();
    activeRecognition = rec;
    rec.lang = locale(lang);
    rec.continuous = false;
    rec.interimResults = true; // live word-by-word captions
    rec.maxAlternatives = 1;
    let settled = false;
    let latest = "";
    const settle = (fn: () => void) => {
      if (!settled) {
        settled = true;
        activeRecognition = null;
        fn();
      }
    };
    rec.onresult = (e) => {
      const results = e.results as unknown as ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>;
      let text = "";
      let final = false;
      for (let i = 0; i < results.length; i++) {
        text += results[i][0]?.transcript ?? "";
        if (results[i].isFinal) final = true;
      }
      latest = text.trim();
      if (final) settle(() => (latest ? resolve(latest) : reject(new SpeechError("no-speech"))));
      else if (latest) onInterim?.(latest);
    };
    rec.onerror = (e) => {
      const code = e.error === "not-allowed" || e.error === "service-not-allowed" ? "not-allowed" : e.error === "aborted" ? "aborted" : e.error === "network" ? "network" : "no-speech";
      settle(() => reject(new SpeechError(code)));
    };
    // Some engines end without a final result — use the last interim text.
    rec.onend = () => settle(() => (latest ? resolve(latest) : reject(new SpeechError("no-speech"))));
    try {
      rec.start();
    } catch {
      settle(() => reject(new SpeechError("unavailable")));
    }
  });
}

/** Record until the person stops (adaptive silence, see endpoint-policy.ts), then send to Sarvam. */
async function recordUtterance(onLevel?: (level: number) => void, ep: Endpointing = DEFAULT_ENDPOINT): Promise<Blob> {
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch {
    throw new SpeechError("not-allowed");
  }
  const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((m) => MediaRecorder.isTypeSupported(m));
  const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);

  const ctx = new AudioContext();
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  ctx.createMediaStreamSource(stream).connect(analyser);
  const buf = new Float32Array(analyser.fftSize);

  return new Promise<Blob>((resolve, reject) => {
    let heardSpeech = false;
    let speechMs = 0;
    let lastLoud = performance.now();
    const startedAt = performance.now();
    let aborted = false;

    const cleanup = () => {
      clearInterval(timer);
      stream.getTracks().forEach((t) => t.stop());
      ctx.close().catch(() => {});
      activeRecorderStop = null;
    };
    recorder.onstop = () => {
      cleanup();
      if (aborted) return reject(new SpeechError("aborted"));
      if (!heardSpeech) return reject(new SpeechError("no-speech"));
      resolve(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
    };
    activeRecorderStop = () => {
      aborted = true;
      if (recorder.state !== "inactive") recorder.stop();
    };

    const timer = setInterval(() => {
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (const x of buf) sum += x * x;
      const rms = Math.sqrt(sum / buf.length);
      onLevel?.(Math.min(1, rms * 8));
      const now = performance.now();
      if (rms > 0.02) {
        heardSpeech = true;
        speechMs += 100;
        lastLoud = now;
      }
      const silentFor = now - lastLoud;
      // A very short burst ("उम्म…") is often a hesitation: give a little longer before ending the turn.
      const needed = ep.silenceMs + (speechMs < 500 ? 400 : 0);
      if ((heardSpeech && silentFor > needed) || now - startedAt > ep.maxMs || (!heardSpeech && now - startedAt > ep.startTimeoutMs)) {
        if (recorder.state !== "inactive") recorder.stop();
      }
    }, 100);
    recorder.start();
  });
}

async function sarvamListen(lang: Lang, onLevel?: (l: number) => void, onProcessing?: () => void, ep?: Endpointing): Promise<string> {
  const audio = await recordUtterance(onLevel, ep);
  onProcessing?.();
  if (audio.size > 2_000_000) throw new SpeechError("no-speech");
  const form = new FormData();
  form.append("file", audio, audio.type.includes("mp4") ? "speech.m4a" : "speech.webm");
  form.append("lang", lang);
  const r = await fetch("/api/stt", { method: "POST", body: form });
  if (!r.ok) throw new SpeechError("network");
  const { transcript } = (await r.json()) as { transcript?: string };
  if (!transcript?.trim()) throw new SpeechError("no-speech");
  return transcript.trim();
}

// ---------------------------------------------------------------- live transcription (WebSocket)

/** Where the live-transcription socket lives, or null when it is switched off (the default). */
function liveSttUrl(): string | null {
  if (typeof window === "undefined" || typeof WebSocket === "undefined" || typeof AudioWorkletNode === "undefined") return null;
  const explicit = process.env.NEXT_PUBLIC_STT_LIVE_URL;
  if (explicit) return explicit;
  if (process.env.NEXT_PUBLIC_STT_LIVE !== "1") return null;
  return `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/api/stt-live`;
}
let liveBroken = false; // after one failure this page load, go straight to record-then-upload

/** Converts the mic to 16 kHz mono 16-bit PCM and posts ~100 ms chunks. */
const PCM_WORKLET = `
class Pcm16 extends AudioWorkletProcessor {
  constructor() { super(); this.ratio = sampleRate / 16000; this.pos = 0; this.out = new Int16Array(1600); this.n = 0; }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (!ch) return true;
    let sum = 0;
    for (let i = 0; i < ch.length; i++) sum += ch[i] * ch[i];
    this.port.postMessage({ level: Math.sqrt(sum / ch.length) });
    for (; this.pos < ch.length; this.pos += this.ratio) {
      const x = Math.max(-1, Math.min(1, ch[Math.floor(this.pos)]));
      this.out[this.n++] = x < 0 ? x * 0x8000 : x * 0x7fff;
      if (this.n === this.out.length) { this.port.postMessage({ pcm: this.out.buffer }, [this.out.buffer]); this.out = new Int16Array(1600); this.n = 0; }
    }
    this.pos -= ch.length;
    return true;
  }
}
registerProcessor("pcm16", Pcm16);`;

class LiveUnavailable extends Error {}

/**
 * Stream the mic to Sarvam's realtime STT through our relay: partial words show up while the person
 * is still speaking, and the turn ends on Sarvam's voice-activity detection. Throws LiveUnavailable
 * if the socket can't be used, before any speech is lost, so the caller can fall back.
 */
async function liveListen(
  url: string,
  lang: Lang,
  onLevel?: (l: number) => void,
  onInterim?: (t: string) => void,
  onProcessing?: () => void,
  ep: Endpointing = DEFAULT_ENDPOINT,
): Promise<string> {
  const ws = new WebSocket(url);
  ws.binaryType = "arraybuffer";
  try {
    await new Promise<void>((res, rej) => {
      const t = setTimeout(() => rej(new LiveUnavailable()), 2500);
      ws.onopen = () => (clearTimeout(t), res());
      ws.onerror = () => (clearTimeout(t), rej(new LiveUnavailable()));
    });
  } catch (e) {
    ws.close();
    throw e;
  }
  ws.send(JSON.stringify({ type: "start", lang, silenceMs: ep.silenceMs }));

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch {
    ws.close();
    throw new SpeechError("not-allowed");
  }
  const ctx = new AudioContext();
  const moduleUrl = URL.createObjectURL(new Blob([PCM_WORKLET], { type: "application/javascript" }));
  try {
    await ctx.audioWorklet.addModule(moduleUrl);
  } catch {
    stream.getTracks().forEach((t) => t.stop());
    void ctx.close();
    ws.close();
    throw new LiveUnavailable();
  } finally {
    URL.revokeObjectURL(moduleUrl);
  }
  const node = new AudioWorkletNode(ctx, "pcm16");
  ctx.createMediaStreamSource(stream).connect(node);

  return new Promise<string>((resolve, reject) => {
    const startedAt = performance.now();
    let heard = false;
    let ready = false;
    let latest = "";
    let finalText = "";
    let done = false;
    const end = (fn: () => void) => {
      if (done) return;
      done = true;
      clearInterval(timer);
      node.port.onmessage = null;
      node.disconnect();
      stream.getTracks().forEach((t) => t.stop());
      void ctx.close().catch(() => {});
      try {
        if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "end" }));
        ws.close();
      } catch {}
      activeRecorderStop = null;
      fn();
    };
    const resolveText = () => {
      const t = (finalText || latest).trim();
      end(() => (t ? resolve(t) : reject(new SpeechError("no-speech"))));
    };
    activeRecorderStop = () => end(() => reject(new SpeechError("aborted")));

    node.port.onmessage = (e: MessageEvent<{ level?: number; pcm?: ArrayBuffer }>) => {
      if (e.data.level !== undefined) onLevel?.(Math.min(1, e.data.level * 8));
      if (e.data.pcm && ws.readyState === WebSocket.OPEN) ws.send(e.data.pcm);
    };
    ws.onmessage = (e) => {
      let m: { type?: string; text?: string; code?: string };
      try {
        m = JSON.parse(String(e.data));
      } catch {
        return;
      }
      if (m.type === "ready") ready = true;
      else if (m.type === "speech_start") heard = true;
      else if (m.type === "partial" && m.text) {
        heard = true;
        latest = m.text;
        onInterim?.(latest);
      } else if (m.type === "speech_end") onProcessing?.();
      else if (m.type === "final") {
        if (m.text?.trim()) {
          finalText = (finalText ? finalText + " " : "") + m.text.trim();
          resolveText();
        } else if (heard) resolveText();
      } else if (m.type === "error") {
        // Before any speech: let the caller fall back. After: keep what we have.
        if (!heard) end(() => reject(new LiveUnavailable()));
        else resolveText();
      }
    };
    ws.onclose = () => {
      if (done) return;
      if (!heard) end(() => reject(new LiveUnavailable()));
      else resolveText();
    };
    const timer = setInterval(() => {
      const now = performance.now() - startedAt;
      if (!ready && now > 4000) end(() => reject(new LiveUnavailable()));
      else if (!heard && now > ep.startTimeoutMs) end(() => reject(new SpeechError("no-speech")));
      else if (now > ep.maxMs) {
        // Ask for the last final, then give up waiting shortly after.
        try {
          ws.send(JSON.stringify({ type: "end" }));
        } catch {}
        setTimeout(resolveText, 1500);
      }
    }, 200);
  });
}

export async function listen(
  lang: Lang,
  opts: { sarvam: boolean; onLevel?: (l: number) => void; onInterim?: (text: string) => void; onProcessing?: () => void; endpoint?: Endpointing },
): Promise<string> {
  if (opts.sarvam && canRecordAudio()) {
    const url = liveBroken ? null : liveSttUrl();
    if (url) {
      try {
        return await liveListen(url, lang, opts.onLevel, opts.onInterim, opts.onProcessing, opts.endpoint);
      } catch (e) {
        if (!(e instanceof LiveUnavailable)) throw e;
        liveBroken = true; // fall back to record-then-upload for the rest of this visit
      }
    }
    try {
      return await sarvamListen(lang, opts.onLevel, opts.onProcessing, opts.endpoint);
    } catch (e) {
      if (e instanceof SpeechError && (e.code === "no-speech" || e.code === "aborted" || e.code === "not-allowed")) throw e;
      /* network / server error → try the browser recogniser */
    }
  }
  return browserListen(lang, opts.onInterim);
}

export function speechInputAvailable(sarvam: boolean) {
  return (sarvam && canRecordAudio()) || browserSttAvailable();
}

// ---------------------------------------------------------------- barge-in (talking over the assistant)

/**
 * While the assistant is speaking, listen for the person talking over it. Sustained voice above an
 * echo-safe level (~0.35 s) calls onSpeech once. Returns a stop function. Uses the browser's echo
 * cancellation; never records or sends audio. If the mic can't open, it silently does nothing.
 */
export function watchForBargeIn(onSpeech: () => void, opts: { threshold?: number; holdMs?: number } = {}): () => void {
  const threshold = opts.threshold ?? 0.06;
  const holdMs = opts.holdMs ?? 350;
  let stopped = false;
  let cleanup = () => {};
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) return () => {};
  navigator.mediaDevices
    .getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: false } })
    .then((stream) => {
      if (stopped) return stream.getTracks().forEach((t) => t.stop());
      const ctx = new AudioContext();
      const an = ctx.createAnalyser();
      an.fftSize = 1024;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Float32Array(an.fftSize);
      let loudFor = 0;
      const timer = setInterval(() => {
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        for (const x of buf) sum += x * x;
        const rms = Math.sqrt(sum / buf.length);
        loudFor = rms > threshold ? loudFor + 50 : 0;
        if (loudFor >= holdMs) {
          cleanup();
          onSpeech();
        }
      }, 50);
      cleanup = () => {
        clearInterval(timer);
        stream.getTracks().forEach((t) => t.stop());
        void ctx.close().catch(() => {});
        cleanup = () => {};
      };
      if (stopped) cleanup();
    })
    .catch(() => {});
  return () => {
    stopped = true;
    cleanup();
  };
}
