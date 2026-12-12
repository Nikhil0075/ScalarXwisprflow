/**
 * Keyless knowledge search (BM25 + multilingual glossary).
 *
 * Seed corpus = chunks generated from data/schemes.json only (already curated, source-linked),
 * so nothing here is invented. The Codex corpus (knowledge/processed) is added on the server by
 * corpus.server.ts through addPassages + setGlossary.
 */
import { stateAllowed, statesNamed } from "./states";
import data from "../../data/schemes.json";
import { loc, tr } from "../core/i18n";
import { formatINR, matchesWord, parseClass, tokenize } from "../core/normalize";
import type { DocumentInfo, Lang, Rule, Scheme } from "../core/types";

export type Topic = "overview" | "eligibility" | "documents" | "where" | "fee";

export interface Chunk {
  id: string;
  scheme: string;
  topic: Topic;
  text: { hi: string; en: string; or: string };
  source_url: string;
  last_verified: string;
}

export interface Hit {
  id: string;
  scheme: string;
  topic: Topic;
  text: string;
  source_url: string;
  last_verified: string;
  score: number;
  /** Sector the passage belongs to (corpus passages). */
  domain?: string;
  /** State the passage holds for; "IN" or undefined = all India. */
  state?: string;
}

const SCHEMES = data.schemes as unknown as Scheme[];
const DOCS = data.documents as Record<string, DocumentInfo>;

// ---------------------------------------------------------------- seed chunks

const T3 = (hi: string, en: string, or: string) => ({ hi, en, or });

function classRange(v: number[]): [string, string, string] {
  const hasCollege = v.includes(13);
  const nums = v.filter((n) => n <= 12);
  const lo = Math.min(...nums);
  const hi = Math.max(...nums);
  const r = lo === hi ? `${lo}` : `${lo}–${hi}`;
  return hasCollege
    ? [`कक्षा ${lo} से कॉलेज/ITI तक`, `class ${lo} to college/ITI`, `ଶ୍ରେଣୀ ${lo} ରୁ କଲେଜ/ITI ପର୍ଯ୍ୟନ୍ତ`]
    : [`कक्षा ${r}`, `class ${r}`, `ଶ୍ରେଣୀ ${r}`];
}

/** Positive, plain-language wording of one rule (only fields the engine knows). */
function ruleText(r: Rule): { hi: string; en: string; or: string } | null {
  const v = r.value as number;
  switch (r.field) {
    case "age":
      return T3(`उम्र ${v} साल या ज़्यादा`, `age ${v} or above`, `ବୟସ ${v} ବର୍ଷ ବା ଅଧିକ`);
    case "disabilityPercent":
      return T3(`दिव्यांगता ${v}% या ज़्यादा`, `disability ${v}% or more`, `ଦିବ୍ୟାଙ୍ଗତା ${v}% ବା ଅଧିକ`);
    case "monthlyIncome":
      return T3(`घर की कमाई ${formatINR(v)} महीना तक`, `family income up to ${formatINR(v)} a month`, `ଘରର ରୋଜଗାର ମାସକୁ ${formatINR(v)} ପର୍ଯ୍ୟନ୍ତ`);
    case "annualIncome":
      return T3(`घर की कमाई ${formatINR(v)} साल तक`, `family income up to ${formatINR(v)} a year`, `ଘରର ରୋଜଗାର ବର୍ଷକୁ ${formatINR(v)} ପର୍ଯ୍ୟନ୍ତ`);
    case "bpl":
      return T3("BPL कार्ड होना चाहिए", "must have a BPL card", "BPL କାର୍ଡ ଥିବା ଦରକାର");
    case "certificate":
      return T3("दिव्यांग प्रमाण पत्र (UDID) होना चाहिए", "needs the disability certificate (UDID)", "ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର (UDID) ଦରକାର");
    case "studyClass": {
      const [h, e, o] = classRange(r.value as number[]);
      return T3(`${h} के छात्र`, `students in ${e}`, `${o} ଛାତ୍ରଛାତ୍ରୀ`);
    }
    default:
      return null;
  }
}

function join(parts: { hi: string; en: string; or: string }[], sep = { hi: "; ", en: "; ", or: "; " }) {
  return T3(parts.map((p) => p.hi).join(sep.hi), parts.map((p) => p.en).join(sep.en), parts.map((p) => p.or).join(sep.or));
}

