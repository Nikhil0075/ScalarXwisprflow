/**
 * Loads the Codex-built corpus (knowledge/processed/chunks.jsonl + glossary/terms.jsonl) into the
 * keyless search index. Server-only: ~7 MB of text never goes to the phone.
 *
 * Quality gate — the corpus is official, but PDF extraction is not always clean:
 *  - OCR'd non-English pages are dropped (mostly noise),
 *  - Hindi pages extracted from legacy fonts ("सामाजजक" for "सामाजिक") are dropped,
 *  - passages that are mostly digits/symbols or run-together words are dropped.
 * English versions of the same notices carry the facts; the agent answers in the user's language.
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { addPassages, setGlossary, STAGE_TOPIC, type GlossaryTerm } from "./search";
import { usable, type CorpusChunk } from "./quality";

export { usable };

function readJsonl<T>(file: string): T[] {
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as T);
}

export interface CorpusStats {
  loaded: boolean;
  total: number;
  kept: number;
  /** e.g. { "disability/hi": 538 } */
  byLang: Record<string, number>;
  terms: number;
}

let stats: CorpusStats | null = null;

/** Idempotent; safe to call on every request. Missing corpus = seed-only search (still works). */
export function ensureCorpus(root = process.cwd()): CorpusStats {
  if (stats) return stats;
  const dir = path.join(root, "knowledge");
  const chunksFile = path.join(dir, "processed", "chunks.jsonl");
  const termsFile = path.join(dir, "glossary", "terms.jsonl");
  if (!fs.existsSync(chunksFile)) return (stats = { loaded: false, total: 0, kept: 0, byLang: {}, terms: 0 });

  const all = readJsonl<CorpusChunk>(chunksFile);
  const kept = all.filter(usable);
  const byLang: Record<string, number> = {};
  for (const c of kept) byLang[`${c.domain ?? "disability"}/${c.lang}`] = (byLang[`${c.domain ?? "disability"}/${c.lang}`] ?? 0) + 1;
  addPassages(
    kept.map((c) => ({
      id: c.chunk_id,
      domain: c.domain ?? "disability",
      schemes: c.scheme_ids ?? [],
      topics: [...new Set((c.process_stage ?? []).map((s) => STAGE_TOPIC[s]).filter(Boolean))],
      level: c.level ?? "L3",
      lang: c.lang,
      text: c.text,
      title: c.title ?? c.source_id,
      url: c.url,
      verified: (c.fetched_at ?? "").slice(0, 10),
      state: c.state,
    })),
  );
  let terms = 0;
  if (fs.existsSync(termsFile)) {
    const t = readJsonl<GlossaryTerm>(termsFile);
    setGlossary(t);
    terms = t.length;
  }
  stats = { loaded: true, total: all.length, kept: kept.length, byLang, terms };
  return stats;
}
