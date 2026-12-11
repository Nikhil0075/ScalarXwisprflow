/**
 * Quality gate for corpus passages (shared by the built-in search and the Vertex RAG upload).
 * The corpus is official, but PDF extraction is not always clean — see corpus.server.ts.
 */
import type { Passage } from "./search";

export interface CorpusChunk {
  chunk_id: string;
  domain?: string;
  /** ISO 3166-2 state, or "IN" for central passages. */
  state?: string;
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
  // Another broken font: "ि" extracted as "त्त" before the consonant and "इ/उ" as "ऄ/ई" ("त्तनयोत्तजत", "ऄत्तभभावक").
  if (c.lang === "hi" && (t.match(/ऄ|त्त[हनपवकमय]/g) ?? []).length >= 3) return false;
  // Other broken fonts: vowel signs before their letter ("िवभाग") or stray symbol blocks ("कᳱ", "सद᭭य").
  if (c.lang === "hi" && (/[ᬀ-᳿꣠-ꣿ]/.test(t) || (t.match(/(^|\s)[ा-ौ]/g) ?? []).length >= 3)) return false;
  return true;
}
