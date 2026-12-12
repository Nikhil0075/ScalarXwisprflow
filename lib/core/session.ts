import { extract, needsOnTopic, type Extracted } from "./extract";
import { FIELDS, T, fieldLabel, type Choice } from "./fields";
import { pick, tr } from "./i18n";
import { detectLang, findNumbers, parseCertificate, parseClass, parseIncome, parseNumber, parseYesNo, isUnknown, tokenize } from "./normalize";
import { incomeDisplay, requiredFields } from "./rules";
import type { Fact, FactValue, Facts, FieldId, Lang, Need } from "./types";
import { mentionsOdisha, parseFarmerType, parseLand } from "./farm";
import { detectRelation, type Relation } from "./relation";
import type { Sector } from "./sectors";
import { openSectorName, regionOf, regionSaid } from "./open";

/**
 * The whole conversation as a pure state machine.
 * Every input mode (Sarvam voice, browser voice, taps, typed text, scripted demo)
 * goes through `applyInput`, so they all reach exactly the same results.
 */
export interface Session {
  lang: Lang;
  /** Auto-detect language from the first utterance until the user picks one. */
  autoLang: boolean;
  needs: Need[];
  facts: Facts;
  /** Fields already asked and answered "pata nahi" — never asked again. */
  asked: FieldId[];
  device?: string;
  /** First name from an Aadhaar scan, for the greeting only. */
  name?: string;
  /** State / district from an Aadhaar scan, to say where to go. */
  place?: { state: string; district: string };
  /** Who the help is for ("mera beta" → son), from the first time it is said. Kept for the whole conversation. */
  about?: Relation;
  /** Sector named before a specific need ("kisan yojana") — the need question then lists only its help. */
  sector?: Sector;
  /** An "ask about a scheme" sector (and scheme, once picked or named): shows its card and answers questions. */
  topic?: { sector: string; scheme?: string };
  /** State the person lives in (ISO 3166-2, e.g. IN-OR; "IN" = other) — picks state schemes and passages. */
  region?: string;
  /** They said or tapped the state. Otherwise `region` is only the launch state, and answers that differ by state ask first. */
  regionKnown?: boolean;
  /** Waiting for "which state?": the question to answer once they say it (see workflow.ts). */
  pending?: { question: string; scheme: string };
  /** The last question answered from a scheme's card: asked again when they correct their state (see workflow.ts). */
  lastAsked?: string;
}

/** What a confirmed Aadhaar scan contributes. See lib/aadhaar. */
export interface ScanFacts {
  firstName: string;
  age: number | null;
  state: string;
  district: string;
}

export type Step =
  | { kind: "need" }
  /** On an "ask about a scheme" sector: its scheme cards and questions (no rules interview). */
  | { kind: "topic" }
  | { kind: "ask"; field: FieldId }
  | { kind: "confirm"; field: FieldId }
  | { kind: "done" };

export type Input =
  | { type: "text"; text: string }
  | { type: "choice"; choice: Choice }
  | { type: "need"; need: Need }
  | { type: "topic"; sector: string; scheme?: string }
  | { type: "confirm"; yes: boolean };

export function newSession(lang: Lang = "hi"): Session {
  return { lang, autoLang: true, needs: [], facts: {}, asked: [] };
}

const CONFIRM_ORDER: FieldId[] = ["landHectares", "age", "studyClass", "disabilityPercent", "monthlyIncome"];

export function nextStep(s: Session): Step {
  if (!s.needs.length) return s.topic ? { kind: "topic" } : { kind: "need" };
  const required = requiredFields(s.needs, s.facts);
  for (const f of CONFIRM_ORDER) {
    const fact = s.facts[f];
    if (fact && !fact.confirmed && required.includes(f)) return { kind: "confirm", field: f };
  }
  for (const f of required) {
    if (!s.facts[f] && !s.asked.includes(f)) return { kind: "ask", field: f };
  }
  return { kind: "done" };
}

export function classDisplay(n: number, lang: Lang) {
  const L = pick(lang);
  if (n === 13) return L("कॉलेज / ITI", "College / ITI", "କଲେଜ / ITI");
  return L(`कक्षा ${n}`, `Class ${n}`, `ଶ୍ରେଣୀ ${n}`);
}

