import { describe, expect, it } from "vitest";
import { evalRule, evaluateAll, evaluateScheme, SCHEMES } from "../lib/core/rules";
import type { Facts, Rule } from "../lib/core/types";

const c = (value: Facts[keyof Facts] extends infer F ? (F extends { value: infer V } ? V : never) : never) => ({
  value,
  confirmed: true,
  source: "tap" as const,
});
const scheme = (id: string) => SCHEMES.find((s) => s.id === id)!;
const rule = (field: Rule["field"], op: Rule["op"], value: Rule["value"]): Rule => ({ field, op, value, fail_hi: "", fail_en: "" });

describe("evalRule (three-valued)", () => {
  it("unconfirmed facts are unknown", () => {
    expect(evalRule(rule("age", "gte", 18), { age: { value: 30, confirmed: false, source: "voice" } })).toBe("unknown");
  });
  it("boundaries", () => {
    expect(evalRule(rule("disabilityPercent", "gte", 40), { disabilityPercent: c(40) })).toBe(true);
    expect(evalRule(rule("disabilityPercent", "gte", 40), { disabilityPercent: c(39) })).toBe(false);
    expect(evalRule(rule("annualIncome", "lte", 250000), { monthlyIncome: c(250000 / 12) })).toBe(true);
    expect(evalRule(rule("annualIncome", "lte", 250000), { monthlyIncome: c(250001 / 12) })).toBe(false);
  });
  it("ranges from tap chips", () => {
    expect(evalRule(rule("age", "gte", 18), { age: c([18, 59]) })).toBe(true);
    expect(evalRule(rule("age", "gte", 18), { age: c([0, 17]) })).toBe(false);
    expect(evalRule(rule("annualIncome", "lte", 250000), { monthlyIncome: c([20001, 30000]) })).toBe("unknown");
    expect(evalRule(rule("studyClass", "in", [9, 10]), { studyClass: c([9, 10]) })).toBe(true);
    expect(evalRule(rule("studyClass", "in", [9, 10]), { studyClass: c([1, 8]) })).toBe(false);
  });
});

describe("schemes", () => {
  it("ADIP: no certificate → after UDID, never a hard no", () => {
    const r = evaluateScheme(scheme("adip"), { certificate: c("no"), monthlyIncome: c(15000) });
    expect(r.outcome).toBe("after_udid");
  });
  it("ADIP: income slabs", () => {
    const base = { certificate: c("yes"), disabilityPercent: c(60) };
    expect(evaluateScheme(scheme("adip"), { ...base, monthlyIncome: c(22500) }).extra_en).toMatch(/100%/);
    expect(evaluateScheme(scheme("adip"), { ...base, monthlyIncome: c(22501) }).extra_en).toMatch(/50%/);
    expect(evaluateScheme(scheme("adip"), { ...base, monthlyIncome: c(30001) }).outcome).toBe("criteria_not_met");
  });
  it("Pension: 60% fails old rule but the unverified revision forces 'confirm with office'", () => {
    const r = evaluateScheme(scheme("pension"), { certificate: c("yes"), age: c(45), disabilityPercent: c(60), bpl: c(true) });
    expect(r.outcome).toBe("policy_review_required");
  });
  it("Pension: 85%, adult, BPL → eligible", () => {
    const r = evaluateScheme(scheme("pension"), { certificate: c("yes"), age: c(45), disabilityPercent: c(85), bpl: c(true) });
    expect(r.outcome).toBe("potentially_eligible");
  });
  it("Pension: no BPL → not eligible under both versions", () => {
    const r = evaluateScheme(scheme("pension"), { certificate: c("yes"), age: c(45), disabilityPercent: c(85), bpl: c(false) });
    expect(r.outcome).toBe("criteria_not_met");
  });
  it("Scholarship group shows only the matching class", () => {
    const ids = evaluateAll(["education"], { certificate: c("yes"), studyClass: c(9), disabilityPercent: c(50), monthlyIncome: c(10000) }).map((r) => r.scheme.id);
    expect(ids).toEqual(["udid", "pre_matric"]);
  });
  it("UDID always listed first", () => {
    expect(evaluateAll(["device"], {})[0].scheme.id).toBe("udid");
  });
});
