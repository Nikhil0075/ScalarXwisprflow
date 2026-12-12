import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** A browser just real enough for the live listening path: one mic, one worklet, one socket we drive by hand. */
let socket: FakeSocket;
let node: { port: { onmessage: ((e: unknown) => void) | null } };
let micOpens: () => void;
let uploads: Blob[];
let transcript: string;

class FakeSocket {
  static OPEN = 1;
  static CONNECTING = 0;
  readyState = 0;
  sent: unknown[] = [];
  onopen?: () => void;
  onmessage?: (e: { data: string }) => void;
  onclose?: () => void;
  constructor() {
    socket = this; // eslint-disable-line @typescript-eslint/no-this-alias
  }
  open() {
    this.readyState = 1;
    this.onopen?.();
  }
  say(msg: object) {
    this.onmessage?.({ data: JSON.stringify(msg) });
  }
  send(x: unknown) {
    this.sent.push(x);
  }
  close() {
    this.readyState = 3;
  }
  audio() {
    return this.sent.filter((x) => x instanceof ArrayBuffer).length;
  }
}

const speak = (chunks: number, level = 8000) => {
  for (let i = 0; i < chunks; i++) {
    node.port.onmessage?.({ data: { level: level / 32768 } });
    node.port.onmessage?.({ data: { pcm: new Int16Array(1600).fill(level).buffer } });
  }
};
const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms);

async function start(manual = true) {
  const { listen } = await import("../lib/speech");
  const interim: string[] = [];
  let out: string | undefined;
  let err: { code?: string } | undefined;
  listen("hi", { sarvam: true, onInterim: (t) => interim.push(t), endpoint: { silenceMs: manual ? 4000 : 1800, graceMs: manual ? 4000 : 1200, maxMs: 30_000, startTimeoutMs: 6_000, manual } }).then(
    (t) => (out = t),
    (e) => (err = e),
  );
  await tick();
  return { interim, out: () => out, err: () => err };
}

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  uploads = [];
  transcript = "पूरा वाक्य";
  const stream = { getAudioTracks: () => [{ readyState: "live", enabled: true }], getTracks: () => [{ stop() {} }] };
  const g: Record<string, unknown> = {
    window: { MediaSource: undefined },
    location: { protocol: "https:", host: "x" },
    WebSocket: FakeSocket,
    MediaRecorder: class {},
    navigator: { mediaDevices: { getUserMedia: () => new Promise((r) => (micOpens = () => r(stream))) } },
    AudioContext: class {
      state = "running";
      sampleRate = 48000;
      destination = {};
      audioWorklet = { addModule: async () => {} };
      createMediaStreamSource = () => ({ connect() {}, disconnect() {} });
      createGain = () => ({ gain: {}, connect() {} });
      close = async () => {};
    },
    AudioWorkletNode: class {
      port = { onmessage: null };
      constructor() {
        node = this; // eslint-disable-line @typescript-eslint/no-this-alias
      }
      connect() {}
      disconnect() {}
    },
    fetch: async (url: string, init?: { body: FormData }) => {
      if (String(url).includes("/api/stt")) {
        uploads.push(init!.body.get("file") as Blob);
        return { ok: true, json: async () => ({ transcript }) };
      }
      return { ok: true, json: async () => ({ entries: [] }) };
    },
  };
  for (const [k, v] of Object.entries(g)) vi.stubGlobal(k, v);
  vi.stubEnv("NEXT_PUBLIC_STT_LIVE", "1");
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("live listening never loses what was said", () => {
  it("26–31: 'ready' arriving before the mic opens does not end the turn after four seconds", async () => {
    const t = await start();
    socket.open();
    socket.say({ type: "ready" });
    micOpens();
    await tick();
    speak(10);
    await tick(3000);
    socket.say({ type: "final", text: "मैं UP से हूँ।" });
    await tick(1500); // well past the old cut-off
    expect(t.out()).toBeUndefined();
    expect(t.err()).toBeUndefined();
    socket.say({ type: "speech_start" });
    speak(10);
    socket.say({ type: "final", text: "विधवा पेंशन के लिए कौन से कागज़ चाहिए?" });
    for (let i = 0; i < 45; i++) {
      speak(1, 0.01);
      await tick(100);
    }
    await tick(3000);
    expect(t.out()).toBe("मैं UP से हूँ। विधवा पेंशन के लिए कौन से कागज़ चाहिए?");
    expect(uploads).toHaveLength(0);
  });

  it("27: what is said while the service is still connecting is sent once it is there", async () => {
    await start();
    micOpens();
    await tick();
    speak(8);
    expect(socket.audio()).toBe(0);
    socket.open();
    expect(socket.audio()).toBe(8);
  });

  it("the service dropping out mid-sentence: the whole recording is uploaded", async () => {
    const t = await start(false);
    socket.open();
    socket.say({ type: "ready" });
    micOpens();
    await tick();
    speak(10);
    socket.say({ type: "final", text: "मैं UP से हूँ।" });
    socket.onclose?.();
    speak(10);
    for (let i = 0; i < 25; i++) {
      speak(1, 10);
      await tick(100);
    }
    expect(uploads).toHaveLength(1);
    expect(uploads[0].size).toBeGreaterThan(20 * 3200);
    expect(t.out()).toBe("पूरा वाक्य");
  });

  it("28/29: an empty final keeps the words that were already heard", async () => {
    const t = await start(false);
    socket.open();
    socket.say({ type: "ready" });
    micOpens();
    await tick();
    speak(5);
    socket.say({ type: "partial", text: "फिर से बोलो" });
    socket.say({ type: "final", text: "" });
    await tick(1300);
    expect(t.out()).toBe("फिर से बोलो");
  });
});

