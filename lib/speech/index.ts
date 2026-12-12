/**
 * Speech adapter. One interface, three tiers:
 *   1. Sarvam (when the server has a key)  — /api/stt, /api/tts
 *   2. Browser Web Speech API              — SpeechRecognition + speechSynthesis
 *   3. None                                — the UI falls back to tap + text
 * Any Sarvam failure silently drops to the browser tier for that turn.
 */
import type { Lang } from "../core/types";
import { phraseKey, type FillerKind } from "../audio/phrases";
import { SERVER_SILENCE_MS, type Endpointing } from "../conversation/endpoint-policy";

const DEFAULT_ENDPOINT: Endpointing = { silenceMs: 1300, graceMs: 700, maxMs: 12_000, startTimeoutMs: 6_000 };

export class SpeechError extends Error {
  constructor(public code: "no-speech" | "not-allowed" | "unavailable" | "aborted" | "network" | "mic-silent") {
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
/** Ends the current utterance and sends what was said (unlike stopListening, which throws it away). */
let activeFinish: (() => void) | null = null;
/** True while the person holds the mic button: no automatic end at all. */
let holding = false;
/** Goes up on every cancel: a listen still connecting or uploading sees it and gives up instead of opening the mic. */
let cancels = 0;

/** Cancel listening: nothing that was said is used. */
export function stopListening() {
  cancels++;
  activeRecognition?.abort();
  activeRecognition = null;
  activeRecorderStop?.();
  activeRecorderStop = null;
  activeFinish = null;
  holding = false;
}

/** "I'm done": stop listening now and use what was said (tap the mic, or release it after holding). */
export function finishListening() {
  holding = false;
  if (activeFinish) return activeFinish();
  activeRecognition?.stop(); // the phone's recogniser delivers its result on stop()
}

/** Hold-to-talk: while held, the turn never ends by itself. */
export function holdListening(on: boolean) {
  holding = on;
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

// ---------------------------------------------------------------- the microphone (one per conversation)

/**
 * One mic stream + one AudioContext, shared by listening, live words and barge-in.
 * Android Chrome can hand back a silent track when a page opens the mic repeatedly with different
 * settings, or creates/closes many AudioContexts — so we open once, reuse, and release after a pause.
 */
type Mic = { stream: MediaStream; ctx: AudioContext; source: MediaStreamAudioSourceNode; sink: GainNode };
let mic: Mic | null = null;
let micOpening: Promise<Mic> | null = null;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;
const MIC_CONSTRAINTS: MediaTrackConstraints = { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true };

function micAlive(m: Mic | null): m is Mic {
  return !!m && m.ctx.state !== "closed" && m.stream.getAudioTracks().some((t) => t.readyState === "live" && t.enabled);
}

async function acquireMic(): Promise<Mic> {
  clearTimeout(releaseTimer);
  if (micAlive(mic)) {
    if (mic.ctx.state === "suspended") await mic.ctx.resume().catch(() => {});
    return mic;
  }
  releaseMic();
  micOpening ??= (async () => {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: MIC_CONSTRAINTS });
    } catch {
      throw new SpeechError("not-allowed");
    }
    const ctx = new AudioContext();
    if (ctx.state === "suspended") await ctx.resume().catch(() => {});
    const source = ctx.createMediaStreamSource(stream);
    // Keep the graph pulled on every browser: route analysis nodes into a silent output.
    const sink = ctx.createGain();
    sink.gain.value = 0;
    sink.connect(ctx.destination);
    return { stream, ctx, source, sink };
  })().finally(() => (micOpening = null));
  mic = await micOpening;
  return mic;
}

/** Close the mic now (reset, leaving voice mode, page hidden). */
export function releaseMic() {
  clearTimeout(releaseTimer);
  if (!mic) return;
  mic.stream.getTracks().forEach((t) => t.stop());
  try {
    mic.source.disconnect();
  } catch {}
  void mic.ctx.close().catch(() => {});
  mic = null;
}
/** Keep the mic open briefly between turns (no re-open glitches), then close it. */
function releaseMicSoon(ms = 15_000) {
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(releaseMic, ms);
}
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => document.hidden && releaseMic());
}

