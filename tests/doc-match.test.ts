import fs from "node:fs";
import { expect, it } from "vitest";
import { cardTiles, pictureFor, tilesInAnswer, type PaperLabel } from "../lib/ui/doc-match";
import { DOC_VISUALS } from "../lib/ui/doc-visuals";

type Card = { id: string; docs: PaperLabel[]; local?: Record<string, { docs?: PaperLabel[] }> };
const cards = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: Card[] }).schemes;
const papers = cards.flatMap((c) => [...c.docs, ...Object.values(c.local ?? {}).flatMap((l) => l.docs ?? [])].map((d) => [c.id, d.en] as const));

it("every paper on every scheme card has a sample picture", () => {
  expect(papers.length).toBeGreaterThan(120);
  expect(papers.filter(([, en]) => !pictureFor(en).length || pictureFor(en).some((id) => !DOC_VISUALS[id]))).toEqual([]);
});
it.each([
  ["Death certificate", "death_cert"],
  ["Proof of age", "age"],
  ["Self-attested residence certificate copy for Jharkhand pension applications", "domicile"],
  ["Affidavit that you do not own a pucca house, if you are building on your own land", "declaration"],
  ["Aadhaar-linked bank account", "bank"],
  ["Worker registration card", "worker_card"],
  ["Passport-size photo of the family head for a new Goa ration card", "photo"],
  ["Legal heir certificate if no nominee is recorded", "office_letter"],
])("%s → %s", (en, id) => expect(pictureFor(en)[0]).toBe(id));
it("an answer's papers get pictures too, and 'on the basis of' is not Aadhaar", () => {
  expect(tilesInAnswer("आपको आधार कार्ड, राशन कार्ड और फोटो चाहिए।").flatMap((t) => t.ids)).toEqual(["aadhaar", "ration_card", "photo"]);
  expect(tilesInAnswer("आय के आधार पर तय होता है।")).toEqual([]);
  expect(cardTiles([{ en: "Aadhaar card", hi: "", or: "" }, { en: "Aadhaar card", hi: "", or: "" }])).toHaveLength(1);
});
it("every sample says what it is in all three languages", () => {
  for (const v of Object.values(DOC_VISUALS)) for (const l of ["hi", "en", "or"] as const) expect(v.looks[l] && v.title[l]).toBeTruthy();
});
