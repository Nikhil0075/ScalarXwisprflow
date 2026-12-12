/**
 * Sahayak agent (Google ADK for TypeScript + Gemini). Server-only.
 *
 * The LLM is the conversation manager; our deterministic code stays the source of truth:
 *  - every user turn first goes through the same parser/state machine as the keyless app,
 *  - the agent can only change facts through tools (numbers stay unconfirmed until read back),
 *  - eligibility comes only from the rules engine (check_eligibility),
 *  - free-form answers come only from search_knowledge results.
 * Nothing is stored: each request is one ephemeral run over the session the phone sends.
 */
import "server-only";
import { FunctionTool, Gemini, InMemoryRunner, LlmAgent, isFinalResponse } from "@google/adk";
import { ThinkingLevel } from "@google/genai";
import { z } from "zod";
import { headline, OUTCOME_STYLE, summarize as summarizeTemplate } from "../core/explain";
import { loc } from "../core/i18n";
import { incomeDisplay, evaluateAll } from "../core/rules";
import { ageDisplay, applyInput, defaultRegion, classDisplay, nextStep, promptFor, type Session } from "../core/session";
import type { Fact, FieldId, Lang, Need } from "../core/types";
import { guessDomains, searchKnowledge, type Hit } from "../knowledge/search";
import { cardLines, isMinorScheme, openScheme, openSchemes } from "../knowledge/open-catalog.server";
import { detectOpenScheme, detectOpenSector, isOpenSector, MINOR_SECTORS, openSectorName, schemeJump } from "../core/open";
import { planTurn, stateKnown } from "../core/workflow";
import { ensureCorpus } from "../knowledge/corpus.server";
import { applyRouted, routeIntent, type Routed } from "./intent.server";
import { parseLand } from "../core/farm";
import { sectorOf } from "../core/sectors";
import { needsOnTopic } from "../core/extract";
import { checkClaims, isClean, UNSURE } from "../safety/claims";
import { unsupportedPapers } from "../safety/papers";
import { statesNamed } from "../knowledge/states";
import { looksLikeQuestion } from "../conversation/fast-path";
import { relationForPrompt } from "../core/relation";
import { BackupGemini } from "./backup-gemini";
import { accessToken, ensureCredentials, gcpProject, geminiBackupLocation, geminiVertexLocation, vertexGeminiEnabled } from "../gcp.server";
import { searchVertexRag, vertexRagEnabled } from "../knowledge/vertex-rag.server";

const apiKey = () => process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_GENAI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim() || null;
/** Truthy when the agent can run: Gemini on Vertex AI (GCP project) or a Gemini API key. */
export const agentKey = () => (vertexGeminiEnabled() ? "vertex" : apiKey());
/**
 * Voice turns need speed more than deep reasoning: the facts, rules and wording checks are done in code.
 * AGENT_THINKING = low (default) | minimal | medium | high | off (model default).
 * Measured on gemini-3.5-flash-lite (Vertex, Mumbai): model default ≈ 4.3 s per turn, low ≈ 1.8 s, same answers.
 */
export function thinkingConfig(): { thinkingConfig?: { thinkingLevel: ThinkingLevel } } {
  const level = (process.env.AGENT_THINKING?.trim().toLowerCase() || "low") as string;
  const map: Record<string, ThinkingLevel> = { minimal: ThinkingLevel.MINIMAL, low: ThinkingLevel.LOW, medium: ThinkingLevel.MEDIUM, high: ThinkingLevel.HIGH };
  return map[level] ? { thinkingConfig: { thinkingLevel: map[level] } } : {};
}

export const agentModel = () => process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

/** Gemini through Vertex AI when a GCP project is set (paid from the project's credits), else the API key. */
export function agentLlm(model = agentModel(), backupAfterMs?: number): string | Gemini {
  if (!vertexGeminiEnabled()) return model;
  ensureCredentials();
  const backupLocation = geminiBackupLocation();
  if (backupLocation) return new BackupGemini({ model, project: gcpProject()!, location: geminiVertexLocation(), backupLocation, afterMs: backupAfterMs });
  return new Gemini({ model, vertexai: true, project: gcpProject()!, location: geminiVertexLocation() });
}

/**
 * Journeys that never go to the Gemini agent (deterministic rules + templates only).
 * Default "education": scholarship journeys are the ones most likely used directly by students under 18,
 * and the Gemini API terms restrict apps likely to be accessed by minors. Override with AGENT_SKIP_NEEDS
 * (comma-separated needs, or "none").
 */
export function agentSkippedNeeds(): Need[] {
  const v = (process.env.AGENT_SKIP_NEEDS ?? "education").trim();
  return v === "none" || !v ? [] : (v.split(",").map((x) => x.trim()) as Need[]);
}
export const agentSkips = (needs: Need[]) => needs.some((n) => agentSkippedNeeds().includes(n));

/** Open-sector journeys that stay off Gemini: scholarships (education) and child schemes (minor_likely). */
export const topicSkips = (s: Session) =>
  !s.needs.length && !!s.topic && (MINOR_SECTORS.includes(s.topic.sector) || isMinorScheme(s.topic.scheme));

export interface AgentTurn {
  reply: string;
  session: Session;
  understood: boolean;
  sources: { title: string; url: string }[];
  tools: string[];
  model: string;
  ms: number;
  /** Personal spoken summary when this turn finished the questions (rules-engine facts only). */
  summary?: string;
  /** Scheme ids to offer as buttons (from find_schemes). */
  suggest?: string[];
}

