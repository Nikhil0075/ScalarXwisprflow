import sectorsJson from "../../data/open-sectors.json";
import { statesNamed } from "../knowledge/states";
import { tokenize } from "./normalize";
import { soundOf, soundsLike } from "./sound";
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

export const LIVES = /रहत|रहने\s+वाल|से\s+(हूँ|हूं|हैं|है)|\b(rehta|rehti|rehte|rahta|rahti|rahte|rehne\s+wal|rahne\s+wal)|\bse\s+(hoon|hun|hu|hain|hai)\b|\b(live|lives|living|resident|from)\b|ରହୁ|ରହନ୍ତି|ରହେ/i;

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

/** Every name of a scheme, by sound (worked out once per list of cards). */
const SOUNDS = new WeakMap<SchemeNames[], { id: string; sector: string; sounds: string[][] }[]>();
function soundsOf(schemes: SchemeNames[]) {
  let list = SOUNDS.get(schemes);
  if (!list) {
    list = schemes.map((s) => ({ id: s.id, sector: s.sector, sounds: [s.name.en, s.name.hi, s.name.or, ...s.aliases].map((n) => phraseTokens(n ?? "").map(soundOf)) }));
    SOUNDS.set(schemes, list);
  }
  return list;
}

/**
 * A scheme named in the words (by name or a known alias), optionally within one sector. The written name
 * first; else by sound, because speech recognition writes "मुद्रा loan" and hears "महतारी बंधन".
 */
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
  if (best) return best.id;
  const heard = tokens.map(soundOf);
  for (const s of soundsOf(schemes)) {
    if (sector && s.sector !== sector) continue;
    for (const name of s.sounds) {
      const len = name.join("").length;
      if ((!best || len > best.len) && soundsLike(heard, name)) best = { id: s.id, len };
    }
  }
  return best?.id;
}

/**
 * States that run their own version of a national scheme people name in plain words ("widow pension").
 * Papers, income limit and office differ, so a person from that state needs the state's card.
 */
const OWN_STATE: Record<string, Record<string, string>> = {
  nsap_widow: { "IN-UP": "up_widow_pension", "IN-BR": "br_laxmibai_pension" },
  nsap_old_age: { "IN-UP": "up_old_age_pension", "IN-BR": "br_old_age_pension", "IN-RJ": "rj_old_age_pension" },
};
const NATIONAL_SAID = /\b(national|central|rashtriya|pradhan\s*mantri|pm|ignwps|ignoaps|nsap)\b|राष्ट्रीय|केंद्र|केन्द्र|प्रधानमंत्री|पीएम|ଜାତୀୟ|କେନ୍ଦ୍ର|ପ୍ରଧାନମନ୍ତ୍ରୀ/i;

