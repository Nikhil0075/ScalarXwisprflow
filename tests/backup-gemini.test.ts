import { Gemini, type LlmRequest } from "@google/adk";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BackupGemini, firstAnswer, resetSlowSpell } from "../lib/agent/backup-gemini";

const reply = (v: string, ms: number) => (signal: AbortSignal) =>
  new Promise<string>((ok, no) => {
    const t = setTimeout(() => ok(v), ms);
    signal.addEventListener("abort", () => (clearTimeout(t), no(new Error("aborted"))));
  });
const fail = (m: string) => async () => Promise.reject(new Error(m));

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  resetSlowSpell();
});

describe("firstAnswer", () => {
  it("Mumbai in time: the backup is never asked", async () => {
    const backup = vi.fn(reply("global", 10));
    const p = firstAnswer([reply("mumbai", 1500), backup, backup], [0, 2000, 3500]);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(await p).toEqual({ value: "mumbai", from: 0 });
    expect(backup).not.toHaveBeenCalled();
  });
  it("Mumbai slow: the backup answers, the slow call is stopped, no second try", async () => {
    let stopped = false;
    const slow = (s: AbortSignal) => (s.addEventListener("abort", () => (stopped = true)), reply("mumbai", 10_000)(s));
    const backup = vi.fn(reply("global", 1000));
    const p = firstAnswer([slow, backup, backup], [0, 2000, 3500]);
    await vi.advanceTimersByTimeAsync(9000);
    expect((await p).from).toBe(1);
    expect(stopped).toBe(true);
    expect(backup).toHaveBeenCalledTimes(1);
  });
  it("the first backup try hangs too: the second one answers", async () => {
    const p = firstAnswer([reply("mumbai", 10_000), reply("stuck", 9000), reply("global", 800)], [0, 2000, 3500]);
    await vi.advanceTimersByTimeAsync(4300);
    expect(await p).toEqual({ value: "global", from: 2 });
  });
  it("Mumbai answers while the backup is still working: Mumbai wins", async () => {
    const p = firstAnswer([reply("mumbai", 2500), reply("global", 5000)], [0, 2000]);
    await vi.advanceTimersByTimeAsync(2500);
    expect((await p).from).toBe(0);
  });
  it("Mumbai fails: the backup is asked at once, even with no start time", async () => {
    const p = firstAnswer([fail("429"), reply("global", 100)], [0, Infinity]);
    await vi.advanceTimersByTimeAsync(100);
    expect((await p).from).toBe(1);
  });
  it("a try started early by a failure is not started again by its timer", async () => {
    const backup = vi.fn(reply("global", 5000));
    const third = vi.fn(reply("third", 5000));
    const p = firstAnswer([fail("429"), backup, third], [0, 2000, 3500]);
    await vi.advanceTimersByTimeAsync(3000);
    expect(backup).toHaveBeenCalledTimes(1);
    expect(third).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(3000);
    expect((await p).from).toBe(1);
  });
  it("backup fails: still waits for Mumbai; all fail: the first error", async () => {
    const p = firstAnswer([reply("mumbai", 3000), fail("503")], [0, 2000]);
    await vi.advanceTimersByTimeAsync(3000);
    expect((await p).from).toBe(0);
    await expect(firstAnswer([fail("429"), fail("503"), fail("503")], [0, 2000, 3500])).rejects.toThrow("429");
  });
  it("a cancelled turn stops everything", async () => {
    const c = new AbortController();
    const p = firstAnswer([reply("mumbai", 9000), reply("global", 9000)], [0, 1000], c.signal);
    const check = expect(p).rejects.toThrow("cancelled");
    await vi.advanceTimersByTimeAsync(1500);
    c.abort(new Error("cancelled"));
    await check;
  });
});

describe("BackupGemini", () => {
  it("waits the full time once, then only briefly during the slow spell", async () => {
    const asked: { at: number; where: string; req: LlmRequest }[] = [];
    vi.spyOn(Gemini.prototype, "generateContentAsync").mockImplementation(async function* (this: Gemini, req: LlmRequest) {
      const where = (this as unknown as { location: string }).location;
      asked.push({ at: Date.now(), where, req });
      await new Promise((r) => setTimeout(r, where === "global" ? 500 : 10_000));
      yield { content: { role: "model", parts: [{ text: where }] } };
    });
    const llm = new BackupGemini({ model: "gemini-x", project: "p", location: "asia-south1", backupLocation: "global" });
    const req = { contents: [{ role: "user", parts: [{ text: "hi" }] }], config: {}, toolsDict: {}, liveConnectConfig: {} } as unknown as LlmRequest;
    const turn = async () => {
      const t0 = Date.now();
      const p = (async () => {
        for await (const r of llm.generateContentAsync(req)) return { text: r.content?.parts?.[0].text, ms: Date.now() - t0 };
      })();
      await vi.advanceTimersByTimeAsync(3000);
      return p;
    };
    expect(await turn()).toEqual({ text: "global", ms: 2500 });
    expect(await turn()).toEqual({ text: "global", ms: 800 });
    await vi.advanceTimersByTimeAsync(60_000);
    expect(await turn()).toEqual({ text: "global", ms: 2500 });
    expect(asked[0].req).not.toBe(asked[1].req);
    expect(asked[0].req.config).not.toBe(asked[1].req.config);
  });
});