function seedChunks(): Chunk[] {
  const out: Chunk[] = [];
  for (const s of SCHEMES) {
    const name = T3(s.name_hi, s.name_en, loc(s, "name", "or"));
    const base = { scheme: s.id, source_url: s.source_url, last_verified: s.last_verified };
    out.push({
      ...base,
      id: `${s.id}:overview`,
      topic: "overview",
      text: T3(`${name.hi}: ${s.benefit_hi}`, `${name.en}: ${s.benefit_en}`, `${name.or}: ${loc(s, "benefit", "or")}`),
    });

    const rules = [...s.rules, ...s.documentRules].map(ruleText).filter((x): x is NonNullable<typeof x> => Boolean(x));
    const elig =
      s.id === "udid"
        ? T3("किसी भी दिव्यांगता वाले व्यक्ति के लिए, कोई फ़ीस नहीं", "for any person with a disability, no fee", "ଯେକୌଣସି ଦିବ୍ୟାଙ୍ଗ ବ୍ୟକ୍ତିଙ୍କ ପାଇଁ, କୌଣସି ଫି ନାହିଁ")
        : join(rules);
    out.push({
      ...base,
      id: `${s.id}:eligibility`,
      topic: "eligibility",
      text: T3(`${name.hi} — शर्तें: ${elig.hi}।`, `${name.en} — conditions: ${elig.en}.`, `${name.or} — ସର୍ତ୍ତ: ${elig.or}।`),
    });
    for (const v of s.policyVersions ?? []) {
      out.push({
        ...base,
        id: `${s.id}:revision:${v.id}`,
        topic: "eligibility",
        text: T3(`${name.hi}: ${v.note_hi}`, `${name.en}: ${v.note_en}`, `${name.or}: ${v.note_or ?? v.note_en}`),
        source_url: v.source_url,
      });
    }

    const docs = s.documents.map((d) => DOCS[d]).filter(Boolean);
    const docList = T3(docs.map((d) => d.hi).join(", "), docs.map((d) => d.en).join(", "), docs.map((d) => tr(d, "or")).join(", "));
    out.push({
      ...base,
      id: `${s.id}:documents`,
      topic: "documents",
      text: T3(`${name.hi} — ज़रूरी कागज़: ${docList.hi}।`, `${name.en} — papers needed: ${docList.en}.`, `${name.or} — ଦରକାରୀ କାଗଜ: ${docList.or}।`),
    });

    const help = s.helpline ? T3(` हेल्पलाइन ${s.helpline}।`, ` Helpline ${s.helpline}.`, ` ହେଲ୍ପଲାଇନ ${s.helpline}।`) : T3("", "", "");
    out.push({
      ...base,
      id: `${s.id}:where`,
      topic: "where",
      text: T3(
        `${name.hi} — कहाँ जाएँ: ${s.where_hi}। ऑनलाइन: ${s.portal}।${help.hi}`,
        `${name.en} — where to go: ${s.where_en}. Online: ${s.portal}.${help.en}`,
        `${name.or} — କେଉଁଠି ଯିବେ: ${loc(s, "where", "or")}। ଅନଲାଇନ: ${s.portal}।${help.or}`,
      ),
    });
  }
  // Where to get each paper.
  for (const [id, d] of Object.entries(DOCS)) {
    out.push({
      id: `doc:${id}`,
      scheme: "doc",
      topic: "documents",
      text: T3(`${d.hi} — कहाँ से मिलेगा: ${d.where_hi}।`, `${d.en} — where to get it: ${d.where_en}.`, `${tr(d, "or")} — କେଉଁଠୁ ମିଳିବ: ${loc(d, "where", "or")}।`),
      source_url: "https://depwd.gov.in/",
      last_verified: SCHEMES[0].last_verified,
    });
  }
  return out;
}

// ---------------------------------------------------------------- glossary (query expansion)

