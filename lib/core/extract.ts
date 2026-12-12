import { findNumbers, matchesWord, parseCertificate, parseIncome, parseYesNo, tokenize, type Income } from "./normalize";
import type { CertStatus, Need } from "./types";
import type { Sector } from "./sectors";
import { farmNeeds, mentionsOdisha, parseFarmerType, type FarmerType } from "./farm";
import { detectOpenSector } from "./open";

/**
 * Deterministic, keyless fact extraction from one free-form utterance.
 * Only explicitly stated facts are returned — nothing is inferred.
 */
export interface Extracted {
  needs: Need[];
  age?: number;
  disabilityPercent?: number;
  studyClass?: number;
  income?: Income;
  certificate?: CertStatus | "unknown";
  bpl?: boolean;
  device?: string;
  // agriculture sector
  farmerType?: FarmerType;
  inOdisha?: boolean;
  /** "chhodiye ye, … batao": the new needs replace the old ones instead of adding to them. */
  switchTopic?: boolean;
  /** The person named a sector ("kisan yojana", "divyang") but not which help. */
  sector?: Sector;
  /** An "ask about a scheme" sector (ration, health, housing…) named without disability or farming words. */
  openSector?: string;
  /** Only "loan" was said, not what for: small business, unless they are already talking about farming. */
  bareLoan?: boolean;
}

const NEED_WORDS: Partial<Record<Need, string[]>> = {
  device: [
    "wheelchair", "wheel", "whilchair", "व्हीलचेयर", "व्हील", "tricycle", "trycycle", "ट्राईसाइकिल", "cycle", "साइकिल",
    "hearing", "machine", "मशीन", "kaan", "कान", "crutch", "crutches", "baisakhi", "बैसाखी", "chhadi", "stick", "छड़ी",
    "kritrim", "कृत्रिम", "prosthetic", "prosthesis", "artificial", "nakli", "नकली", "upkaran", "उपकरण", "device", "aid", "chashma", "चश्मा",
    "calliper", "caliper", "walker", "वॉकर",
    "ହୁଇଲଚେୟାର", "ହ୍ୱିଲଚେୟାର", "ଟ୍ରାଇସାଇକେଲ", "ସାଇକେଲ", "ଶ୍ରବଣ", "ଯନ୍ତ୍ର", "ମେସିନ", "ବାଡ଼ି", "କ୍ରଚ", "କୃତ୍ରିମ", "ଉପକରଣ", "ୱାକର", "ଚଷମା", "upakarana", "jantra",
  ],
  pension: ["pension", "पेंशन", "pention", "bhatta", "भत्ता", "ପେନସନ", "ପେନ୍ସନ", "ଭତ୍ତା", "bhata"],
  education: [
    "school", "स्कूल", "padhai", "padhaai", "पढ़ाई", "पढाई", "scholarship", "स्कॉलरशिप", "chhatravritti", "छात्रवृत्ति",
    "college", "कॉलेज", "class", "क्लास", "kaksha", "कक्षा", "fees", "fee", "फीस", "study", "studies", "education",
    "ସ୍କୁଲ", "ପାଠପଢ଼ା", "ପାଠ", "ପଢ଼ା", "ପଢ଼ୁଛି", "ପଢ଼ନ୍ତି", "ପଢ଼େ", "ଛାତ୍ରବୃତ୍ତି", "ସ୍କଲାରସିପ", "କଲେଜ", "ଶ୍ରେଣୀ", "କ୍ଲାସ", "ଫି", "padha", "pathapadha",
  ],
  udid: ["udid", "यूडीआईडी", "certificate", "सर्टिफिकेट", "praman", "प्रमाण", "card", "कार्ड", "ପ୍ରମାଣପତ୍ର", "ପ୍ରମାଣ", "ସାର୍ଟିଫିକେଟ", "ସର୍ଟିଫିକେଟ", "କାର୍ଡ", "pramanapatra"],
};

/** "Leave this" / "instead": the person is changing the topic. */
const SWITCH_WORDS = [
  "chhodo", "chhodiye", "chodo", "chodiye", "chhodie", "instead", "bajaye", "badle", "rehne", "rahne",
  "छोड़ो", "छोड़िए", "छोड़िये", "छोड़", "बजाय", "बदले", "रहने",
  "ଛାଡ଼ନ୍ତୁ", "ଛାଡ଼", "ବଦଳରେ",
].map((w) => w.normalize("NFC"));

