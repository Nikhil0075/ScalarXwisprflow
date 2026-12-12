import sectorsJson from "../../data/open-sectors.json";
import { statesNamed } from "../knowledge/states";
import { tokenize } from "./normalize";
import type { Lang } from "./types";

/**
 * The "ask about a scheme" sectors added in the domain expansion (pensions, health, ration, housing…).
 * Unlike disability and agriculture they have no rules interview: the person picks or names a scheme,
 * sees its official card and asks questions, answered from that sector's official passages.
 */
export interface OpenSectorInfo {
  id: string;
  hi: string;
  en: string;
  or: string;
  words: string[];
}

export const OPEN_SECTORS: OpenSectorInfo[] = (sectorsJson as { sectors: OpenSectorInfo[] }).sectors;
export const OPEN_SECTOR_IDS = OPEN_SECTORS.map((s) => s.id);
export const isOpenSector = (id: string | undefined): boolean => !!id && OPEN_SECTOR_IDS.includes(id);
export const openSectorName = (id: string, lang: Lang) => {
  const s = OPEN_SECTORS.find((x) => x.id === id);
  return s ? s[lang] || s.en : id;
};

/** Sectors whose journeys never go to the Gemini model: scholarships are often used by students under 18. */
export const MINOR_SECTORS = ["education"];

/** States people can pick (the launch state first, then the Hindi belt), ISO 3166-2. */
export const REGIONS: { id: string; hi: string; en: string; or: string }[] = [
  { id: "IN-OR", hi: "ओडिशा", en: "Odisha", or: "ଓଡ଼ିଶା" },
  { id: "IN-UP", hi: "उत्तर प्रदेश", en: "Uttar Pradesh", or: "ଉତ୍ତର ପ୍ରଦେଶ" },
  { id: "IN-BR", hi: "बिहार", en: "Bihar", or: "ବିହାର" },
  { id: "IN-MP", hi: "मध्य प्रदेश", en: "Madhya Pradesh", or: "ମଧ୍ୟ ପ୍ରଦେଶ" },
  { id: "IN-RJ", hi: "राजस्थान", en: "Rajasthan", or: "ରାଜସ୍ଥାନ" },
  { id: "IN-JH", hi: "झारखंड", en: "Jharkhand", or: "ଝାଡ଼ଖଣ୍ଡ" },
  { id: "IN-CT", hi: "छत्तीसगढ़", en: "Chhattisgarh", or: "ଛତିଶଗଡ଼" },
  { id: "IN", hi: "दूसरा राज्य", en: "Other state", or: "ଅନ୍ୟ ରାଜ୍ୟ" },
];

/** Aadhaar-scan state name or "Odisha" fact → ISO code (undefined when unknown). */
export function regionOf(stateName: string | undefined): string | undefined {
  if (!stateName) return undefined;
  const n = stateName.toLowerCase().replace(/[^a-z]/g, "");
  if (n === "orissa") return "IN-OR";
  return REGIONS.find((r) => r.id !== "IN" && r.en.toLowerCase().replace(/[^a-z]/g, "") === n)?.id ?? "IN";
}

const LIVES = /रहत|रहने\s+वाल|से\s+(हूँ|हूं|हैं|है)|\b(rehta|rehti|rehte|rahta|rahti|rahte|rehne\s+wal|rahne\s+wal)|\bse\s+(hoon|hun|hu|hain|hai)\b|\b(live|lives|living|resident|from)\b|ରହୁ|ରହନ୍ତି|ରହେ/i;

/**
 * The state the person says they (or the one needing help) live in, as a picker value. A state they only
 * ask about ("Bihar ka niyam kya hai") changes nothing once a state is chosen.
 */
export function regionSaid(text: string, current: string | undefined): string | undefined {
  const t = text.normalize("NFC");
  const named = statesNamed(t);
  if (named.length !== 1 || (current && !LIVES.test(t))) return undefined;
  return REGIONS.some((r) => r.id === named[0]) ? named[0] : "IN";
}

const ROMAN = /^[\x00-\x7F]+$/;

/** Each phrase as tokens, so "ration card" matches "ration-card" and "राशन  कार्ड". */
function phraseTokens(w: string): string[] {
  return tokenize(w.normalize("NFC"));
}