/** What happened on the last listen — shown on the mic check screen (?mic=1). */
export type ListenInfo = { path: "live" | "upload" | "browser"; ms: number; error?: string; peak: number; sampleRate?: number };
export let lastListen: ListenInfo | null = null;
const note = (info: ListenInfo) => (lastListen = info);

function analyser(m: Mic) {
  const an = m.ctx.createAnalyser();
  an.fftSize = 1024;
  m.source.connect(an);
  an.connect(m.sink);
  const buf = new Float32Array(an.fftSize);
  return {
    rms() {
      an.getFloatTimeDomainData(buf);
      let sum = 0;
      for (const x of buf) sum += x * x;
      return Math.sqrt(sum / buf.length);
    },
    stop() {
      try {
        m.source.disconnect(an);
        an.disconnect();
      } catch {}
    },
  };
}

/** A mic that delivers (near-)digital silence is broken, not a quiet person. */
const DEAD_MIC_RMS = 0.0002;
let micSilentStrikes = 0; // after a dead mic, the next turns use the phone's own recogniser

/** Record until the person stops (adaptive silence, see endpoint-policy.ts), then send to Sarvam. */
async function recordUtterance(onLevel?: (level: number) => void, ep: Endpointing = DEFAULT_ENDPOINT, onOpen?: () => void): Promise<{ blob: Blob; peak: number }> {
  // (manual mode: the person ends the turn; a long pause is only a safety net, and never while holding)
  const at = cancels;
  const m = await acquireMic();
  if (at !== cancels) {
    releaseMic();
    throw new SpeechError("aborted");
  }
  const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((t) => MediaRecorder.isTypeSupported(t));
  const recorder = new MediaRecorder(m.stream, mime ? { mimeType: mime } : undefined);
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const level = analyser(m);

  return new Promise((resolve, reject) => {
    let heardSpeech = false;
    let speechMs = 0;
    let peak = 0;
    let floor = 0;
    let samples = 0;
    let lastLoud = performance.now();
    const startedAt = performance.now();
    let aborted = false;
    let finished = false;

    const cleanup = () => {
      clearInterval(timer);
      level.stop();
      activeRecorderStop = null;
      activeFinish = null;
      releaseMicSoon();
    };
    recorder.onstop = () => {
      cleanup();
      if (aborted) return reject(new SpeechError("aborted"));
      // When the person says "done", send even quiet speech the level meter missed: Sarvam decides.
      if (!heardSpeech && !(finished && peak >= DEAD_MIC_RMS * 20)) return reject(new SpeechError(peak < DEAD_MIC_RMS ? "mic-silent" : "no-speech"));
      resolve({ blob: new Blob(chunks, { type: recorder.mimeType || "audio/webm" }), peak });
    };
    activeRecorderStop = () => {
      aborted = true;
      if (recorder.state !== "inactive") recorder.stop();
    };
    activeFinish = () => {
      finished = true;
      if (recorder.state !== "inactive") recorder.stop();
    };

    const timer = setInterval(() => {
      const rms = level.rms();
      peak = Math.max(peak, rms);
      onLevel?.(Math.min(1, rms * 8));
      const now = performance.now();
      // Adaptive threshold: a little above this room's background level (first ~0.4 s), within sane bounds.
      if (samples < 4) floor = (floor * samples + rms) / ++samples;
      const threshold = Math.min(0.045, Math.max(0.012, floor * 2.5));
      if (rms > threshold) {
        speechMs += 100;
        if (speechMs >= 200) heardSpeech = true; // one click or beep is not speech
        lastLoud = now;
      }
      const silentFor = now - lastLoud;
      // A very short burst ("उम्म…") is often a hesitation: give a little longer before ending the turn.
      const needed = holding ? Infinity : ep.silenceMs + (speechMs < 500 ? 400 : 0);
      // A dead mic (pure silence) is detected quickly instead of waiting out the whole timeout.
      const dead = !heardSpeech && peak < DEAD_MIC_RMS && now - startedAt > 2500;
      const waitedTooLong = !heardSpeech && !holding && now - startedAt > ep.startTimeoutMs;
      if ((heardSpeech && silentFor > needed) || now - startedAt > ep.maxMs || waitedTooLong || dead) {
        if (recorder.state !== "inactive") recorder.stop();
      }
    }, 100);
    recorder.start();
    onOpen?.();
  });
}

