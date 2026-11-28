import { afterEach, describe, expect, it } from "vitest";
import { agentSkips } from "../lib/agent/agent.server";

describe("student journeys stay off the AI agent", () => {
  afterEach(() => {
    delete process.env.AGENT_SKIP_NEEDS;
  });
  it("skips scholarship journeys by default", () => {
    expect(agentSkips(["education"])).toBe(true);
    expect(agentSkips(["pension"])).toBe(false);
    expect(agentSkips(["farm_income"])).toBe(false);
  });
  it("is configurable", () => {
    process.env.AGENT_SKIP_NEEDS = "education,udid";
    expect(agentSkips(["udid"])).toBe(true);
    process.env.AGENT_SKIP_NEEDS = "none";
    expect(agentSkips(["education"])).toBe(false);
  });
});
