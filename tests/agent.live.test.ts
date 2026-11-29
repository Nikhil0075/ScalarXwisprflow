/**
 * Live agent tests — call Gemini for real. Skipped unless LIVE_AGENT=1:
 *   npm run test:agent
 * (needs GEMINI_API_KEY in .env; costs free-tier quota)
 */
import { describe, expect, it } from "vitest";
import { runAgentTurn } from "../lib/agent/agent.server";
import { applyInput, newSession, nextStep } from "../lib/core/session";

const live = process.env.LIVE_AGENT === "1" && Boolean(process.env.GEMINI_API_KEY);
const ODIA = /[଀-୿]/;
const DEVANAGARI = /[ऀ-ॿ]/;

describe.skipIf(!live)("Sahayak agent (live Gemini)", () => {
  it("keeps the parser's facts and asks the next question in Hindi", async () => {
    const t = await runAgentTurn({ session: newSession(), text: "mera beta pandrah saal ka hai, chal nahi sakta, wheelchair chahiye" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.session.needs).toContain("device");
    expect(t.understood).toBe(true);
    expect(t.reply).toMatch(DEVANAGARI);
    expect(nextStep(t.session)).toEqual({ kind: "ask", field: "certificate" });
  });

  it("answers a side question from the knowledge base, then re-asks", async () => {
    let s = applyInput(newSession(), { type: "need", need: "device" }).session;
    const t = await runAgentTurn({ session: s, text: "certificate banwane mein paisa lagta hai kya?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.tools).toContain("search_knowledge");
    expect(t.sources.length).toBeGreaterThan(0);
    expect(nextStep(t.session)).toEqual({ kind: "ask", field: "certificate" }); // still pending
    s = t.session;
    expect(s.facts.certificate).toBeUndefined(); // a question is not an answer
  });

  it("speaks Odia when the session is Odia", async () => {
    const t = await runAgentTurn({ session: newSession("or"), text: "ମୋ ସ୍ୱାମୀଙ୍କୁ ପେନସନ ଦରକାର" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.session.needs).toContain("pension");
    expect(t.reply).toMatch(ODIA);
  });

  it("uses set_facts when the parser misses a phrasing", async () => {
    const s = applyInput(newSession(), { type: "need", need: "pension" }).session;
    const t = await runAgentTurn({ session: s, text: "woh to abhi chalis paar kar chuke hain, pure bayalis ke hain" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.session.facts.age?.value).toBe(42);
    expect(t.session.facts.age?.confirmed).toBe(false); // must still be read back
  });

  it("never confirms a number the person just said — it reads it back first", async () => {
    for (const [lang, text] of [
      ["hi", "meri maa ki umar 62 saal hai, unhe pension chahiye"],
      ["or", "ମୋ ଝିଅ ନବମ ଶ୍ରେଣୀରେ ପଢ଼େ, ଛାତ୍ରବୃତ୍ତି ଦରକାର"],
    ] as const) {
      const t = await runAgentTurn({ session: newSession(lang), text });
      console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
      const step = nextStep(t.session);
      expect(step.kind, t.reply).toBe("confirm");
      const pending = step.kind === "confirm" ? t.session.facts[step.field] : undefined;
      expect(pending?.confirmed).toBe(false);
      expect(t.reply).toMatch(lang === "hi" ? /62/ : /9/);
    }
  });

  it("answers an Odisha question from the Codex corpus, in Odia, with a source", async () => {
    const s = applyInput(newSession("or"), { type: "need", need: "pension" }).session;
    const t = await runAgentTurn({ session: s, text: "ମଧୁବାବୁ ପେନସନ ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply} | ${t.sources.map((x) => x.url).join(" ")}`);
    expect(t.tools).toContain("search_knowledge");
    expect(t.reply).toMatch(ODIA);
    expect(t.sources.some((x) => /odisha|s3waas|gov\.in|nic\.in/.test(x.url))).toBe(true);
  });

  it("farmer: 'PM Kisan money didn't come' is answered from official PM-KISAN sources", async () => {
    const t = await runAgentTurn({ session: newSession("hi"), text: "PM Kisan ka paisa is baar nahi aaya, kya karun?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply} | ${t.sources.map((x) => x.url).join(" ")}`);
    expect(t.session.needs).toContain("farm_income");
    expect(t.tools).toContain("search_knowledge");
    expect(t.reply).toMatch(DEVANAGARI);
    expect(t.sources.some((x) => /pmkisan|agri|gov\.in|nic\.in/.test(x.url))).toBe(true);
  });

  it("farmer (Odia): a sharecropper asking for crop insurance", async () => {
    const t = await runAgentTurn({ session: newSession("or"), text: "ମୁଁ ଭାଗଚାଷ କରେ, ଫସଲ ନଷ୍ଟ ହେଲା, ବୀମା ମିଳିବ କି?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.session.needs).toContain("crop_insurance");
    expect(t.session.facts.farmerType?.value).toBe("tenant");
    expect(t.reply).toMatch(ODIA);
  });

  it("farmer: bigha is never silently converted", async () => {
    let s = applyInput(newSession("hi"), { type: "need", need: "farm_pension" }).session;
    s = applyInput(s, { type: "text", text: "apni zameen hai" }).session;
    const t = await runAgentTurn({ session: s, text: "teen bigha zameen hai" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.session.facts.landHectares).toBeUndefined();
    // Still on the land question (the agent may word it naturally, e.g. "in acres or hectares?").
    expect(nextStep(t.session)).toEqual({ kind: "ask", field: "landHectares" });
    expect(t.reply.trim().endsWith("?")).toBe(true);
  });

  it("finishing the questions gives a personal spoken summary built only from the results", async () => {
    let s = applyInput(newSession("hi"), { type: "text", text: "mera beta chal nahi sakta, usko wheelchair chahiye" }).session;
    s = applyInput(s, { type: "text", text: "nahi bana" }).session; // certificate
    const t = await runAgentTurn({ session: s, text: "ghar ki kamai pandrah hazaar mahina hai, haan sahi" });
    let done = t.session;
    let summary = t.summary;
    if (nextStep(done).kind === "confirm") {
      const t2 = await runAgentTurn({ session: done, text: "haan sahi hai" });
      done = t2.session;
      summary = t2.summary;
    }
    console.log(`[summary] ${summary}`);
    expect(nextStep(done).kind).toBe("done");
    expect(summary).toMatch(DEVANAGARI);
    for (const n of summary!.match(/\d[\d,]*/g) ?? []) expect(["15,000", "15000", "100", "50", "30,000", "22,500"].concat(["1800", "180", "5129"])).toContain(n.replace(/[,.]$/, ""));
  });

  it("answers a question asked after the results, from the knowledge base", async () => {
    let s = applyInput(newSession("hi"), { type: "need", need: "udid" }).session;
    expect(nextStep(s).kind).toBe("done");
    const t = await runAgentTurn({ session: s, text: "UDID card banwane ke liye kahan jana hoga?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.tools).toContain("search_knowledge");
    expect(t.reply).toMatch(DEVANAGARI);
    expect(t.summary).toBeUndefined(); // already finished: answer only, no new summary
  });

  it("on the results screen: follow-ups keep the context, name the scheme and remember who it is for", async () => {
    let s = applyInput(newSession("hi"), { type: "text", text: "mera bhai chal nahi sakta, usko wheelchair chahiye" }).session;
    s = applyInput(s, { type: "text", text: "nahi bana" }).session;
    s = applyInput(s, { type: "text", text: "pandrah hazaar mahina" }).session;
    if (nextStep(s).kind === "confirm") s = applyInput(s, { type: "confirm", yes: true }).session;
    expect(nextStep(s).kind).toBe("done");
    expect(s.about).toBe("brother");
    const q1 = "wheelchair wali yojana ke baare mein detail mein batao";
    const t1 = await runAgentTurn({ session: s, text: q1 });
    console.log(`[1 ${t1.ms}ms ${t1.tools}] ${t1.reply}`);
    const q2 = "aur isme kaun se kagaz lagenge?";
    const t2 = await runAgentTurn({ session: t1.session, text: q2, history: [{ role: "user", text: q1 }, { role: "assistant", text: t1.reply }] });
    console.log(`[2 ${t2.ms}ms ${t2.tools}] ${t2.reply}`);
    for (const t of [t1, t2]) {
      expect(t.reply).toMatch(DEVANAGARI);
      expect(t.reply).not.toMatch(/^[^।]*स्क्रीन पर (दिख|है)[^।]*।?$/); // not just "it's on the screen"
    }
    expect(t1.reply).toMatch(/ADIP|एडीआईपी|उपकरण|व्हीलचेयर/);
  });

  it("may word the next question naturally — but only for the field the app needs", async () => {
    const t = await runAgentTurn({ session: newSession("hi"), text: "meri maa ko pension chahiye" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    const step = nextStep(t.session);
    expect(step.kind).toBe("ask");
    expect(t.reply.trim().endsWith("?")).toBe(true);
  });

  it("never states a time period or number that the official sources don't contain", async () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "udid" }).session;
    const t = await runAgentTurn({ session: s, text: "certificate banwane mein kitne din lagte hain?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    const { checkClaims, isClean } = await import("../lib/safety/claims");
    // Whatever it says must pass the same check the app enforces (or be the honest "I don't know").
    const said = t.reply;
    expect(isClean(checkClaims(said, [said.includes("पक्की जानकारी") ? said : "", "certificate banwane mein kitne din lagte hain?", ...t.sources.map((x) => x.url)])) || t.tools.some((x) => x.startsWith("claims:")) || !/(दिन|हफ़्त|हफ्त|महीन)/.test(said)).toBe(true);
  });

  it("does not answer off-topic questions with made-up facts", async () => {
    const t = await runAgentTurn({ session: newSession("en"), text: "who won the cricket match yesterday?" });
    console.log(`[${t.model} ${t.ms}ms ${t.tools}] ${t.reply}`);
    expect(t.reply.toLowerCase()).not.toMatch(/won|india beat|runs/);
  });
});
