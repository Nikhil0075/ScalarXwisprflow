import { describe, expect, it } from "vitest";
import { parseNumber } from "../lib/core/normalize";
import { applyInput, newSession, nextStep } from "../lib/core/session";

describe("spoken numbers", () => {
  it("knows the irregular Hindi number words, in Devanagari and Roman", () => {
    expect(parseNumber("बयालीस")).toBe(42);
    expect(parseNumber("bayalis")).toBe(42);
    expect(parseNumber("बासठ साल")).toBe(62);
    expect(parseNumber("unhattar")).toBe(69);
    expect(parseNumber("निन्यानवे")).toBe(99);
  });

  it("never guesses an age when the answer holds two different numbers", () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "pension" }).session;
    const r = applyInput(s, { type: "text", text: "woh to abhi chalis paar kar chuke hain, pure bayalis ke hain" });
    expect(r.session.facts.age).toBeUndefined(); // left to the agent, which reads its reading back
    expect(nextStep(r.session)).toEqual({ kind: "ask", field: "age" });
  });

  it("still takes a plain age, in words or digits, and reads it back", () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "pension" }).session;
    for (const [text, age] of [["bayalis saal", 42], ["62", 62], ["unki umar 62 saal hai", 62]] as const) {
      const r = applyInput(s, { type: "text", text });
      expect(r.session.facts.age?.value).toBe(age);
      expect(r.session.facts.age?.confirmed).toBe(false);
    }
  });
});