async function sarvamListen(lang: Lang, onLevel?: (l: number) => void, onProcessing?: () => void, ep?: Endpointing, keyterms?: string[], onOpen?: () => void): Promise<string> {
  const t0 = performance.now();
  const { blob, peak } = await recordUtterance(onLevel, ep, onOpen);
  onProcessing?.();
  if (blob.size > 2_000_000) throw new SpeechError("no-speech");
  const transcript = await uploadSpeech(blob, lang, keyterms);
  note({ path: "upload", ms: Math.round(performance.now() - t0), peak, sampleRate: mic?.ctx.sampleRate, error: transcript ? undefined : "empty transcript" });
  if (!transcript) throw new SpeechError("no-speech");
  return transcript;
}

async function uploadSpeech(blob: Blob, lang: Lang, keyterms?: string[]): Promise<string> {
  const form = new FormData();
  form.append("file", blob, blob.type.includes("wav") ? "speech.wav" : blob.type.includes("mp4") ? "speech.m4a" : "speech.webm");
  form.append("lang", lang);
  if (keyterms?.length) form.append("keyterms", JSON.stringify(keyterms));
  const r = await fetch("/api/stt", { method: "POST", body: form });
  if (!r.ok) throw new SpeechError("network");
  return (((await r.json()) as { transcript?: string }).transcript ?? "").trim();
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
let liveRetryAt = 0; // after a failure, record-then-upload until this time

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
const workletLoaded = new WeakSet<AudioContext>();

class LiveUnavailable extends Error {}

const RATE = 16_000;
/** The REST recogniser takes up to 30 s; the newest words matter most. */
const MAX_UPLOAD_SAMPLES = 29 * RATE;
/** Live words failed: use record-then-upload for this long, then try live again. */
const LIVE_RETRY_MS = 60_000;

const rmsOf = (pcm: Int16Array) => {
  let sum = 0;
  for (const x of pcm) sum += (x / 0x8000) ** 2;
  return Math.sqrt(sum / (pcm.length || 1));
};

/** 16 kHz mono 16-bit chunks → a WAV file. */
export function wavBlob(chunks: ArrayBuffer[]): Blob {
  let parts = chunks.map((c) => new Int16Array(c));
  let total = parts.reduce((n, p) => n + p.length, 0);
  while (total > MAX_UPLOAD_SAMPLES && parts.length > 1) {
    total -= parts[0].length;
    parts = parts.slice(1);
  }
  const head = new DataView(new ArrayBuffer(44));
  const str = (at: number, s: string) => [...s].forEach((c, i) => head.setUint8(at + i, c.charCodeAt(0)));
  str(0, "RIFF");
  head.setUint32(4, 36 + total * 2, true);
  str(8, "WAVEfmt ");
  head.setUint32(16, 16, true);
  head.setUint16(20, 1, true);
  head.setUint16(22, 1, true);
  head.setUint32(24, RATE, true);
  head.setUint32(28, RATE * 2, true);
  head.setUint16(32, 2, true);
  head.setUint16(34, 16, true);
  str(36, "data");
  head.setUint32(40, total * 2, true);
  return new Blob([head.buffer, ...parts.map((p) => p.slice().buffer)], { type: "audio/wav" });
}

async function loadWorklet(ctx: AudioContext): Promise<void> {
  if (workletLoaded.has(ctx)) return;
  const moduleUrl = URL.createObjectURL(new Blob([PCM_WORKLET], { type: "application/javascript" }));
  try {
    await ctx.audioWorklet.addModule(moduleUrl);
    workletLoaded.add(ctx);
  } finally {
    URL.revokeObjectURL(moduleUrl);
  }
}

/** The moment before barge-in fired (the first words said over the assistant), handed to the next listen. */
let preRoll: { chunks: ArrayBuffer[]; at: number } | null = null;

/**
 * Stream the mic to Sarvam's realtime STT through our relay: partial words show up while the person
 * is still speaking, and the turn ends on Sarvam's voice-activity detection.
 *
 * What was said is never lost: recording starts with the mic, not with the connection, and everything is
 * kept until the turn ends. If the live service is slow or drops out, the turn carries on and the recording
 * is uploaded instead. Throws LiveUnavailable only when this browser can't capture that way at all.
 */
async function liveListen(
  url: string,
  lang: Lang,
  onLevel?: (l: number) => void,
  onInterim?: (t: string) => void,
  onProcessing?: () => void,
  ep: Endpointing = DEFAULT_ENDPOINT,
  keyterms: string[] = [],
  onOpen?: () => void,
): Promise<string> {
  const t0 = performance.now();
  const at = cancels;
  // Connect while the mic opens. The handlers are set here, at once: the server's first messages can
  // arrive before the mic is ready, and missing "ready" used to throw away everything said after it.
  const ws = new WebSocket(url);
  ws.binaryType = "arraybuffer";
  let onMessage: (msg: LiveMsg) => void = () => {};
  let onLost: (why: string) => void = () => {};
  const early: LiveMsg[] = [];
  let lost: string | undefined;
  onMessage = (msg) => void early.push(msg);
  const lose = (why: string) => {
    lost ??= why;
    onLost(why);
  };
  let pump = () => {};
  ws.onopen = () => {
    // Sarvam closes short segments quickly; this side decides when the turn is over (grace / manual).
    ws.send(JSON.stringify({ type: "start", lang, silenceMs: SERVER_SILENCE_MS, keyterms }));
    pump();
  };
  ws.onerror = () => lose("socket error");
  ws.onclose = () => lose("socket closed");
  ws.onmessage = (e) => {
    try {
      onMessage(JSON.parse(String(e.data)) as LiveMsg);
    } catch {
      /* not ours */
    }
  };

  let m: Mic;
  try {
    m = await acquireMic();
    await loadWorklet(m.ctx);
  } catch (e) {
    ws.close();
    throw e instanceof SpeechError ? e : new LiveUnavailable();
  }
  if (at !== cancels) {
    ws.close();
    releaseMic();
    throw new SpeechError("aborted");
  }

  return new Promise<string>((resolve, reject) => {
    const node = new AudioWorkletNode(m.ctx, "pcm16");
    const startedAt = performance.now();
    /** Everything recorded this turn, and how much of it the live service has. */
    const audio: ArrayBuffer[] = [];
    let sent = 0;
    let live = true;
    let heard = false; // the service heard speech
    let ready = false;
    let latest = "";
    let finalText = "";
    let done = false;
    let ending = false;
    let peak = 0;
    let speaking = false; // the service heard speech it has not written down yet
    let lastVoice = 0; // last time Sarvam reported speech or words
    let grace: ReturnType<typeof setTimeout> | undefined;
    // Our own ear, for when the live service can't tell us whether someone is speaking.
    let recent: number[] = [];
    let voiceMs = 0;
    let lastLoud = startedAt;

    const words = () => [finalText, latest].filter(Boolean).join(" ").trim();

    const end = (fn: () => void, error?: string) => {
      if (done) return;
      done = true;
      clearInterval(timer);
      clearTimeout(grace);
      activeFinish = null;
      activeRecorderStop = null;
      node.port.onmessage = null;
      try {
        m.source.disconnect(node);
        node.disconnect();
      } catch {}
      try {
        if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "end" }));
        ws.close();
      } catch {}
      releaseMicSoon();
      note({ path: live ? "live" : "upload", ms: Math.round(performance.now() - t0), peak, sampleRate: m.ctx.sampleRate, error });
      fn();
    };
    /** Use the words we have; a turn where nobody spoke is "no speech". */
    const resolveText = () => {
      const t = words();
      if (!t && heard) return void upload("no live words");
      end(() => (t ? resolve(t) : reject(new SpeechError("no-speech"))), t ? undefined : "no words");
    };
    /** The live service failed: send the recording. Whatever it did hear is kept if the upload fails too. */
    const upload = (why: string) => {
      if (done) return;
      const t = words();
      live = false;
      onProcessing?.();
      end(() => {
        uploadSpeech(wavBlob(audio), lang, keyterms).then(
          (full) => (full || t ? resolve(full || t) : reject(new SpeechError("no-speech"))),
          (e) => (t ? resolve(t) : reject(e)),
        );
      }, why);
    };
    const goOffline = (why: string) => {
      if (done || !live) return;
      live = false;
      liveRetryAt = performance.now() + LIVE_RETRY_MS;
      clearTimeout(grace);
      lastLoud = Math.max(lastLoud, performance.now() - 400);
      note({ path: "upload", ms: Math.round(performance.now() - t0), peak, error: why });
      if (ending) upload(why);
    };
    activeRecorderStop = () => end(() => reject(new SpeechError("aborted")), "aborted");
    /** Send now: ask Sarvam for the last words (flush), then use everything heard. */
    const finishNow = () => {
      if (done || ending) return;
      ending = true;
      clearTimeout(grace);
      if (!live || !ready) return voiceMs >= 200 || heard || peak >= DEAD_MIC_RMS * 20 ? upload("live service not ready") : end(() => reject(new SpeechError("no-speech")), "no speech");
      onProcessing?.();
      // Every word is already in, and nobody has made a sound since: nothing to wait for.
      if (finalText && !latest && !speaking && performance.now() - lastLoud > 1200) return resolveText();
      pump();
      try {
        ws.send(JSON.stringify({ type: "end" }));
      } catch {}
      setTimeout(() => !done && resolveText(), 2600); // normally the last final arrives well before this
    };
    activeFinish = finishNow;

    const hear = (pcm: ArrayBuffer) => {
      const rms = rmsOf(new Int16Array(pcm));
      // Louder than this room's background: the quietest moment of the last 3 s.
      recent = [...recent, rms].slice(-30);
      const threshold = Math.min(0.12, Math.max(0.012, Math.min(...recent) * 2.5));
      if (rms > threshold) {
        voiceMs += 100;
        lastLoud = performance.now();
      }
    };
    pump = () => {
      if (!live || done || ws.readyState !== WebSocket.OPEN) return;
      for (; sent < audio.length; sent++) ws.send(audio[sent]);
    };
    if (preRoll && performance.now() - preRoll.at < 1500) {
      audio.push(...preRoll.chunks);
      voiceMs += 400; // it took that much voice to interrupt
    }
    preRoll = null;

    node.port.onmessage = (e: MessageEvent<{ level?: number; pcm?: ArrayBuffer }>) => {
      if (e.data.level !== undefined) {
        peak = Math.max(peak, e.data.level);
        onLevel?.(Math.min(1, e.data.level * 8));
      }
      if (e.data.pcm && !ending) {
        audio.push(e.data.pcm);
        hear(e.data.pcm);
        pump();
      }
    };
    m.source.connect(node);
    node.connect(m.sink);

    onMessage = (msg) => {
      if (done || !live) return;
      const now = performance.now();
      if (msg.type === "ready") ready = true;
      else if (msg.type === "speech_start") {
        heard = true;
        speaking = true;
        lastVoice = now;
        clearTimeout(grace); // they kept talking after a pause: same turn
      } else if (msg.type === "partial" && msg.text) {
        heard = true;
        lastVoice = now;
        clearTimeout(grace);
        latest = msg.text;
        onInterim?.(words());
      } else if (msg.type === "final") {
        lastVoice = now;
        speaking = false;
        // An empty final after good live words keeps those words.
        const said = msg.text?.trim() || latest;
        if (said) finalText = (finalText ? finalText + " " : "") + said;
        latest = "";
        if (finalText) onInterim?.(finalText);
        if (done) return; // the words themselves ended the turn
        if (ending) resolveText();
        // A pause closed a segment. Automatic mode: wait a little for more speech, then send.
        // Manual mode: keep listening until the person taps / releases (or the long safety pause).
        else if (!ep.manual && !holding && (finalText || heard)) {
          clearTimeout(grace);
          grace = setTimeout(resolveText, ep.graceMs);
        }
      } else if (msg.type === "error") goOffline(`server ${msg.code ?? "error"}`);
    };
    onLost = (why) => {
      if (done || !live) return;
      if (ending && words()) resolveText();
      else goOffline(why);
    };
    early.splice(0).forEach((msg) => onMessage(msg));
    if (lost) onLost(lost);

    const timer = setInterval(() => {
      const now = performance.now();
      const age = now - startedAt;
      if (live && !ready && now - t0 > 4000) goOffline("server not ready");
      if (ending) return;
      if (!heard && peak < DEAD_MIC_RMS && age > 2500) end(() => reject(new SpeechError("mic-silent")), "mic silent");
      else if (age > ep.maxMs) finishNow();
      else if (holding) return;
      else if (live && ready) {
        // The live service is listening: it knows speech from a fan or a TV better than a level meter.
        if (!heard && age > ep.startTimeoutMs) end(() => reject(new SpeechError("no-speech")), "no speech");
        // Manual mode safety net: a long pause sends what was said. Automatic: the service went quiet on us.
        else if (heard && now - lastVoice > ep.silenceMs + (ep.manual ? 0 : 3000) && now - lastLoud > ep.silenceMs) finishNow();
      } else if (!live) {
        if (voiceMs < 200 && !heard && age > ep.startTimeoutMs) end(() => reject(new SpeechError("no-speech")), "no speech");
        else if ((voiceMs >= 200 || heard) && now - lastLoud > ep.silenceMs) upload("live service lost");
      }
    }, 100);
    pump();
    onOpen?.();
  });
}
type LiveMsg = { type?: string; text?: string; code?: string };

