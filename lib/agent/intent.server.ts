import "server-only";
/**
 * Intent router: a small, fast agent that runs BEFORE the main Sahayak agent, only when the app's own
 * word parser did not settle the turn. It decides what the person wants — which help (or a switch to
 * other help), a question, a correction, off-topic — so the main agent never has to guess, and code
 * (not the model) applies the result to the session.
 */
import { type Gemini, InMemoryRunner, LlmAgent, isFinalResponse } from "@google/adk";
import { z } from "zod";
import type { Session } from "../core/session";
import { nextStep } from "../core/session";
import type { Need } from "../core/types";
import type { Sector } from "../core/sectors";
import { MINOR_SECTORS, OPEN_SECTOR_IDS } from "../core/open";

/** Open sectors the router may choose (scholarships left out: student journeys stay off Gemini). */
const ROUTABLE_TOPICS = OPEN_SECTOR_IDS.filter((x) => !MINOR_SECTORS.includes(x));

/** Needs the router may choose. Education (scholarships) is left out on purpose: student journeys stay off Gemini. */
const ROUTABLE: Need[] = ["udid", "device", "pension", "farm_income", "crop_insurance", "farm_credit", "farm_pension"];

export const INTENTS = ["give_info", "choose_help", "switch_help", "question", "yes_no", "repeat", "restart", "off_topic", "greeting", "unclear"] as const;
export type Intent = (typeof INTENTS)[number];

export interface Routed {
  intent: Intent;
  /** Specific help named (choose_help / switch_help). */
  needs: Need[];
  /** A sector named without a specific help ("kisan yojana"). */
  sector?: Sector;
  /** An open sector (ration, health, housing…) the person wants help with. */
  topic?: string;
  ms: number;
}

const Schema = z.object({
  intent: z.enum(INTENTS).catch("unclear"),
  needs: z.array(z.string()).catch([]),
  sector: z.enum(["disability", "agriculture"]).nullable().optional().catch(null),
  topic: z.string().nullable().optional().catch(null),
});

const INSTRUCTION = `You route one spoken turn in a voice app for Indian government benefits. Speech may be Hindi, Hinglish, English or Odia, often with recognition mistakes. Reply with ONE JSON object only:
{"intent": <one of ${INTENTS.join(", ")}>, "needs": [<help ids>], "sector": "disability" | "agriculture" | null, "topic": <other-help id> | null}

Help ids:
- udid: disability certificate / UDID card
- device: wheelchair, tricycle, hearing aid, crutches, artificial limb or other assistive device
- pension: disability pension or monthly allowance for a disabled person
- farm_income: PM-KISAN / CM-KISAN / KALIA instalment, yearly money for farmers, "kisan ka paisa", money stopped
- crop_insurance: crop insurance, crop loss from rain, drought, flood, pests
- farm_credit: farm loan, Kisan Credit Card, kheti ke liye karz
- farm_pension: pension for farmers in old age (PM Kisan Maandhan)

Other-help ids ("topic", only when none of the help ids above fits): ${ROUTABLE_TOPICS.join(", ")}
(social_welfare = old-age/widow pensions and welfare; food_security = ration; utility_sanitation = gas, electricity, water, toilet; public_safety_justice = legal aid.)

Intents:
- choose_help: they say what help they want (fill "needs"; if they only name farming/farmers or disability in general, leave needs empty and set "sector"; for any other kind of government help set "topic")
- switch_help: they want to stop the current topic and talk about other help instead ("chhodo, kisan ke baare mein batao")
- give_info: they answer the CURRENT question (age, income, land, certificate, how they farm…)
- question: they ask something (how, where, which papers, fee, how long…)
- yes_no: yes/no to a read-back
- repeat: they want it said again or slower
- restart: start over
- greeting: only hello/namaste
- off_topic: unrelated to government schemes or benefits (cricket, film, jokes)
- unclear: you cannot tell
Never invent needs the person did not say or clearly mean.`;

let runner: InMemoryRunner | null = null;
let runnerKey = "";

export async function routeIntent(
  session: Session,
  text: string,
  llm: string | Gemini,
  extraConfig: Record<string, unknown>,
  timeoutMs = Number(process.env.AGENT_ROUTER_TIMEOUT_MS) || 1500,
): Promise<Routed | null> {
  const t0 = Date.now();
  const key = `${typeof llm === "string" ? llm : `vertex:${llm.model}`}|${JSON.stringify(extraConfig)}`;
  if (!runner || runnerKey !== key) {
    const agent = new LlmAgent({
      name: "intent_router",
      model: llm,
      instruction: INSTRUCTION,
      generateContentConfig: { temperature: 0, maxOutputTokens: 120, ...extraConfig },
    });
    runner = new InMemoryRunner({ agent, appName: "sahayak_router" });
    runnerKey = key;
  }
  const step = nextStep(session);
  const msg = [
    `CURRENT_HELP: ${session.needs.join(",") || "none yet"}`,
    `CURRENT_STEP: ${step.kind === "ask" ? `asking ${step.field}` : step.kind === "confirm" ? `read-back of ${step.field}` : step.kind}`,
    `SAID: ${JSON.stringify(text.slice(0, 300))}`,
  ].join("\n");
  const run = async () => {
    let out = "";
    for await (const ev of runner!.runEphemeral({ userId: "anon", newMessage: { role: "user", parts: [{ text: msg }] } })) {
      if (ev.errorMessage) throw new Error(ev.errorMessage);
      if (isFinalResponse(ev)) out = (ev.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? "").join("");
    }
    return out;
  };
  try {
    const raw = await Promise.race([run(), new Promise<string>((_, rej) => setTimeout(() => rej(new Error("router_timeout")), timeoutMs))]);
    const json = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
    const parsed = Schema.parse(JSON.parse(json));
    const needs = parsed.needs.filter((n): n is Need => (ROUTABLE as string[]).includes(n));
    const topic = parsed.topic && ROUTABLE_TOPICS.includes(parsed.topic) ? parsed.topic : undefined;
    return { intent: parsed.intent, needs, sector: parsed.sector ?? undefined, topic, ms: Date.now() - t0 };
  } catch (e) {
    if (process.env.AGENT_DEBUG === "1") console.info(`[router] failed: ${e instanceof Error ? e.message : e}`);
    return null; // routing is an aid: on any failure the main agent works as before
  }
}

/** Apply a routed intent to the session (code decides, not the model). Returns true if the session changed. */
export function applyRouted(s: Session, r: Routed): boolean {
  if ((r.intent === "choose_help" || r.intent === "switch_help") && !r.needs.length && r.topic && (!s.needs.length || r.intent === "switch_help")) {
    const changed = s.topic?.sector !== r.topic || s.needs.length > 0;
    s.needs = [];
    s.sector = undefined;
    if (s.topic?.sector !== r.topic) s.topic = { sector: r.topic };
    return changed;
  }
  if ((r.intent === "choose_help" || r.intent === "switch_help") && r.needs.length) {
    const before = s.needs.join(",");
    s.needs = r.intent === "switch_help" ? [...r.needs] : [...new Set([...s.needs, ...r.needs])];
    s.sector = undefined;
    s.topic = undefined;
    return s.needs.join(",") !== before;
  }
  if ((r.intent === "choose_help" || r.intent === "switch_help") && r.sector && (!s.needs.length || r.intent === "switch_help")) {
    const changed = s.sector !== r.sector || s.needs.length > 0;
    if (r.intent === "switch_help") s.needs = [];
    s.sector = r.sector;
    return changed;
  }
  return false;
}