export function ageDisplay(n: number, lang: Lang) {
  return pick(lang)(`${n} साल`, `${n} years`, `${n} ବର୍ଷ`);
}

/** One number, or null when the answer holds two different numbers ("chalis paar, pure bayalis") — ambiguous, so never guess. */
function singleNumber(text: string): number | null {
  const values = new Set(findNumbers(tokenize(text)).map((x) => x.value));
  return values.size > 1 ? null : parseNumber(text);
}

/** Parse a direct answer to one question. Returns null when not understood. */
export function parseField(field: FieldId, text: string, lang: Lang): { value: FactValue; display: string } | null {
  switch (field) {
    case "age": {
      const n = singleNumber(text);
      return n !== null && n >= 0 && n <= 120 ? { value: Math.round(n), display: ageDisplay(Math.round(n), lang) } : null;
    }
    case "disabilityPercent": {
      const n = singleNumber(text);
      return n !== null && n >= 0 && n <= 100 ? { value: n, display: `${n}%` } : null;
    }
    case "studyClass": {
      const n = parseClass(text);
      return n !== null ? { value: n, display: classDisplay(n, lang) } : null;
    }
    case "monthlyIncome": {
      const inc = parseIncome(text);
      return inc ? { value: inc.monthly, display: incomeDisplay(inc.amount, inc.period, lang) } : null;
    }
    case "certificate": {
      const c = parseCertificate(text);
      return c && c !== "unknown" ? { value: c, display: c } : null;
    }
    case "bpl":
    case "inOdisha":
    case "incomeTaxPayer":
    case "hasKcc": {
      if (field === "inOdisha" && mentionsOdisha(text) && parseYesNo(text) !== false) return { value: true, display: "true" };
      const yn = parseYesNo(text);
      return yn === true || yn === false ? { value: yn, display: String(yn) } : null;
    }
    case "farmerType": {
      const t = parseFarmerType(text);
      return t ? { value: t, display: t } : null;
    }
    case "landHectares": {
      // A bare number answering "how much land?" is taken as acres and read back with the hectare value.
      const land = parseLand(text, lang, true);
      return land && land.hectares !== null ? { value: land.hectares, display: land.display } : null;
    }
    default:
      return null;
  }
}

const voiceFact = (value: FactValue, display: string, numeric: boolean): Fact => ({
  value,
  display,
  confirmed: !numeric,
  source: "voice",
});

function merge(s: Session, ex: Extracted, text = ""): boolean {
  let changed = false;
  // After "kisan yojana", a bare "pension" means the farmer pension.
  if (s.sector === "agriculture" && ex.needs.includes("pension")) ex.needs = ex.needs.map((n) => (n === "pension" ? "farm_pension" : n));
  if (ex.sector && !s.needs.length && s.sector !== ex.sector) {
    s.sector = ex.sector;
    changed = true;
  }
  // "chhodiye ye, loan ke baare mein batao": switch to the new help (facts already given are kept).
  if (ex.switchTopic && ex.needs.length && ex.needs.some((n) => !s.needs.includes(n))) {
    s.needs = [];
    s.sector = undefined;
  }
  for (const n of ex.needs) {
    if (!s.needs.includes(n)) {
      s.needs.push(n);
      changed = true;
    }
  }
  if (s.needs.length) s.sector = undefined; // a specific help was chosen: the sector hint has done its job
  const setIfFree = (field: FieldId, fact: Fact) => {
    if (s.facts[field]?.confirmed) return;
    s.facts[field] = fact;
    changed = true;
  };
  const L = s.lang;
  if (ex.age !== undefined) setIfFree("age", voiceFact(ex.age, ageDisplay(ex.age, L), true));
  if (ex.disabilityPercent !== undefined) setIfFree("disabilityPercent", voiceFact(ex.disabilityPercent, `${ex.disabilityPercent}%`, true));
  if (ex.studyClass !== undefined) setIfFree("studyClass", voiceFact(ex.studyClass, classDisplay(ex.studyClass, L), true));
  if (ex.income) setIfFree("monthlyIncome", voiceFact(ex.income.monthly, incomeDisplay(ex.income.amount, ex.income.period, L), true));
  if (ex.certificate === "unknown") {
    if (!s.asked.includes("certificate")) s.asked.push("certificate");
  } else if (ex.certificate) setIfFree("certificate", voiceFact(ex.certificate, ex.certificate, false));
  if (ex.bpl !== undefined) setIfFree("bpl", voiceFact(ex.bpl, String(ex.bpl), false));
  if (ex.device) s.device = ex.device;
  // agriculture sector
  if (ex.farmerType) setIfFree("farmerType", voiceFact(ex.farmerType, ex.farmerType, false));
  if (ex.inOdisha) setIfFree("inOdisha", voiceFact(true, "true", false));
  const land = text ? parseLand(text, L) : null;
  if (land && land.hectares !== null) {
    setIfFree("landHectares", voiceFact(land.hectares, land.display, true));
    // Stating land size implies own land unless they said batai / labour.
    if (!s.facts.farmerType && s.needs.some((n) => n.startsWith("farm_") || n === "crop_insurance")) setIfFree("farmerType", voiceFact("owner", "owner", false));
  }
  return changed;
}

