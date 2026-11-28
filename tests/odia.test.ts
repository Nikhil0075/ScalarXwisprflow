import { describe, expect, it } from "vitest";
import data from "../data/schemes.json";
import { OUTCOME_STYLE, summarize } from "../lib/core/explain";
import { extract } from "../lib/core/extract";
import { FIELDS, T } from "../lib/core/fields";
import { loc, tr } from "../lib/core/i18n";
import { detectLang, matchesWord, normalizeText, parseCertificate, parseClass, parseIncome, parseNumber, parseYesNo } from "../lib/core/normalize";
import { applyInput, newSession, nextStep, promptFor } from "../lib/core/session";

const ODIA = /[଀-୿]/;

describe("Odia numbers and words", () => {
  it("reads Odia digits and number words", () => {
    expect(parseNumber("୧୫")).toBe(15);
    expect(parseNumber("ପନ୍ଦର")).toBe(15);
    expect(parseNumber("ପନ୍ଦର ହଜାର")).toBe(15000);
    expect(parseNumber("ଦେଢ଼ ଲକ୍ଷ")).toBe(150000);
    expect(parseNumber("ଅଶୀ")).toBe(80);
  });

  it("treats both encodings of nukta letters the same (ଡ଼ = U+0B5C or U+0B21+U+0B3C)", () => {
    expect(parseNumber("କୋଡ଼ିଏ")).toBe(20);
    expect(parseNumber("କୋଡ଼ିଏ")).toBe(20);
    expect(normalizeText("ଡ଼")).toBe(normalizeText("ଡ଼"));
  });

  it("works out monthly vs yearly income from Odia case endings", () => {
    expect(parseIncome("ମାସକୁ ପନ୍ଦର ହଜାର")).toEqual({ amount: 15000, period: "monthly", monthly: 15000 });
    expect(parseIncome("ବର୍ଷକୁ ଦେଢ଼ ଲକ୍ଷ")).toEqual({ amount: 150000, period: "annual", monthly: 12500 });
  });

  it("understands yes / no / don't know", () => {
    expect(parseYesNo("ହଁ")).toBe(true);
    expect(parseYesNo("ହଁ ଠିକ୍")).toBe(true);
    expect(parseYesNo("ନା")).toBe(false);
    expect(parseYesNo("ନାହିଁ")).toBe(false);
    expect(parseYesNo("ଜାଣିନି")).toBe("unknown");
    expect(parseYesNo("ଜାଣି ନାହିଁ")).toBe("unknown");
  });

  it("understands certificate answers", () => {
    expect(parseCertificate("ହଁ, ହୋଇଛି")).toBe("yes");
    expect(parseCertificate("ହୋଇନି")).toBe("no");
    expect(parseCertificate("ଆବେଦନ କରିଛୁ")).toBe("applied");
  });

  it("reads classes", () => {
    expect(parseClass("ନବମ ଶ୍ରେଣୀ")).toBe(9);
    expect(parseClass("ଶ୍ରେଣୀ ୧୦")).toBe(10);
    expect(parseClass("କଲେଜରେ ପଢ଼େ")).toBe(13);
  });

  it("accepts case endings but not arbitrary prefixes", () => {
    expect(matchesWord("ମାସକୁ", "ମାସ")).toBe(true);
    expect(matchesWord("ପ୍ରମାଣପତ୍ରରେ", "ପ୍ରମାଣପତ୍ର")).toBe(true);
    expect(matchesWord("କାନ୍ଦୁଛି", "କାନ")).toBe(false); // "crying" is not "ear"
  });

  it("detects Odia", () => {
    expect(detectLang("ମୋ ପୁଅକୁ ପେନସନ ଦରକାର")).toBe("or");
    expect(detectLang("mo pua ra barsa pandara")).toBe("or");
    expect(detectLang("mera beta 15 saal ka hai")).toBe("hi");
    expect(detectLang("my son needs a wheelchair")).toBe("en");
  });

  it("extracts facts from an Odia sentence", () => {
    const ex = extract("ମୋ ପୁଅର ବୟସ ପନ୍ଦର ବର୍ଷ, ତାକୁ ହୁଇଲଚେୟାର ଦରକାର");
    expect(ex.needs).toContain("device");
    expect(ex.device).toBe("wheelchair");
    expect(ex.age).toBe(15);
    const ex2 = extract("ପ୍ରମାଣପତ୍ରରେ ଷାଠିଏ ପ୍ରତିଶତ ଲେଖାଅଛି, ପେନସନ ଦରକାର");
    expect(ex2.disabilityPercent).toBe(60);
    expect(ex2.certificate).toBe("yes");
    expect(ex2.needs).toContain("pension");
  });
});

describe("Odia conversation", () => {
  it("switches to Odia from the first sentence and asks in Odia", () => {
    const { session } = applyInput(newSession(), { type: "text", text: "ମୋ ସ୍ୱାମୀଙ୍କୁ ପେନସନ ଦରକାର" });
    expect(session.lang).toBe("or");
    const q = promptFor(session, nextStep(session));
    expect(q).toMatch(ODIA);
  });

  it("reads numbers back in Odia", () => {
    let s = applyInput(newSession(), { type: "text", text: "ସ୍ୱାମୀଙ୍କ ବୟସ ପଚାଶ ବର୍ଷ, ପେନସନ ଦରକାର" }).session;
    const step = nextStep(s);
    expect(step).toEqual({ kind: "confirm", field: "age" });
    expect(promptFor(s, step)).toBe("ବୟସ: 50 ବର୍ଷ — ଠିକ୍ ତ?");
    s = applyInput(s, { type: "text", text: "ହଁ" }).session;
    expect(s.facts.age?.confirmed).toBe(true);
  });

  it("speaks results in Odia", () => {
    let s = newSession("or");
    s = applyInput(s, { type: "need", need: "device" }).session;
    s = applyInput(s, { type: "text", text: "ନା" }).session; // certificate
    s = applyInput(s, { type: "text", text: "ମାସକୁ ପନ୍ଦର ହଜାର" }).session;
    s = applyInput(s, { type: "text", text: "ହଁ" }).session;
    expect(nextStep(s).kind).toBe("done");
    const sum = summarize(s);
    expect(sum.spoken).toMatch(ODIA);
    expect(sum.nextStep?.where).toMatch(ODIA);
  });
});

describe("Odia content is complete", () => {
  it("every question and answer chip has Odia", () => {
    for (const f of Object.values(FIELDS)) {
      expect(f!.q_or, f!.id).toMatch(ODIA);
      for (const c of f!.choices) expect(c.or, `${f!.id}.${c.id}`).toBeTruthy();
    }
  });

  it("every fixed phrase and outcome label has Odia", () => {
    for (const [k, v] of Object.entries(T)) expect(v.or, k).toMatch(ODIA);
    for (const [k, v] of Object.entries(OUTCOME_STYLE)) expect(tr(v, "or"), k).toMatch(ODIA);
  });

  it("every scheme, rule and document has Odia", () => {
    for (const s of data.schemes) {
      for (const key of ["name", "benefit", "where"]) expect(loc(s, key, "or"), `${s.id}.${key}`).toMatch(ODIA);
      for (const r of [...s.rules, ...s.documentRules]) expect((r as { fail_or?: string }).fail_or, `${s.id} rule`).toMatch(ODIA);
    }
    for (const [id, d] of Object.entries(data.documents)) {
      expect(tr(d, "or"), id).toMatch(ODIA);
      expect(loc(d, "where", "or"), id).toMatch(ODIA);
    }
  });
});