/** Words that name the disability sector without saying which help. */
const DISABILITY_CONTEXT = [
  "divyang", "divyaang", "viklang", "handicap", "handicapped", "disabled", "disability", "apahij", "apang",
  "दिव्यांग", "दिव्यांगता", "विकलांग", "विकलांगता", "अपाहिज", "अपंग", "हैंडीकैप",
  "ଦିବ୍ୟାଙ୍ଗ", "ଭିନ୍ନକ୍ଷମ", "ଅକ୍ଷମ", "ବିକଳାଙ୍ଗ",
].map((w) => w.normalize("NFC"));

const DEVICE_NAMES: [string[], string][] = [
  [["wheelchair", "wheel", "whilchair", "व्हीलचेयर", "व्हील", "ହୁଇଲଚେୟାର", "ହ୍ୱିଲଚେୟାର"], "wheelchair"],
  [["tricycle", "trycycle", "ट्राईसाइकिल", "cycle", "साइकिल", "ଟ୍ରାଇସାଇକେଲ", "ସାଇକେଲ"], "tricycle"],
  [["hearing", "kaan", "कान", "ଶ୍ରବଣ", "କାନ"], "hearing_aid"],
  [["crutch", "crutches", "baisakhi", "बैसाखी", "କ୍ରଚ", "ବାଡ଼ି"], "crutches"],
  [["kritrim", "कृत्रिम", "prosthetic", "prosthesis", "artificial", "nakli", "नकली", "କୃତ୍ରିମ"], "prosthesis"],
  [["walker", "वॉकर", "ୱାକର"], "walker"],
];

const AGE_UNITS = ["saal", "sal", "saala", "varsh", "baras", "year", "years", "yrs", "yr", "साल", "वर्ष", "बरस", "ବର୍ଷ", "barsa"];
const AGE_BEFORE = ["umar", "umra", "umr", "age", "aayu", "उम्र", "उमर", "आयु", "ବୟସ", "bayasa"];
const PCT = ["%", "pratishat", "pratisat", "percent", "percentage", "fisadi", "प्रतिशत", "फीसदी", "परसेंट", "ପ୍ରତିଶତ", "ପରସେଣ୍ଟ"];
const CLASS_WORDS = ["class", "kaksha", "क्लास", "कक्षा", "standard", "std", "ଶ୍ରେଣୀ", "କ୍ଲାସ", "shreni"];
const INCOME_WORDS = ["kamai", "kamaai", "kamaayi", "income", "aay", "aamdani", "salary", "tankhwah", "kamata", "kamate", "कमाई", "आय", "आमदनी", "तनख्वाह", "₹", "rupaye", "rupay", "rupees", "rs", "रुपये", "रुपए", "ରୋଜଗାର", "ଆୟ", "ଦରମା", "ଟଙ୍କା", "rojagara", "tanka"];
const CERT_WORDS = NEED_WORDS.udid ?? [];
const BPL_WORDS = ["bpl", "बीपीएल", "garibi", "गरीबी", "antyodaya", "अंत्योदय", "ବିପିଏଲ", "ଦାରିଦ୍ର୍ୟ", "ଅନ୍ତ୍ୟୋଦୟ"];

const DEVANAGARI_ORDINAL_CLASS: Record<string, number> = { "नौवीं": 9, "नवीं": 9, "दसवीं": 10, "ग्यारहवीं": 11, "बारहवीं": 12, "आठवीं": 8 };
const ROMAN_ORDINAL_CLASS: Record<string, number> = { nauvi: 9, nauvin: 9, dasvi: 10, dasvin: 10, gyarahvi: 11, gyarvi: 11, barahvi: 12, barvi: 12, aathvi: 8 };
const ODIA_ORDINAL_CLASS: Record<string, number> = Object.fromEntries(
  Object.entries({ "ଅଷ୍ଟମ": 8, "ନବମ": 9, "ଦଶମ": 10, "ଏକାଦଶ": 11, "ଦ୍ୱାଦଶ": 12 }).map(([k, v]) => [k.normalize("NFC"), v]),
);