/** Spoken variants → concept (scheme ids or topics). Small, hand-checked; the Codex glossary adds cross-language expansion. */
const GLOSSARY: Record<string, string[]> = {
  udid: ["udid", "certificate", "praman", "patra", "pramanpatra", "card", "प्रमाण", "पत्र", "सर्टिफिकेट", "कार्ड", "यूडीआईडी", "ପ୍ରମାଣପତ୍ର", "ପ୍ରମାଣ", "ସାର୍ଟିଫିକେଟ", "କାର୍ଡ"],
  // (not "divyang/दिव्यांग/ଦିବ୍ୟାଙ୍ଗ": it describes the person in almost every question, not the certificate)
  adip: ["adip", "wheelchair", "tricycle", "device", "devices", "upkaran", "machine", "hearing", "crutch", "crutches", "limb", "उपकरण", "व्हीलचेयर", "मशीन", "ट्राईसाइकिल", "बैसाखी", "ହୁଇଲଚେୟାର", "ଉପକରଣ", "ଯନ୍ତ୍ର", "ଟ୍ରାଇସାଇକେଲ", "alimco", "tipahiya", "तिपहिया", "ତିନିଚକିଆ", "battery", "बैटरी", "ବ୍ୟାଟେରୀ", "motorised", "motorized", "साइकिल", "ସାଇକେଲ", "aid", "aids"],
  pension: ["pension", "pention", "bhatta", "igndps", "पेंशन", "भत्ता", "ପେନସନ", "ଭତ୍ତା", "monthly"],
  pre_matric: ["scholarship", "chhatravritti", "padhai", "school", "class", "matric", "छात्रवृत्ति", "पढ़ाई", "स्कूल", "कक्षा", "ଛାତ୍ରବୃତ୍ତି", "ପାଠପଢ଼ା", "ସ୍କୁଲ", "ଶ୍ରେଣୀ"],
  post_matric: ["scholarship", "chhatravritti", "college", "iti", "छात्रवृत्ति", "कॉलेज", "ଛାତ୍ରବୃତ୍ତି", "କଲେଜ", "hostel", "हॉस्टल", "छात्रावास", "ହଷ୍ଟେଲ"],
  documents: ["kagaz", "kaagaz", "kagzat", "documents", "document", "papers", "paper", "proof", "dastavez", "कागज़", "कागज", "दस्तावेज़", "सबूत", "କାଗଜ", "କାଗଜପତ୍ର", "ପ୍ରମାଣ"],
  where: ["kahan", "kaha", "where", "office", "jana", "jaun", "apply", "aavedan", "status", "कहाँ", "कहां", "ऑफ़िस", "दफ्तर", "आवेदन", "स्थिति", "କେଉଁଠି", "ଅଫିସ", "ଆବେଦନ", "online", "portal", "helpline", "phone", "number"],
  fee: ["fee", "fees", "paisa", "paise", "kharcha", "cost", "free", "muft", "lagega", "lagta", "फ़ीस", "फीस", "पैसा", "पैसे", "खर्च", "मुफ़्त", "मुफ्त", "ପଇସା", "ଫି", "ଖର୍ଚ୍ଚ", "ମାଗଣା"],
  eligibility: ["eligible", "eligibility", "kaun", "who", "yogya", "shart", "milega", "milegi", "conditions", "योग्य", "शर्त", "मिलेगा", "मिलेगी", "कौन", "ଯୋଗ୍ୟ", "ସର୍ତ୍ତ", "ମିଳିବ", "କିଏ"],
  grievance: ["complaint", "complain", "complaints", "ccpd", "commissioner", "shikayat", "शिकायतें", "ଅଭିଯୋଗ କରିବି", "grievance", "appeal", "rejected", "reject", "शिकायत", "अपील", "ଅଭିଯୋଗ"],
  odisha: ["odisha", "orissa", "ओडिशा", "ओड़िशा", "ଓଡ଼ିଶା", "ଓଡିଶା"],
  od_madhu_babu_pension: ["madhu", "madhubabu", "मधु", "ମଧୁ", "ମଧୁବାବୁ"],
  od_banishree: ["banishree", "banishri", "बाणीश्री", "वाणीश्री", "ବାଣୀଶ୍ରୀ"],
  od_bhima_bhoi: ["bhima", "bhoi", "भीम", "ଭୀମ", "ଭୋଇ"],
  // agriculture sector
  pm_kisan: ["pmkisan", "samman", "nidhi", "kist", "kisht", "installment", "instalment", "सम्मान", "निधि", "किस्त", "ସମ୍ମାନ", "ନିଧି", "କିସ୍ତି"],
  pmfby: ["bima", "beema", "insurance", "pmfby", "fasal", "claim", "बीमा", "फसल", "क्लेम", "ବୀମା", "ଫସଲ"],
  kcc: ["kcc", "केसीसी", "केसीसी", "କେସିସି", "gaay", "gai", "pashu", "pashupalan", "machhli", "talab", "गाय", "पशु", "पशुपालन", "मछली", "तालाब", "ଗାଈ", "ପଶୁ", "ମାଛ", "ପୋଖରୀ", "credit", "loan", "karz", "karza", "लोन", "कर्ज", "कर्ज़", "क्रेडिट", "ଋଣ", "କ୍ରେଡିଟ", "ଲୋନ"],
  pm_kmy: ["maandhan", "mandhan", "मानधन", "ମାନଧନ"],
  od_cm_kisan: ["kalia", "cmkisan", "कालिया", "सीएम", "ସିଏମ", "କାଳିଆ"],
  soil_health_card: ["mitti", "soil", "मिट्टी", "मृदा", "ମାଟି"],
  smam: ["yantra", "machine", "machinery", "tractor", "यंत्र", "मशीन", "ट्रैक्टर", "ଯନ୍ତ୍ର", "ଟ୍ରାକ୍ଟର"],
  sdrf_crop_relief: ["baadh", "badh", "sukha", "flood", "drought", "rahat", "relief", "बाढ़", "सूखा", "राहत", "ଓଡ଼ା", "ବନ୍ୟା", "ମରୁଡ଼ି", "ରିଲିଫ"],
  payment: ["aaya", "aya", "ruka", "ruki", "stopped", "status", "pending", "ekyc", "kyc", "seeding", "आया", "रुका", "रुकी", "स्थिति", "केवाईसी", "ई-केवाईसी", "ଆସିନି", "ଆସୁନି", "ସ୍ଥିତି", "କେୱାଇସି"],
};
const NFC_GLOSSARY = Object.fromEntries(Object.entries(GLOSSARY).map(([k, ws]) => [k, ws.map((w) => w.normalize("NFC"))]));

