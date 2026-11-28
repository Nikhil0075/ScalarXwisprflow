/**
 * Builds docs/odia-review.csv — every Odia string in the app, with its English meaning and location,
 * for a native speaker to correct. Open it in Excel / Google Sheets, fill "correction", send it back.
 *   npm run odia:review
 */
import fs from "node:fs";
import path from "node:path";

const ODIA = /[଀-୿]/;
const ROOT = path.resolve(__dirname, "..");
/** Files whose Odia is vocabulary the app *listens for*, not text it says or shows. */
const LISTEN = /lib[\\/](core[\\/](extract|normalize)|conversation[\\/]fast-path|knowledge[\\/]search)\.ts$/;

type Row = { category: string; where: string; english: string; odia: string };
const rows: Row[] = [];

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.name === "node_modules" || d.name.startsWith(".")) return [];
    return d.isDirectory() ? files(p) : /\.(ts|tsx)$/.test(d.name) ? [p] : [];
  });
}

const lit = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;

for (const file of ["lib", "components", "app"].flatMap((d) => files(path.join(ROOT, d)))) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (!ODIA.test(line)) return;
    const lits0 = [...line.matchAll(lit)].map((m) => m[1] ?? m[2] ?? m[3] ?? "");
    // Word lists (several short literals, no sentences) are recognition vocabulary.
    const wordList = lits0.length >= 4 && lits0.every((x) => x.length <= 24 && !/[।.?!]$/.test(x));
    const category = LISTEN.test(file) || wordList ? "words the app listens for" : "spoken / on screen";
    // English partner: an `en:` within the few lines around an `or:` entry.
    let english = "";
    if (/\bor\s*:/.test(line)) {
      for (let j = Math.max(0, i - 6); j <= Math.min(lines.length - 1, i + 6); j++) {
        const m = lines[j].match(/\ben\s*:\s*["'`]((?:[^"'`\\]|\\.)*)["'`]/);
        if (m) {
          english = m[1];
          if (j < i) continue; // prefer the closest one above
          break;
        }
      }
    }
    const literals = (l: string) => [...l.matchAll(lit)].map((m) => m[1] ?? m[2] ?? m[3] ?? "");
    const isEnglish = (x?: string) => x !== undefined && !["hi", "en", "or"].includes(x) &&!/[ऀ-୿]/.test(x) && /[a-z]{2}/i.test(x);
    const strs = literals(line);
    // `or: [ ...]` arrays: the matching `en: [ ...]` line nearby, same position.
    let enArray: string[] = [];
    if (/\bor\s*:\s*\[/.test(line)) {
      for (let j = Math.max(0, i - 4); j <= Math.min(lines.length - 1, i + 4); j++) {
        if (/\ben\s*:\s*\[/.test(lines[j])) enArray = literals(lines[j]);
      }
    }
    // Keyed entries inside an `or: { ... }` block: the same key earlier in the file, in English.
    const KEY = /^\s*"?([\w-]+)"?\s*:\s*[["'`]/;
    const key = line.match(KEY)?.[1];
    if (key && !enArray.length && !english) {
      for (let j = i - 1; j >= 0; j--) {
        const m = lines[j].match(KEY);
        if (m?.[1] === key) {
          const l = literals(lines[j]).filter((x) => x !== key);
          if (l.length && l.every((x) => isEnglish(x) || !/[ऀ-୿]/.test(x))) {
            enArray = l;
            break;
          }
        }
      }
    }
    let odiaIndex = 0;
    strs.forEach((s, k) => {
      if (!ODIA.test(s) || s.includes("${L(")) return;
      // Positional helpers L(hi, en, or) / T(hi, en, or): the English is the literal just before.
      const prev = k > 0 ? strs[k - 1] : literals(lines[i - 1] ?? "").at(-1);
      const prevIsKey = prev !== undefined && new RegExp(`["']${prev.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']\\s*:`).test(line);
      const en = isEnglish(prev) && !prevIsKey ? prev! : enArray[odiaIndex] ?? english;
      odiaIndex++;
      rows.push({ category, where: `${rel}:${i + 1}`, english: en, odia: s });
    });
  });
}

function walkJson(v: unknown, at: string, rel: string) {
  if (Array.isArray(v)) return v.forEach((x, i) => walkJson(x, `${at}[${i}]`, rel));
  if (!v || typeof v !== "object") return;
  const o = v as Record<string, unknown>;
  if (typeof o.or === "string" && ODIA.test(o.or)) {
    rows.push({ category: "scheme data", where: `${rel} ${at}`, english: typeof o.en === "string" ? o.en : "", odia: o.or });
  }
  for (const [k, x] of Object.entries(o)) if (k !== "or") walkJson(x, at ? `${at}.${k}` : k, rel);
}
for (const f of fs.readdirSync(path.join(ROOT, "data")).filter((f) => f.endsWith(".json"))) {
  walkJson(JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8")), "", `data/${f}`);
}

// One row per distinct text (keep every location).
const merged = new Map<string, Row & { n: number }>();
for (const r of rows) {
  const k = r.category + "\u0000" + r.odia;
  const m = merged.get(k);
  if (m) {
    m.n++;
    if (!m.english && r.english) m.english = r.english;
    if (m.where.split("; ").length < 3) m.where += "; " + r.where;
  } else merged.set(k, { ...r, n: 1 });
}
const order = ["spoken / on screen", "scheme data", "words the app listens for"];
const out = [...merged.values()].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.where.localeCompare(b.where));

const csv = (s: string) => `"${s.replace(/"/g, '""')}"`;
const header = ["id", "category", "odia", "english meaning", "correction (leave empty if OK)", "notes", "where"];
const body = out.map((r, i) => [String(i + 1), r.category, r.odia, r.english, "", "", r.where].map(csv).join(","));
fs.mkdirSync(path.join(ROOT, "docs"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "docs", "odia-review.csv"), "﻿" + [header.map(csv).join(","), ...body].join("\r\n") + "\r\n");
const by = (c: string) => out.filter((r) => r.category === c).length;
console.log(`docs/odia-review.csv: ${out.length} rows (${order.map((c) => `${by(c)} ${c}`).join(", ")})`);
