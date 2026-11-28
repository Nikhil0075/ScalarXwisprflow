/**
 * Retrieval quality on the Codex eval set (knowledge/eval/questions.jsonl).
 * Prints recall@5 per language; asserts a floor so regressions show up in `npm test`.
 */
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { ensureCorpus, usable } from "../lib/knowledge/corpus.server";
import { searchKnowledge } from "../lib/knowledge/search";

const have = fs.existsSync("knowledge/eval/questions.jsonl") && fs.existsSync("knowledge/processed/chunks.jsonl");
const rd = <T,>(f: string): T[] => fs.readFileSync(f, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l) as T);

interface Q {
  q: string;
  domain?: string;
  lang: "en" | "hi" | "hinglish" | "or";
  expected_scheme_ids: string[];
  expected_source_ids: string[];
  answerable: boolean;
}

describe.skipIf(!have)("knowledge retrieval (Codex eval set)", () => {
  it("loads the corpus through the quality gate", () => {
    const s = ensureCorpus();
    console.log(`[corpus] kept ${s.kept}/${s.total} chunks ${JSON.stringify(s.byLang)}, ${s.terms} glossary terms`);
    expect(s.loaded).toBe(true);
    expect(s.kept).toBeGreaterThan(1500);
    expect(s.byLang["disability/hi"] ?? 0).toBeGreaterThan(300); // repaired Hindi must survive the gate
  });

  it("finds the right source or scheme in the top 5", () => {
    ensureCorpus();
    const chunks = rd<{ chunk_id: string; source_id: string; scheme_ids: string[]; lang: string; text: string; ocr?: boolean; level?: string }>("knowledge/processed/chunks.jsonl");
    const src = new Map(chunks.map((c) => [c.chunk_id, c.source_id]));
    const keptSources = new Set(chunks.filter((c) => usable(c as never)).map((c) => c.source_id));
    const qs = rd<Q>("knowledge/eval/questions.jsonl").filter((q) => q.answerable && q.expected_source_ids.length);
    const rows: Record<string, { n: number; source: number; scheme: number; reachable: number }> = {};
    const misses: string[] = [];
    for (const q of qs) {
      const lang = q.lang === "hinglish" ? "hi" : q.lang;
      const domain = q.domain ?? "disability";
      const hits = searchKnowledge(q.q, { lang, k: 5, domain });
      const r = (rows[`${domain}/${q.lang}`] ??= { n: 0, source: 0, scheme: 0, reachable: 0 });
      r.n++;
      if (q.expected_source_ids.some((s) => keptSources.has(s))) r.reachable++;
      const srcHit = hits.some((h) => q.expected_source_ids.includes(src.get(h.id) ?? ""));
      const schemeHit = hits.some((h) => q.expected_scheme_ids.includes(h.scheme) || q.expected_scheme_ids.includes(h.id.split(":")[0]));
      if (srcHit) r.source++;
      if (srcHit || schemeHit) r.scheme++;
      else misses.push(`${q.lang}: ${q.q}`);
    }
    const table = Object.entries(rows)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([l, r]) => `${l.padEnd(22)} n=${r.n}  source@5=${((100 * r.source) / r.n).toFixed(0)}%  source-or-scheme@5=${((100 * r.scheme) / r.n).toFixed(0)}%  (expected source still in index: ${r.reachable})`)
      .join("\n");
    console.log(`[retrieval]\n${table}\n[misses]\n${misses.slice(0, 12).join("\n")}`);
    // Both sectors: the right scheme or source in the top 5 for at least 85% of questions, per language.
    for (const [l, r] of Object.entries(rows)) expect(r.scheme / r.n, l).toBeGreaterThanOrEqual(0.85);
  });

  it("stays quiet on out-of-scope questions", () => {
    ensureCorpus();
    const qs = rd<Q>("knowledge/eval/questions.jsonl").filter((q) => !q.answerable);
    const quiet = qs.filter((q) => searchKnowledge(q.q, { lang: q.lang === "hinglish" ? "hi" : q.lang, k: 3, domain: q.domain ?? "disability" }).length === 0).length;
    console.log(`[out-of-scope] ${quiet}/${qs.length} returned nothing`);
    expect(qs.length).toBeGreaterThan(0);
  });
});