describe("25: a mic that delivers no sound", () => {
  /** Chrome's own recogniser, ready to return words nobody said. */
  let browserStarts: number;
  beforeEach(() => {
    browserStarts = 0;
    (globalThis as unknown as { window: Record<string, unknown> }).window.webkitSpeechRecognition = class {
      onresult?: (e: unknown) => void;
      onend?: () => void;
      start() {
        browserStarts++;
        setTimeout(() => this.onresult?.({ results: [Object.assign([{ transcript: "बना देता" }], { isFinal: true })] }), 500);
      }
      stop() {}
      abort() {}
    };
  });
  const open = async (manual = true) => {
    const t = await start(manual);
    socket.open();
    socket.say({ type: "ready" });
    micOpens();
    await tick();
    return t;
  };
  const quiet = async (secs: number, level = 0) => {
    for (let i = 0; i < secs * 10; i++) {
      speak(1, level);
      await tick(100);
    }
  };

  it("ends quietly, uploads nothing and never turns to the browser's recogniser, however often it is pressed", async () => {
    for (let press = 0; press < 5; press++) {
      const t = await open(press % 2 === 0);
      await quiet(7);
      expect(t.err()?.code).toBe("mic-silent");
      expect(t.out()).toBeUndefined();
      expect(t.interim).toEqual([]);
    }
    expect(browserStarts).toBe(0);
    expect(uploads).toHaveLength(0);
  });

  it("words the service returns for pure silence are neither shown nor used", async () => {
    const t = await open(false);
    socket.say({ type: "speech_start" });
    socket.say({ type: "partial", text: "नमस्ते" });
    socket.say({ type: "final", text: "विधवा पेंशन" });
    await quiet(7);
    expect(t.interim).toEqual([]);
    expect(t.out()).toBeUndefined();
    expect(t.err()?.code).toBe("mic-silent");
  });

  it("someone who thinks for four seconds first is still heard: the mic is not given up early", async () => {
    const t = await open(false);
    await quiet(4);
    expect(t.err()).toBeUndefined();
    speak(5);
    socket.say({ type: "final", text: "विधवा पेंशन" });
    await tick(1300);
    expect(t.out()).toBe("विधवा पेंशन");
  });

  it("the press after a silent one is heard normally, through the checked mic", async () => {
    await open(false);
    await quiet(7);
    const t = await open(false);
    speak(5);
    socket.say({ type: "final", text: "बिहार" });
    await tick(1300);
    expect(t.out()).toBe("बिहार");
    expect(browserStarts).toBe(0);
  });

  for (const said of ["हाँ", "नहीं", "जी", "बिहार"])
    it(`a short, quiet "${said}" is a real answer`, async () => {
      const t = await open(false);
      speak(3, 60); // about 0.002: far below the app's own speech threshold
      socket.say({ type: "final", text: said });
      await tick(1300);
      expect(t.out()).toBe(said);
    });

  it("a quiet room is 'nobody spoke', not a broken mic", async () => {
    const t = await open(false);
    await quiet(7, 20);
    expect(t.err()?.code).toBe("no-speech");
    expect(browserStarts).toBe(0);
  });

  it("the browser's recogniser still steps in when our speech service is down", async () => {
    vi.stubGlobal("fetch", async (url: string) => (String(url).includes("/api/stt") ? { ok: false } : { ok: true, json: async () => ({ entries: [] }) }));
    const t = await start(false);
    micOpens();
    await tick();
    speak(10);
    socket.onclose?.();
    await quiet(3);
    await tick(600);
    expect(browserStarts).toBe(1);
    expect(t.out()).toBe("बना देता");
  });
});