/** NFC every keyword list once (Odia/Devanagari nukta letters have two encodings). */
for (const list of Object.values(NEED_WORDS) as string[][]) list.splice(0, list.length, ...list.map((w) => w.normalize("NFC")));
for (const pair of DEVICE_NAMES) pair[0] = pair[0].map((w) => w.normalize("NFC"));
for (const list of [AGE_UNITS, AGE_BEFORE, PCT, CLASS_WORDS, INCOME_WORDS, BPL_WORDS]) list.splice(0, list.length, ...list.map((w) => w.normalize("NFC")));

const isWord = (t: string, words: string[]) => words.some((w) => matchesWord(t, w));

function window(tokens: string[], start: number, end: number, size = 3) {
  return tokens.slice(Math.max(0, start - size), Math.min(tokens.length, end + size));
}

/** Words that name one help on their own, whatever screen the person is on. */
const SPECIFIC_DEVICE = ["wheelchair", "whilchair", "व्हीलचेयर", "tricycle", "trycycle", "ट्राईसाइकिल", "hearing", "crutch", "crutches", "baisakhi", "बैसाखी", "kritrim", "कृत्रिम", "prosthetic", "prosthesis", "caliper", "calliper", "walker", "वॉकर", "ହୁଇଲଚେୟାର", "ହ୍ୱିଲଚେୟାର", "ଟ୍ରାଇସାଇକେଲ", "ଶ୍ରବଣ", "କ୍ରଚ", "କୃତ୍ରିମ", "ୱାକର"].map((w) => w.normalize("NFC"));
const FEE_WORDS = ["fees", "fee", "फीस", "ଫି"].map((w) => w.normalize("NFC"));
const FARM_CARD = ["credit", "क्रेडिट", "କ୍ରେଡିଟ"].map((w) => w.normalize("NFC"));
const FARM_NAMES = ["kcc", "केसीसी", "pmfby", "pmkisan", "cmkisan", "kalia", "कालिया", "କାଳିଆ", "କେସିସି"].map((w) => w.normalize("NFC"));

/**
 * On a scheme screen ("widow pension", "MUDRA") generic words belong to that scheme: "pension kab aayegi",
 * "loan ke kagaz", "kitni fees", "silai machine" must not start the disability or farmer check. Only words
 * that clearly name another help do. Scholarship words always count, so student journeys stay off the AI.
 */
export function needsOnTopic(input: string, needs: Need[]): Need[] {
  const tokens = tokenize(input);
  const has = (ws: string[]) => tokens.some((t) => ws.some((w) => matchesWord(t, w)));
  const disability = has(DISABILITY_CONTEXT);
  const farm = farmNeeds(tokens).farmerContext || has(FARM_NAMES);
  return needs.filter((n) => {
    if (n === "device") return disability || has(SPECIFIC_DEVICE);
    if (n === "pension") return disability;
    if (n === "udid") return disability || has(["udid", "यूडीआईडी"]);
    if (n === "education") return has((NEED_WORDS.education ?? []).filter((w) => !FEE_WORDS.includes(w)));
    return farm;
  });
}

