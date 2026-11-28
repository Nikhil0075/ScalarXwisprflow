import { describe, expect, it } from "vitest";
import demo from "../data/demo.json";
import { evaluateAll } from "../lib/core/rules";
import { applyInput, newSession, nextStep } from "../lib/core/session";
import { FIELDS } from "../lib/core/fields";

describe("demo journeys run through the real state machine", () => {
  for (const j of demo.journeys) {
    it(j.id, () => {
      let s = newSession();
      for (const line of j.lines) {
        const r = applyInput(s, { type: "text", text: line });
        expect(r.understood, `not understood: "${line}" at step ${JSON.stringify(nextStep(s))}`).toBe(true);
        s = r.session;
      }
      expect(nextStep(s)).toEqual({ kind: "done" });
      const outcomes = Object.fromEntries(evaluateAll(s.needs, s.facts).map((r) => [r.scheme.id, r.outcome]));
      for (const [id, outcome] of Object.entries(j.expect)) expect(outcomes[id], id).toBe(outcome);
    });
  }
});

describe("conversation behaviour", () => {
  it("asks for the need first", () => {
    expect(nextStep(newSession())).toEqual({ kind: "need" });
  });

  it("reads back spoken numbers before using them", () => {
    const { session } = applyInput(newSession(), { type: "text", text: "mere pati ki umar 45 saal hai, pension chahiye" });
    expect(nextStep(session)).toEqual({ kind: "confirm", field: "age" });
  });

  it("understands Sarvam's code-mixed output (Devanagari + digits + English words)", () => {
    const { session, understood } = applyInput(newSession(), { type: "text", text: "मेरा बेटा 15 साल का है, उसे wheelchair चाहिए।" });
    expect(understood).toBe(true);
    expect(session.lang).toBe("hi");
    expect(session.needs).toEqual(["device"]);
    expect(session.facts.age?.value).toBe(15);
  });

  it("only asks what the chosen scheme needs (no age for a wheelchair)", () => {
    const { session } = applyInput(newSession(), { type: "text", text: "beta 15 saal ka hai wheelchair chahiye" });
    expect(nextStep(session)).toEqual({ kind: "ask", field: "certificate" });
  });

  it("'nahi, 52 saal' replaces the value and reads it back again", () => {
    let s = applyInput(newSession(), { type: "text", text: "pati ki umar 45 saal hai pension chahiye" }).session;
    s = applyInput(s, { type: "text", text: "nahi, 52 saal" }).session;
    expect(s.facts.age?.value).toBe(52);
    expect(nextStep(s)).toEqual({ kind: "confirm", field: "age" });
  });

  it("'pata nahi' is never asked again", () => {
    let s = applyInput(newSession(), { type: "need", need: "pension" }).session;
    s = applyInput(s, { type: "choice", choice: FIELDS.age!.choices[1] }).session; // 18–59
    expect(nextStep(s)).toEqual({ kind: "ask", field: "certificate" });
    s = applyInput(s, { type: "text", text: "pata nahi" }).session;
    expect(nextStep(s)).toEqual({ kind: "ask", field: "bpl" });
  });

  it("does not ask disability % when there is no certificate", () => {
    let s = applyInput(newSession(), { type: "need", need: "education" }).session;
    s = applyInput(s, { type: "choice", choice: FIELDS.certificate!.choices[1] }).session; // no
    expect(nextStep(s)).toEqual({ kind: "ask", field: "studyClass" });
  });

  it("tap-only journey works with no speech at all", () => {
    let s = applyInput(newSession(), { type: "need", need: "device" }).session;
    const pick = (id: string) => {
      const step = nextStep(s);
      if (step.kind !== "ask") throw new Error("expected question");
      s = applyInput(s, { type: "choice", choice: FIELDS[step.field]!.choices.find((c) => c.id === id)! }).session;
    };
    pick("yes"); // certificate
    pick("40to79");
    pick("lt10k");
    expect(nextStep(s)).toEqual({ kind: "done" });
    expect(evaluateAll(s.needs, s.facts).find((r) => r.scheme.id === "adip")?.outcome).toBe("potentially_eligible");
  });
});