export async function listen(
  lang: Lang,
  opts: { sarvam: boolean; onLevel?: (l: number) => void; onInterim?: (text: string) => void; onOpen?: () => void; onProcessing?: () => void; endpoint?: Endpointing; keyterms?: string[] },
): Promise<string> {
  const at = cancels;
  // After the mic delivered pure silence, use the phone's own recogniser (it opens the mic its own way).
  if (opts.sarvam && canRecordAudio() && !(micSilentStrikes > 0 && browserSttAvailable())) {
    try {
      const url = performance.now() < liveRetryAt ? null : liveSttUrl();
      if (url) {
        try {
          return await liveListen(url, lang, opts.onLevel, opts.onInterim, opts.onProcessing, opts.endpoint, opts.keyterms, opts.onOpen);
        } catch (e) {
          if (at !== cancels) throw new SpeechError("aborted");
          if (!(e instanceof LiveUnavailable)) throw e;
          liveRetryAt = Infinity; // this browser can't stream the mic: record-then-upload from here on
        }
      }
      return await sarvamListen(lang, opts.onLevel, opts.onProcessing, opts.endpoint, opts.keyterms, opts.onOpen);
    } catch (e) {
      if (at !== cancels) throw new SpeechError("aborted"); // never reopen the mic after a cancel
      if (e instanceof SpeechError && e.code === "mic-silent") {
        micSilentStrikes++;
        releaseMic(); // re-open fresh next time
        if (!browserSttAvailable()) throw e;
        /* fall through to the phone's recogniser now */
      } else if (e instanceof SpeechError && (e.code === "no-speech" || e.code === "aborted" || e.code === "not-allowed")) throw e;
      /* network / server error → try the browser recogniser */
    }
  }
  const t0 = performance.now();
  const silentMic = micSilentStrikes > 0;
  releaseMic(); // the browser recogniser needs the mic to itself
  try {
    opts.onOpen?.();
    // After a silent mic, words are shown only once they are real: recognisers invent a "hello" out of silence.
    const text = await browserListen(lang, silentMic ? (t) => !inventedFromSilence(t) && opts.onInterim?.(t) : opts.onInterim);
    if (silentMic && inventedFromSilence(text)) throw new SpeechError("mic-silent");
    note({ path: "browser", ms: Math.round(performance.now() - t0), peak: -1 });
    return text;
  } catch (e) {
    note({ path: "browser", ms: Math.round(performance.now() - t0), peak: -1, error: e instanceof SpeechError ? e.code : "error" });
    if (silentMic && e instanceof SpeechError && e.code === "no-speech") throw new SpeechError("mic-silent"); // nobody spoke: not "unclear"
    throw e;
  }
}