function clone(s: Session): Session {
  return { ...s, needs: [...s.needs], facts: { ...s.facts }, asked: [...s.asked], place: s.place ? { ...s.place } : undefined, topic: s.topic ? { ...s.topic } : undefined };
}

export function applyInput(prev: Session, input: Input): { session: Session; understood: boolean } {
  const step = nextStep(prev);
  const s = clone(prev);

  if (input.type === "topic") {
    s.topic = { sector: input.sector, scheme: input.scheme };
    s.region ??= defaultRegion(s);
    s.needs = [];
    s.sector = undefined;
    return { session: s, understood: true };
  }

  if (input.type === "need") {
    s.topic = undefined;
    if (!s.needs.includes(input.need)) s.needs.push(input.need);
    if (input.need === "udid" && !s.facts.certificate) {
      s.facts.certificate = { value: "no", confirmed: true, source: "tap" };
    }
    return { session: s, understood: true };
  }

  if (input.type === "confirm") {
    if (step.kind !== "confirm") return { session: s, understood: false };
    return { session: resolveConfirm(s, step.field, input.yes), understood: true };
  }

  if (input.type === "choice") {
    if (step.kind !== "ask") return { session: s, understood: false };
    if (input.choice.value === undefined) s.asked.push(step.field);
    else s.facts[step.field] = { value: input.choice.value, confirmed: true, source: "tap", display: tr(input.choice, s.lang) };
    return { session: s, understood: true };
  }

  // Free text / speech
  const text = input.text.trim();
  if (!text) return { session: s, understood: false };

  if ((step.kind === "need" || step.kind === "topic") && s.autoLang) s.lang = detectLang(text);
  s.about ??= detectRelation(text);
  // "उत्तर प्रदेश से हूँ" / "माँ बिहार में रहती हैं": that state's schemes and rules from now on.
  const state = regionSaid(text, s.region);
  if (state) {
    s.region = state;
    s.regionKnown = true;
  }

  if (step.kind === "confirm") {
    const parsed = parseField(step.field, text, s.lang);
    const current = s.facts[step.field]?.value;
    if (parsed && JSON.stringify(parsed.value) !== JSON.stringify(current)) {
      // "nahi, 12 saal" → replace and read back again
      s.facts[step.field] = voiceFact(parsed.value, parsed.display, true);
      return { session: s, understood: true };
    }
    const yn = parseYesNo(text);
    if (yn === true || yn === false) return { session: resolveConfirm(s, step.field, yn), understood: true };
    if (parsed) return { session: resolveConfirm(s, step.field, true), understood: true }; // repeated the same value
    return { session: s, understood: false };
  }

  const ex = extract(text);
  if (ex.bareLoan && (s.sector === "agriculture" || s.needs.some((n) => n.startsWith("farm_") || n === "crop_insurance"))) {
    ex.openSector = undefined;
    ex.needs = ["farm_credit"];
  } else if (ex.bareLoan && step.kind === "topic") ex.openSector = undefined; // "is loan ke kagaz": the scheme on screen
  if (step.kind === "topic" && !ex.switchTopic) ex.needs = needsOnTopic(text, ex.needs);
  // Another sector's words: open (or switch to) it. During a rules interview only an explicit switch
  // ("chhodiye, ration card ke baare mein") leaves it, so answers like "haan card hai" stay in the interview.
  if (ex.openSector && (step.kind === "need" || step.kind === "topic" || ex.switchTopic)) {
    if (s.topic?.sector !== ex.openSector) s.topic = { sector: ex.openSector };
    s.region ??= defaultRegion(s);
    s.needs = [];
    s.sector = undefined;
    return { session: s, understood: true };
  }
  const changed = merge(s, ex, text);
  // A guided need named while on an open sector: the rules interview takes over.
  if (s.needs.length) s.topic = undefined;

  if (step.kind === "ask") {
    if (isUnknown(text)) {
      if (!s.asked.includes(step.field)) s.asked.push(step.field);
      return { session: s, understood: true };
    }
    const parsed = parseField(step.field, text, s.lang);
    if (parsed && !s.facts[step.field]?.confirmed) {
      s.facts[step.field] = voiceFact(parsed.value, parsed.display, FIELDS[step.field]?.numeric ?? false);
    }
    return { session: s, understood: Boolean(parsed) || changed };
  }

  return { session: s, understood: changed };
}

