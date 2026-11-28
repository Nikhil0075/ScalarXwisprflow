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
import { addPassages, setGlossary, STAGE_TOPIC, type GlossaryTerm, type Passage } from "./search";

interface CorpusChunk {
  chunk_id: string;
  domain?: string;
  source_id: string;
  url: string;
  title?: string;
  scheme_ids?: string[];
  process_stage?: string[];
  category?: string[];
  level?: Passage["level"];
  lang: "en" | "hi" | "or";
  text: string;
  ocr?: boolean;
  trust?: string;
  fetched_at?: string;
  effective_date?: string | null;
}

const LEGACY_FONT = /(^|[\s(])दद|[क-ह]जज|ाजज|अजध|जनयम|जकया|जलए|ाररता|ाजजक/g;
const SCRIPT: Record<CorpusChunk["lang"], RegExp> = { en: /[A-Za-z]/, hi: /[ऀ-ॿ]/, or: /[଀-୿]/ };

export function usable(c: CorpusChunk): boolean {
  if (c.trust && c.trust !== "official") return false;
  // OCR is fine when the result reads cleanly (the gate below); old noisy OCR fails it anyway.
  const t = c.text ?? "";
  const toks = t.split(/\s+/).filter(Boolean);
  if (toks.length < 12 && !(c.level === "L0" || c.level === "L1")) return false;
  const letters = (t.match(/[\p{L}\p{M}]/gu) ?? []).length;
  const visible = t.replace(/\s/g, "").length || 1;
  if (letters / visible < 0.6) return false;
  const good = toks.filter((w) => {
    const core = w.replace(/[^\p{L}\p{M}]/gu, "");
    return core.length >= 2 && core.length <= 22 && SCRIPT[c.lang].test(core);
  }).length;
  if (good / toks.length < 0.55) return false;
  if (toks.filter((w) => w.length > 25).length / toks.length > 0.08) return false;
  if (c.lang === "hi" && (t.match(LEGACY_FONT) ?? []).length >= 2) return false;
  // Other broken fonts: vowel signs before their letter ("िवभाग") or stray symbol blocks ("कᳱ", "सद᭭य").
  if (c.lang === "hi" && (/[ᬀ-᳿꣠-ꣿ]/.test(t) || (t.match(/(^|\s)[ा-ौ]/g) ?? []).length >= 3)) return false;
  return true;
}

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
