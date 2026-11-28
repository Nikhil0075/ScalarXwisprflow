/**
 * Applies a reviewed docs/odia-review.csv: every row with a "correction" replaces that exact Odia text
 * everywhere it appears in lib/, components/, app/ and data/. Prints what changed; run the tests after.
 *   npm run odia:apply              (or: npm run odia:apply -- path/to/reviewed.csv)
 * Then re-record the voice clips: npm run audio:build
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "..");
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, "docs", "odia-review.csv");

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") row.push(cell), (cell = "");
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell), rows.push(row), (row = []), (cell = "");
    } else cell += c;
  }
  if (cell || row.length) row.push(cell), rows.push(row);
  return rows;
}

const [header, ...rows] = parseCsv(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
const col = (name: string) => header.findIndex((h) => h.toLowerCase().startsWith(name));
const [iOdia, iFix] = [col("odia"), col("correction")];
const fixes = rows.filter((r) => r[iFix]?.trim() && r[iFix].trim() !== r[iOdia]).map((r) => [r[iOdia], r[iFix].trim()] as const);
if (!fixes.length) {
  console.log("No corrections in", path.relative(ROOT, file));
  process.exit(0);
}

function walk(d: string): string[] {
  return fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(d, e.name);
    return e.isDirectory() ? walk(rel) : /\.(ts|tsx|json)$/.test(e.name) ? [rel] : [];
  });
}
const targets = ["lib", "components", "app", "data"].flatMap((d) => walk(d));
let changed = 0;
const missing: string[] = [];
for (const [from, to] of fixes) {
  let hits = 0;
  for (const rel of targets) {
    const p = path.join(ROOT, rel);
    let s = fs.readFileSync(p, "utf8");
    // Whole string literals only, so fixing a short word never rewrites it inside longer sentences.
    let n = 0;
    for (const q of ['"', "'", "`"]) {
      const parts = s.split(q + from + q);
      n += parts.length - 1;
      s = parts.join(q + to + q);
    }
    if (!n) continue;
    fs.writeFileSync(p, s);
    hits++;
    console.log(`${rel}: ${from}  →  ${to}`);
  }
  if (hits) changed++;
  else missing.push(from);
}
console.log(`\n${changed}/${fixes.length} corrections applied.`);
if (missing.length) console.log("Not found (already changed?):\n  " + missing.join("\n  "));
console.log("Next: npm test, then npm run audio:build to re-record the Odia clips.");
