/**
 * Words we expect people to say, sent to Sarvam's speech recogniser (saaras:v4 `keyterms`) so scheme
 * names, documents and units come out right on a noisy phone mic. Sarvam allows ≤ 50 terms of ≤ 64 chars.
 *
 * English loanwords stay in Latin script: with mode=codemix Sarvam writes English words in Latin, and a
 * Devanagari keyterm ("व्हीलचेयर") flips its output to Devanagari. The parser understands both, but
 * keeping one script keeps transcripts predictable. Native words are given in their own script.
 * Tested against Sarvam REST and realtime on 2026-12-10: Devanagari and Odia terms are accepted.
 */
import type { Lang } from "../core/types";
import type { Step } from "../core/session";

const MAX_TERMS = 50;
const MAX_LEN = 64;

/** Scheme, document and office names people say in English, whatever language they speak. */
const COMMON = [
  "UDID", "ADIP", "Aadhaar", "CSC", "BPL", "ration card", "certificate", "income certificate",
  "wheelchair", "tricycle", "hearing aid", "pension", "PM-KISAN", "Kisan Credit Card", "KCC", "PMFBY",
  "KALIA", "Madhu Babu", "bank", "hectare", "acre",
];

const NATIVE: Record<Lang, string[]> = {
  hi: ["दिव्यांग", "विकलांग", "प्रमाण पत्र", "किसान", "खेत", "बटाई", "मज़दूर", "बीघा", "एकड़", "किस्त", "बैसाखी", "हाँ", "नहीं"],
  or: ["ଦିବ୍ୟାଙ୍ଗ", "ଭିନ୍ନକ୍ଷମ", "ମଧୁବାବୁ ପେନସନ", "କାଳିଆ", "ଚାଷୀ", "ଜମି", "ଭାଗଚାଷୀ", "ଏକର", "ଗୁଣ୍ଠ", "ହଁ", "ନା"],
  en: ["disability", "farmer", "tenant", "sharecropper", "labourer", "crutches", "yes", "no"],
};

/**
 * States and schemes people name in their first words. Without them "बिहार" came back as "बाहर" and "उज्ज्वला"
 * as "उजाला", and the answer was about the wrong thing. Not sent while a question is being answered.
 */
const NAMES: Record<Lang, string[]> = {
  hi: ["बिहार", "उत्तर प्रदेश", "ओडिशा", "मध्य प्रदेश", "राजस्थान", "झारखंड", "छत्तीसगढ़", "विधवा", "वृद्धावस्था", "उज्ज्वला", "मुद्रा", "आयुष्मान", "महतारी वंदन", "विश्वकर्मा", "स्वनिधि", "सुभद्रा"],
  or: ["ବିହାର", "ଉତ୍ତର ପ୍ରଦେଶ", "ଓଡ଼ିଶା", "ଝାଡ଼ଖଣ୍ଡ", "ଛତିଶଗଡ଼", "ବିଧବା", "ବାର୍ଦ୍ଧକ୍ୟ", "ଉଜ୍ଜ୍ୱଳା", "ମୁଦ୍ରା", "ଆୟୁଷ୍ମାନ", "ସୁଭଦ୍ରା", "ବିଶ୍ୱକର୍ମା"],
  en: ["Bihar", "Uttar Pradesh", "Odisha", "Madhya Pradesh", "Rajasthan", "Jharkhand", "Chhattisgarh", "widow pension", "old age pension", "Ujjwala", "MUDRA", "Ayushman", "Mahtari Vandan", "Vishwakarma", "SVANidhi", "Subhadra"],
};

/** Extra words for the question being asked right now. */
const FOR_FIELD: Partial<Record<string, Record<Lang, string[]>>> = {
  landHectares: { hi: ["गुंठा", "डिसमिल", "कट्ठा"], or: ["ଡିସମିଲ", "ବିଘା"], en: ["decimal", "bigha", "guntha"] },
  farmerType: { hi: ["अपनी ज़मीन", "किराये की ज़मीन"], or: ["ନିଜ ଜମି", "ଭାଗ ଜମି"], en: ["own land", "rented land"] },
  disabilityPercent: { hi: ["प्रतिशत"], or: ["ପ୍ରତିଶତ"], en: ["percent"] },
};

export function keytermsFor(lang: Lang, step?: Step): string[] {
  const field = step && (step.kind === "ask" || step.kind === "confirm") ? step.field : undefined;
  const extra = field ? (FOR_FIELD[field]?.[lang] ?? []) : NAMES[lang];
  const all = [...extra, ...NATIVE[lang], ...COMMON];
  return [...new Set(all.map((t) => t.trim()).filter((t) => t && t.length <= MAX_LEN))].slice(0, MAX_TERMS);
}

/** Server-side check of a client-sent list (never trust its size or content). */
export function cleanKeyterms(raw: unknown): string[] {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(list)) return [];
  return [...new Set(list.filter((t): t is string => typeof t === "string").map((t) => t.trim()).filter((t) => t && t.length <= MAX_LEN))].slice(0, MAX_TERMS);
}
