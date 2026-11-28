/**
 * Hindi / Hinglish / English / Odia normalisation for spoken answers.
 * Pure functions, no dependencies — runs in the browser and in tests.
 */

import type { Lang } from "./types";

const DEV_DIGITS = "०१२३४५६७८९";
const ODIA_DIGITS = "୦୧୨୩୪୫୬୭୮୯";

/** Dictionary keys go through the same NFC step as input (nukta letters like ଡ଼ / ड़ have two encodings). */
const nfc = (w: string) => w.normalize("NFC");
const nfcList = (ws: string[]) => ws.map(nfc);
function nfcRec<T>(r: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(r).map(([k, v]) => [nfc(k), v]));
}
const ODIA_SCRIPT = /[\u0B00-\u0B7F]/;

/** Odia case endings / classifiers that attach to the word (ମାସ+କୁ, ବର୍ଷ+ର, ପ୍ରମାଣପତ୍ର+ରେ). */
const ODIA_SUFFIXES = nfcList(["ରେ", "ର", "ରୁ", "କୁ", "ଟି", "ଟା", "ଟିଏ", "ଟେ", "ଏ", "ଙ୍କ", "ଙ୍କୁ", "ଙ୍କର", "ମାନେ", "ମାନଙ୍କ", "ଗୁଡ଼ିକ", "ଟିରେ", "ଟାରେ"]);

/** Exact token match; for Odia-script words also accept word + a case ending (never arbitrary prefixes: କାନ ≠ କାନ୍ଦୁଛି). */
export function matchesWord(token: string, word: string): boolean {
  if (token === word) return true;
  if (!ODIA_SCRIPT.test(word) || !token.startsWith(word)) return false;
  return ODIA_SUFFIXES.includes(token.slice(word.length));
}
export function hasStem(tokens: string[], words: string[]): boolean {
  return tokens.some((t) => words.some((w) => matchesWord(t, w)));
}

