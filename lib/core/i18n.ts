import type { Lang } from "./types";

/**
 * Three UI languages: Hindi (incl. Hinglish), English, Odia.
 * Odia strings were drafted for review by a native speaker; anything missing falls back to English.
 */
export const LANGS: Lang[] = ["hi", "or", "en"];

export const LANG_LABEL: Record<Lang, string> = { hi: "हिंदी", en: "English", or: "ଓଡ଼ିଆ" };

export interface Tr {
  hi: string;
  en: string;
  or?: string;
}

export function tr(t: Tr, lang: Lang): string {
  return (lang === "or" ? t.or : t[lang]) ?? t.en;
}

/** Pick `obj[key_<lang>]`, falling back to `obj[key_en]` (e.g. loc(scheme, "name", "or")). */
export function loc<T = string>(obj: object, key: string, lang: Lang): T {
  const o = obj as Record<string, unknown>;
  return (o[`${key}_${lang}`] ?? o[`${key}_en`]) as T;
}

/** Inline three-way choice: L(lang)("हिंदी", "English", "ଓଡ଼ିଆ"). */
export const pick = (lang: Lang) => (hi: string, en: string, or?: string) => (lang === "or" ? (or ?? en) : lang === "hi" ? hi : en);
