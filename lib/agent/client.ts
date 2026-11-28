"use client";

import type { Session } from "../core/session";

export interface AgentReply {
  reply: string;
  session: Session;
  understood: boolean;
  sources: { title: string; url: string }[];
  summary?: string;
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
