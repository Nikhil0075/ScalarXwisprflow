"use client";

import { useEffect, useRef, useState } from "react";
import { detectSarvam, lastListen, listen, micProbe, releaseMic, SpeechError, type ListenInfo } from "@/lib/speech";

/**
 * Mic check — open /mic on the phone that has trouble. Shows whether the mic delivers sound, at what
 * level, and what the app's real listening path heard. Nothing is stored; nothing leaves the phone except
 * the test sentence, sent to speech-to-text exactly like in the app.
 */
export default function MicCheck() {
  const [tick, setTick] = useState<{ rms: number; ctxState: string; sampleRate: number; track: string; settings: string } | null>(null);
  const [peak, setPeak] = useState(0);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<{ text?: string; error?: string; info?: ListenInfo | null } | null>(null);
  const [busy, setBusy] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const [perm, setPerm] = useState("?");

  useEffect(() => {
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((p) => setPerm(p.state))
      .catch(() => setPerm("unknown"));
    return () => {
      stop.current?.();
      releaseMic();
    };
  }, []);

  async function startMeter() {
    setErr("");
    setPeak(0);
    try {
      stop.current?.();
      stop.current = await micProbe((t) => {
        setTick(t);
        setPeak((p) => Math.max(p, t.rms));
      });
    } catch (e) {
      setErr(e instanceof SpeechError ? e.code : String(e));
    }
  }

  async function tryListen() {
    stop.current?.();
    stop.current = null;
    setBusy(true);
    setResult(null);
    try {
      const sarvam = await detectSarvam();
      const text = await listen("hi", { sarvam, onLevel: (l) => setTick((t) => (t ? { ...t, rms: l / 8 } : t)) });
      setResult({ text, info: lastListen });
    } catch (e) {
      setResult({ error: e instanceof SpeechError ? e.code : String(e), info: lastListen });
    } finally {
      setBusy(false);
    }
  }

  const pct = Math.min(100, Math.round((tick?.rms ?? 0) * 800));
  const row = (k: string, v: string) => (
    <div className="flex justify-between gap-3 border-b border-cream-2 py-1.5 text-sm">
      <span className="text-ink-soft">{k}</span>
      <span className="text-right font-semibold break-all">{v}</span>
    </div>
  );

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 bg-cream px-4 py-6 text-ink">
      <h1 className="text-2xl font-bold">🎤 माइक जाँच · Mic check</h1>
      <p className="text-sm text-ink-soft">Step 1: tap the first button and talk — the bar should move. Step 2: tap the second button and say a sentence in Hindi. Then take one screenshot of this whole screen.</p>

      <button onClick={startMeter} className="press rounded-2xl bg-white px-4 py-3 text-lg font-bold shadow">1 · मीटर शुरू करें (Start meter)</button>
      <div className="h-6 w-full overflow-hidden rounded-full bg-white shadow-inner">
        <div className="h-full bg-gradient-to-r from-saffron to-coral transition-[width] duration-100" style={{ width: `${pct}%` }} />
      </div>
      {err && <p className="font-bold text-coral">Mic error: {err}</p>}

      <button onClick={tryListen} disabled={busy} className="press rounded-2xl bg-gradient-to-r from-saffron to-coral px-4 py-3 text-lg font-bold text-white shadow disabled:opacity-60">
        {busy ? "सुन रही हूँ… बोलिए" : "2 · बोलकर देखें (Say a sentence)"}
      </button>
      {result && (
        <div className="rounded-2xl bg-white p-3 shadow">
          {result.text ? <p className="text-lg font-bold">✅ {result.text}</p> : <p className="text-lg font-bold text-coral">❌ {result.error}</p>}
        </div>
      )}

      <section className="rounded-2xl bg-white p-3 shadow">
        {row("Permission", perm)}
        {row("Secure page", String(typeof window !== "undefined" && window.isSecureContext))}
        {row("Track", tick?.track ?? "-")}
        {row("Settings", tick?.settings ?? "-")}
        {row("Audio engine", tick ? `${tick.ctxState} @ ${tick.sampleRate} Hz` : "-")}
        {row("Level now / peak", tick ? `${tick.rms.toFixed(4)} / ${peak.toFixed(4)}` : "-")}
        {row("Last listen path", result?.info ? `${result.info.path}, ${result.info.ms} ms` : "-")}
        {row("Last listen peak", result?.info && result.info.peak >= 0 ? result.info.peak.toFixed(4) : "-")}
        {row("Last listen note", result?.info?.error ?? "-")}
        {row("Browser", typeof navigator !== "undefined" ? navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 90) : "-")}
      </section>
      <a href="/" className="text-center text-sm underline">← Sahayak Setu</a>
    </main>
  );
}
