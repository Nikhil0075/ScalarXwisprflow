import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allPhrases, phraseKey } from "../lib/audio/phrases";
import { FIELDS, T } from "../lib/core/fields";
import { promptFor, newSession, applyInput, nextStep } from "../lib/core/session";

const manifestPath = path.join("public", "audio", "manifest.json");
const have = fs.existsSync(manifestPath);

describe.skipIf(!have)("pre-recorded audio", () => {
  const m = have ? (JSON.parse(fs.readFileSync(manifestPath, "utf8")) as { entries: { key: string; file: string }[] }) : { entries: [] };
  const keys = new Set(m.entries.map((e) => e.key));

  it("has a clip for every filler and fixed prompt (re-run `npm run audio:build` after editing wording)", () => {
    const missing = allPhrases().filter((p) => !keys.has(phraseKey(p.lang, p.text)));
    expect(missing.map((p) => `${p.lang}: ${p.text}`)).toEqual([]);
  });

  it("every clip file exists and is a real MP3", () => {
    for (const e of m.entries) {
      const f = path.join("public", "audio", e.file);
      expect(fs.existsSync(f), e.file).toBe(true);
      expect(fs.statSync(f).size, e.file).toBeGreaterThan(2000);
    }
  });

  it("the questions the app actually asks hit the cache", () => {
    for (const lang of ["hi", "en", "or"] as const) {
      let s = applyInput(newSession(lang), { type: "need", need: "pension" }).session;
      const st = nextStep(s);
      expect(keys.has(phraseKey(lang, promptFor(s, st))), `${lang} ${promptFor(s, st)}`).toBe(true);
      expect(keys.has(phraseKey(lang, T.greet[lang]))).toBe(true);
      s = applyInput(newSession(lang), { type: "need", need: "farm_income" }).session;
      expect(keys.has(phraseKey(lang, promptFor(s, nextStep(s))))).toBe(true);
    }
    expect(Object.keys(FIELDS).length).toBeGreaterThan(8);
  });
});