/** Lowercase, Devanagari digits → ASCII, split digits from letters, strip punctuation. */
export function normalizeText(input: string): string {
  let s = input.toLowerCase().normalize("NFC");
  s = s.replace(/[०-९]/g, (d) => String(DEV_DIGITS.indexOf(d)));
  s = s.replace(/[୦-୯]/g, (d) => String(ODIA_DIGITS.indexOf(d)));
  s = s.replace(/₹/g, " ₹ ").replace(/%/g, " % ");
  s = s.replace(/(\d),(?=\d)/g, "$1"); // 1,50,000 → 150000
  s = s.replace(/(\d)([^\d\s.])/g, "$1 $2").replace(/([^\d\s.₹])(\d)/g, "$1 $2");
  s = s.replace(/[!?,;:"'()[\]{}।|\-]/g, " ");
  s = s.replace(/\.(?!\d)/g, " ");
  return s.replace(/\s+/g, " ").trim();
}

export function tokenize(input: string): string[] {
  const n = normalizeText(input);
  return n ? n.split(" ") : [];
}

const UNITS: Record<string, number> = {};
function add(value: number, ...words: string[]) {
  for (const w of words) UNITS[nfc(w)] = value;
}
// Roman Hindi
add(0, "zero", "shunya", "शून्य");
add(1, "ek", "one", "एक");
add(2, "do", "two", "दो");
add(3, "teen", "tin", "three", "तीन");
add(4, "char", "chaar", "four", "चार");
add(5, "paanch", "panch", "paach", "five", "पांच", "पाँच");
add(6, "chhah", "chhe", "che", "chah", "chheh", "six", "छह", "छः", "छे");
add(7, "saat", "seven", "सात");
add(8, "aath", "aat", "eight", "आठ");
add(9, "nau", "nine", "नौ");
add(10, "das", "ten", "दस");
add(11, "gyarah", "gyara", "eleven", "ग्यारह");
add(12, "barah", "baarah", "bara", "baara", "twelve", "बारह");
add(13, "terah", "tera", "thirteen", "तेरह");
add(14, "chaudah", "chauda", "fourteen", "चौदह");
add(15, "pandrah", "pandra", "fifteen", "पंद्रह", "पन्द्रह");
add(16, "solah", "sola", "sixteen", "सोलह");
add(17, "satrah", "satra", "seventeen", "सत्रह");
add(18, "atharah", "athara", "attharah", "eighteen", "अठारह");
add(19, "unnis", "unees", "unnees", "nineteen", "उन्नीस");
add(20, "bees", "bis", "twenty", "बीस");
add(21, "ikkis", "ikkees", "इक्कीस");
add(22, "baais", "bais", "बाईस");
add(25, "pachees", "pachis", "pachchis", "पच्चीस");
add(30, "tees", "tis", "thirty", "तीस");
add(35, "paintees", "paintis", "पैंतीस");
add(40, "chalees", "chalis", "chaalis", "forty", "चालीस");
add(45, "paintalis", "paintalees", "पैंतालीस");
add(50, "pachaas", "pachas", "fifty", "पचास");
add(55, "pachpan", "पचपन");
add(60, "saath", "sixty", "साठ");
add(65, "painsath", "पैंसठ");
add(70, "sattar", "seventy", "सत्तर");
add(75, "pachattar", "pachhattar", "पचहत्तर");
add(80, "assi", "assee", "eighty", "अस्सी");
add(85, "pachasi", "पचासी");
add(90, "nabbe", "nabbe", "ninety", "नब्बे");
add(95, "pachanve", "पचानवे");
// Hindi 23–99 (irregular number words) — ages are often spoken in words
add(23, "तेईस", "teis", "teees");
add(24, "चौबीस", "chaubis", "chaubees");
add(26, "छब्बीस", "chhabbis", "chabbis");
add(27, "सत्ताईस", "sattais", "sattaees");
add(28, "अट्ठाईस", "atthais", "athais");
add(29, "उनतीस", "untis", "unatis");
add(31, "इकतीस", "iktis", "ikatis");
add(32, "बत्तीस", "battis", "batees");
add(33, "तैंतीस", "taintis", "tetis");
add(34, "चौंतीस", "chauntis", "chautis");
add(36, "छत्तीस", "chhattis", "chattis");
add(37, "सैंतीस", "saintis", "setis");
add(38, "अड़तीस", "adtis", "adatis");
add(39, "उनतालीस", "untalis", "untaalis");
add(41, "इकतालीस", "iktalis", "iktaalis");
add(42, "बयालीस", "bayalis", "bayaalis", "byalis");
add(43, "तैंतालीस", "taintalis", "tetalis");
add(44, "चवालीस", "chavalis", "chawalis");
add(46, "छियालीस", "chhiyalis", "chiyalis");
add(47, "सैंतालीस", "saintalis", "setalis");
add(48, "अड़तालीस", "adtalis", "adtaalis");
add(49, "उनचास", "unchas", "unchaas");
add(51, "इक्यावन", "ikyavan", "ikyawan");
add(52, "बावन", "baavan", "bawan");
add(53, "तिरेपन", "tirepan", "tirpan");
add(54, "चौवन", "chauvan", "chauwan");
add(56, "छप्पन", "chhappan", "chappan");
add(57, "सत्तावन", "sattavan", "sattawan");
add(58, "अट्ठावन", "atthavan", "athawan");
add(59, "उनसठ", "unsath", "unsaath");
add(61, "इकसठ", "iksath", "ikasath");
add(62, "बासठ", "baasath", "basath");
add(63, "तिरसठ", "tirsath", "tiresath");
add(64, "चौंसठ", "chaunsath", "chausath");
add(66, "छियासठ", "chhiyasath", "chiyasath");
add(67, "सड़सठ", "sadsath", "sarsath");
add(68, "अड़सठ", "adsath", "arsath");
add(69, "उनहत्तर", "unhattar");
add(71, "इकहत्तर", "ikhattar", "ikahattar");
add(72, "बहत्तर", "bahattar");
add(73, "तिहत्तर", "tihattar");
add(74, "चौहत्तर", "chauhattar");
add(76, "छिहत्तर", "chhihattar", "chihattar");
add(77, "सतहत्तर", "sathattar", "satahattar");
add(78, "अठहत्तर", "athhattar", "athattar");
add(79, "उन्यासी", "unyasi", "unaasi");
add(81, "इक्यासी", "ikyasi");
add(82, "बयासी", "bayasi");
add(83, "तिरासी", "tirasi");
add(84, "चौरासी", "chaurasi");
add(86, "छियासी", "chhiyasi", "chiyasi");
add(87, "सत्तासी", "sattasi");
add(88, "अट्ठासी", "atthasi", "athasi");
add(89, "नवासी", "navasi");
add(91, "इक्यानवे", "ikyanve");
add(92, "बानवे", "baanve");
add(93, "तिरानवे", "tiranve");
add(94, "चौरानवे", "chauranve");
add(96, "छियानवे", "chhiyanve");
add(97, "सत्तानवे", "sattanve");
add(98, "अट्ठानवे", "atthanve");
add(99, "निन्यानवे", "ninyanve");
// Odia (script + common romanisations)
add(1, "ଏକ", "ଗୋଟେ", "gote");
add(2, "ଦୁଇ", "dui");
add(3, "ତିନି", "tini");
add(4, "ଚାରି", "chari");
add(5, "ପାଞ୍ଚ", "pancha");
add(6, "ଛଅ", "chha");
add(7, "ସାତ", "sata");
add(8, "ଆଠ", "atha");
add(9, "ନଅ");
add(10, "ଦଶ", "dasa");
add(11, "ଏଗାର", "egara");
add(12, "ବାର");
add(13, "ତେର");
add(14, "ଚଉଦ");
add(15, "ପନ୍ଦର", "pandara");
add(16, "ଷୋହଳ", "sohala");
add(17, "ସତର", "satara");
add(18, "ଅଠର");
add(19, "ଊଣେଇଶି", "uneisi");
add(20, "କୋଡ଼ିଏ", "kodie");
add(25, "ପଚିଶି", "pachisi");
add(30, "ତିରିଶି", "tirisi");
add(40, "ଚାଳିଶି", "chalisi");
add(45, "ପଞ୍ଚଚାଳିଶ");
add(50, "ପଚାଶ", "pachasa");
add(60, "ଷାଠିଏ", "ଷାଠି", "sathie");
add(70, "ସତୁରି", "saturi");
add(80, "ଅଶୀ", "asi");
add(90, "ନବେ", "nabe");
// "a hundred / a thousand / a lakh" said on their own
add(100, "ଶହେ");
add(1000, "ହଜାରେ");
add(100000, "ଲକ୍ଷେ", "lakhe");

const MULTIPLIERS: Record<string, number> = nfcRec({
  sau: 100, so: 100, hundred: 100, "सौ": 100,
  hazaar: 1000, hazar: 1000, hajar: 1000, hajaar: 1000, thousand: 1000, k: 1000, "हज़ार": 1000, "हजार": 1000,
  lakh: 100000, lac: 100000, lakhs: 100000, laakh: 100000, "लाख": 100000,
  crore: 10000000, karod: 10000000, "करोड़": 10000000, "करोड": 10000000,
  "ଶହ": 100, "ହଜାର": 1000, "ହଜାରରୁ": 1000, hajara: 1000, "ଲକ୍ଷ": 100000, "ଲକ୍ଷରୁ": 100000, "ଲାଖ": 100000, lakhya: 100000, "କୋଟି": 10000000,
});

const WHOLE_FRACTIONS: Record<string, number> = nfcRec({
  dedh: 1.5, dedhh: 1.5, "डेढ़": 1.5, "डेढ": 1.5,
  dhai: 2.5, dhaai: 2.5, "ढाई": 2.5,
  "ଦେଢ଼": 1.5, dedha: 1.5, "ଅଢ଼େଇ": 2.5, adhei: 2.5,
});

const PREFIX_ADJUST: Record<string, number> = nfcRec({
  sawa: 0.25, "सवा": 0.25,
  sadhe: 0.5, saade: 0.5, saadhe: 0.5, sade: 0.5, "साढ़े": 0.5, "साढे": 0.5,
  paune: -0.25, "पौने": -0.25,
  "ସାଢ଼େ": 0.5,
});

export interface NumberPhrase {
  value: number;
  start: number; // token index (inclusive)
  end: number; // token index (exclusive)
  hasMultiplier: boolean;
}

/** Find every number phrase in a token list ("pandrah hazaar", "1.5 lakh", "80"). */
export function findNumbers(tokens: string[]): NumberPhrase[] {
  const out: NumberPhrase[] = [];
  let i = 0;
  while (i < tokens.length) {
    let total = 0;
    let current: number | null = null;
    let prefix = 0;
    let hasMult = false;
    let start = -1;
    let j = i;
    for (; j < tokens.length; j++) {
      const t = tokens[j];
      let n: number | null = null;
      if (/^\d+(\.\d+)?$/.test(t)) n = parseFloat(t);
      else if (t in UNITS) n = UNITS[t];
      else if (t in WHOLE_FRACTIONS) n = WHOLE_FRACTIONS[t];

      if (t in PREFIX_ADJUST && j + 1 < tokens.length) {
        if (start < 0) start = j;
        prefix = PREFIX_ADJUST[t];
        continue;
      }
      if (t in MULTIPLIERS && (current !== null || total > 0 || start >= 0)) {
        hasMult = true;
        // "sawa lakh" = 1.25 lakh
        total += (current ?? 1 + prefix) * MULTIPLIERS[t];
        prefix = 0;
        current = null;
        continue;
      }
      if (n !== null) {
        if (start < 0) start = j;
        n += prefix;
        prefix = 0;
        // "twenty five" → 25; but "15 80" are two numbers
        if (current !== null && current >= 20 && current % 10 === 0 && n < 10) current += n;
        else if (current !== null) break;
        else current = n;
        continue;
      }
      break;
    }
    if (start >= 0 && (current !== null || total > 0)) {
      out.push({ value: total + (current ?? 0), start, end: j, hasMultiplier: hasMult });
      i = j;
    } else {
      i = Math.max(j, i + 1);
    }
  }
  return out;
}

export function parseNumber(text: string): number | null {
  const phrases = findNumbers(tokenize(text));
  return phrases.length ? phrases[0].value : null;
}

const has = (tokens: string[], words: string[]) => tokens.some((t) => words.includes(t));
const text = (tokens: string[]) => " " + tokens.join(" ") + " ";

const UNKNOWN_PHRASES = [
  " pata nahi ", " pata nahin ", " patanahi ", " pata na ", " malum nahi ", " maloom nahi ", " maalum nahi ",
  " nahi pata ", " nahin pata ", " don t know ", " dont know ", " not sure ", " no idea ",
  " पता नहीं ", " पता नही ", " मालूम नहीं ", " नहीं पता ", " नही पता ",
  " ଜାଣିନି ", " ଜାଣି ନାହିଁ ", " ଜାଣେନା ", " ଜାଣେ ନାହିଁ ", " ଜଣା ନାହିଁ ", " ଜଣାନାହିଁ ", " ମାଲୁମ ନାହିଁ ", " janini ", " jani nahin ",
].map(nfc);
const YES = nfcList(["haan", "han", "ha", "haa", "haanji", "ji", "jee", "sahi", "theek", "thik", "bilkul", "yes", "yeah", "yep", "ok", "okay", "correct", "right", "हाँ", "हां", "हा", "जी", "सही", "ठीक", "बिल्कुल", "है",
  "ହଁ", "ହଉ", "ଠିକ୍", "ଠିକ", "ଆଜ୍ଞା", "ଅଛି", "ଅଛନ୍ତି", "hau", "agyan", "ajna", "achhi"]);
const NO = nfcList(["nahi", "nahin", "nahi.", "na", "naa", "no", "nope", "galat", "wrong", "mat", "नहीं", "नही", "ना", "गलत", "ग़लत",
  "ନା", "ନାହିଁ", "ନାଇଁ", "ଭୁଲ", "ହୋଇନି", "ହୋଇନାହିଁ", "ମିଳିନି", "ବନିନି", "nai", "bhul", "hoini"]);

export type YesNo = true | false | "unknown" | null;

/** true / false / "unknown" (pata nahi) / null (not understood). */
export function parseYesNo(input: string): YesNo {
  const tokens = tokenize(input);
  if (!tokens.length) return null;
  const t = text(tokens);
  if (UNKNOWN_PHRASES.some((p) => t.includes(p))) return "unknown";
  if (has(tokens, NO)) return false;
  if (has(tokens, YES)) return true;
  return null;
}

export function isUnknown(input: string): boolean {
  return parseYesNo(input) === "unknown";
}

const ANNUAL = nfcList(["saal", "sal", "saala", "saalana", "salana", "varsh", "year", "years", "yearly", "annual", "annually", "per year", "साल", "सालाना", "वर्ष", "वार्षिक", "बरस",
  "ବର୍ଷ", "ବାର୍ଷିକ", "barsa", "barsaku"]);
const MONTHLY = nfcList(["mahina", "mahine", "mahinaa", "maheena", "month", "monthly", "months", "mahiney", "महीना", "महीने", "मासिक", "माह",
  "ମାସ", "ମାସିକ", "masa", "masaku", "masika"]);

export interface Income {
  amount: number;
  period: "monthly" | "annual";
  monthly: number;
}

/** "dedh lakh saal ka" → {amount:150000, period:annual, monthly:12500}. Unspecified period: ≥1 lakh assumed annual (always read back). */
export function parseIncome(input: string): Income | null {
  const tokens = tokenize(input);
  const phrases = findNumbers(tokens);
  if (!phrases.length) return null;
  const p = phrases.find((x) => x.hasMultiplier) ?? phrases[0];
  const after = tokens.slice(p.end, p.end + 4);
  let period: Income["period"];
  if (hasStem(after, ANNUAL) || (hasStem(tokens, ANNUAL) && !hasStem(tokens, MONTHLY))) period = "annual";
  else if (hasStem(after, MONTHLY) || hasStem(tokens, MONTHLY)) period = "monthly";
  else period = p.value >= 100000 ? "annual" : "monthly";
  const amount = Math.round(p.value);
  return { amount, period, monthly: period === "annual" ? Math.round(amount / 12) : amount };
}

const COLLEGE = nfcList(["college", "kolej", "graduation", "graduate", "degree", "ba", "bsc", "bcom", "ma", "msc", "iti", "diploma", "polytechnic", "university", "कॉलेज", "कालेज", "डिग्री", "आईटीआई",
  "କଲେଜ", "ଡିଗ୍ରୀ", "ଆଇଟିଆଇ", "ଡିପ୍ଲୋମା"]);
const ORDINALS: Record<string, number> = nfcRec({
  pehli: 1, pahli: 1, doosri: 2, dusri: 2, teesri: 3, tisri: 3, chauthi: 4, paanchvi: 5, panchvi: 5, chhathi: 6, chhati: 6,
  saatvi: 7, satvi: 7, aathvi: 8, athvi: 8, nauvi: 9, nauvin: 9, nouvi: 9, dasvi: 10, dasvin: 10, gyarahvi: 11, gyarvi: 11, barahvi: 12, barvi: 12,
  "पहली": 1, "दूसरी": 2, "तीसरी": 3, "चौथी": 4, "पांचवीं": 5, "छठी": 6, "सातवीं": 7, "आठवीं": 8, "नौवीं": 9, "नवीं": 9, "दसवीं": 10, "ग्यारहवीं": 11, "बारहवीं": 12,
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12,
  "ପ୍ରଥମ": 1, "ଦ୍ୱିତୀୟ": 2, "ତୃତୀୟ": 3, "ଚତୁର୍ଥ": 4, "ପଞ୍ଚମ": 5, "ଷଷ୍ଠ": 6, "ସପ୍ତମ": 7, "ଅଷ୍ଟମ": 8, "ନବମ": 9, "ଦଶମ": 10, "ଏକାଦଶ": 11, "ଦ୍ୱାଦଶ": 12,
});

/** Class 1–12, or 13 for college / ITI / diploma. */
export function parseClass(input: string): number | null {
  const tokens = tokenize(input);
  if (hasStem(tokens, COLLEGE)) return 13;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t in ORDINALS) return ORDINALS[t];
    // "9 th", "10 vi"
    if (/^\d+$/.test(t) && ["st", "nd", "rd", "th", "vi", "vin", "vi", "वीं", "वी"].includes(tokens[i + 1] ?? "")) {
      const n = parseInt(t, 10);
      if (n >= 1 && n <= 12) return n;
    }
  }
  const n = parseNumber(input);
  return n !== null && n >= 1 && n <= 12 ? Math.round(n) : null;
}