const LANG_NAME: Record<Lang, string> = {
  hi: "Hindi in Devanagari script (simple spoken Hindi; English words like 'certificate' are fine) — even if the person typed in Roman letters",
  en: "simple Indian English",
  or: "Odia in Odia script (simple spoken Odia) — even if the person typed in Roman letters",
};

const INSTRUCTION = `You are "Sahayak", the voice helper inside Sahayak Setu, an app that helps people in India find government benefits. Two sectors have a full eligibility check: (1) persons with disabilities and their families (disability certificate/UDID, assistive devices/ADIP, disability pension/IGNDPS, pre/post-matric scholarships) and (2) farmers, tenant farmers and farm labourers (PM-KISAN income support, Odisha CM-KISAN, PMFBY crop insurance, Kisan Credit Card, PM Kisan Maandhan pension). For other welfare sectors — pensions for the old and widows, health cover, ration, housing, workers, bank accounts and insurance, women and children, jobs and skills, small business, gas/electricity/water, legal aid, travel passes, artists and sportspersons, digital services — the app shows official scheme cards and you answer questions about them. Many users cannot read; everything you write is spoken aloud.

Each user message gives you: LANGUAGE, who the help is FOR (if known), the RECENT CONVERSATION, what the person SAID, what the app's PARSER understood, the FACTS known so far, and the NEXT_QUESTION the app needs answered (or DONE). When DONE, it also gives RESULTS: the rules engine's findings that the person sees on the results screen.

How to reply:
- Write ONLY in the given LANGUAGE. At most 2 short, warm sentences. No lists, no markdown, no emojis.
- Do NOT ask the next question yourself and do not ask any other question: the app adds NEXT_QUESTION after your words. Write only a short acknowledgement, or the answer to what they asked.
- Never say you noted or saved something unless a tool result says saved: true. If a tool returns a note (e.g. land said in bigha), tell the person that briefly.
- If NEXT_QUESTION is DONE, the person is on the results screen asking follow-up questions. Answer from RESULTS and search_knowledge, naming the scheme you mean (e.g. "ADIP योजना में…"). Use the RECENT CONVERSATION: "isme", "uske liye", "aur batao", "detail mein" refer to what was just discussed. If they ask for more detail, you may use up to 4 short sentences. Never just say "it is on the screen" — say what it is. You may restate a RESULTS line exactly as written.
- If TOPIC is given, the person is on a scheme screen of that sector (no eligibility check there). Answer from SCHEME CARD and search_knowledge, in at most 3 short sentences, naming the scheme. "Who can get it" lines in the card are official English text: explain them in LANGUAGE without adding conditions. If neither has the answer, say so and point to the office or helpline on the card. Never say the person will get it.
- INTENT (when given) is what a router found the person wants; the app has already acted on it. off_topic: in one kind sentence say you can help with government schemes and benefits — no other answer. switch_help: acknowledge the new topic in a few words. greeting: greet back in a few words. repeat: say nothing new. Never re-ask which help they want if FACTS already has needs.
- Make it feel like a kind, attentive person: notice what they told you (who it is FOR — son, mother, husband; their worry) and reflect it briefly, e.g. "आपके बेटे के लिए…". Never sound like a form.

Rules you must never break:
- Never say or hint whether someone will get help ("mil sakti hai", "milegi", "you can get", "eligible"), and never promise money. Only the check_eligibility tool decides, and the screen shows its result. Just acknowledge what they said.
- Never state a fact, amount, paper, office, phone number or website that is not in a tool result. If they name a scheme you cannot find, say you could not find it in the official information you have — never say it does not exist. If search_knowledge returns nothing useful, say you don't know and suggest the helpline or the office shown on screen.
- "••••" in SAID is a private number (Aadhaar, bank or phone) the app has hidden. Say kindly that such numbers need not be told here, then go on.
- Never ask for Aadhaar number, bank account, phone number or address.
- Stay on government schemes and benefits. For anything else, politely bring the person back.
- "My PM-KISAN money stopped" is common: search_knowledge for eKYC, land seeding and Aadhaar–bank linking, and explain the checks in plain words.

When to use tools:
- The person asked a question (how, where, which papers, fee, who can get it...) -> call search_knowledge, answer in one sentence from the result, then ask NEXT_QUESTION.
- PARSER says "not understood" but the person clearly gave information (age, certificate, %, class, income, BPL card, how they farm, land size with its unit, state, income tax, KCC, what help they need) -> call set_facts with ONLY what they said. Then ask the next question the tool returns.
- NEXT_QUESTION is a read-back that was ALREADY asked in the previous turn and the person now said yes/no in words the parser missed -> call answer_confirmation. Never confirm a number the person just said; it must be read back to them first.
- The person gives a different or corrected value (e.g. the parser caught 40 but they said 42) -> call set_facts with the value they actually meant; it replaces the unconfirmed one.
- Use check_eligibility only if the person asks what they can get.
- FACTS has no needs and the person asks which schemes there are for something (gas, house, old-age pension, ration, loan, insurance...) -> call find_schemes with that sector and name at most 3 of them; the app shows all of them as buttons.
- FACTS has no needs and the person wants to know about ONE scheme by name or description ("ujjwala wala", "ghar banane wali yojana") -> call open_scheme with its id (from find_schemes or SCHEME CARD) and say one short sentence about it. The card opens on screen and is read out, so do not repeat it.
- When NEXT_QUESTION is a normal question (not a read-back), you may call phrase_question once to word it more naturally for this person (e.g. "और आपके बेटे की उम्र कितनी है?"). It must ask exactly the same thing, short, in LANGUAGE, ending with "?". If you don't, the app asks its standard wording.`;

