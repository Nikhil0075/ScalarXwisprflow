import { describe, expect, it } from "vitest";
import { knowledgeSize, searchKnowledge } from "../lib/knowledge/search";

const top = (q: string, lang: "hi" | "en" | "or" = "hi") => searchKnowledge(q, { lang, k: 3 });

describe("keyless knowledge search", () => {
  it("builds the seed corpus from schemes.json", () => {
    expect(knowledgeSize()).toBeGreaterThan(20);
  });

  it("answers 'is the certificate free?' from the UDID chunk", () => {
    const hits = top("certificate banane mein kitna paisa lagega");
    expect(hits[0].scheme).toBe("udid");
    expect(hits.map((h) => h.text).join(" ")).toMatch(/फ़ीस नहीं/);
  });

  it("finds papers for a wheelchair (ADIP) in Hindi", () => {
    const hits = top("wheelchair ke liye kaunse kagaz chahiye");
    expect(hits[0].id).toBe("adip:documents");
    expect(hits[0].text).toMatch(/आय प्रमाण पत्र/);
  });

  it("finds where to apply for pension in Odia, and answers in Odia", () => {
    const hits = top("ପେନସନ ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି", "or");
    expect(hits[0].id).toBe("pension:where");
    expect(hits[0].text).toMatch(/[଀-୿]/);
    expect(hits[0].source_url).toMatch(/^https:\/\//);
  });

  it("returns the helpline for devices in English", () => {
    const hits = top("is there a helpline number for wheelchair help", "en");
    expect(hits.map((h) => h.text).join(" ")).toMatch(/1800 180 5129/);
  });

  it("explains scholarship conditions", () => {
    const hits = top("scholarship kisko milegi class 9", "hi");
    expect(hits.some((h) => h.id === "pre_matric:eligibility")).toBe(true);
  });

  it("returns nothing for off-topic questions", () => {
    expect(top("aaj cricket match kaun jeeta", "hi")).toEqual([]);
  });
});