const MADE = nfcList(["bana", "bani", "bane", "mila", "mil", "बना", "बनी", "मिला", "ହୋଇଛି", "ମିଳିଛି", "ବନିଛି", "ହୋଇସାରିଛି", "hoichhi", "milichhi"]);

export type CertAnswer = "yes" | "no" | "applied" | "unknown" | null;

const APPLIED = nfcList(["apply", "applied", "aavedan", "avedan", "application", "form", "intezaar", "intezar", "pending", "waiting", "अप्लाई", "आवेदन", "फॉर्म", "इंतज़ार", "इंतजार",
  "ଆବେଦନ", "ଫର୍ମ", "ଅପେକ୍ଷା", "abedana"]);

export function parseCertificate(input: string): CertAnswer {
  const tokens = tokenize(input);
  if (!tokens.length) return null;
  if (hasStem(tokens, APPLIED)) return "applied";
  const yn = parseYesNo(input);
  if (yn === "unknown") return "unknown";
  if (yn === false) return "no";
  if (yn === true || has(tokens, MADE)) return "yes";
  return null;
}

const DEVANAGARI = /[ऀ-ॿ]/;
const HINGLISH_MARKERS = ["hai", "hain", "mera", "meri", "mere", "chahiye", "nahi", "nahin", "ka", "ki", "ke", "ko", "aur", "kya", "mujhe", "hum", "humein", "saal", "kamai", "beta", "beti", "madad", "sakta", "sakti", "haan"];

/** Romanised Odia markers (STT for od-IN returns Odia script; this is for typed text). */
const ODIA_ROMAN_MARKERS = ["mo", "mora", "pua", "jhia", "achhi", "darkar", "darakar", "kete", "barsa", "masa", "paibi", "milibo", "heba", "hela", "karibi", "kuade", "ama", "amara", "tanka"];

export function detectLang(input: string): Lang {
  if (ODIA_SCRIPT.test(input)) return "or";
  if (DEVANAGARI.test(input)) return "hi";
  const tokens = tokenize(input);
  const hi = tokens.filter((t) => HINGLISH_MARKERS.includes(t)).length;
  const or = tokens.filter((t) => ODIA_ROMAN_MARKERS.includes(t)).length;
  if (or >= 2 && or > hi) return "or";
  return hi >= 1 ? "hi" : "en";
}

export function formatINR(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