function describeFacts(s: Session): string {
  const parts: string[] = [];
  if (s.needs.length) parts.push(`needs=${s.needs.join(",")}`);
  for (const [k, f] of Object.entries(s.facts) as [FieldId, Fact][]) {
    parts.push(`${k}=${f.display ?? JSON.stringify(f.value)}${f.confirmed ? "" : " (not yet confirmed)"}`);
  }
  if (s.asked.length) parts.push(`unknown=${s.asked.join(",")}`);
  return parts.join("; ") || "none";
}

function nextQuestionText(s: Session): string {
  const st = nextStep(s);
  // On a scheme screen the person asks; the app has no next question to add.
  return st.kind === "done" || st.kind === "topic" ? "DONE" : promptFor(s, st);
}

/** Build per-request tools over a mutable session holder. */
/**
 * @param askedConfirm the read-back the person was actually asked BEFORE this turn (if any).
 *   Only that one may be confirmed — a number the parser caught this turn must be read back first.
 */
/** Scheme cards the agent may list or open: never scholarships or child schemes (kept off the AI model). */
const adultSchemes = () => openSchemes().filter((x) => !x.minor && !MINOR_SECTORS.includes(x.sector));
const findable = () => [...new Set(adultSchemes().map((x) => x.sector))].filter((x) => isOpenSector(x));

type TurnState = {
  /** Scheme ids find_schemes listed: the app shows them as buttons under the reply. */
  suggest?: string[];
  session: Session;
  sources: Hit[];
  changed: boolean;
  used: string[];
  phrased?: { field: FieldId; question: string };
  ruleLines: string[];
  /** Vertex RAG search on the person's own words, started with the turn so it runs while Gemini thinks. */
  prefetch?: Promise<Hit[]>;
};

const SCRIPT: Record<Lang, RegExp> = { hi: /[\u0900-\u097F]/, or: /[\u0B00-\u0B7F]/, en: /^[^\u0900-\u097F\u0B00-\u0B7F]*$/ };
/** Not in the session's script, or one word mixes scripts ("नजदीki"), or a letter from another alphabet ("माف"). */
export const wrongScript = (t: string, lang: Lang) =>
  !SCRIPT[lang].test(t) ||
  /[\u0900-\u097F\u0B00-\u0B7F][a-z]|[a-z][\u0900-\u097F\u0B00-\u0B7F]/i.test(t) ||
  /(?![\p{Script=Latin}\p{Script=Devanagari}\p{Script=Oriya}])\p{L}/u.test(t);