/**
 * Apply a scan the person has confirmed. `whose` is always asked first:
 * a caregiver's own card must never set the beneficiary's age.
 */
export function applyScan(prev: Session, scan: ScanFacts, whose: "beneficiary" | "caregiver"): Session {
  const s = clone(prev);
  s.name = scan.firstName || undefined;
  if (scan.state || scan.district) s.place = { state: scan.state, district: scan.district };
  if (scan.state) s.facts.inOdisha = { value: /odisha|orissa/i.test(scan.state), confirmed: true, source: "scan", display: scan.state };
  if (whose === "beneficiary" && scan.age !== null) {
    s.facts.age = { value: scan.age, confirmed: true, source: "scan", display: ageDisplay(scan.age, s.lang) };
    s.asked = s.asked.filter((f) => f !== "age");
  }
  return s;
}

function resolveConfirm(s: Session, field: FieldId, yes: boolean): Session {
  const fact = s.facts[field];
  if (!fact) return s;
  if (yes) s.facts[field] = { ...fact, confirmed: true };
  else {
    delete s.facts[field];
    s.asked = s.asked.filter((f) => f !== field);
  }
  return s;
}

/** What the app says for a step (not for "done" — see explain.ts). */
export function promptFor(s: Session, step: Step): string {
  const L = s.lang;
  if (step.kind === "topic") return topicPrompt(s);
  if (step.kind === "need") return s.sector === "agriculture" ? T.askFarmNeed[L] : s.sector === "disability" ? T.askDisabilityNeed[L] : T.askNeed[L];
  if (step.kind === "ask") {
    const f = FIELDS[step.field];
    return f ? (L === "hi" ? f.q_hi : L === "or" ? (f.q_or ?? f.q_en) : f.q_en) : "";
  }
  if (step.kind === "confirm") {
    const fact = s.facts[step.field];
    const label = fieldLabel(step.field, L);
    const display = fact?.display ?? "";
    // "कक्षा 9" already names itself — don't say "कक्षा: कक्षा 9".
    return `${display.startsWith(label) ? display : `${label}: ${display}`} ${T.isCorrect[L]}`;
  }
  return "";
}

/** The state to show schemes for: from an Aadhaar scan or "I live in Odisha", else the launch state. */
export function defaultRegion(s: Session): string {
  if (s.place?.state) return regionOf(s.place.state) ?? "IN";
  if (s.facts.inOdisha?.confirmed) return s.facts.inOdisha.value === true ? "IN-OR" : "IN";
  return "IN-OR";
}

/** "Ration help: pick a scheme or ask your question." — spoken when an open sector is opened. */
function topicPrompt(s: Session): string {
  const name = openSectorName(s.topic?.sector ?? "", s.lang);
  return pick(s.lang)(
    `${name}: नीचे योजना चुनिए, या अपना सवाल पूछिए।`,
    `${name}: pick a scheme below, or ask your question.`,
    `${name}: ତଳୁ ଯୋଜନା ବାଛନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।`,
  );
}
