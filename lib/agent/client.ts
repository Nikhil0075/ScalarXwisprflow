"use client";

import type { Session } from "../core/session";

export interface AgentReply {
  reply: string;
  session: Session;
  understood: boolean;
  sources: { title: string; url: string }[];
  summary?: string;
  /** Scheme ids the agent listed (find_schemes), shown as buttons. */
  suggest?: string[];
}

export type HistoryItem = { role: "user" | "assistant"; text: string };

let available: Promise<boolean> | null = null;

/** Is the optional agent layer switched on (server has a Gemini key)? */
export function detectAgent(): Promise<boolean> {
  available ??= fetch("/api/capabilities", { cache: "no-store" })
    .then((r) => r.json())
    .then((j) => Boolean(j.agent))
    .catch(() => false);
  return available;
}

let lastWarm = 0;
/** Wake the agent's server ahead of the turn (app open, mic press). At most once every 3 minutes. */
export function warmAgent(): void {
  if (Date.now() - lastWarm < 180_000) return;
  lastWarm = Date.now();
  fetch("/api/agent", { method: "GET", cache: "no-store" }).catch(() => {
    lastWarm = 0;
  });
}

/** Personal spoken summary of finished results; null → use the template. */
export async function askSummary(session: Session, said: string[] = []): Promise<string | null> {
  try {
    const r = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "summary", session, said: said.slice(-4) }),
      signal: AbortSignal.timeout(9_000),
    });
    if (!r.ok) return null;
    const j = (await r.json()) as { summary?: string };
    return j.summary ?? null;
  } catch {
    return null;
  }
}

export { looksLikeQuestion } from "../conversation/fast-path";

/** Needs the app never sends to the AI agent (mirrors AGENT_SKIP_NEEDS' default on the server). */
export const LOCAL_ONLY_NEEDS = ["education"] as const;

/** One turn through /api/agent. Returns null on any failure — callers fall back to the local flow. */
export async function askAgent(session: Session, text: string, history: HistoryItem[]): Promise<AgentReply | null> {
  try {
    const r = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session, text, history: history.slice(-6) }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!r.ok) return null;
    const j = (await r.json()) as AgentReply;
    return j && typeof j.reply === "string" && j.session ? j : null;
  } catch {
    return null;
  }
}

/** Built-in official-passage search with no AI model (scholarship and child-scheme screens, or no agent). */
export async function searchLocal(q: string, opts: { lang: string; domain?: string; region?: string; scheme?: string }): Promise<{ text: string; url: string }[]> {
  try {
    const r = await fetch("/api/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q, ...opts }),
      signal: AbortSignal.timeout(6_000),
    });
    if (!r.ok) return [];
    return ((await r.json()) as { hits?: { text: string; url: string }[] }).hits ?? [];
  } catch {
    return [];
  }
}
