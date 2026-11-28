import { describe, expect, it } from "vitest";
import { DOCUMENTS } from "../lib/core/rules";
import { DOC_VISUALS, udidBand } from "../lib/ui/doc-visuals";

describe("document sample pictures", () => {
  it("every document the app can ask for has a sample picture and a description in hi/en/or", () => {
    for (const id of Object.keys(DOCUMENTS)) {
      const v = DOC_VISUALS[id];
      expect(v, id).toBeDefined();
      for (const l of ["hi", "en", "or"] as const) {
        expect(v.title[l], `${id}.title.${l}`).toBeTruthy();
        expect(v.looks[l], `${id}.looks.${l}`).toBeTruthy();
      }
    }
    expect(DOC_VISUALS.looks).toBeUndefined();
  });

  it("odia descriptions are in Odia script", () => {
    for (const [id, v] of Object.entries(DOC_VISUALS)) expect(v.looks.or, id).toMatch(/[଀-୿]/);
  });

  it("UDID card colour follows the official bands (Gazette 2024, p. 19)", () => {
    expect(udidBand(30)).toBe("white");
    expect(udidBand(60)).toBe("yellow");
    expect(udidBand(80)).toBe("blue");
    expect(udidBand([40, 79])).toBe("yellow");
    expect(udidBand([80, 100])).toBe("blue");
    expect(udidBand([0, 39])).toBe("white");
    expect(udidBand([30, 60])).toBeUndefined(); // spans a boundary — don't guess
    expect(DOC_VISUALS.udid.official?.url).toMatch(/page=19$/);
  });
});