function containsPhrase(tokens: string[], phrase: string[]): boolean {
  if (!phrase.length) return false;
  for (let i = 0; i + phrase.length <= tokens.length; i++) {
    let ok = true;
    for (let j = 0; j < phrase.length && ok; j++) {
      const t = tokens[i + j];
      const p = phrase[j];
      // Indic words: allow suffixes ("राशनकार्ड", "ରାସନରେ"); Roman words must match whole (so "tb" ≠ "tablet").
      ok = ROMAN.test(p) ? t === p : t === p || (t.startsWith(p) && p.length >= 3);
    }
    if (ok) return true;
  }
  return false;
}

const SECTOR_PHRASES = OPEN_SECTORS.map((s) => ({ id: s.id, phrases: s.words.map(phraseTokens) }));

/**
 * Which open sector the words are about, or undefined. The longest matching phrase wins
 * ("old age pension" beats "pension"), so specific words decide.
 */
export function detectOpenSector(text: string): string | undefined {
  const tokens = tokenize(text.normalize("NFC"));
  let best: { id: string; len: number } | undefined;
  for (const s of SECTOR_PHRASES) {
    for (const p of s.phrases) {
      const len = p.join(" ").length;
      if ((!best || len > best.len) && containsPhrase(tokens, p)) best = { id: s.id, len };
    }
  }
  return best?.id;
}

export interface SchemeNames {
  id: string;
  sector: string;
  name: { en: string; hi: string; or: string };
  aliases: string[];
}

/** A scheme named in the words (by name or a known alias), optionally within one sector. */
export function detectOpenScheme(text: string, schemes: SchemeNames[], sector?: string): string | undefined {
  const tokens = tokenize(text.normalize("NFC"));
  let best: { id: string; len: number } | undefined;
  for (const s of schemes) {
    if (sector && s.sector !== sector) continue;
    for (const n of [s.name.en, s.name.hi, s.name.or, ...s.aliases]) {
      const p = phraseTokens(n ?? "");
      // One short token ("UAN", "AAY") is too easy to hit by accident unless it is the whole utterance.
      if (!p.length || (p.length === 1 && p[0].length < 4 && tokens.length > 1)) continue;
      const len = p.join(" ").length;
      if ((!best || len > best.len) && containsPhrase(tokens, p)) best = { id: s.id, len };
    }
  }
  return best?.id;
}

/**
 * A scheme the person named that should open now: on the home screen or a scheme screen (never in the
 * middle of an eligibility check), and not the card already open. The open sector is searched first, so
 * "gas connection" on the gas screen means that sector's scheme; any other sector after that.
 */
export function schemeJump(
  s: { needs: readonly string[]; topic?: { sector: string; scheme?: string } },
  text: string,
  schemes: SchemeNames[],
): { sector: string; scheme: string } | undefined {
  if (s.needs.length) return undefined;
  const id = (s.topic && detectOpenScheme(text, schemes, s.topic.sector)) || detectOpenScheme(text, schemes);
  if (!id || id === s.topic?.scheme) return undefined;
  const hit = schemes.find((x) => x.id === id);
  return hit ? { sector: hit.sector, scheme: hit.id } : undefined;
}

/** Lines of a national card that hold in one state only (a state's own papers list, office or helpline). */
export interface LocalLines {
  docs?: { en: string; hi: string; or: string }[];
  where?: { en: string; hi: string; or: string };
  who_en?: string[];
  helpline?: { number: string; label: string };
}

/** The card as a person from `region` should see it: what holds across India plus their own state's lines. */
export function cardInRegion<T extends { docs: { en: string; hi: string; or: string }[]; where: { en: string; hi: string; or: string } | null; who_en: string[]; helpline: { number: string; label: string } | null; local?: Record<string, LocalLines> }>(
  card: T,
  region: string | undefined,
): T {
  const own = region ? card.local?.[region] : undefined;
  if (!own) return card;
  return {
    ...card,
    docs: [...card.docs, ...(own.docs ?? [])],
    who_en: [...card.who_en, ...(own.who_en ?? [])],
    where: own.where ?? card.where,
    helpline: own.helpline ?? card.helpline,
  };
}
