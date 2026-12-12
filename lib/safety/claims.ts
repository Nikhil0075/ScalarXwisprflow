/**
 * Claim check for free-form agent answers: every number (digits or words — "एक-दो", "पंद्रह") and any
 * time-period claim ("…महीने लगते हैं") must be backed by what the person said, the known facts,
 * the rules engine, or the official passages the agent retrieved. Pure — used by the agent and tests.
 */
import { findNumbers, matchesWord, tokenize } from "../core/normalize";
import type { Lang } from "../core/types";

const nfc = (ws: string[]) => ws.map((w) => w.normalize("NFC"));

/** Every number mentioned, as values ("₹6,000" → 6000, "पंद्रह" → 15, "एक-दो" → 1, 2). */
export function numbersIn(text: string): number[] {
  return findNumbers(tokenize(text)).map((p) => Math.round(p.value * 100) / 100);
}

const DURATION: Record<string, string[]> = {
  day: nfc(["din", "dino", "day", "days", "दिन", "दिनों", "ଦିନ"]),
  week: nfc(["hafta", "hafte", "haftey", "week", "weeks", "हफ़्ता", "हफ़्ते", "हफ़्तों", "हफ्ता", "हफ्ते", "हफ्तों", "सप्ताह", "ସପ୍ତାହ"]),
  month: nfc(["mahina", "mahine", "mahino", "month", "months", "महीना", "महीने", "महीनों", "माह", "ମାସ"]),
  year: nfc(["saal", "sal", "year", "years", "साल", "सालों", "वर्ष", "ବର୍ଷ"]),
};

function durationUnits(text: string): Set<string> {
  const toks = tokenize(text);
  const out = new Set<string>();
  for (const [unit, words] of Object.entries(DURATION)) if (toks.some((t) => words.some((w) => matchesWord(t, w)))) out.add(unit);
  return out;
}

/**
 * "उम्र 18 वर्ष": an age, not how long something takes. The official line often says only "at least 18".
 * The number itself is still checked against the sources.
 */
const AGE = new Set(nfc(["age", "aged", "old", "older", "umar", "umra", "umr", "उम्र", "आयु", "ବୟସ", "ବୟସର"]));
const isAge = (sentence: string) => tokenize(sentence).some((t) => AGE.has(t)) && numbersIn(sentence).length > 0;

export interface ClaimCheck {
  /** Numbers in the answer that no source contains. */
  numbers: number[];
  /** Time units ("month", "week"…) claimed without any source mentioning that unit. */
  durations: string[];
}

/**
 * `answer` = only what the model wrote (not the app's appended question).
 * `sources` = person's words, facts, rules-engine lines, retrieved passages.
 * The number 1 is ignored ("एक पल", "one moment" are not claims).
 */
export function checkClaims(answer: string, sources: string[]): ClaimCheck {
  const allowed = new Set(sources.flatMap(numbersIn));
  const numbers = [...new Set(numbersIn(answer))].filter((n) => n !== 1 && !allowed.has(n));
  const srcUnits = durationUnits(sources.join(" "));
  const timed = answer.split(/[।.!?]+\s*/).filter((part) => !isAge(part)).join(" । ");
  const notAge = durationUnits(timed);
  const durations = [...durationUnits(answer)].filter((u) => !srcUnits.has(u) && (u !== "year" || notAge.has(u)));
  return { numbers, durations };
}

export const isClean = (c: ClaimCheck) => !c.numbers.length && !c.durations.length;

/** Honest fallback (research playbook rule 20) when an answer can't be backed by the sources. */
export const UNSURE: Record<Lang, string> = {
  hi: "इसकी पक्की जानकारी अभी मेरे पास नहीं है। स्क्रीन पर दिए दफ़्तर या हेल्पलाइन से पूछिए।",
  en: "I don't have exact information on that right now. Please ask at the office or helpline shown on the screen.",
  or: "ଏହାର ନିଶ୍ଚିତ ତଥ୍ୟ ଏବେ ମୋ ପାଖରେ ନାହିଁ। ସ୍କ୍ରିନରେ ଥିବା ଅଫିସ ବା ହେଲ୍ପଲାଇନରେ ପଚାରନ୍ତୁ।",
};