function makeTools(state: TurnState, askedConfirm: FieldId | null) {
  const lang = () => state.session.lang;

  const setFacts = new FunctionTool({
    name: "set_facts",
    description:
      "Record facts the person explicitly said that the parser missed. Only include fields they actually stated. Numbers are read back to the person before use. Returns the next question to ask.",
    parameters: z.object({
      needs: z
        .array(z.enum(["udid", "device", "pension", "education", "farm_income", "crop_insurance", "farm_credit", "farm_pension"]))
        .optional()
        .describe("Kinds of help asked for. pension = disability pension; farm_pension = PM Kisan Maandhan"),
      age: z.number().int().min(0).max(120).optional().describe("Age in years of the person who needs help"),
      certificate: z.enum(["yes", "no", "applied"]).optional().describe("Do they have the disability certificate / UDID card"),
      disabilityPercent: z.number().min(0).max(100).optional().describe("Percentage written on the certificate"),
      studyClass: z.number().int().min(1).max(13).optional().describe("School class 1-12, or 13 for college/ITI"),
      income: z.number().min(0).optional().describe("Household income amount in rupees"),
      incomePeriod: z.enum(["monthly", "annual"]).optional().describe("Whether income is per month or per year"),
      bpl: z.boolean().optional().describe("Household has a BPL card"),
      farmerType: z.enum(["owner", "tenant", "labourer"]).optional().describe("Farms own land, rented/sharecropped land, or is a farm labourer"),
      landAmount: z.number().min(0).optional().describe("Land size as the person said it"),
      landUnit: z.enum(["acre", "hectare", "decimal", "guntha", "cent", "bigha"]).optional().describe("Unit of landAmount"),
      inOdisha: z.boolean().optional().describe("Lives in Odisha"),
      incomeTaxPayer: z.boolean().optional().describe("Someone in the family paid income tax last year"),
      hasKcc: z.boolean().optional().describe("Already has a Kisan Credit Card"),
    }),
    execute: (a) => {
      state.used.push("set_facts");
      let landNote = "";
      const s = structuredClone(state.session);
      const L = s.lang;
      const put = (f: FieldId, fact: Fact) => {
        if (s.facts[f]?.confirmed) return;
        s.facts[f] = fact;
        s.asked = s.asked.filter((x) => x !== f);
        state.changed = true;
      };
      for (const n of a.needs ?? []) if (!s.needs.includes(n as Need)) (s.needs.push(n as Need), (state.changed = true));
      if (a.age !== undefined) put("age", { value: a.age, confirmed: false, source: "voice", display: ageDisplay(a.age, L) });
      if (a.certificate) put("certificate", { value: a.certificate, confirmed: true, source: "voice", display: a.certificate });
      if (a.disabilityPercent !== undefined) put("disabilityPercent", { value: a.disabilityPercent, confirmed: false, source: "voice", display: `${a.disabilityPercent}%` });
      if (a.studyClass !== undefined) put("studyClass", { value: a.studyClass, confirmed: false, source: "voice", display: classDisplay(a.studyClass, L) });
      if (a.income !== undefined) {
        const period = a.incomePeriod ?? (a.income >= 100000 ? "annual" : "monthly");
        const monthly = Math.round(period === "annual" ? a.income / 12 : a.income);
        put("monthlyIncome", { value: monthly, confirmed: false, source: "voice", display: incomeDisplay(a.income, period, L) });
      }
      if (a.bpl !== undefined) put("bpl", { value: a.bpl, confirmed: true, source: "voice", display: String(a.bpl) });
      if (a.farmerType) put("farmerType", { value: a.farmerType, confirmed: true, source: "voice", display: a.farmerType });
      if (a.landAmount !== undefined && a.landUnit) {
        // Same converter as the parser: bigha differs by state, so it is never converted.
        const land = parseLand(`${a.landAmount} ${a.landUnit}`, L);
        if (land && land.hectares !== null) put("landHectares", { value: land.hectares, confirmed: false, source: "voice", display: land.display });
        else landNote = "Land in bigha was NOT saved: a bigha is a different size in different states. Ask them to say it in acres or hectares, or tap a button.";
      }
      for (const k of ["inOdisha", "incomeTaxPayer", "hasKcc"] as const) if (a[k] !== undefined) put(k, { value: a[k]!, confirmed: true, source: "voice", display: String(a[k]) });
      state.session = s;
      return { saved: state.changed, ...(landNote ? { note: landNote } : {}), facts_now: describeFacts(s), next_question: nextQuestionText(s) };
    },
  });

  const answerConfirmation = new FunctionTool({
    name: "answer_confirmation",
    description: "The person answered the read-back question with yes (correct) or no (wrong). Returns the next question.",
    parameters: z.object({ yes: z.boolean() }),
    execute: ({ yes }) => {
      state.used.push("answer_confirmation");
      const st = nextStep(state.session);
      if (st.kind !== "confirm" || st.field !== askedConfirm) {
        return { ok: false, note: "The person has not been asked this read-back yet. Do not confirm for them — ask NEXT_QUESTION.", next_question: nextQuestionText(state.session) };
      }
      const r = applyInput(state.session, { type: "confirm", yes });
      if (r.understood) {
        state.session = r.session;
        state.changed = true;
      }
      return { ok: r.understood, next_question: nextQuestionText(state.session) };
    },
  });

  const search = new FunctionTool({
    name: "search_knowledge",
    description:
      "Search the official scheme information (benefits, conditions, papers needed, where to apply, fees, helplines). Use for any question the person asks. Returns short passages with sources; answer only from them.",
    parameters: z.object({
      query: z.string().describe("The question in the person's own words or keywords"),
      scheme: z.string().optional().describe("Scheme id if the question is about one scheme (e.g. udid, pm_kisan, or the scheme= id in SCHEME CARD)"),
    }),
    execute: async ({ query, scheme }) => {
      state.used.push("search_knowledge");
      // Search the sector the question names ("ration card kaise banega" on the results screen of a
      // disability check), else the sector this conversation is about; before either is known, the one
      // or two sectors the built-in search finds most likely.
      const domain = searchDomain(state.session, query);
      const region = state.session.region;
      // Built-in search (hand-written answers per scheme + official passages) is always used; with
      // Vertex AI RAG Engine set up, its passages from the full official documents are mixed in.
      // Any Vertex failure or timeout just leaves the built-in results.
      const local = searchKnowledge(query, { lang: lang(), scheme, k: 3, domain, region });
      let hits: Hit[] = local;
      if (vertexRagEnabled()) {
        // Usually already finished: it was started on the person's words when the turn began.
        const remote = await (state.prefetch ?? searchVertexRag(query, { domain, domains: domain ? undefined : guessDomains(query, lang()), k: 3, region })).catch((e) => {
          console.error(`[rag] vertex failed, using built-in search: ${e instanceof Error ? e.message.slice(0, 160) : e}`);
          return [] as Hit[];
        });
        if (remote.length) {
          state.used.push("rag:vertex");
          hits = mergeHits(local, remote, 4);
        }
      }
      for (const h of hits) if (!state.sources.some((x) => x.id === h.id)) state.sources.push(h);
      const gap = stateGap(state.session, query, hits);
      if (gap) return { results: hits.map((h) => ({ text: h.text, source: h.source_url })), note: "None of these pages is from the state they asked about. Say you do not have that state's official information. Do not name papers, offices or amounts for it." };
      return hits.length ? { results: hits.map((h) => ({ text: h.text, source: h.source_url })) } : { results: [], note: "nothing found" };
    },
  });

  const eligibility = new FunctionTool({
    name: "check_eligibility",
    description: "Run the official rules engine on the confirmed facts. The only allowed source for what the person can get.",
    parameters: z.object({}),
    execute: () => {
      state.used.push("check_eligibility");
      const s = state.session;
      if (!s.needs.length) return { results: [], note: "need not known yet" };
      const results = evaluateAll(s.needs, s.facts).map((r) => ({ scheme: r.scheme.id, outcome: r.outcome, say: headline(r, s.lang).full }));
      state.ruleLines.push(...results.map((r) => r.say));
      return { results };
    },
  });

  const phrase = new FunctionTool({
    name: "phrase_question",
    description:
      "Optional: give a warmer, more personal wording of NEXT_QUESTION for this person. Must ask exactly the same thing (same field). Not for read-backs.",
    parameters: z.object({
      field: z.string().describe("The field id shown in NEXT_QUESTION (field=...)"),
      question: z.string().describe("The question, in the person's language, ending with ?"),
    }),
    execute: ({ field, question }) => {
      state.used.push("phrase_question");
      const st = nextStep(state.session);
      const q = question.replace(/\s+/g, " ").trim();
      if (st.kind !== "ask") return { ok: false, note: "No normal question is pending (read-backs use the exact app wording)." };
      if (st.field !== field) return { ok: false, note: `NEXT_QUESTION is about field=${st.field}, not ${field}.` };
      // One question only: no extra sentence before it (that belongs in your reply, not in the question).
      if (!/[?？]$/.test(q) || q.length > 140 || !SCRIPT[state.session.lang].test(q) || /[।.!]/.test(q.replace(/[?？]$/, "")))
        return { ok: false, note: "Keep it ONE short question in the person's language, ending with ? — no other sentence." };
      state.phrased = { field: st.field, question: q };
      return { ok: true };
    },
  });

  const findSchemes = new FunctionTool({
    name: "find_schemes",
    description:
      "List the official scheme cards of one welfare sector for the person's state (central schemes plus their state's). Use when they ask which schemes exist for something (gas, house, pension, ration, loan...). Name at most 3 in your reply; the app shows the list as buttons.",
    parameters: z.object({
      sector: z.string().describe(`One of: ${findable().join(", ")}`),
    }),
    execute: ({ sector }) => {
      state.used.push("find_schemes");
      if (!findable().includes(sector)) return { schemes: [], note: `Unknown sector. Use one of: ${findable().join(", ")}` };
      // Until they tell us their state, the app's starting guess must not put one state's schemes forward.
      const region = stateKnown(state.session) ? state.session.region : undefined;
      const list = adultSchemes().filter((x) => x.sector === sector && (x.state === "IN" || (region && region !== "IN" && x.state === region)));
      state.suggest = list.slice(0, 6).map((x) => x.id);
      return { schemes: list.slice(0, 8).map((x) => ({ id: x.id, name: x.name[lang()] || x.name.en, benefit: x.benefit ? x.benefit[lang()] || x.benefit.en : undefined })) };
    },
  });

  const openSchemeCard = new FunctionTool({
    name: "open_scheme",
    description:
      "Open one scheme's card on the person's screen (they see its papers, office and helpline, and it is read aloud). Use when they ask to see or know about one scheme, by id from find_schemes or SCHEME CARD. Not during an eligibility check (FACTS has needs).",
    parameters: z.object({ scheme: z.string().describe("Scheme id, e.g. from find_schemes") }),
    execute: ({ scheme }) => {
      state.used.push("open_scheme");
      if (state.session.needs.length) return { ok: false, note: "An eligibility check is running; answer instead of opening a card." };
      const card = adultSchemes().find((x) => x.id === scheme);
      if (!card) return { ok: false, note: "No such scheme id. Call find_schemes first." };
      state.session = { ...state.session, topic: { sector: card.sector, scheme: card.id }, region: state.session.region ?? defaultRegion(state.session) };
      state.changed = true;
      return { ok: true, opened: card.name[lang()] || card.name.en, card: cardLines(card, lang(), state.session.region) };
    },
  });

  return [setFacts, answerConfirmation, search, eligibility, phrase, findSchemes, openSchemeCard];
}

