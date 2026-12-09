import { describe, expect, it } from "vitest";
import { endpointFor } from "../lib/conversation/endpoint-policy";

describe("adaptive end-of-speech timing", () => {
  it("short pause for yes/no, longer for numbers, longest for open speech", () => {
    const confirm = endpointFor({ kind: "confirm", field: "age" }).silenceMs;
    const number = endpointFor({ kind: "ask", field: "age" }).silenceMs;
    const choice = endpointFor({ kind: "ask", field: "bpl" }).silenceMs;
    const open = endpointFor({ kind: "need" }).silenceMs;
    expect(confirm).toBeLessThan(choice);
    expect(choice).toBeLessThan(number);
    expect(number).toBeLessThan(open);
  });

  it("'more time' mode waits much longer and allows longer turns", () => {
    const n = endpointFor({ kind: "ask", field: "age" });
    const x = endpointFor({ kind: "ask", field: "age" }, true);
    expect(x.silenceMs).toBeGreaterThan(n.silenceMs * 1.5);
    expect(x.maxMs).toBeGreaterThan(n.maxMs);
    expect(x.startTimeoutMs).toBeGreaterThan(n.startTimeoutMs);
  });
});

describe("tap / hold to talk", () => {
  it("manual mode never ends on a short pause, but a long pause still closes the mic", () => {
    const m = endpointFor({ kind: "confirm", field: "age" }, false, true);
    expect(m.manual).toBe(true);
    expect(m.silenceMs).toBeGreaterThanOrEqual(3_000);
    expect(m.graceMs).toBeGreaterThanOrEqual(3_000);
    expect(m.maxMs).toBeGreaterThanOrEqual(25_000);
  });

  it("live grace keeps ordering and is never negative", () => {
    const confirm = endpointFor({ kind: "confirm", field: "age" }).graceMs;
    const open = endpointFor({ kind: "need" }).graceMs;
    expect(confirm).toBeGreaterThan(0);
    expect(confirm).toBeLessThan(open);
  });
});
