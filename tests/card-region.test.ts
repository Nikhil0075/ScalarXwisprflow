import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { cardInRegion, REGIONS } from "../lib/core/open";
import { cardFor, cardSpeech, type OpenCard, type OpenCatalog } from "../lib/ui/open-catalog";
import { cardLines, openScheme } from "../lib/knowledge/open-catalog.server";

const cat = JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as OpenCatalog;
const raw = (id: string) => cat.schemes.find((s) => s.id === id)!;
const PLACE =
  /\b(Andhra|Arunachal|Assam|Bihar|Chhattisgarh|Goa|Gujarat|Himachal|Haryana|Jharkhand|Dhanbad|J&K|Kashmir|Karnataka|Kerala|Maharashtra|Thane|Buldhana|Manipur|Madhya Pradesh|Nagaland|Odisha|Malkangiri|Punjab|Rajasthan|Sikkim|Telangana|Peddapalli|Tamil Nadu|Tripura|Uttarakhand|Uttar Pradesh|Ghaziabad|West Bengal)\b/;
const lines = (c: OpenCard) => [...c.docs.map((d) => d.en), c.where?.en ?? "", ...c.who_en, c.helpline?.label ?? ""].join("\n");

describe("a national card never shows one state's papers as everyone's", () => {
  it("no national card's own lines name a state or district", () => {
    expect(cat.schemes.filter((s) => s.state === "IN" && PLACE.test(lines(s))).map((s) => s.id)).toEqual([]);
  });

  it("state-only lines sit on national cards only, under a state code", () => {
    for (const s of cat.schemes) for (const k of Object.keys(s.local ?? {})) expect([s.state, /^IN-[A-Z]{2}$/.test(k)], s.id).toEqual(["IN", true]);
  });

  it.each(REGIONS.map((r) => r.id))("%s never sees another state's lines", (region) => {
    for (const s of cat.schemes.filter((x) => x.local)) {
      const seen = lines(cardFor(cat, s.id, region)!);
      for (const [k, own] of Object.entries(s.local!)) if (k !== region) for (const d of own.docs ?? []) expect(seen, `${s.id} in ${region}`).not.toContain(d.en);
    }
  });
});

describe("the person's own state's lines are added", () => {
  it("NFSA ration card: Odisha's list in Odisha, none elsewhere", () => {
    expect(cardFor(cat, "nfsa", "IN-OR")!.docs.length).toBeGreaterThan(0);
    expect(cardFor(cat, "nfsa", "IN-BR")!.docs).toEqual([]);
    expect(cardFor(cat, "nfsa", undefined)!.docs).toEqual([]);
  });
  it("NMMS keeps its national paper and adds Rajasthan's", () => {
    const n = raw("nmms").docs.length;
    expect(n).toBeGreaterThan(0);
    expect(cardFor(cat, "nmms", "IN-OR")!.docs).toHaveLength(n);
    expect(cardFor(cat, "nmms", "IN-RJ")!.docs.length).toBeGreaterThan(n);
  });
  it("national numbers read on a state site stay national", () => expect(raw("mission_vatsalya").helpline?.number).toBe("1098"));
  it("does not change the shared card", () => {
    const before = JSON.stringify(raw("nmms"));
    cardInRegion(raw("nmms"), "IN-RJ");
    expect(JSON.stringify(raw("nmms"))).toBe(before);
  });
});

describe("with no papers list the app says to ask, and the agent is told there is none", () => {
  it("MUDRA has its national list and no Telangana papers", () => {
    const mudra = cardLines(openScheme("mudra")!, "en", "IN-OR").join("\n");
    expect(mudra).not.toContain("Peddapalli");
    expect(mudra).toContain("Bank statement");
  });
  it("speech", () => {
    expect(cardSpeech(cardFor(cat, "pmegp", "IN-OR")!, "en").join(" ")).toContain("Ask the office which papers");
    expect(cardSpeech(cardFor(cat, "nfsa", "IN-OR")!, "en").join(" ")).toContain("list of papers is on the screen");
  });
  it("agent card lines follow the state", () => {
    const pmegp = cardLines(openScheme("pmegp")!, "en", "IN-OR").join("\n");
    expect(pmegp).not.toContain("Goa");
    expect(pmegp).toContain("no confirmed list");
    expect(cardLines(openScheme("nfsa")!, "en", "IN-OR").join("\n")).toContain("Odisha One");
  });
});
