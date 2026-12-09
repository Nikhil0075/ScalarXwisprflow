import { describe, expect, it } from "vitest";
import { cleanKeyterms, keytermsFor } from "../lib/speech/keyterms";

describe("speech key terms (Sarvam saaras:v4)", () => {
  it("stays within Sarvam's limits for every language and question", () => {
    for (const lang of ["hi", "en", "or"] as const)
      for (const step of [{ kind: "need" } as const, { kind: "ask", field: "landHectares" } as const, { kind: "confirm", field: "age" } as const]) {
        const t = keytermsFor(lang, step);
        expect(t.length).toBeGreaterThan(5);
        expect(t.length).toBeLessThanOrEqual(50);
        expect(t.every((x) => x.length <= 64)).toBe(true);
        expect(new Set(t).size).toBe(t.length);
      }
  });

  it("adds words for the question being asked", () => {
    expect(keytermsFor("hi", { kind: "ask", field: "landHectares" })).toContain("डिसमिल");
    expect(keytermsFor("or", { kind: "need" })).toContain("ମଧୁବାବୁ ପେନସନ");
  });

  it("server-side cleaning drops junk and caps the list", () => {
    expect(cleanKeyterms("not json")).toEqual([]);
    expect(cleanKeyterms(JSON.stringify([1, "", "UDID", "x".repeat(65), "UDID"]))).toEqual(["UDID"]);
    expect(cleanKeyterms(Array.from({ length: 80 }, (_, i) => `t${i}`))).toHaveLength(50);
  });
});
