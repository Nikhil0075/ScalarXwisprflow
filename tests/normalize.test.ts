import { describe, expect, it } from "vitest";
import { detectLang, parseCertificate, parseClass, parseIncome, parseNumber, parseYesNo } from "../lib/core/normalize";

describe("parseNumber", () => {
  it.each([
    ["15", 15],
    ["१५ साल", 15],
    ["pandrah", 15],
    ["पंद्रह साल", 15],
    ["assi pratishat", 80],
    ["अस्सी प्रतिशत", 80],
    ["pandrah hazaar", 15000],
    ["15k", 15000],
    ["dedh lakh", 150000],
    ["डेढ़ लाख", 150000],
    ["dhai lakh", 250000],
    ["sawa lakh", 125000],
    ["paune do lakh", 175000],
    ["साढ़े तीन लाख", 350000],
    ["do lakh pachas hazaar", 250000],
    ["1.5 lakh", 150000],
    ["1,50,000", 150000],
    ["paanch sau", 500],
    ["twenty five", 25],
  ])("%s → %d", (input, expected) => {
    expect(parseNumber(input)).toBe(expected);
  });

  it("returns null when there is no number", () => {
    expect(parseNumber("pata nahi")).toBeNull();
  });
});

describe("parseYesNo", () => {
  it.each([
    ["haan", true],
    ["हाँ जी", true],
    ["sahi hai", true],
    ["nahi", false],
    ["नहीं", false],
    ["galat hai", false],
    ["pata nahi", "unknown"],
    ["पता नहीं", "unknown"],
    ["wheelchair", null],
  ])("%s → %s", (input, expected) => {
    expect(parseYesNo(input)).toBe(expected);
  });
});

describe("parseIncome", () => {
  it("monthly", () => {
    expect(parseIncome("pandrah hazaar mahina")).toEqual({ amount: 15000, period: "monthly", monthly: 15000 });
  });
  it("annual", () => {
    expect(parseIncome("dedh lakh saal ka")).toEqual({ amount: 150000, period: "annual", monthly: 12500 });
  });
  it("lakh without period is treated as annual (and read back)", () => {
    expect(parseIncome("do lakh")?.period).toBe("annual");
  });
});

describe("parseClass / parseCertificate / detectLang", () => {
  it("class", () => {
    expect(parseClass("class 9")).toBe(9);
    expect(parseClass("dasvi")).toBe(10);
    expect(parseClass("दसवीं")).toBe(10);
    expect(parseClass("college mein")).toBe(13);
    expect(parseClass("9th")).toBe(9);
  });
  it("certificate", () => {
    expect(parseCertificate("haan bana hai")).toBe("yes");
    expect(parseCertificate("UDID card nahi hai")).toBe("no");
    expect(parseCertificate("apply kiya tha")).toBe("applied");
    expect(parseCertificate("pata nahi")).toBe("unknown");
  });
  it("lang", () => {
    expect(detectLang("मेरे बेटे को व्हीलचेयर चाहिए")).toBe("hi");
    expect(detectLang("mujhe pension chahiye")).toBe("hi");
    expect(detectLang("I need a wheelchair for my son")).toBe("en");
  });
});
