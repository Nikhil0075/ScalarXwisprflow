import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { ensureCorpus } from "@/lib/knowledge/corpus.server";
import { searchKnowledge } from "@/lib/knowledge/search";
import { stateAllowed, statesNamed } from "@/lib/knowledge/states";
import { toHits } from "@/lib/knowledge/vertex-rag.server";

const BIHAR = "src_r3c_bihar_pension_rate";
const CENTRAL = "src_r3c_disha_reply_2026";
const ctx = (id: string) => ({ sourceUri: `gs://b/rag/x/${id}.txt`, text: `text of ${id}`, score: 0.5 });
const ids = (hits: { id: string }[]) => hits.map((h) => h.id.split(":")[1]);

describe("which states' documents a question may use", () => {
  it("finds the state named in any of the three scripts", () => {
    expect(statesNamed("Bihar widow pension")).toEqual(["IN-BR"]);
    expect(statesNamed("यूपी विधवा पेंशन")).toEqual(["IN-UP"]);
    expect(statesNamed("ରାଜସ୍ଥାନ ପାଳନହାର")).toEqual(["IN-RJ"]);
    expect(statesNamed("UP widow pension")).toEqual(["IN-UP"]);
  });

  it("does not read the English word 'up' as Uttar Pradesh", () => {
    expect(statesNamed("how do I sign up for a pension")).toEqual([]);
  });

  it("gives 'Other state' national documents only", () => {
    expect(stateAllowed("IN", "IN", [])).toBe(true);
    expect(stateAllowed("IN-OR", "IN", [])).toBe(false);
  });

  it("allows another state's documents only when the question names it", () => {
    expect(stateAllowed("IN-BR", "IN-OR", [])).toBe(false);
    expect(stateAllowed("IN-BR", "IN-OR", ["IN-BR"])).toBe(true);
  });

  it("applies to Vertex results", () => {
    const both = [ctx(BIHAR), ctx(CENTRAL)];
    expect(ids(toHits(both, 3, "IN", "widow pension"))).toEqual([CENTRAL]);
    expect(ids(toHits(both, 3, "IN-OR", "Bihar widow pension"))).toEqual([BIHAR, CENTRAL]);
    expect(ids(toHits(both, 3, undefined, "widow pension"))).toEqual([BIHAR, CENTRAL]);
  });

  it("keeps built-in search working for someone in another state", () => {
    expect(searchKnowledge("What is ADIP?", { lang: "en", region: "IN" }).length).toBeGreaterThan(0);
  });

  it("puts the named state's page first, and never shows a state page to 'Other state'", () => {
    ensureCorpus();
    const own = searchKnowledge("Bihar widow pension how much per month", { lang: "en", region: "IN-OR" });
    expect(own[0].scheme).toMatch(/^br_/);
    const other = searchKnowledge("widow pension how much per month", { lang: "en", region: "IN", k: 8 });
    expect(other.length).toBeGreaterThan(0);
    expect(other.filter((h) => /^(or|od|up|br|mp|rj|jh|ct|hp|tn)_/.test(h.scheme))).toEqual([]);
  });

  it("puts the person's own state's scheme before the national one", () => {
    ensureCorpus();
    const hits = searchKnowledge("विधवा पेंशन के कागज", { lang: "hi", region: "IN-UP", domain: "social_welfare" });
    expect(hits[0].scheme).toBe("up_widow_pension");
  });
});
