import data from "../../data/schemes.json";
import agri from "../../data/agriculture.json";
import { hasSector } from "./sectors";
import { formatINR } from "./normalize";
import type { DocumentInfo, FactValue, Facts, FieldId, Lang, Need, Range, Rule, Scheme, SchemeResult, Truth } from "./types";

export const SCHEMES = [...data.schemes, ...agri.schemes] as unknown as Scheme[];
export const DOCUMENTS = { ...data.documents, ...agri.documents } as Record<string, DocumentInfo>;

const isRange = (v: unknown): v is Range =>
  Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && typeof v[1] === "number";

/** Confirmed value for a field, with derived fields resolved. Unconfirmed = unknown. */
export function factValue(facts: Facts, field: FieldId): FactValue | undefined {
  if (field === "annualIncome") {
    const m = factValue(facts, "monthlyIncome");
    if (typeof m === "number") return m * 12;
    if (isRange(m)) return [m[0] * 12, m[1] * 12];
    return undefined;
  }
  if (field === "landHectares" && !facts.landHectares) {
    // Tenants and labourers aren't asked about owned land: treat as none.
    const t = factValue(facts, "farmerType");
    if (t === "tenant" || t === "labourer") return 0;
  }
  const f = facts[field];
  return f && f.confirmed ? f.value : undefined;
}

/** Three-valued comparison. A range is true only if every value in it passes. */
export function evalRule(rule: Rule, facts: Facts): Truth {
  const actual = factValue(facts, rule.field);
  if (actual === undefined) return "unknown";
  const target = rule.value;
  switch (rule.op) {
    case "eq":
      return actual === target;
    case "gte":
      if (typeof target !== "number") return "unknown";
      if (typeof actual === "number") return actual >= target;
      if (isRange(actual)) return actual[0] >= target ? true : actual[1] < target ? false : "unknown";
      return "unknown";
    case "lte":
      if (typeof target !== "number") return "unknown";
      if (typeof actual === "number") return actual <= target;
      if (isRange(actual)) return actual[1] <= target ? true : actual[0] > target ? false : "unknown";
      return "unknown";
    case "in": {
      if (!Array.isArray(target)) return "unknown";
      if (typeof actual === "number" || typeof actual === "string" || typeof actual === "boolean") {
        return (target as FactValue[]).includes(actual);
      }
      if (isRange(actual)) {
        const values: number[] = [];
        for (let n = Math.ceil(actual[0]); n <= actual[1]; n++) values.push(n);
        const hits = values.filter((n) => (target as FactValue[]).includes(n)).length;
        return hits === values.length ? true : hits === 0 ? false : "unknown";
      }
      return "unknown";
    }
  }
}

function adipSlab(facts: Facts): { hi: string; en: string; or: string } | undefined {
  const m = factValue(facts, "monthlyIncome");
  if (m === undefined) return undefined;
  const [lo, hi] = isRange(m) ? m : [m as number, m as number];
  if (hi <= 22500) return { hi: "आपकी कमाई के हिसाब से पूरा (100%) खर्च सरकार देगी।", en: "At your income, the full (100%) cost is covered.", or: "ଆପଣଙ୍କ ରୋଜଗାର ଅନୁଯାୟୀ ପୁରା (100%) ଖର୍ଚ୍ଚ ସରକାର ଦେବେ।" };
  if (lo > 22500 && hi <= 30000) return { hi: "आपकी कमाई के हिसाब से आधा (50%) खर्च सरकार देगी।", en: "At your income, half (50%) the cost is covered.", or: "ଆପଣଙ୍କ ରୋଜଗାର ଅନୁଯାୟୀ ଅଧା (50%) ଖର୍ଚ୍ଚ ସରକାର ଦେବେ।" };
  if (hi <= 30000) return { hi: "कमाई के हिसाब से 100% या 50% खर्च मिलेगा।", en: "You'd get 100% or 50% of the cost, depending on exact income.", or: "ରୋଜଗାର ଅନୁଯାୟୀ 100% ବା 50% ଖର୍ଚ୍ଚ ମିଳିବ।" };
  return undefined;
}

