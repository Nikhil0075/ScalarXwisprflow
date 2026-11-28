/**
 * Server-only Sarvam AI client. The key never reaches the browser.
 * Model names are env-overridable — verify them at https://docs.sarvam.ai before shipping.
 */
import "server-only";

const BASE = "https://api.sarvam.ai";

export const sarvamKey = () => process.env.SARVAM_API_KEY?.trim() || null;

export const sarvamConfig = () => ({
  sttModel: process.env.SARVAM_STT_MODEL || "saaras:v4",
  sttMode: process.env.SARVAM_STT_MODE || "codemix",
  ttsModel: process.env.SARVAM_TTS_MODEL || "bulbul:v3",
  ttsSpeaker: process.env.SARVAM_TTS_SPEAKER || "priya",
  llmModel: process.env.SARVAM_LLM_MODEL || "sarvam-105b",
});

/** Sarvam uses od-IN for Odia (not the ISO "or-IN"). */
export const sarvamLocale = (lang: string) => (lang === "en" ? "en-IN" : lang === "or" ? "od-IN" : "hi-IN");

export async function sarvamFetch(path: string, init: RequestInit): Promise<Response> {
  const key = sarvamKey();
  if (!key) throw new Error("SARVAM_API_KEY not set");
  const headers = new Headers(init.headers);
  headers.set("api-subscription-key", key);
  if (path.includes("chat")) headers.set("Authorization", `Bearer ${key}`);
  return fetch(`${BASE}${path}`, { ...init, headers, signal: AbortSignal.timeout(20_000) });
}
