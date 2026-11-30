// Timestamped transcript of each raw clip: finds speech with silencedetect, then sends each piece
// (≤ 10 s) to Sarvam speech-to-text twice — native script and English translation.
// Output: tools/out/<clip>.txt and .json. Usage: node tools/analyze.mjs [clip-prefix]
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { sarvamKey } from "./env.mjs";

const KEY = sarvamKey();
const ff = (args) => execFileSync("npx", ["remotion", "ffmpeg", "-hide_banner", ...args], { shell: true, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 26 });
const ffErr = (args) => { try { execFileSync("npx", ["remotion", "ffmpeg", "-hide_banner", ...args], { shell: true, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 26 }); return ""; } catch (e) { return String(e.stderr); } };
mkdirSync("tools/out/wav", { recursive: true });
const only = process.argv[2];
const LANG = { "03": "od-IN" };

for (const f of readdirSync("../clips").filter((x) => x.endsWith(".mp4") && (!only || x.startsWith(only)))) {
  const id = f.slice(0, 2);
  const wav = `tools/out/wav/${id}.wav`;
  ff(["-y", "-i", `"../clips/${f}"`, "-ac", "1", "-ar", "16000", wav]);
  // silencedetect prints to stderr; force a non-zero exit with -f null so we can read it
  const log = (() => { try { return execFileSync("npx", ["remotion", "ffmpeg", "-hide_banner", "-i", wav, "-af", "silencedetect=noise=-38dB:d=0.7", "-f", "null", "-"], { shell: true, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) ; } catch (e) { return String(e.stderr ?? ""); } })();
  const total = Number(/Duration: (\d+):(\d+):([\d.]+)/.exec(ffErr(["-i", wav]))?.slice(1).reduce((a, x, i) => a + Number(x) * [3600, 60, 1][i], 0));
  const sil = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  // speech = gaps between silences
  let speech = []; let t = 0;
  for (const [s, e] of sil) { if (s - t > 0.3) speech.push([t, s]); t = e; }
  if (total - t > 0.3) speech.push([t, total]);
  // merge close pieces, cap at 25 s
  const chunks = [];
  for (const [s, e] of speech) {
    const last = chunks.at(-1);
    if (last && s - last[1] < 0.8 && e - last[0] <= 10) last[1] = e;
    else for (let a = s; a < e; a += 10) chunks.push([a, Math.min(e, a + 10)]);
  }
  const rows = [];
  for (const [s, e] of chunks) {
    const piece = `tools/out/wav/${id}_piece.wav`;
    ff(["-y", "-ss", String(Math.max(0, s - 0.15)), "-i", wav, "-t", String(e - s + 0.3), piece]);
    const call = async (mode) => {
      const fd = new FormData();
      fd.append("file", new Blob([readFileSync(piece)], { type: "audio/wav" }), "a.wav");
      fd.append("model", "saaras:v3");
      fd.append("mode", mode);
      fd.append("language_code", LANG[id] ?? "hi-IN");
      const r = await fetch("https://api.sarvam.ai/speech-to-text", { method: "POST", headers: { "api-subscription-key": KEY }, body: fd });
      const j = await r.json().catch(() => ({}));
      return r.ok ? j.transcript ?? "" : `[err ${r.status} ${JSON.stringify(j).slice(0, 120)}]`;
    };
    const [native, en] = [await call("transcribe"), await call("translate")];
    rows.push({ start: +s.toFixed(2), end: +e.toFixed(2), native, en });
  }
  writeFileSync(`tools/out/${id}.json`, JSON.stringify({ file: f, total, rows }, null, 1));
  writeFileSync(`tools/out/${id}.txt`, rows.map((r) => `${r.start.toFixed(1).padStart(6)}–${r.end.toFixed(1).padEnd(6)} ${r.native}\n               EN: ${r.en}`).join("\n"));
  console.log(`${id}: ${rows.length} pieces, ${total.toFixed(0)} s`);
}