/** Only a greeting or a hum, nothing that answers or asks anything ("yes" and "no" are real answers). */
const FILLER_WORD = /^(hello|helo|hallo|hi|hey|namaste|namaskar|ji|hmm+|um+|uh+|ok|okay|thanks?|you|हेलो|हैलो|हलो|हाय|नमस्ते|नमस्कार|जी|हम्म|उम्म|ओके|धन्यवाद|ହେଲୋ|ହାଲୋ|ନମସ୍କାର|ଜୀ|ଧନ୍ୟବାଦ)$/iu;
export const inventedFromSilence = (text: string): boolean =>
  text.normalize("NFC").split(/[\s।,.!?]+/u).filter(Boolean).every((w) => FILLER_WORD.test(w));

export function speechInputAvailable(sarvam: boolean) {
  return (sarvam && canRecordAudio()) || browserSttAvailable();
}

// ---------------------------------------------------------------- barge-in (talking over the assistant)

/**
 * While the assistant is speaking, listen for the person talking over it. Sustained voice above an
 * echo-safe level (~0.35 s) calls onSpeech once. Returns a stop function. Uses the shared, echo-cancelled
 * mic. Only the last second is held in memory, so that the words that interrupted are not cut off; it is
 * dropped when nobody interrupts. If the mic can't open, it silently does nothing.
 */