/** Concepts that also cover state schemes from the corpus. */
const CONCEPT_SCHEMES: Record<string, string[]> = {
  pension: ["pension", "od_madhu_babu_pension"],
  pre_matric: ["pre_matric", "od_banishree"],
  post_matric: ["post_matric", "od_banishree"],
};
/** English search words per concept, so Hindi/Odia questions reach the (mostly English) official text. */
const CONCEPT_EXPAND: Record<string, string[]> = {
  udid: ["udid", "disability", "certificate"],
  adip: ["adip", "aids", "appliances", "assistive", "devices"],
  pension: ["pension", "igndps", "nsap"],
  pre_matric: ["pre", "matric", "scholarship"],
  post_matric: ["post", "matric", "scholarship", "maintenance", "allowance"],
  documents: ["documents", "required"],
  where: ["apply", "application", "portal"],
  fee: ["fee", "free", "cost"],
  eligibility: ["eligibility", "eligible"],
  grievance: ["grievance", "complaint", "commissioner", "redressal"],
  odisha: ["odisha"],
  od_madhu_babu_pension: ["madhu", "babu", "mbpy", "pension"],
  od_banishree: ["banishree"],
  od_bhima_bhoi: ["bhima", "bhoi"],
  pm_kisan: ["kisan", "samman", "nidhi", "instalment"],
  pmfby: ["crop", "insurance", "pmfby", "claim"],
  kcc: ["kisan", "credit", "card", "kcc"],
  pm_kmy: ["maandhan", "pension"],
  od_cm_kisan: ["cm-kisan", "kisan", "odisha", "kalia"],
  soil_health_card: ["soil", "health", "card", "testing"],
  smam: ["mechanisation", "machinery", "equipment", "subsidy"],
  sdrf_crop_relief: ["relief", "input", "subsidy", "calamity", "sdrf"],
  payment: ["ekyc", "seeding", "aadhaar", "bank", "status", "payment"],
};
const TOPICS = new Set<string>(["documents", "where", "fee", "eligibility", "grievance", "payment"]);
/** Corpus process stages → our topics. */
export const STAGE_TOPIC: Record<string, string> = {
  eligibility: "eligibility",
  documents: "documents",
  apply: "where",
  track_status: "where",
  receive_benefit: "where",
  renew: "where",
  grievance: "grievance",
  appeal: "grievance",
  ekyc: "payment",
  land_seeding: "payment",
  bank_aadhaar_linking: "payment",
};

