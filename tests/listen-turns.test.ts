/**
 * End-of-turn behaviour of live listening, driven by a scripted Sarvam conversation.
 * Fakes only the browser pieces (WebSocket, mic, AudioWorklet); the listening code is the real one.
 *
 * Why it matters: on phones people pause mid-sentence. Sarvam closes a segment after ~0.6 s of quiet,
 * and the app used to send the turn right there ("मेरा भाई चल नहीं सकता।" without "व्हीलचेयर चाहिए").
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

type Msg = { type: string; text?: string };
class FakeSocket {
  static OPEN = 1;
  static last: FakeSocket | null = null;
  readyState = 0;
  binaryType = "";
  sent: string[] = [];
  onopen: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;
  onmessage: ((e: { data: string }) => void) | null = null;
  constructor(public url: string) {
    FakeSocket.last = this;
    setTimeout(() => {
      this.readyState = 1;
      this.onopen?.();
    }, 1);
  }
  send(x: unknown) {
    if (typeof x === "string") this.sent.push(x);
  }
  close() {
    this.readyState = 3;
  }
  /** Sarvam (through our relay) says something. */
  emit(m: Msg) {
    this.onmessage?.({ data: JSON.stringify(m) });
  }
}

class FakeWorklet {
  static last: FakeWorklet | null = null;
  port: { onmessage: ((e: { data: { level?: number } }) => void) | null } = { onmessage: null };
  constructor() {
    FakeWorklet.last = this;
  }
  connect() {}
  disconnect() {}
}

let speech: typeof import("../lib/speech");
let endpointFor: typeof import("../lib/conversation/endpoint-policy").endpointFor;

beforeAll(async () => {
  process.env.NEXT_PUBLIC_STT_LIVE_URL = "ws://test/stt";
  const track = { readyState: "live", enabled: true, stop() {} };
  const g = globalThis as Record<string, unknown>;
  g.window = globalThis;
  g.location = { protocol: "http:", host: "test" };
  g.WebSocket = FakeSocket;
  g.AudioWorkletNode = FakeWorklet;
  g.MediaRecorder = class {};
  Object.defineProperty(globalThis, "navigator", {
    value: { mediaDevices: { getUserMedia: async () => ({ getAudioTracks: () => [track], getTracks: () => [track] }) } },
    configurable: true,
  });
  g.AudioContext = class {
    state = "running";
    sampleRate = 48000;
    destination = {};
    audioWorklet = { addModule: async () => {} };
    createMediaStreamSource = () => ({ connect() {}, disconnect() {} });
    createGain = () => ({ connect() {}, gain: { value: 1 } });
    resume = async () => {};
    close = async () => {};
  };
  speech = await import("../lib/speech");
  ({ endpointFor } = await import("../lib/conversation/endpoint-policy"));
});

beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "performance"] }));
afterEach(() => {
  speech.stopListening();
  vi.useRealTimers();
});

/** Start listening, wait for the socket, then some sound: words from a mic that delivered none are not used. */
async function begin(manual = false) {
  const ep = endpointFor({ kind: "need" }, false, manual);
  let result: string | Error | undefined;
  const p = speech.listen("hi", { sarvam: true, endpoint: ep, keyterms: ["UDID"] }).then(
    (t) => (result = t),
    (e) => (result = e),
  );
  await vi.advanceTimersByTimeAsync(5);
  const ws = FakeSocket.last!;
  FakeWorklet.last!.port.onmessage?.({ data: { level: 0.05 } });
  ws.emit({ type: "ready" });
  return { ws, ep, p, get result() {
    return result;
  } };
}

describe("live listening: when does the turn end?", () => {
  it("sends the expected words to Sarvam with the start message", async () => {
    const t = await begin();
    const start = JSON.parse(t.ws.sent[0]);
    expect(start).toMatchObject({ type: "start", lang: "hi", keyterms: ["UDID"] });
  });

  it("automatic mode: a pause mid-sentence does not cut the person off", async () => {
    const t = await begin();
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "partial", text: "मेरा भाई चल नहीं सकता" });
    t.ws.emit({ type: "final", text: "मेरा भाई चल नहीं सकता।" });
    await vi.advanceTimersByTimeAsync(t.ep.graceMs - 200); // they start again before the grace runs out
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "partial", text: "उसको व्हीलचेयर चाहिए" });
    await vi.advanceTimersByTimeAsync(t.ep.graceMs + 500);
    expect(t.result).toBeUndefined(); // still listening while they talk
    t.ws.emit({ type: "final", text: "उसको व्हीलचेयर चाहिए।" });
    await vi.advanceTimersByTimeAsync(t.ep.graceMs + 50);
    await t.p;
    expect(t.result).toBe("मेरा भाई चल नहीं सकता। उसको व्हीलचेयर चाहिए।");
  });

  it("automatic mode: after the last words and a real pause, it sends", async () => {
    const t = await begin();
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "final", text: "हाँ" });
    await vi.advanceTimersByTimeAsync(t.ep.graceMs + 50);
    await t.p;
    expect(t.result).toBe("हाँ");
  });

  it("tap to send: ends at once and keeps the words still being spoken", async () => {
    const t = await begin(true);
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "final", text: "मेरा भाई चल नहीं सकता।" });
    await vi.advanceTimersByTimeAsync(3_000); // a long pause in manual mode: still listening
    expect(t.result).toBeUndefined();
    t.ws.emit({ type: "partial", text: "उसको व्हीलचेयर" });
    speech.finishListening();
    expect(t.ws.sent.some((s) => JSON.parse(s).type === "end")).toBe(true);
    t.ws.emit({ type: "final", text: "उसको व्हीलचेयर चाहिए।" }); // Sarvam finalises on "end"
    await t.p;
    expect(t.result).toBe("मेरा भाई चल नहीं सकता। उसको व्हीलचेयर चाहिए।");
  });

  it("tap to send: if the last final never comes, the live words are still used", async () => {
    const t = await begin(true);
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "partial", text: "मुझे पेंशन चाहिए" });
    speech.finishListening();
    await vi.advanceTimersByTimeAsync(2_700);
    await t.p;
    expect(t.result).toBe("मुझे पेंशन चाहिए");
  });

  it("hold to talk: no automatic end while held, even after a long pause", async () => {
    speech.holdListening(true);
    const t = await begin(true);
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "final", text: "मेरी माँ की उम्र" });
    await vi.advanceTimersByTimeAsync(8_000);
    expect(t.result).toBeUndefined();
    t.ws.emit({ type: "final", text: "बासठ साल है" });
    speech.finishListening(); // released
    await vi.advanceTimersByTimeAsync(2_700);
    await t.p;
    expect(t.result).toBe("मेरी माँ की उम्र बासठ साल है");
  });

  it("manual mode safety net: a very long pause after a tap sends what was said", async () => {
    const t = await begin(true);
    t.ws.emit({ type: "speech_start" });
    t.ws.emit({ type: "final", text: "हाँ जी" });
    await vi.advanceTimersByTimeAsync(t.ep.silenceMs + 3_000);
    await t.p;
    expect(t.result).toBe("हाँ जी");
  });
});
