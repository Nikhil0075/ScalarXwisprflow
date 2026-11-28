import { describe, expect, it } from "vitest";
import { summarize } from "../lib/core/explain";
import { checklist, OFFICE_SCRIPTS, officeScript } from "../lib/conversation/next-steps";
import { applyInput, newSession } from "../lib/core/session";
import { SCHEMES } from "../lib/core/rules";

describe("results → action", () => {
  it("every scheme that can be a first step has an office sentence in hi/en/or", () => {
    for (const s of SCHEMES) for (const l of ["hi", "en", "or"] as const) expect(OFFICE_SCRIPTS[s.id]?.[l], `${s.id}.${l}`).toBeTruthy();
  });

  it("UDID-first journey: papers → where → what to say", () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "udid" }).session;
    const sum = summarize(s);
    expect(sum.nextStep?.schemeId).toBe("udid");
    const steps = checklist(sum, "hi");
    expect(steps.map((x) => x.icon)).toEqual(["📄", "📍", "🗣"]);
    expect(steps[2].text).toContain(officeScript("udid", "hi")!);
  });

  it("Odia farmer journey gets Odia steps", () => {
    let s = applyInput(newSession("or"), { type: "need", need: "crop_insurance" }).session;
    s = applyInput(s, { type: "text", text: "ଭାଗଚାଷ" }).session;
    const steps = checklist(summarize(s), "or");
    expect(steps.length).toBe(3);
    for (const st of steps) expect(st.text).toMatch(/[଀-୿]/);
  });
});