/** The same two pensions in words that are no card's name ("old age pension", "widow pension"). */
const PLAIN_PENSION: [string, RegExp][] = [
  ["nsap_widow", /\bwidow('?s)?\s+pension|\bvidh?wa\s+pension|विधवा\s*(?:पेंशन|pension)|ବିଧବା\s*(pension|ପେନସନ|ପେନ୍ସନ୍?|ଭତ୍ତା)/i],
  ["nsap_old_age", /\bold\s*-?\s*age\s+pension|\b(vridha?|vriddha|vridhavastha|vriddhavastha|budhapa)\s+pension|(वृद्धावस्था|वृद्धा|वृद्ध|वृद्धजन|बुढ़ापा)\s*(?:पेंशन|pension)|(ବାର୍ଦ୍ଧକ୍ୟ|ବୃଦ୍ଧ)\s*(pension|ପେନସନ|ପେନ୍ସନ୍?|ଭତ୍ତା)/i],
];

/** Does this national pension differ by state? With `stateScheme`: is that one of its state versions? */
export const defaultsByState = (id: string, stateScheme?: string): boolean =>
  !!OWN_STATE[id] && (!stateScheme || Object.values(OWN_STATE[id]).includes(stateScheme));
/** The national scheme a state's own card stands in for ("br_laxmibai_pension" → "nsap_widow"). */
export const nationalOf = (id: string | undefined): string | undefined => Object.keys(OWN_STATE).find((k) => k === id || (id && Object.values(OWN_STATE[k]).includes(id)));
/** They asked for the national one by name. */
export const namesNational = (text: string): boolean => NATIONAL_SAID.test(text.normalize("NFC"));
/** The pension said in plain words ("widow pension", "विधवा pension"), as its national scheme. */
export const pensionSaid = (text: string): string | undefined => PLAIN_PENSION.find(([, re]) => re.test(text.normalize("NFC")))?.[0];

/** The state's own scheme for a national one, for the state named in the words, else the person's state. */
function ownStateScheme(id: string, text: string, region: string | undefined, schemes: SchemeNames[]): string {
  const own = OWN_STATE[id];
  if (!own || NATIONAL_SAID.test(text.normalize("NFC"))) return id;
  const named = statesNamed(text);
  const state = named.length ? named[0] : region;
  const local = state ? own[state] : undefined;
  return local && schemes.some((s) => s.id === local) ? local : id;
}

/**
 * A scheme the person named that should open now: on the home screen or a scheme screen (never in the
 * middle of an eligibility check), and not the card already open. The open sector is searched first, so
 * "gas connection" on the gas screen means that sector's scheme; any other sector after that.
 */
export function schemeJump(
  s: { needs: readonly string[]; topic?: { sector: string; scheme?: string }; region?: string },
  text: string,
  schemes: SchemeNames[],
): { sector: string; scheme: string } | undefined {
  if (s.needs.length) return undefined;
  const said = (s.topic && detectOpenScheme(text, schemes, s.topic.sector)) || detectOpenScheme(text, schemes);
  // Already on the card they name (also the national one, if they opened it themselves): stay there.
  if (said && said === s.topic?.scheme) return undefined;
  let id = said && ownStateScheme(said, text, s.region, schemes);
  if (!id) {
    const plain = pensionSaid(text);
    const own = plain && plain !== s.topic?.scheme ? ownStateScheme(plain, text, s.region, schemes) : undefined;
    if (own !== plain) id = own; // no card of the state's own: the list shows the choices, as before
  }
  if (!id || id === s.topic?.scheme) return undefined;
  const hit = schemes.find((x) => x.id === id);
  return hit ? { sector: hit.sector, scheme: hit.id } : undefined;
}

/** Lines of a national card that hold in one state only (a state's own papers list, office or helpline). */
export interface LocalLines {
  docs?: { en: string; hi: string; or: string; url?: string }[];
  where?: { en: string; hi: string; or: string };
  who_en?: string[];
  helpline?: { number: string; label: string };
}

/** The card as a person from `region` should see it: what holds across India plus their own state's lines. */
export function cardInRegion<T extends { docs: { en: string; hi: string; or: string; url?: string }[]; where: { en: string; hi: string; or: string } | null; who_en: string[]; helpline: { number: string; label: string } | null; local?: Record<string, LocalLines> }>(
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

const PAPER_WORD = /kaa?ga[jz]|kaa?gz|dastave[jz]|\bdocuments?\b|\bpapers?\b|कागज|काग़ज|दस्तावेज|डॉक्यूमेंट|କାଗଜ|ଦଲିଲ|ଡକ୍ୟୁମେଣ୍ଟ/i;
const WHICH = /\bkaun|\bkon\b|\bwhich\b|\bwhat\b|\bkya[\s-]+kya\b|chahiy?e|\blag(e|enge|ega|te|ta|ti)\b|zaruri|jaruri|\bneed(ed)?\b|\brequired?\b|\bbring\b|कौन|क्या-?\s*क्या|चाहिए|चाहिये|लगेंगे|लगेगा|लगते|लगता|ज़?रूरी|ज़?रूरत|କେଉଁ|ଦରକାର|ଲାଗିବ|ଆବଶ୍ୟକ/i;
/** "Ujjwala ke kagaz batao", "tell me the papers". */
const TELL_PAPERS =
  /(?:kaa?ga[jz]\w*|kaa?gz\w*|dastave[jz]\w*|documents?|papers?|कागज\S*|काग़ज\S*|दस्तावेज\S*|डॉक्यूमेंट\S*|କାଗଜ\S*|ଦଲିଲ\S*)\s+(?:(?:की|के|ki|ke|ର)\s+)?(?:(?:लिस्ट|सूची|नाम|बारे\s+में|list|soochi|suchi|naam|bare\s+me(?:in)?)\s+)?(?:बता|बोल|batao|bata\s|bataiye|bataye|bataen|bolo|boliye|କୁହ)|\b(?:tell|list|show|give)\b(?:\s+\w+){0,3}\s+(?:documents?|papers?)\b/i;
/** Papers are the subject, but the question is another one (lost, missing, where, why, how much…). */
const OTHER_QUESTION =
  /\bnah?ii?n?\b|\bnot?\b|n't\b|\bwithout\b|\bbina\b|\blost\b|\bkho\b|\bonline\b|\bjama\b|\bsubmit|\bwhere\b|\bkah?aa?n?\b|\bwhy\b|\bkyu|\bkyo|\bwho\b|\bhow\b|\bkitn|\bkise\b|नहीं|बिना|खो|गुम|ऑनलाइन|जमा|कहाँ|कहां|क्यों|कितन|किसे|कैसे|ନାହିଁ|ବିନା|ହଜି|ଅନଲାଇନ|ଜମା|କେଉଁଠି|କାହିଁକି|କେତେ|କିଏ|କେମିତି/i;

/** "Ujjwala ke liye kya chahiye?": people ask for the papers without saying "papers". */
const WHAT_NEEDED =
  /\bkya(?:[\s-]+kya)?\s+(?:cha+h?iy?e|zaruri|jaruri)|\bkya[\s-]+kya\s+lag|\bwhat\s+(?:all\s+)?(?:do\s+(?:i|we|you)\s+need|(?:is|are)\s+(?:needed|required)|should\s+i\s+bring)|क्या(?:[\s-]*क्या)?\s+(?:चाहिए|चाहिये|ज़?रूरी)|क्या[\s-]*क्या\s+लग|(?:କଣ|କ'ଣ|କ’ଣ|କ୍ଣ)(?:\s*(?:କଣ|କ'ଣ|କ’ଣ))?\s+(?:ଦରକାର|ଲାଗିବ|ଆବଶ୍ୟକ)/i;
/** …unless what is needed is an age, an income or a qualification ("umar kya chahiye"). Not "Ayushman", not "old age". */
const CONDITION =
  /\b(?:umar|umr|aayu|income|aay|yogyata|patrata|eligib\w*|qualif\w*)\b|(?<!old[\s-])\bage\b|उम्र|आयु(?!ष)|आय(?![\u0900-\u097F])|आमदनी|योग्यता|पात्रता|शर्त|ବୟସ|ଆୟ(?![\u0B00-\u0B7F])|ଯୋଗ୍ୟତା/i;

/** "Which papers do I need?" and nothing else: the card's official list answers it, word for word. */
export function asksPapers(text: string): boolean {
  const t = text.normalize("NFC");
  if (OTHER_QUESTION.test(t)) return false;
  return (PAPER_WORD.test(t) && (WHICH.test(t) || TELL_PAPERS.test(`${t} `))) || (WHAT_NEEDED.test(t) && !CONDITION.test(t));
}

/** The official pages the card's papers were read from (at most two), for the link under the answer. */
export function papersSources(card: { source_url: string; docs: { url?: string }[] }): { title: string; url: string }[] {
  return [...new Set(card.docs.map((d) => d.url ?? card.source_url))].filter(Boolean).slice(0, 2).map((url) => ({ title: url, url }));
}

/**
 * The spoken answer to "which papers?": every paper on the card, nothing added or left out. Undefined when
 * the card has no list, or when they ask about another state than the one the card (as shown) is for.
 */
export function papersReply(
  card: { state: string; name: { en: string; hi: string; or: string }; docs: { en: string; hi: string; or: string }[] },
  text: string,
  region: string | undefined,
  lang: Lang,
): string | undefined {
  if (!card.docs.length || !asksPapers(text)) return undefined;
  if (statesNamed(text).some((st) => st !== card.state && st !== region)) return undefined;
  const name = card.name[lang] || card.name.en;
  const docs = [...new Set(card.docs.map((d) => d[lang] || d.en))];
  const list = docs.join(", ");
  // One or two papers is rarely the whole list: say what is confirmed, and that the office has the rest.
  if (docs.length < 3) {
    if (lang === "hi") return `${name} के लिए सरकारी पेज पर यह लिखा है: ${list}। पूरी सूची जाने से पहले दफ़्तर से पूछ लीजिए।`;
    if (lang === "or") return `${name} ପାଇଁ ସରକାରୀ ପୃଷ୍ଠାରେ ଏହା ଲେଖାଅଛି: ${list}। ଯିବା ପୂର୍ବରୁ ପୂରା ତାଲିକା ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ।`;
    return `For ${name}, the official page lists: ${list}. Ask the office for the full list before you go.`;
  }
  if (lang === "hi") return `${name} के लिए ये कागज़ चाहिए: ${list}। जाने से पहले दफ़्तर से पूछ लीजिए कि और कुछ तो नहीं चाहिए।`;
  if (lang === "or") return `${name} ପାଇଁ ଏହି କାଗଜ ଦରକାର: ${list}। ଯିବା ପୂର୍ବରୁ ଆଉ କିଛି ଦରକାର କି ନାହିଁ, ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ।`;
  return `For ${name} you need: ${list}. Before you go, check with the office if anything else is needed.`;
}