export function extract(input: string): Extracted {
  const tokens = tokenize(input);
  const out: Extracted = { needs: [] };
  const hasAny = (words: string[], ts = tokens) => ts.some((t) => isWord(t, words));

  for (const need of ["device", "pension", "education"] as Need[]) {
    if (hasAny(NEED_WORDS[need] ?? [])) out.needs.push(need);
  }
  // Farmer sector: "kisan pension" is the farmer pension, not the disability pension.
  const farm = farmNeeds(tokens);
  if (farm.farmerPension) out.needs = out.needs.filter((n) => n !== "pension");
  // "Loan" and "bima" are farm help only when farming is meant: "मुद्रा loan" and "jeevan bima" are not.
  const farmSaid = farm.farmerContext || hasAny(FARM_NAMES) || hasAny(FARM_CARD);
  const named = detectOpenSector(input);
  if (!farmSaid && !named && farm.needs.length === 1 && farm.needs[0] === "farm_credit" && !out.needs.length && !hasAny(DISABILITY_CONTEXT)) out.bareLoan = true;
  const elsewhere = farmSaid ? undefined : (named ?? (out.bareLoan ? "business" : undefined));
  const farmNeedsSaid = farm.needs.filter((n) => !(elsewhere && (n === "farm_credit" || n === "crop_insurance")));
  for (const n of farmNeedsSaid) if (!out.needs.includes(n)) out.needs.push(n);
  // "राशन कार्ड", "विधवा पेंशन", "आयुष्मान कार्ड": specific words of another sector beat the generic
  // disability words they contain ("card", "pension") — unless the person also says disability or farming.
  const guidedContext = farm.farmerContext || farmNeedsSaid.length > 0 || hasAny(DISABILITY_CONTEXT);
  const open = guidedContext ? undefined : elsewhere ?? named;
  if (open) {
    out.openSector = open;
    out.needs = [];
  }
  if (!out.needs.length && !open) {
    if (farm.farmerContext) out.sector = "agriculture";
    else if (hasAny(DISABILITY_CONTEXT)) out.sector = "disability";
  }
  if (hasAny(SWITCH_WORDS)) out.switchTopic = true;
  const ft = parseFarmerType(input);
  if (ft) out.farmerType = ft;
  if (mentionsOdisha(input)) out.inOdisha = true;
  // "chal nahi sakta" (cannot walk) with no other need → assistive device is the likely ask, but we do NOT assume it.
  for (const [words, name] of DEVICE_NAMES) {
    if (hasAny(words)) {
      out.device = name;
      break;
    }
  }

  // Numbers, classified by the words around them.
  for (const p of findNumbers(tokens)) {
    const next = tokens.slice(p.end, p.end + 2);
    const prev = tokens.slice(Math.max(0, p.start - 2), p.start);
    if (!p.hasMultiplier && hasAny(PCT, next) && p.value <= 100) {
      out.disabilityPercent ??= p.value;
    } else if (!p.hasMultiplier && (hasAny(CLASS_WORDS, next) || hasAny(CLASS_WORDS, prev)) && p.value >= 1 && p.value <= 12) {
      out.studyClass ??= p.value;
    } else if (!p.hasMultiplier && (hasAny(AGE_UNITS, next) || hasAny(AGE_BEFORE, prev)) && p.value <= 120) {
      out.age ??= Math.round(p.value);
    } else if (p.hasMultiplier || hasAny(INCOME_WORDS, window(tokens, p.start, p.end))) {
      out.income ??= parseIncome(tokens.slice(p.start, p.end + 4).join(" ")) ?? undefined;
    }
  }
  for (const t of tokens) {
    if (t in DEVANAGARI_ORDINAL_CLASS) out.studyClass ??= DEVANAGARI_ORDINAL_CLASS[t];
    if (t in ROMAN_ORDINAL_CLASS) out.studyClass ??= ROMAN_ORDINAL_CLASS[t];
    if (t in ODIA_ORDINAL_CLASS) out.studyClass ??= ODIA_ORDINAL_CLASS[t];
  }
  if (out.studyClass === undefined && hasAny(["college", "कॉलेज", "graduation", "iti", "diploma", "କଲେଜ".normalize("NFC"), "ଆଇଟିଆଇ".normalize("NFC")])) out.studyClass = 13;

  // Certificate status: only when the certificate is actually mentioned.
  const certIdx = tokens.findIndex((t) => isWord(t, CERT_WORDS));
  if (certIdx >= 0) {
    const seg = tokens.slice(Math.max(0, certIdx - 2), certIdx + 6).join(" ");
    const c = parseCertificate(seg);
    if (c) out.certificate = c;
    // "certificate mein 60 pratishat likha hai" → they have one
    if (!c && out.disabilityPercent !== undefined) out.certificate = "yes";
    // "certificate banwana hai" / "card chahiye" → they don't have it
    if (!c && hasAny(["banwana", "banvana", "banana", "chahiye", "बनवाना", "चाहिए", "ଦରକାର", "କରିବାକୁ", "darkar"], tokens.slice(certIdx, certIdx + 4))) out.certificate = "no";
    if (out.certificate === "no" || out.certificate === "applied" || hasAny(["banwana", "banvana", "बनवाना"])) {
      if (!out.needs.length) out.needs.push("udid");
    }
  }

  const bplIdx = tokens.findIndex((t) => isWord(t, BPL_WORDS));
  if (bplIdx >= 0) {
    const yn = parseYesNo(tokens.slice(bplIdx, bplIdx + 5).join(" "));
    if (yn === true || yn === false) out.bpl = yn;
    else if (yn === null) out.bpl = true; // "hamare paas BPL card hai" without negation
  }

  return out;
}