function concepts(tokens: string[]): Set<string> {
  const out = new Set<string>();
  for (const [c, words] of Object.entries(NFC_GLOSSARY)) if (tokens.some((t) => words.some((w) => matchesWord(t, w)))) out.add(c);
  // A stated class decides which scholarship: 9–10 pre-matric, 11+ / college post-matric.
  if (out.has("pre_matric") || out.has("post_matric")) {
    const cls = parseClass(tokens.join(" "));
    if (cls !== null && cls >= 11) out.delete("pre_matric");
    if (cls !== null && cls <= 10) out.delete("post_matric");
    if (out.has("post_matric") && tokens.some((t) => NFC_GLOSSARY.post_matric.slice(-4).includes(t))) out.delete("pre_matric"); // hostel
  }
  const PM = ["pm", "पीएम", "ପିଏମ"], CM = ["cm", "सीएम", "ସିଏମ"], KIS = ["kisan", "kisaan", "किसान", "କିଷାନ", "କୃଷକ"];
  for (let i = 0; i < tokens.length - 1; i++) {
    if (KIS.includes(tokens[i + 1]) && PM.includes(tokens[i])) out.add("pm_kisan");
    if (KIS.includes(tokens[i + 1]) && CM.includes(tokens[i])) out.add("od_cm_kisan");
  }
  if (out.has("odisha") && tokens.some((t) => KIS.includes(t) || ["खेती", "ଚାଷ", "kheti"].includes(t))) out.add("od_cm_kisan");
  if (out.has("od_cm_kisan") && !tokens.some((t) => PM.includes(t))) out.delete("pm_kisan");
  // A named state scheme is more specific than the generic word next to it ("मधु बाबू पेंशन").
  for (const [od, generic] of [["od_madhu_babu_pension", ["pension"]], ["od_banishree", ["pre_matric", "post_matric"]], ["od_bhima_bhoi", ["adip"]]] as const) {
    if (out.has(od)) for (const g of generic) out.delete(g);
  }
  if (out.has("odisha")) for (const od of ["od_madhu_babu_pension", "od_banishree", "od_bhima_bhoi"]) if (!out.has(od) && out.size > 1) out.add(od);
  return out;
}

// ---------------------------------------------------------------- cross-language expansion (Codex glossary)

export interface GlossaryTerm {
  term_id: string;
  domain?: string;
  en?: { canonical?: string | null; variants?: string[] };
  hi?: { canonical?: string | null; variants?: string[] };
  hinglish?: { canonical?: string | null; variants?: string[]; spoken?: string[] };
  or?: { canonical?: string | null; variants?: string[]; spoken?: string[] };
}

const EN_STOP = new Set(["a", "an", "the", "of", "for", "to", "and", "or", "in", "on", "with", "by", "is", "are", "be", "under", "card", "scheme", "person", "persons", "with"]);
let SINGLE = new Map<string, number[]>();
let MULTI: { tokens: string[]; term: number }[] = [];
let EXPAND: string[][] = [];
let TERM_DOMAIN: (string | undefined)[] = [];

