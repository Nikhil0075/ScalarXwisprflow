import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { stateGap, wrongScript } from "@/lib/agent/agent.server";
import { applyInput, newSession } from "@/lib/core/session";
import { openSchemes } from "@/lib/knowledge/open-catalog.server";
import { papersIn, unsupportedPapers } from "@/lib/safety/papers";

const DELHI = "इसके लिए आधार कार्ड, उम्र का प्रमाण और निवास प्रमाण पत्र की आवश्यकता होती है।";
const RAILWAY = "During Travel Any one valid ID proof per ticket: Aadhaar, PAN, Voter ID, Driving License";

describe("papers must come from the card or an official passage", () => {
  it("catches the made-up Delhi bus pass list", () => {
    expect(unsupportedPapers(DELHI, [])).toEqual(["aadhaar", "age_proof", "address_proof"]);
    expect(unsupportedPapers(DELHI, [RAILWAY])).toEqual(["age_proof", "address_proof"]);
  });
  it("a paper named in another language counts", () => {
    expect(unsupportedPapers(DELHI, ["Aadhaar card, proof of age and residence certificate are needed."])).toEqual([]);
    expect(unsupportedPapers("ଆଧାର କାର୍ଡ, ପାସବୁକ ଓ ଫଟୋ ଦରକାର।", ["Copy of Aadhaar, bank passbook, passport size photograph"])).toEqual([]);
    expect(unsupportedPapers("You need an income certificate.", ["आय प्रमाण पत्र लगाना होगा"])).toEqual([]);
  });
  it("ordinary sentences are not papers", () => {
    for (const t of ["बीपीएल के आधार पर चयन होता है।", "यहाँ आधार नंबर बताने की ज़रूरत नहीं है।", "आय के ଆଧାରରେ", "You can apply at any age.", "आपकी माँ की उम्र 62 साल है।", "Pan-India scheme", "मैं आपकी मदद करती हूँ।"])
      expect([...papersIn(t)], t).toEqual([]);
  });
  it("every card's own English, Hindi and Odia papers list backs itself", () => {
    const bad: string[] = [];
    for (const s of openSchemes()) for (const d of s.docs) for (const l of ["hi", "or"] as const) if (unsupportedPapers(d[l], [d.en]).length) bad.push(`${s.id} ${l}: ${d[l]} / ${d.en}`);
    expect(bad).toEqual([]);
  });
});

describe("a state we hold no page for", () => {
  const on = (sector: string, scheme?: string) => applyInput(newSession("hi"), { type: "topic", sector, scheme }).session;
  it("national pages do not stand in for Delhi's rules", () => {
    expect(stateGap(on("transport"), "Delhi mein bujurg ka bus pass kaise banega?", [{ state: "IN" }, {}])).toBe(true);
  });
  it("fine with that state's page, an open scheme card, or no state named", () => {
    expect(stateGap(on("social_welfare"), "Bihar vridha pension", [{ state: "IN-BR" }])).toBe(false);
    expect(stateGap(on("utility_sanitation", "pmuy"), "UP mein ujjwala ke kagaz", [{ state: "IN" }])).toBe(false);
    expect(stateGap(on("transport"), "bus pass kaise banega", [{ state: "IN" }])).toBe(false);
  });
});

describe("replies stay in one script", () => {
  it("catches a letter from another alphabet", () => {
    expect(wrongScript("माف कीजिए, मेरे पास जानकारी नहीं है।", "hi")).toBe(true);
    expect(wrongScript("माఫీ चाहता हूँ, मेरे पास सूची नहीं है।", "hi")).toBe(true);
    expect(wrongScript("नजदीki कार्यालय जाइए।", "hi")).toBe(true);
    expect(wrongScript("माफ़ कीजिए, UDID कार्ड के लिए ₹1,000 — 'block' कार्यालय।", "hi")).toBe(false);
    expect(wrongScript("ଆଧାର କାର୍ଡ ଦରକାର। UDID", "or")).toBe(false);
  });
});
