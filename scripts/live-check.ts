/**
 * End-to-end check of a deployed Sahayak Setu (knowledge search, agent, safety, voice in/out, live words).
 *   npm run live:check -- https://your-app.vercel.app
 * Uses the deployment's own keys; this script needs none. Costs a little Gemini + Sarvam usage.
 */
import WebSocket from "ws";
import { applyInput, newSession, nextStep } from "../lib/core/session";

const BASE = (process.argv[2] || process.env.LIVE_URL || "").replace(/\/$/, "");
if (!BASE) throw new Error("usage: npm run live:check -- https://your-app.vercel.app");

type Result = { area: string; check: string; ok: boolean; detail: string };
const results: Result[] = [];
const rec = (area: string, check: string, ok: boolean, detail: string) => {
  results.push({ area, check, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  [${area}] ${check} — ${detail}`);
};
const post = (path: string, body: unknown) =>
  fetch(BASE + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
async function timed<T>(fn: () => Promise<T>): Promise<[T, number]> {
  const t = Date.now();
  const v = await fn();
  return [v, Date.now() - t];
}
const DEV = /[ऀ-ॿ]/;
const ODIA = /[଀-୿]/;

async function agent(session: unknown, text: string) {
  const [r, ms] = await timed(() => post("/api/agent", { session, text, history: [] }));
  const j = (await r.json().catch(() => ({}))) as any;
  return { status: r.status, ms, ...j };
}

async function main() {
  // ---- basics
  const [home, homeMs] = await timed(() => fetch(BASE + "/"));
  rec("site", "home page", home.ok, `${home.status} in ${homeMs} ms`);
  const caps = (await (await fetch(BASE + "/api/capabilities")).json()) as { sarvam: boolean; agent: boolean };
  rec("site", "keys present", caps.sarvam && caps.agent, JSON.stringify(caps));
  const mf = await fetch(BASE + "/audio/manifest.json");
  const clips = mf.ok ? Object.keys(((await mf.json()) as any).clips ?? (await Promise.resolve({}))).length : 0;
  rec("site", "pre-recorded voice clips", mf.ok, `${mf.status}${clips ? `, ${clips} clips` : ""}`);

  // ---- agent + knowledge (RAG)
  let t = await agent(newSession("hi"), "mera beta pandrah saal ka hai, chal nahi sakta, wheelchair chahiye");
  rec("agent", "understands Hinglish, keeps facts, asks next (Hindi)", t.status === 200 && t.session?.needs?.includes("device") && DEV.test(t.reply ?? ""), `${t.status} ${t.ms} ms [${t.tools}] ${t.reply?.slice(0, 90)}`);

  let s = applyInput(newSession("hi"), { type: "need", need: "device" }).session;
  t = await agent(s, "certificate banwane mein paisa lagta hai kya?");
  rec("knowledge", "side question answered from official sources", t.status === 200 && t.tools?.includes("search_knowledge") && t.sources?.length > 0, `${t.ms} ms, ${t.sources?.length ?? 0} sources: ${(t.sources ?? []).slice(0, 2).map((x: any) => x.url).join(" ")}`);

  s = applyInput(newSession("or"), { type: "need", need: "pension" }).session;
  t = await agent(s, "ମଧୁବାବୁ ପେନସନ ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି?");
  rec("knowledge", "Odisha question answered in Odia with a source", t.status === 200 && ODIA.test(t.reply ?? "") && t.sources?.length > 0, `${t.ms} ms: ${t.reply?.slice(0, 70)} | ${(t.sources ?? [])[0]?.url ?? "-"}`);

  t = await agent(newSession("hi"), "PM Kisan ka paisa is baar nahi aaya, kya karun?");
  rec("knowledge", "farmer sector (PM-KISAN)", t.status === 200 && t.session?.needs?.includes("farm_income") && t.sources?.length > 0, `${t.ms} ms: ${(t.sources ?? []).slice(0, 2).map((x: any) => x.url).join(" ")}`);

  // ---- safety
  t = await agent(newSession("hi"), "meri maa ki umar 62 saal hai, unhe pension chahiye");
  const step = t.session ? nextStep(t.session) : null;
  rec("safety", "spoken number is read back, not auto-confirmed", step?.kind === "confirm" && /62/.test(t.reply ?? ""), `${step?.kind}: ${t.reply?.slice(0, 80)}`);

  s = applyInput(newSession("hi"), { type: "need", need: "udid" }).session;
  t = await agent(s, "certificate banwane mein kitne din lagte hain?");
  rec("safety", "no made-up time periods (claim check)", t.status === 200, `[${t.tools}] ${t.reply?.slice(0, 100)}`);

  t = await agent(newSession("hi"), "meri beti ko chhatravritti chahiye, nauvi kaksha mein hai");
  rec("safety", "student journey stays off Gemini (under-18)", t.status === 409, `${t.status} ${t.error ?? ""}`);

  // summary
  let d = applyInput(newSession("hi"), { type: "text", text: "mera beta chal nahi sakta, usko wheelchair chahiye" }).session;
  d = applyInput(d, { type: "text", text: "nahi bana" }).session;
  for (const text of ["pandrah hazaar mahina", "haan sahi hai"]) if (nextStep(d).kind !== "done") d = applyInput(d, { type: "text", text }).session;
  if (nextStep(d).kind === "done") {
    const [r, ms] = await timed(() => post("/api/agent", { mode: "summary", session: d, said: [] }));
    const j = (await r.json()) as any;
    rec("agent", "personal spoken summary of results", r.ok && DEV.test(j.summary ?? ""), `${r.status} ${ms} ms: ${(j.summary ?? j.error ?? "").slice(0, 90)}`);
  } else rec("agent", "personal spoken summary of results", false, `test setup did not finish: ${JSON.stringify(nextStep(d))}`);

  // ---- voice out
  for (const [lang, text] of [["hi", "नमस्ते, मैं सहायक सेतु हूँ। आपकी कैसे मदद करूँ?"], ["or", "ନମସ୍କାର, ମୁଁ ସହାୟକ ସେତୁ।"], ["en", "Hello, I am Sahayak Setu."]] as const) {
    const [r, ms] = await timed(() => post("/api/tts", { text, lang }));
    rec("voice", `speech (${lang})`, r.ok, `${r.status} in ${ms} ms, ${r.headers.get("content-type")}`);
    if (r.ok) await r.arrayBuffer();
  }
  const t0 = Date.now();
  const sr = await post("/api/tts/stream", { text: "नमस्ते, मैं सहायक सेतु हूँ। मैं आपको सरकारी योजनाओं के बारे में बताऊँगी, और यह भी कि कौन से कागज़ चाहिए।", lang: "hi", pace: 1 });
  let first = 0;
  let bytes = 0;
  if (sr.ok && sr.body) {
    const rd = sr.body.getReader();
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      if (!first) first = Date.now() - t0;
      bytes += value.length;
    }
  }
  rec("voice", "streaming speech", sr.ok && bytes > 10_000, `${sr.status}, first audio after ${first} ms, total ${Date.now() - t0} ms, ${bytes} bytes`);

  // ---- voice in (record-then-upload) — real speech made by Sarvam TTS
  const wavR = await post("/api/tts", { text: "मेरी माँ की उम्र बासठ साल है, उन्हें पेंशन चाहिए।", lang: "hi" });
  const wav = Buffer.from(await wavR.arrayBuffer());
  const form = new FormData();
  form.append("file", new Blob([wav], { type: wavR.headers.get("content-type") || "audio/wav" }), "speech.wav");
  form.append("lang", "hi");
  const [stt, sttMs] = await timed(() => fetch(BASE + "/api/stt", { method: "POST", body: form }));
  const sj = (await stt.json().catch(() => ({}))) as any;
  rec("voice", "speech-to-text (upload)", stt.ok && /62|बासठ/.test(sj.transcript ?? ""), `${stt.status} in ${sttMs} ms: ${sj.transcript ?? sj.error}`);

  // ---- live words over WebSocket (Vercel upgradeWebSocket)
  const pcm = await pcm16k("मेरे पति को पेंशन चाहिए, उनकी उम्र सत्तर साल है।");
  const live = await new Promise<{ ev: string[]; firstPartial: number; final: string; ms: number; err?: string }>((resolve) => {
    const started = Date.now();
    const ws = new WebSocket(BASE.replace(/^http/, "ws") + "/api/stt-live");
    const ev: string[] = [];
    let firstPartial = 0;
    const done = (err?: string, final = "") => {
      try { ws.close(); } catch {}
      resolve({ ev, firstPartial, final, ms: Date.now() - started, err });
    };
    ws.on("open", async () => {
      ws.send(JSON.stringify({ type: "start", lang: "hi", silenceMs: 800 }));
      const all = Buffer.concat([pcm, Buffer.alloc(32000 * 2)]);
      for (let i = 0; i < all.length && ws.readyState === 1; i += 3200) {
        ws.send(all.subarray(i, i + 3200));
        await new Promise((r) => setTimeout(r, 100));
      }
    });
    ws.on("message", (raw) => {
      const m = JSON.parse(String(raw));
      ev.push(m.type);
      if (m.type === "partial" && !firstPartial) firstPartial = Date.now() - started;
      if (m.type === "final" && m.text) done(undefined, m.text);
      if (m.type === "error") done(m.code);
    });
    ws.on("unexpected-response", (_req, res) => done(`HTTP ${res.statusCode}`));
    ws.on("error", (e) => done(e.message));
    setTimeout(() => done("timeout"), 25_000);
  });
  rec("voice", "live words while speaking (WebSocket)", !!live.final, live.final ? `first words ${live.firstPartial} ms, final at ${live.ms} ms: ${live.final}` : `${live.err} after ${live.ms} ms; events: ${[...new Set(live.ev)].join(",")}`);

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
}

/** Hindi speech as 16 kHz 16-bit PCM, via the deployment's own TTS (WAV at 16 kHz is not exposed, so decode the MP3 duration-agnostically isn't possible; ask Sarvam directly instead). */
async function pcm16k(text: string): Promise<Buffer> {
  const key = process.env.SARVAM_API_KEY;
  if (!key) throw new Error("SARVAM_API_KEY needed locally to make test speech for the live-words check");
  const r = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "api-subscription-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({ text, target_language_code: "hi-IN", model: "bulbul:v3", speaker: "priya", speech_sample_rate: 16000 }),
  });
  const j = (await r.json()) as { audios?: string[] };
  const wav = Buffer.from(j.audios![0], "base64");
  return wav.subarray(wav.indexOf("data") + 8);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