export function setGlossary(terms: GlossaryTerm[]) {
  SINGLE = new Map();
  MULTI = [];
  EXPAND = [];
  TERM_DOMAIN = terms.map((t) => t.domain);
  terms.forEach((t, i) => {
    const forms = [
      t.en?.canonical,
      ...(t.en?.variants ?? []),
      t.hi?.canonical,
      ...(t.hi?.variants ?? []),
      t.hinglish?.canonical,
      ...(t.hinglish?.variants ?? []),
      ...(t.hinglish?.spoken ?? []),
      t.or?.canonical,
      ...(t.or?.variants ?? []),
      ...(t.or?.spoken ?? []),
    ].filter((x): x is string => Boolean(x));
    for (const f of forms) {
      const toks = tokenize(f);
      if (!toks.length) continue;
      if (toks.length === 1) {
        if (toks[0].length < 3 || EN_STOP.has(toks[0])) continue;
        SINGLE.set(toks[0], [...(SINGLE.get(toks[0]) ?? []), i]);
      } else MULTI.push({ tokens: toks, term: i });
    }
    const en = [t.en?.canonical, ...(t.en?.variants ?? []), t.hi?.canonical].filter((x): x is string => Boolean(x));
    EXPAND[i] = [...new Set(en.flatMap((x) => tokenize(x)).filter((w) => w.length > 2 && !EN_STOP.has(w)))];
  });
}

/** Extra (English + clean Hindi) search words for a question, from the glossary. */
export function expandQuery(tokens: string[], domain?: string): string[] {
  const hits = new Set<number>();
  for (const t of tokens) {
    const exact = SINGLE.get(t);
    if (exact) exact.forEach((i) => hits.add(i));
    else if (/[଀-୿]/.test(t)) for (const [form, ids] of SINGLE) if (matchesWord(t, form)) ids.forEach((i) => hits.add(i));
  }
  const joined = ` ${tokens.join(" ")} `;
  for (const m of MULTI) if (joined.includes(` ${m.tokens.join(" ")} `)) hits.add(m.term);
  const out = new Set<string>();
  for (const i of hits) {
    if (domain && TERM_DOMAIN[i] && TERM_DOMAIN[i] !== domain) continue;
    for (const w of EXPAND[i] ?? []) if (!tokens.includes(w)) out.add(w);
  }
  return [...out].slice(0, 40);
}

// ---------------------------------------------------------------- BM25 index over seed + corpus

/** One searchable passage. Seed passages carry all three languages; corpus passages carry one. */
export interface Passage {
  id: string;
  /** Sector: "disability" | "agriculture" (seed passages are disability). */
  domain: string;
  schemes: string[];
  topics: string[];
  level: "seed" | "L0" | "L1" | "L2" | "L3";
  lang: Lang | "multi";
  text: string | { hi: string; en: string; or: string };
  title: string;
  url: string;
  verified: string;
  /** ISO 3166-2 state of a state-specific passage; "IN" or undefined = central / all India. */
  state?: string;
}

interface Doc {
  p: Passage;
  tf: Map<string, number>;
  len: number;
}

const PASSAGES: Passage[] = [];
let DOCS_IDX: Doc[] = [];
let DF = new Map<string, number>();
let AVG = 1;

function passageText(p: Passage): string {
  return typeof p.text === "string" ? p.text : `${p.text.hi} ${p.text.en} ${p.text.or}`;
}

export function addPassages(passages: Passage[]) {
  PASSAGES.push(...passages);
  DOCS_IDX = PASSAGES.map((p) => {
    const toks = tokenize(`${p.title} ${passageText(p)}`);
    const tf = new Map<string, number>();
    for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { p, tf, len: toks.length };
  });
  DF = new Map();
  for (const d of DOCS_IDX) for (const t of d.tf.keys()) DF.set(t, (DF.get(t) ?? 0) + 1);
  AVG = DOCS_IDX.reduce((a, d) => a + d.len, 0) / Math.max(1, DOCS_IDX.length);
}

addPassages(
  seedChunks().map((c) => ({
    id: c.id,
    domain: "disability",
    schemes: [c.scheme],
    topics: [c.topic],
    level: "seed" as const,
    lang: "multi" as const,
    text: c.text,
    title: c.id,
    url: c.source_url,
    verified: c.last_verified,
  })),
);

const LEVEL_BOOST: Record<Passage["level"], number> = { seed: 1.5, L0: 0.8, L1: 1.2, L2: 0.8, L3: 0 };

/**
 * @param opts.region the person's state (e.g. IN-OR): other states' passages are left out, so an Odisha
 *   user never hears a Rajasthan rule unless they ask about Rajasthan. "IN" (Other state) = national
 *   passages only; undefined = no state filter.
 */
