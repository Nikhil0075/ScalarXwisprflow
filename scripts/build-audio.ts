/**
 * Pre-records fillers and fixed prompts with Sarvam Bulbul (same voice as live speech).
 *   npm run audio:build            # only missing / changed files
 *   npm run audio:build -- --force # re-record everything
 * Output: public/audio/<lang>/<id>.mp3 and public/audio/manifest.json (committed; the app needs no key to play them).
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { allPhrases, phraseKey, type Phrase } from "../lib/audio/phrases";

const KEY = process.env.SARVAM_API_KEY?.trim();
if (!KEY) {
  console.error("SARVAM_API_KEY is not set (put it in .env and run with --env-file=.env).");
  process.exit(1);
}
const MODEL = process.env.SARVAM_TTS_MODEL || "bulbul:v3";
const SPEAKER = process.env.SARVAM_TTS_SPEAKER || "priya";
const LOCALE: Record<string, string> = { hi: "hi-IN", en: "en-IN", or: "od-IN" };
const OUT = path.join(process.cwd(), "public", "audio");
const force = process.argv.includes("--force");

interface Entry {
  key: string;
  lang: string;
  id: string;
  kind: Phrase["kind"];
  filler?: string;
  text: string;
  file: string;
  hash: string;
  bytes: number;
}

const manifestPath = path.join(OUT, "manifest.json");
const old: { entries?: Entry[] } = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
const oldByFile = new Map((old.entries ?? []).map((e) => [e.file, e]));

async function tts(text: string, lang: string): Promise<Buffer> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch("https://api.sarvam.ai/text-to-speech", {
        method: "POST",
        headers: { "api-subscription-key": KEY!, "Content-Type": "application/json" },
        body: JSON.stringify({ text, target_language_code: LOCALE[lang], model: MODEL, speaker: SPEAKER, pace: 0.9, speech_sample_rate: 22050, output_audio_codec: "mp3" }),
        signal: AbortSignal.timeout(30_000),
      });
      if (r.ok) {
        const j = (await r.json()) as { audios?: string[] };
        if (j.audios?.[0]) return Buffer.from(j.audios[0], "base64");
      }
      console.warn(`  retry ${attempt} (HTTP ${r.status})`);
    } catch (e) {
      // Flaky routes to the API host happen; back off and try again.
      console.warn(`  retry ${attempt} (${(e as { cause?: { code?: string } }).cause?.code ?? (e as Error).message})`);
    }
    await new Promise((res) => setTimeout(res, 1500 * attempt));
  }
  throw new Error(`TTS failed: ${lang} ${text}`);
}

async function main() {
  const phrases = allPhrases();
  const entries: Entry[] = [];
  let made = 0;
  const failed: string[] = [];
  for (const p of phrases) {
    const file = `${p.lang}/${p.id}.mp3`;
    const hash = createHash("sha1").update(`${MODEL}|${SPEAKER}|${p.text}`).digest("hex").slice(0, 12);
    const abs = path.join(OUT, file);
    const prev = oldByFile.get(file);
    let bytes = prev?.bytes ?? 0;
    if (force || !prev || prev.hash !== hash || !fs.existsSync(abs)) {
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      try {
        const buf = await tts(p.text, p.lang);
        fs.writeFileSync(abs, buf);
        bytes = buf.length;
        made++;
        console.log(`  ✓ ${file}  ${p.text}`);
      } catch {
        // Keep going: a partial library is still useful; a re-run fills the gaps.
        failed.push(`${p.lang}: ${p.text}`);
        continue;
      }
    }
    entries.push({ key: phraseKey(p.lang, p.text), lang: p.lang, id: p.id, kind: p.kind, filler: p.filler, text: p.text, file, hash, bytes });
  }
  fs.writeFileSync(manifestPath, JSON.stringify({ voice: { model: MODEL, speaker: SPEAKER }, entries }, null, 1) + "\n");
  const total = entries.reduce((a, e) => a + e.bytes, 0);
  console.log(`\n${entries.length} clips (${made} recorded now), ${(total / 1e6).toFixed(2)} MB → public/audio/manifest.json`);
  if (failed.length) {
    console.log(`\n${failed.length} not recorded (network?) — run again to fill in:\n  ${failed.join("\n  ")}`);
    process.exitCode = 2;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