/**
 * They asked about a state by name ("Delhi ka bus pass"), no scheme card is open, and nothing found is from
 * that state. National pages on a nearby subject must then not pass as that state's rules.
 */
export function stateGap(s: Session, text: string, hits: Pick<Hit, "state">[]): boolean {
  const named = statesNamed(text);
  return named.length > 0 && !s.topic?.scheme && !s.needs.length && !hits.some((h) => h.state && named.includes(h.state));
}

/** The sector a search should use: named in the question, else the conversation's, else undefined. */
export function searchDomain(s: Session, query: string): string | undefined {
  return detectOpenSector(query) ?? s.topic?.sector ?? sectorOf(s.needs);
}

/** Best of each search in turn (built-in first: its hand-written answers are the most direct), no repeats. */
export function mergeHits(local: Hit[], remote: Hit[], k: number): Hit[] {
  const out: Hit[] = [];
  const key = (h: Hit) => h.text.replace(/\s+/g, " ").slice(0, 80);
  const seen = new Set<string>();
  for (let i = 0; out.length < k && (i < local.length || i < remote.length); i++)
    for (const h of [local[i], remote[i]]) if (h && out.length < k && !seen.has(key(h))) (seen.add(key(h)), out.push(h));
  return out;
}

/** The one scheme an answer is about: named in the reply, and one of the pages it was read from is that scheme's. */
export function answeredScheme(said: string, hits: Pick<Hit, "scheme" | "domain">[]): { id: string; sector: string } | undefined {
  const id = detectOpenScheme(said, adultSchemes());
  const card = id ? adultSchemes().find((x) => x.id === id) : undefined;
  return card && hits.some((h) => h.scheme === card.id || h.domain === card.sector) ? { id: card.id, sector: card.sector } : undefined;
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("agent_timeout")), ms);
    p.then((v) => (clearTimeout(t), resolve(v)), (e) => (clearTimeout(t), reject(e)));
  });
}

