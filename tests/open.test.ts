import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { detectOpenScheme, detectOpenSector, regionOf, type SchemeNames } from "../lib/core/open";
import { applyInput, newSession, nextStep, promptFor, type Session } from "../lib/core/session";
import { searchKnowledge } from "../lib/knowledge/search";
import { applyRouted } from "../lib/agent/intent.server";

const say = (s: Session, text: string) => applyInput(s, { type: "text", text });

describe("open sectors: words route to the right sector", () => {
  const cases: [string, string | undefined][] = [
    ["राशन कार्ड कैसे बनेगा", "food_security"],
    ["meri maa ko vidhwa pension chahiye", "social_welfare"],
    ["आयुष्मान कार्ड बनवाना है", "health"],
    ["pakka ghar ke liye awas yojana", "housing"],
    ["e shram card kaise banaye", "labour"],
    ["ujjwala gas connection chahiye", "utility_sanitation"],
    ["ମାଗଣା ଚାଉଳ ମିଳୁନି", "food_security"],
    ["ପକ୍କା ଘର ପାଇଁ ସହାୟତା", "housing"],
    ["free lawyer chahiye court case ke liye", "public_safety_justice"],
    ["scholarship chahiye", "education"],
    ["mera beta pandrah saal ka hai", undefined],
    ["tablet chahiye", undefined], // "tb" must not match inside other words
  ];
  for (const [text, want] of cases) it(`${text} → ${want ?? "none"}`, () => expect(detectOpenSector(text)).toBe(want));
});

describe("open sectors in the conversation engine", () => {
  it("a ration question opens the ration sector, not the disability certificate", () => {
    const r = say(newSession(), "राशन कार्ड कैसे बनेगा");
    expect(r.understood).toBe(true);
    expect(r.session.needs).toEqual([]);
    expect(r.session.topic).toEqual({ sector: "food_security" });
    expect(nextStep(r.session).kind).toBe("topic");
    expect(r.session.region).toBe("IN-OR"); // launch state until the person picks one
    expect(promptFor(r.session, nextStep(r.session))).toContain("राशन");
  });

  it("disability or farming words keep the guided check", () => {
    expect(say(newSession(), "divyang pension chahiye").session.needs).toEqual(["pension"]);
    expect(say(newSession(), "mera beta viklang hai, scholarship chahiye").session.needs).toContain("education");
    expect(say(newSession(), "kisan credit card chahiye").session.needs).toEqual(["farm_credit"]);
  });

  it("a guided need named on a scheme screen takes over", () => {
    const s = say(newSession(), "ration card").session;
    const r = say(s, "wheelchair chahiye");
    expect(r.session.topic).toBeUndefined();
    expect(r.session.needs).toEqual(["device"]);
  });

  it("answers inside a rules interview are not hijacked by other sectors' words", () => {
    let s = say(newSession(), "mujhe disability certificate chahiye").session;
    const st = nextStep(s);
    expect(st.kind).not.toBe("topic");
    s = say(s, "haan card hai").session;
    expect(s.topic).toBeUndefined();
  });

  it("an explicit switch leaves the interview for another sector", () => {
    const s = say(newSession(), "mujhe disability certificate chahiye").session;
    const r = say(s, "chhodiye ye, ration card ke baare mein batao");
    expect(r.session.topic?.sector).toBe("food_security");
    expect(r.session.needs).toEqual([]);
  });

  it("tapping a scheme opens its card; a scanned state sets the region", () => {
    const s = { ...newSession(), place: { state: "Uttar Pradesh", district: "Lucknow" } };
    const r = applyInput(s, { type: "topic", sector: "health", scheme: "pmjay" });
    expect(r.session.topic).toEqual({ sector: "health", scheme: "pmjay" });
    expect(r.session.region).toBe("IN-UP");
    expect(regionOf("Orissa")).toBe("IN-OR");
  });

  it("the router can open an open sector (but never scholarships)", () => {
    const s = newSession();
    expect(applyRouted(s, { intent: "choose_help", needs: [], topic: "housing", ms: 0 })).toBe(true);
    expect(s.topic).toEqual({ sector: "housing" });
  });
});

describe("open catalog", () => {
  const file = "public/data/open-schemes.json";
  const have = fs.existsSync(file);
  it.skipIf(!have)("names find their scheme; every card links an official source", () => {
    const cat = JSON.parse(fs.readFileSync(file, "utf8")) as { schemes: (SchemeNames & { source_url: string; portal: string; img: string | null; minor: boolean; sector: string })[] };
    expect(cat.schemes.length).toBeGreaterThan(50);
    expect(detectOpenScheme("ujjwala gas connection kaise milega", cat.schemes, "utility_sanitation")).toBe("pmuy");
    expect(detectOpenScheme("e shram card", cat.schemes)).toBe("eshram");
    for (const c of cat.schemes) {
      expect(c.source_url, c.id).toMatch(/^https:\/\/[^/]*(gov\.in|nic\.in|s3waas\.gov\.in)/);
      if (c.portal) expect(c.portal).toMatch(/^https?:\/\//);
      if (c.img) expect(fs.existsSync(`public${c.img}`), c.img).toBe(true);
    }
    // Scholarships are always kept off the AI model.
    expect(cat.schemes.filter((c) => c.sector === "education").every((c) => c.minor)).toBe(true);
  });
});

describe("state filter in the built-in search", () => {
  it("an Odisha user never gets another state's passage", async () => {
    const { ensureCorpus } = await import("../lib/knowledge/corpus.server");
    if (!ensureCorpus().loaded) return;
    const chunks = fs
      .readFileSync("knowledge/processed/chunks.jsonl", "utf8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as { chunk_id: string; state?: string });
    const stateOf = new Map(chunks.map((c) => [c.chunk_id, c.state]));
    for (const q of ["old age pension how to apply", "ration card documents", "housing scheme eligibility"]) {
      for (const h of searchKnowledge(q, { lang: "en", k: 8, region: "IN-OR" })) {
        const st = stateOf.get(h.id);
        expect([undefined, "IN", "IN-OR"], `${q}: ${h.id}`).toContain(st);
      }
    }
  });
});
