// Phrase-level transcript of one stretch of a clip: splits at short pauses (≥ 0.35 s) and
// transcribes each phrase (native script) so cuts and subtitles can be placed precisely.
// Usage: node tools/fine.mjs <clip-id> <from-s> <to-s> [lang]
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { sarvamKey } from "./env.mjs";

const [id, from, to, lang = "hi-IN"] = process.argv.slice(2);
const FF = "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe";
const run = (args) => {
  try {
    return execFileSync(FF, ["-hide_banner", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    return String(e.stderr ?? "");
  }
};
const wav = `tools/out/wav/${id}.wav`;
const a = Number(from), b = Number(to);
const log = spawnSync(FF, ["-hide_banner", "-ss", String(a), "-t", String(b - a), "-i", wav, "-af", "silencedetect=noise=-35dB:d=0.35", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const sil = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]) + a, Number(m[2]) + a]);
const speech = [];
let t = a;
for (const [s, e] of sil) {
  if (s - t > 0.25) speech.push([t, s]);
  t = e;
}
if (b - t > 0.25) speech.push([t, b]);
const KEY = sarvamKey();
for (const [s, e] of speech) {
  run(["-y", "-ss", String(Math.max(0, s - 0.1)), "-i", wav, "-t", String(e - s + 0.2), "tools/out/wav/fine.wav"]);
  const fd = new FormData();
  fd.append("file", new Blob([readFileSync("tools/out/wav/fine.wav")], { type: "audio/wav" }), "a.wav");
  fd.append("model", "saaras:v3");
  fd.append("mode", "transcribe");
  fd.append("language_code", lang);
  const r = await fetch("https://api.sarvam.ai/speech-to-text", { method: "POST", headers: { "api-subscription-key": KEY }, body: fd });
  const j = await r.json().catch(() => ({}));
  console.log(`${s.toFixed(1).padStart(6)}–${e.toFixed(1).padEnd(6)} ${r.ok ? j.transcript : "err " + r.status}`);
}