export async function runAgentTurn(input: { session: Session; text: string; history?: { role: "user" | "assistant"; text: string }[] }): Promise<AgentTurn> {
  const t0 = Date.now();
  ensureCorpus();
  // 1) Deterministic first — same parser and state machine as the keyless app.
  const before = nextStep(input.session);
  const askedConfirm = before.kind === "confirm" ? before.field : null;
  const det = applyInput(input.session, { type: "text", text: input.text });
  // "mudra loan ke kagaz": a scheme named in full beats the farm loan its words also sound like.
  if (!input.session.needs.length && det.session.needs.length) {
    const named = schemeJump({ needs: [], topic: input.session.topic, region: det.session.region }, input.text, adultSchemes());
    if (named && !agentSkips(det.session.needs) && needsOnTopic(input.text, det.session.needs).length === 0) {
      det.session.needs = [];
      det.session.topic = named;
    }
  }
  // A scheme named outside an eligibility check ("ujjwala ka connection"): open its card, in whichever
  // sector it is. Scholarship and child schemes never open here (they stay off the AI model).
  const jump = schemeJump(det.session, input.text, adultSchemes());
  if (jump) {
    det.session.topic = jump;
    det.session.region ??= defaultRegion(det.session);
  }
  // Papers, amounts and "which state?" need no AI: the same plan the phone makes, from the card's official lines.
  const plan = det.session.needs.length ? undefined : planTurn(input.session, input.text, openSchemes());
  // (Maternity and child cards included: nothing here reaches the AI model.)
  if (plan?.reply)
    return { reply: plan.reply, session: plan.session, understood: true, sources: plan.sources, tools: [`card:${plan.kind}`], model: "none", ms: Date.now() - t0 };
  const state: TurnState = { session: det.session, sources: [], changed: false, used: [], ruleLines: [] };
  if (vertexRagEnabled() && input.text.trim().length > 8) {
    const domain = searchDomain(det.session, input.text);
    const region = det.session.region;
    state.prefetch = searchVertexRag(input.text, { domain, domains: domain ? undefined : guessDomains(input.text, det.session.lang), k: 3, region });
    state.prefetch.catch(() => {}); // unused when no search happens; errors are handled where it is awaited
  }
  // 2) Intent router: only when the word parser did not settle the turn (keeps clear turns fast).
  let routed: Routed | null = null;
  if (process.env.AGENT_ROUTER !== "0" && (!det.understood || (before.kind === "need" && !det.session.needs.length && !det.session.sector && !det.session.topic))) {
    // Dropped after 1.5 s anyway, so no backup for it unless the first region is known to be slow or fails.
    routed = await routeIntent(state.session, input.text, agentLlm(undefined, Infinity), { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } });
    if (routed) {
      // On a scheme screen "pension dila do" stays with that screen, whatever the router guessed.
      if (state.session.topic && routed.intent === "choose_help" && routed.needs.length) {
        routed.needs = needsOnTopic(input.text, routed.needs);
        if (!routed.needs.length) routed.intent = "question";
      }
      if (applyRouted(state.session, routed)) state.changed = true;
      state.used.push(`intent:${routed.intent}`);
    }
  }
  const wasDone = nextStep(input.session).kind === "done";
  const lang = state.session.lang;
  const model = agentModel();

  const agent = new LlmAgent({
    name: "sahayak",
    model: agentLlm(model),
    instruction: INSTRUCTION,
    tools: makeTools(state, askedConfirm),
    generateContentConfig: { temperature: 0.3, maxOutputTokens: 400, ...thinkingConfig() },
  });
  const runner = new InMemoryRunner({ agent, appName: "sahayak_setu" });

  const history = (input.history ?? []).slice(-10).map((h) => `${h.role === "user" ? "Person" : "Sahayak"}: ${h.text}`).join("\n");
  // On the results screen the agent sees exactly what the screen shows (rules-engine output), so it can explain it.
  const resultLines = nextStep(state.session).kind === "done" && state.session.needs.length ? evaluateAll(state.session.needs, state.session.facts).map((r) => `- ${r.scheme.id}: ${headline(r, lang).full}`) : [];
  state.ruleLines.push(...resultLines);
  // On a scheme screen the agent sees the card the person sees (official fields only).
  const topic = nextStep(state.session).kind === "topic" ? state.session.topic : undefined;
  const card = topic?.scheme ? openScheme(topic.scheme) : undefined;
  const cardText = card ? cardLines(card, lang, state.session.region) : [];
  state.ruleLines.push(...cardText);
  const message = [
    `LANGUAGE: ${LANG_NAME[lang]}`,
    state.session.about ? `FOR: ${relationForPrompt(state.session.about)}` : "",
    history ? `RECENT CONVERSATION:\n${history}` : "",
    `SAID: ${JSON.stringify(input.text)}`,
    routed ? `INTENT: ${routed.intent}${routed.needs.length ? ` (help: ${routed.needs.join(",")})` : ""}` : "",
    `PARSER: ${det.understood ? "understood" : "not understood"}`,
    `FACTS: ${describeFacts(state.session)}`,
    `NEXT_QUESTION${nextStep(state.session).kind === "ask" ? ` (field=${(nextStep(state.session) as { field: string }).field})` : ""}: ${nextQuestionText(state.session)}`,
    resultLines.length ? `RESULTS:\n${resultLines.join("\n")}` : "",
    topic ? `TOPIC: ${openSectorName(topic.sector, "en")}${state.session.region ? ` (person's state: ${state.session.region})` : ""}` : "",
    cardText.length ? `SCHEME CARD:\n${cardText.join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const run = async (msg = message) => {
    let text = "";
    for await (const ev of runner.runEphemeral({ userId: "anon", newMessage: { role: "user", parts: [{ text: msg }] } })) {
      if (process.env.AGENT_DEBUG === "1") {
        const kinds = (ev.content?.parts ?? []).map((p) => (p.functionCall ? `call:${p.functionCall.name}` : p.functionResponse ? "resp" : p.thought ? "thought" : p.text ? "text" : "?"));
        console.info(`[agent:debug] +${Date.now() - t0}ms ${ev.author} ${kinds.join(",")} ${ev.errorMessage ?? ""}`);
      }
      if (ev.errorMessage) throw new Error(`model_error: ${ev.errorMessage.slice(0, 160)}`);
      if (isFinalResponse(ev)) {
        const t = (ev.content?.parts ?? [])
          .filter((p) => !p.thought)
          .map((p) => p.text ?? "")
          .join("")
          .trim();
        if (t) text = t;
      }
    }
    return text;
  };

  let said = await withTimeout(run(), Number(process.env.AGENT_TIMEOUT_MS) || 9000);
  // Wrong script (e.g. Roman Hindi for a Hindi session) → one retry with an explicit reminder.
  // …also when one word mixes scripts ("नजदीki"), which speech cannot read.
  const badScript = (t: string) => wrongScript(t, lang);
  if (lang !== "en" && said && badScript(said)) {
    const script = lang === "hi" ? "Devanagari (Hindi)" : "Odia";
    const retry = await withTimeout(
      run(`Rewrite this exact answer in ${script} script. Keep the meaning and every number; do not add anything, do not call tools unless needed, no question at the end:\n\n${said}`),
      6000,
    ).catch(() => "");
    // Never show or speak a reply in the wrong script: fall back to the honest pre-recorded line.
    if (retry && !badScript(retry)) said = retry;
    else {
      said = UNSURE[lang];
      state.used.push("script:unsure");
    }
  }
  said = said.replace(/[*_#`]/g, "").replace(/\s+/g, " ").trim();
  // It sometimes copies the app's next question into its answer; the app adds that itself, once, when it fits.
  const copied = nextQuestionText(state.session);
  if (copied !== "DONE") said = said.split(copied).join(" ").replace(/\s+/g, " ").trim();
  // The model never asks questions: drop any trailing question it wrote anyway…
  for (let i = 0; i < 3 && /\?\s*$/.test(said); i++) said = said.replace(/[^।.!?]*\?\s*$/, "").trim();

  // Claim check: numbers and time periods must come from the person, the facts, the rules engine or the
  // retrieved official passages. One retry with the offending claims named; then an honest "I don't know".
  const backing = () => [input.text, ...(input.history ?? []).map((h) => h.text), describeFacts(state.session), nextQuestionText(state.session), ...state.ruleLines, ...state.sources.map((h) => h.text)];
  // Papers need an official source: a question ("Aadhaar lagega kya?") does not back its own answer.
  const paperBacking = () => [
    ...[input.text, ...(input.history ?? []).filter((h) => h.role === "user").map((h) => h.text)].filter((t) => !looksLikeQuestion(t)),
    describeFacts(state.session),
    nextQuestionText(state.session),
    ...state.ruleLines,
    ...(stateGap(state.session, input.text, state.sources) ? [] : state.sources.map((h) => h.text)),
  ];
  let claims = checkClaims(said, backing());
  let papers = unsupportedPapers(said, paperBacking());
  if (!isClean(claims) || papers.length) {
    const what = [...papers.map((p) => p.replace("_", " ")), ...claims.numbers.map(String), ...claims.durations.map((d) => `a time period in ${d}s`)].join(", ");
    const retry = await withTimeout(
      run(`${message}\n\nIMPORTANT: your previous answer mentioned ${what}, which is NOT in the tool results. Answer again using ONLY numbers, time periods and papers that appear in the results. If the results don't say, say you don't have the exact information and suggest the office or helpline on the screen.`),
      6000,
    ).catch(() => "");
    const cleaned = retry.replace(/[*_#`]/g, "").replace(/\s+/g, " ").trim().replace(/[^।.!?]*\?\s*$/, "").trim();
    claims = checkClaims(cleaned, backing());
    papers = unsupportedPapers(cleaned, paperBacking());
    said = cleaned && isClean(claims) && !papers.length && (lang === "en" || !badScript(cleaned)) ? cleaned : UNSURE[lang];
    state.used.push(said === UNSURE[lang] ? "claims:unsure" : "claims:retried");
  }
  // …and the app appends its own next question (exact read-back included), so nothing can be skipped or invented.
  // Natural wording only if it still targets the field the app needs next.
  const st = nextStep(state.session);
  // They asked about one scheme and got the answer: open that scheme's card, instead of asking "what do you need?".
  const answered = st.kind === "need" && state.sources.length > 0;
  if (answered && said !== UNSURE[lang]) {
    const about = answeredScheme(said, state.sources);
    if (about) {
      state.session = { ...state.session, topic: { sector: about.sector, scheme: about.id }, sector: undefined, region: state.session.region ?? defaultRegion(state.session) };
      state.changed = true;
      state.used.push("card:answered");
    }
  }
  const next = answered ? "DONE" : st.kind === "ask" && state.phrased?.field === st.field ? state.phrased.question : nextQuestionText(state.session);
  // The model sometimes opens a card and says nothing: name the card's benefit, or say honestly we don't know.
  if (!said && next === "DONE") {
    const open = state.session.topic?.scheme ? openScheme(state.session.topic.scheme) : undefined;
    const benefit = open?.benefit?.[lang] || open?.benefit?.en;
    said = open ? `${open.name[lang] || open.name.en}${benefit ? `: ${benefit}` : ""}` : UNSURE[lang];
    state.used.push("reply:card");
  }
  // Reading a fact back in Odia: our own sentence only. The model's Odia lead-in to it came out garbled at times.
  const readBack = lang === "or" && st.kind === "confirm";
  const reply = next === "DONE" ? said : readBack ? next : `${said} ${next}`.trim();
  // Finished the questions this turn → a personal spoken summary (falls back to the template on any doubt).
  const summary = st.kind === "done" && !wasDone ? await summarizeForSpeech(state.session, [...(input.history ?? []).filter((h) => h.role === "user").map((h) => h.text), input.text]).catch(() => undefined) : undefined;

  return {
    reply,
    session: state.session,
    understood: det.understood || state.changed || state.sources.length > 0,
    sources: [
      ...new Map([...(card ? [[card.source_url, { title: card.id, url: card.source_url }] as const] : []), ...state.sources.map((h) => [h.source_url, { title: h.id, url: h.source_url }] as const)]).values(),
    ].slice(0, 2),
    tools: state.used,
    model,
    ms: Date.now() - t0,
    summary,
    // Buttons only when no card was opened this turn (the card itself is then on screen).
    suggest: state.session.topic?.scheme && state.session.topic.scheme !== input.session.topic?.scheme ? undefined : state.suggest,
  };
}

// ---------------------------------------------------------------- personal spoken summary

const SUMMARY_INSTRUCTION = `You turn an eligibility result into what a kind helper would SAY aloud to a person who cannot read. Use ONLY the facts given. 2 or 3 short sentences, in the given language, no lists, no markdown.
- Start with the single most useful next step (where to go / what to get first).
- Mention at most two schemes, using the given outcome words honestly ("likely eligible", "after the certificate", "confirm with the office", "not right now"). Never promise money or approval.
- Only use amounts, places and numbers that appear in the input.
- Warm and personal (e.g. "आपके बेटे के लिए…") if the input says who it is for; otherwise neutral.
- End by saying the papers list is on the screen and they can ask anything.`;

function numbersIn(t: string): string[] {
  return (t.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[,.]+$/, "").replace(/,/g, ""));
}

