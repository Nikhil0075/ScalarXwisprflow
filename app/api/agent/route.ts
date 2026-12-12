import { agentKey, agentSkips, runAgentTurn, summarizeForSpeech, topicSkips, warmAgent } from "@/lib/agent/agent.server";
import { applyInput, nextStep, promptFor } from "@/lib/core/session";
import type { Session } from "@/lib/core/session";
import { detectLang } from "@/lib/core/normalize";

import { isOpenSector, REGIONS, schemeJump } from "@/lib/core/open";
import { detectUrgent, URGENT_HELP } from "@/lib/safety/urgent";
import { udidPapers } from "@/lib/core/udid-papers";
import { fakePaperWarning, toutWarning } from "@/lib/safety/fake-papers";
import { hidePrivateNumbers } from "@/lib/safety/private-numbers";
import { isMinorScheme, openScheme, openSchemes } from "@/lib/knowledge/open-catalog.server";

export const runtime = "nodejs";
export const maxDuration = 30;

const LANGS = new Set(["hi", "en", "or"]);

/** Minimal shape check — the session is the phone's own state, sent back each turn. */
function validSession(s: unknown): s is Session {
  if (!s || typeof s !== "object") return false;
  const x = s as Record<string, unknown>;
  if (!(LANGS.has(String(x.lang)) && Array.isArray(x.needs) && Array.isArray(x.asked) && typeof x.facts === "object" && x.facts !== null)) return false;
  // Scheme screen and state come from the browser: keep only known values.
  if (x.topic !== undefined) {
    const t = x.topic as { sector?: unknown; scheme?: unknown } | null;
    if (!t || typeof t !== "object" || !isOpenSector(String(t.sector))) delete x.topic;
    else if (t.scheme !== undefined && !(typeof t.scheme === "string" && openScheme(t.scheme))) x.topic = { sector: t.sector };
  }
  if (x.region !== undefined && !REGIONS.some((r) => r.id === x.region)) delete x.region;
  return true;
}

/** Warm-up ping (no input, nothing returned but timing). */
export async function GET() {
  if (!agentKey()) return Response.json({ warm: false }, { status: 503 });
  return Response.json({ warm: true, ...(await warmAgent()) }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * One conversation turn through the ADK agent. Stateless: nothing is stored or logged
 * except timing and tool names (never the words the person said).
 */
export async function POST(req: Request) {
  if (!agentKey()) return Response.json({ error: "agent_unavailable" }, { status: 503 });

  const raw = await req.text();
  if (raw.length > 16_000) return Response.json({ error: "too_large" }, { status: 413 });
  let body: { session?: unknown; text?: unknown; history?: unknown; mode?: unknown; said?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  // Personal spoken summary for a finished conversation (e.g. one answered only by taps).
  if (body.mode === "summary") {
    if (!validSession(body.session) || nextStep(body.session).kind !== "done") return Response.json({ error: "bad_request" }, { status: 400 });
    if (agentSkips(body.session.needs)) return Response.json({ error: "agent_skipped" }, { status: 409 });
    const said = Array.isArray(body.said) ? body.said.filter((x): x is string => typeof x === "string").map((x) => x.slice(0, 300)).slice(-4) : [];
    const summary = await summarizeForSpeech(body.session, said).catch(() => undefined);
    return summary ? Response.json({ summary }) : Response.json({ error: "no_summary" }, { status: 502 });
  }
  const text = typeof body.text === "string" ? hidePrivateNumbers(body.text.trim()).slice(0, 500) : "";
  if (!text || !validSession(body.session)) return Response.json({ error: "bad_request" }, { status: 400 });
  // Someone in danger: official helplines at once, no AI model and no question.
  const urgent = detectUrgent(text);
  if (urgent) {
    const urgentLang = body.session.autoLang ? detectLang(text) : body.session.lang;
    return Response.json({ reply: URGENT_HELP[urgent].say[urgentLang], session: { ...body.session, lang: urgentLang }, understood: true, sources: [], tools: [`urgent:${urgent}`], model: "none", ms: 0 });
  }
  const replyLang = body.session.autoLang ? detectLang(text) : body.session.lang;
  const fake = fakePaperWarning(text, replyLang) ?? toutWarning(text, replyLang);
  if (fake) return Response.json({ reply: fake.reply, session: { ...body.session, lang: replyLang }, understood: true, sources: fake.sources, tools: ["warn:fake_paper"], model: "none", ms: 0 });
  const udid = udidPapers(text, replyLang);
  if (udid) {
    const session = { ...body.session, lang: replyLang };
    const at = nextStep(session);
    const again = at.kind === "ask" || at.kind === "confirm" ? ` ${promptFor(session, at)}` : "";
    return Response.json({ reply: udid.reply + again, session, understood: true, sources: udid.sources, tools: ["card:udid_papers"], model: "none", ms: 0 });
  }
  // Student (scholarship) journeys stay on the deterministic path — see agentSkippedNeeds().
  // …and so do scholarship and child-scheme screens of the open sectors.
  const after = applyInput(body.session, { type: "text", text }).session;
  const named = schemeJump(after, text, openSchemes());
  if (isMinorScheme(named?.scheme) || agentSkips(after.needs) || topicSkips(after) || topicSkips(body.session)) return Response.json({ error: "agent_skipped" }, { status: 409 });
  const history = Array.isArray(body.history)
    ? body.history
        .filter((h): h is { role: "user" | "assistant"; text: string } => !!h && typeof h === "object" && (h.role === "user" || h.role === "assistant") && typeof h.text === "string")
        .slice(-10)
        .map((h) => ({ role: h.role, text: hidePrivateNumbers(h.text).slice(0, 400) }))
    : [];

  try {
    const turn = await runAgentTurn({ session: body.session, text, history });
    console.info(`[agent] ${turn.model} ${turn.ms}ms tools=[${turn.tools.join(",")}] understood=${turn.understood}`);
    return Response.json(turn);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const timeout = msg === "agent_timeout";
    console.error(`[agent] ${timeout ? "timeout" : "failed"}: ${msg.slice(0, 200)}`);
    return Response.json({ error: timeout ? "timeout" : "agent_failed" }, { status: timeout ? 504 : 502 });
  }
}