export function evaluateScheme(scheme: Scheme, facts: Facts): SchemeResult {
  const base = { scheme, reasons_hi: [] as string[], reasons_en: [] as string[], reasons_or: [] as string[], missing: [] as FieldId[] };
  const cert = factValue(facts, "certificate");

  if (scheme.id === "udid") {
    return { ...base, outcome: cert === "yes" ? "have_it" : "potentially_eligible" };
  }
  if (scheme.have && factValue(facts, scheme.have.field) === scheme.have.value) {
    return { ...base, outcome: "have_it" };
  }

  const results = scheme.rules.map((r) => ({ r, t: evalRule(r, facts) }));
  const failed = results.filter((x) => x.t === false);
  const unknown = results.filter((x) => x.t === "unknown");

  if (failed.length) {
    // A pending policy revision may still allow it: never show a hard "no" then.
    for (const v of scheme.policyVersions ?? []) {
      const vt = v.rules.map((r) => evalRule(r, facts));
      if (!vt.includes(false)) {
        return {
          ...base,
          outcome: "policy_review_required",
          reasons_hi: [...failed.map((x) => x.r.fail_hi), v.note_hi],
          reasons_en: [...failed.map((x) => x.r.fail_en), v.note_en],
          reasons_or: [...failed.map((x) => x.r.fail_or ?? x.r.fail_en), v.note_or ?? v.note_en],
        };
      }
    }
    return {
      ...base,
      outcome: "criteria_not_met",
      reasons_hi: failed.map((x) => x.r.fail_hi),
      reasons_en: failed.map((x) => x.r.fail_en),
      reasons_or: failed.map((x) => x.r.fail_or ?? x.r.fail_en),
    };
  }

  const docsOk = scheme.documentRules.every((r) => evalRule(r, facts) === true);

  if (unknown.length) {
    const missing = unknown.map((x) => x.r.field);
    // Disability % can only come from a certificate → the next step is the certificate.
    if (cert !== "yes" && missing.includes("disabilityPercent")) {
      return { ...base, outcome: "after_udid", missing, reasons_hi: ["पहले दिव्यांग प्रमाण पत्र बनवाना होगा"], reasons_en: ["Get the disability certificate first"], reasons_or: ["ପ୍ରଥମେ ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର କରାଇବାକୁ ପଡ଼ିବ"] };
    }
    return { ...base, outcome: "needs_information", missing };
  }

  if (!docsOk) {
    return { ...base, outcome: "after_udid", reasons_hi: ["पहले दिव्यांग प्रमाण पत्र बनवाना होगा"], reasons_en: ["Get the disability certificate first"], reasons_or: ["ପ୍ରଥମେ ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର କରାଇବାକୁ ପଡ଼ିବ"] };
  }

  const slab = scheme.id === "adip" ? adipSlab(facts) : undefined;
  return { ...base, outcome: "potentially_eligible", extra_hi: slab?.hi, extra_en: slab?.en, extra_or: slab?.or };
}

export function relevantSchemes(needs: Need[]): Scheme[] {
  // UDID is the disability sector's first step, shown for any disability need.
  return SCHEMES.filter((s) => (s.id === "udid" && hasSector(needs, "disability")) || s.needs.some((n) => needs.includes(n)));
}

/** All results for the selected needs. UDID first; within a group, drop schemes that don't match the group field. */
export function evaluateAll(needs: Need[], facts: Facts): SchemeResult[] {
  const results = relevantSchemes(needs).map((s) => evaluateScheme(s, facts));
  const byGroup = new Map<string, SchemeResult[]>();
  for (const r of results) {
    if (!r.scheme.group) continue;
    const list = byGroup.get(r.scheme.group.id) ?? [];
    list.push(r);
    byGroup.set(r.scheme.group.id, list);
  }
  const hidden = new Set<string>();
  for (const list of byGroup.values()) {
    const field = list[0].scheme.group!.field;
    const groupFieldFails = (r: SchemeResult) => r.scheme.rules.some((rule) => rule.field === field && evalRule(rule, facts) === false);
    const matching = list.filter((r) => !groupFieldFails(r));
    if (matching.length && matching.length < list.length) {
      for (const r of list) if (groupFieldFails(r)) hidden.add(r.scheme.id);
    } else if (!matching.length) {
      for (const r of list.slice(1)) hidden.add(r.scheme.id); // show one "not for this class" card
    }
  }
  for (const r of results) {
    if (r.scheme.hideWhenFails?.some((f) => r.scheme.rules.some((rule) => rule.field === f && evalRule(rule, facts) === false))) hidden.add(r.scheme.id);
  }
  return results.filter((r) => !hidden.has(r.scheme.id));
}

/** Fields the selected schemes depend on, in the order we ask them. */
export const ASK_ORDER: FieldId[] = [
  "farmerType",
  "hasKcc",
  "landHectares",
  "age",
  "certificate",
  "disabilityPercent",
  "studyClass",
  "inOdisha",
  "bpl",
  "incomeTaxPayer",
  "monthlyIncome",
];

export function requiredFields(needs: Need[], facts: Facts): FieldId[] {
  const set = new Set<FieldId>(hasSector(needs, "disability") ? ["certificate"] : []);
  for (const s of relevantSchemes(needs)) {
    for (const r of [...s.rules, ...s.documentRules, ...(s.policyVersions ?? []).flatMap((v) => v.rules)]) {
      set.add(r.field === "annualIncome" ? "monthlyIncome" : r.field);
    }
  }
  // % only exists on a certificate — don't ask for it otherwise.
  const cert = facts.certificate?.value;
  if (cert !== "yes") set.delete("disabilityPercent");
  // Owned land is only asked of owners; "already have it" questions come from the scheme.
  const ft = facts.farmerType?.value;
  if (ft === "tenant" || ft === "labourer") set.delete("landHectares");
  for (const s of relevantSchemes(needs)) if (s.have) set.add(s.have.field);
  return ASK_ORDER.filter((f) => set.has(f));
}

export function documentsFor(results: SchemeResult[]): string[] {
  const ids: string[] = [];
  for (const r of results) {
    if (r.outcome === "have_it" || r.outcome === "criteria_not_met") continue;
    for (const d of r.scheme.documents) if (!ids.includes(d)) ids.push(d);
  }
  return ids;
}

export function incomeDisplay(amount: number, period: "monthly" | "annual", lang: Lang): string {
  const a = formatINR(amount);
  const m = formatINR(amount / 12);
  if (period === "annual") {
    return lang === "hi" ? `${a} साल का (${m} महीना)` : lang === "or" ? `${a} ବର୍ଷକୁ (${m} ମାସକୁ)` : `${a} a year (${m} a month)`;
  }
  return lang === "hi" ? `${a} महीना` : lang === "or" ? `${a} ମାସକୁ` : `${a} a month`;
}