/** Rules-engine results → 2–3 spoken sentences. Returns undefined (use the template) if anything looks off. */
export async function summarizeForSpeech(session: Session, conversation: string[] = []): Promise<string | undefined> {
  const L = session.lang;
  const sum = summarizeTemplate(session);
  const facts = {
    language: LANG_NAME[L],
    who: describeFacts(session),
    // What the person said, so the summary can say "for your mother" etc. (not a source of facts).
    person_said: conversation.slice(-4),
    next_step: sum.nextStep,
    results: sum.results.map((r) => ({ scheme: loc(r.scheme, "name", L), outcome: OUTCOME_STYLE[r.outcome][L === "or" ? "or" : L === "hi" ? "hi" : "en"], detail: headline(r, L).full })),
    papers: sum.documents.map((d) => (L === "hi" ? d.info.hi : L === "or" ? d.info.or ?? d.info.en : d.info.en)),
  };
  const agent = new LlmAgent({ name: "sahayak_summary", model: agentLlm(), instruction: SUMMARY_INSTRUCTION, generateContentConfig: { temperature: 0.4, maxOutputTokens: 300, ...thinkingConfig() } });
  const runner = new InMemoryRunner({ agent, appName: "sahayak_setu_summary" });
  let text = "";
  const run = async () => {
    for await (const ev of runner.runEphemeral({ userId: "anon", newMessage: { role: "user", parts: [{ text: JSON.stringify(facts) }] } })) {
      if (ev.errorMessage) throw new Error(ev.errorMessage);
      if (isFinalResponse(ev)) text = (ev.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? "").join("").trim();
    }
    return text;
  };
  const out = (await withTimeout(run(), 7000)).replace(/[*_#`]/g, "").replace(/\s+/g, " ").trim();
  // Guards: right script, sane length, and no number that isn't in the rules-engine output.
  const source = JSON.stringify(facts);
  if (!out || out.length > 520 || out.length < 60 || !SCRIPT[L].test(out)) return undefined;
  // Must read like speech, not leaked field names / JSON ("nextstep: …", "{", "outcome").
  if (/[{}[]_]|(next_?step|outcome|scheme|results?|papers|who)s*:/i.test(out)) return undefined;
  if ((out.match(/[।.!?]/g) ?? []).length < 2) return undefined;
  const allowed = new Set(numbersIn(source));
  if (numbersIn(out).some((n) => !allowed.has(n))) return undefined;
  return out;
}

/**
 * Warm-up, called when the app opens and when the mic is pressed: by the time the person finishes
 * speaking, this server instance has loaded the knowledge index and holds a Google access token.
 */
export async function warmAgent(): Promise<{ ms: number }> {
  const t = Date.now();
  ensureCorpus();
  if (vertexGeminiEnabled() || vertexRagEnabled()) await accessToken().catch(() => undefined);
  return { ms: Date.now() - t };
}
