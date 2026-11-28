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
