import { describe, expect, it } from "vitest";
import { summarize } from "../lib/core/explain";
import { extract } from "../lib/core/extract";
import { parseFarmerType, parseLand } from "../lib/core/farm";
import { evaluateAll, requiredFields } from "../lib/core/rules";
import { applyInput, newSession, nextStep, promptFor, type Session } from "../lib/core/session";

const say = (s: Session, text: string) => applyInput(s, { type: "text", text }).session;
const outcomes = (s: Session) => Object.fromEntries(evaluateAll(s.needs, s.facts).map((r) => [r.scheme.id, r.outcome]));

describe("farmer speech", () => {
  it("routes farmer needs, not disability ones", () => {
    expect(extract("PM Kisan ka paisa nahi aaya").needs).toEqual(["farm_income"]);
    expect(extract("fasal kharab ho gayi, bima chahiye").needs).toContain("crop_insurance");
    expect(extract("KCC loan chahiye").needs).toContain("farm_credit");
    expect(extract("ମୋ ପାଇଁ ଫସଲ ବୀମା ଦରକାର").needs).toContain("crop_insurance");
    // "kisan pension" is the farmer pension; plain "pension" stays the disability pension
    expect(extract("kisan pension chahiye").needs).toEqual(["farm_pension"]);
    expect(extract("mere pati ko pension chahiye").needs).toEqual(["pension"]);
  });

  it("knows who farms the land", () => {
    expect(parseFarmerType("apni zameen pe kheti karte hain")).toBe("owner");
    expect(parseFarmerType("batai pe kheti karta hoon")).toBe("tenant");
    expect(parseFarmerType("ମୁଁ ଭାଗଚାଷୀ")).toBe("tenant");
    expect(parseFarmerType("khet mazdoor hoon")).toBe("labourer");
    expect(parseFarmerType("mera beta school jata hai")).toBeNull();
  });

  it("converts land units with sourced factors, but never bigha", () => {
    expect(parseLand("dhai acre", "hi")).toMatchObject({ unit: "acre", hectares: 1.01 });
    expect(parseLand("50 decimal zameen", "hi")).toMatchObject({ unit: "decimal", hectares: 0.2 });
    expect(parseLand("ଦୁଇ ଏକର ଜମି", "or")).toMatchObject({ unit: "acre", hectares: 0.81 });
    expect(parseLand("2 hectare", "en")).toMatchObject({ hectares: 2 });
    expect(parseLand("2 bigha", "hi")).toMatchObject({ unit: "bigha", hectares: null }); // varies by state
    expect(parseLand("do", "hi", true)?.display).toBe("2 एकड़ (≈ 0.81 हेक्टेयर)");
  });
});

describe("farmer conversations", () => {
  it("reads land back before using it", () => {
    const s = say(newSession(), "Mere paas dhai acre zameen hai, PM Kisan ka paisa chahiye");
    expect(s.facts.farmerType?.value).toBe("owner");
    const step = nextStep(s);
    expect(step).toEqual({ kind: "confirm", field: "landHectares" });
    expect(promptFor(s, step)).toBe("ज़मीन: 2.5 एकड़ (≈ 1.01 हेक्टेयर) — सही है?");
  });

  it("a sharecropper asking for crop insurance is done in one sentence", () => {
    const s = say(newSession("or"), "ମୁଁ ଭାଗଚାଷୀ, ଫସଲ ବୀମା ଦରକାର");
    expect(s.facts.farmerType?.value).toBe("tenant");
    expect(nextStep(s).kind).toBe("done");
    expect(outcomes(s).pmfby).toBe("potentially_eligible");
    expect(summarize(s).spoken).toMatch(/[଀-୿]/);
    expect(summarize(s).documents.map((d) => d.id)).toContain("tenancy");
  });

  it("tenants are never asked about owned land", () => {
    let s = applyInput(newSession(), { type: "need", need: "farm_income" }).session;
    s = say(s, "batai pe");
    expect(requiredFields(s.needs, s.facts)).not.toContain("landHectares");
  });

  it("farmer pension: 18–40 and up to 2 hectares", () => {
    let s = say(newSession(), "kisan pension chahiye, umar 35 saal, 2 acre zameen hai");
    while (nextStep(s).kind === "confirm") s = say(s, "haan");
    expect(nextStep(s).kind).toBe("done");
    expect(outcomes(s).pm_kmy).toBe("potentially_eligible");

    let old = say(newSession(), "kisan pension chahiye, umar 45 saal, 2 acre zameen hai");
    while (nextStep(old).kind === "confirm") old = say(old, "haan");
    expect(outcomes(old).pm_kmy).toBe("criteria_not_met");
  });

  it("already has a KCC → 'you have it'", () => {
    let s = applyInput(newSession(), { type: "need", need: "farm_credit" }).session;
    s = say(s, "apni zameen hai");
    expect(nextStep(s)).toEqual({ kind: "ask", field: "hasKcc" });
    s = say(s, "haan hai");
    expect(nextStep(s).kind).toBe("done");
    expect(outcomes(s).kcc).toBe("have_it");
  });

  it("Odisha's CM-KISAN appears only for Odisha, and covers landless labourers", () => {
    let s = applyInput(newSession(), { type: "need", need: "farm_income" }).session;
    s = say(s, "khet mazdoor hoon");
    s = say(s, "40 saal");
    s = say(s, "haan");
    s = say(s, "haan, odisha mein");
    s = say(s, "nahi"); // income tax
    expect(nextStep(s).kind).toBe("done");
    expect(outcomes(s).od_cm_kisan).toBe("potentially_eligible");
    expect(outcomes(s).pm_kisan).toBe("criteria_not_met"); // PM-KISAN needs own land

    let up = applyInput(newSession(), { type: "need", need: "farm_income" }).session;
    up = say(say(say(say(say(up, "apni zameen"), "1 hectare"), "haan"), "40 saal"), "haan");
    up = say(say(up, "nahi"), "nahi");
    expect(nextStep(up).kind).toBe("done");
    expect(outcomes(up).od_cm_kisan).toBeUndefined(); // hidden outside Odisha, not "not eligible"
  });

  it("does not ask disability questions in a farmer conversation", () => {
    const s = applyInput(newSession(), { type: "need", need: "crop_insurance" }).session;
    expect(requiredFields(s.needs, s.facts)).not.toContain("certificate");
    expect(evaluateAll(s.needs, s.facts).map((r) => r.scheme.id)).not.toContain("udid");
  });
});