export function searchKnowledge(query: string, opts: { lang: Lang; scheme?: string; k?: number; domain?: string; region?: string }): Hit[] {
  const qTokens = tokenize(query);
  const c = concepts(qTokens);
  if (opts.scheme) c.add(opts.scheme);
  const expansion = [...new Set([...expandQuery(qTokens, opts.domain), ...[...c].flatMap((x) => CONCEPT_EXPAND[x] ?? [])])].filter((w) => !qTokens.includes(w));
  const weighted: [string, number][] = [
    ...[...new Set(qTokens)].map((t): [string, number] => [t, 1]),
    ...expansion.map((t): [string, number] => [t, 0.6]),
  ];
  const wantSchemes = new Set([...c].flatMap((x) => CONCEPT_SCHEMES[x] ?? (TOPICS.has(x) ? [] : [x])));
  const wantTopics = [...c].filter((x) => TOPICS.has(x));
  const k1 = 1.4;
  const b = 0.75;
  const N = DOCS_IDX.length;
  const named = statesNamed(query);
  const docs = DOCS_IDX.filter(
    (d) => (!opts.domain || d.p.domain === opts.domain) && stateAllowed(d.p.state, opts.region, named),
  );
  const scored = docs.map((d) => {
    let lexical = 0;
    for (const [t, w] of weighted) {
      const f = d.tf.get(t);
      if (!f) continue;
      const idf = Math.log(1 + (N - (DF.get(t) ?? 0) + 0.5) / ((DF.get(t) ?? 0) + 0.5));
      lexical += w * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / AVG)));
    }
    const p = d.p;
    const stateHit = !!p.state && named.includes(p.state); // "Bihar widow pension": Bihar's page before the national one
    // The person's own state: its pension page counts as much as the national scheme the words name.
    const ownState = !!p.state && p.state !== "IN" && p.state === opts.region && !named.length;
    const schemeHit = p.schemes.some((x) => wantSchemes.has(x));
    const topicHit = wantTopics.some((t) => p.topics.includes(t) || (t === "fee" && p.schemes.includes("udid") && p.level === "seed" && p.topics.includes("eligibility")));
    // When the question names a scheme, other schemes' text counts for less (word overlap alone misleads).
    let s = wantSchemes.size ? lexical * (schemeHit || stateHit || ownState ? 1.6 : 0.55) : lexical;
    if (schemeHit) s += 3;
    // Same for the topic asked about (papers, where, fee…): on-topic text wins over a generic mention.
    if (wantTopics.length) s = topicHit ? s * 1.25 + 3 : s * 0.8;
    if (c.has("fee") && p.id === "udid:overview") s += 1; // "no fee" lives in the UDID overview
    if (stateHit) s = s * 1.25 + 3;
    else if (ownState) s += 2;
    s += LEVEL_BOOST[p.level];
    if (p.lang === opts.lang) s += 0.5;
    // Topic words alone ("who", "where") are not evidence: need the scheme or real word overlap.
    const relevant = schemeHit || lexical >= 2 || (p.schemes.includes("doc") && wantTopics.includes("documents") && lexical > 0);
    return { d, s, relevant };
  });
  return scored
    .filter((x) => x.relevant && x.s > 2)
    .sort((a, b2) => b2.s - a.s)
    .slice(0, opts.k ?? 3)
    .map(({ d, s }) => {
      const p = d.p;
      const text = typeof p.text === "string" ? p.text : p.text[opts.lang] || p.text.en;
      return {
        id: p.id,
        scheme: p.schemes[0] ?? "",
        topic: (p.topics[0] ?? "overview") as Topic,
        text: text.length > 700 ? `${text.slice(0, 700)}…` : text,
        source_url: p.url,
        last_verified: p.verified,
        score: Math.round(s * 100) / 100,
        domain: p.domain,
        state: p.state,
      };
    });
}

/**
 * Which sectors a question is most likely about (best built-in matches first), so a question asked before
 * any sector is known searches one or two Vertex AI stores, not all eighteen.
 */
export function guessDomains(query: string, lang: Lang, n = 2): string[] {
  const out: string[] = [];
  for (const h of searchKnowledge(query, { lang, k: 8 })) if (h.domain && !out.includes(h.domain)) out.push(h.domain);
  return out.slice(0, n);
}

export const knowledgeSize = () => PASSAGES.length;