export function watchForBargeIn(onSpeech: () => void, opts: { threshold?: number; holdMs?: number } = {}): () => void {
  const threshold = opts.threshold ?? 0.08; // the shared mic has auto-gain, so stay well above echo
  const holdMs = opts.holdMs ?? 400;
  let stopped = false;
  let cleanup = () => {};
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || micSilentStrikes > 0) return () => {};
  acquireMic()
    .then((m) => {
      if (stopped) return releaseMicSoon();
      const level = analyser(m);
      let last: ArrayBuffer[] = [];
      let tap: AudioWorkletNode | undefined;
      if (liveSttUrl())
        void loadWorklet(m.ctx)
          .then(() => {
            if (stopped) return;
            tap = new AudioWorkletNode(m.ctx, "pcm16");
            tap.port.onmessage = (e: MessageEvent<{ pcm?: ArrayBuffer }>) => {
              if (e.data.pcm) last = [...last, e.data.pcm].slice(-10);
            };
            m.source.connect(tap);
            tap.connect(m.sink);
          })
          .catch(() => {});
      let loudFor = 0;
      const timer = setInterval(() => {
        loudFor = level.rms() > threshold ? loudFor + 50 : 0;
        if (loudFor >= holdMs) {
          preRoll = last.length ? { chunks: last, at: performance.now() } : null;
          cleanup();
          onSpeech();
        }
      }, 50);
      cleanup = () => {
        clearInterval(timer);
        stopped = true;
        level.stop();
        if (tap) {
          tap.port.onmessage = null;
          try {
            m.source.disconnect(tap);
            tap.disconnect();
          } catch {}
        }
        releaseMicSoon();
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

// ---------------------------------------------------------------- mic check (?mic=1)

/** Live mic diagnostics for the check screen: opens the shared mic and reports its level every 100 ms. */
export async function micProbe(onTick: (t: { rms: number; ctxState: string; sampleRate: number; track: string; settings: string }) => void): Promise<() => void> {
  const m = await acquireMic();
  const level = analyser(m);
  const track = m.stream.getAudioTracks()[0];
  const st = track?.getSettings?.() ?? {};
  const settings = `ec=${String(st.echoCancellation)} ns=${String(st.noiseSuppression)} agc=${String(st.autoGainControl)} rate=${String(st.sampleRate ?? "?")}`;
  const timer = setInterval(() => onTick({ rms: level.rms(), ctxState: m.ctx.state, sampleRate: m.ctx.sampleRate, track: `${track?.label || "mic"} (${track?.readyState}${track?.muted ? ", muted" : ""})`, settings }), 100);
  return () => {
    clearInterval(timer);
    level.stop();
    releaseMicSoon(2000);
  };
}
