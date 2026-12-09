/**
 * How long to wait in silence before deciding the person has finished speaking.
 * Research blueprint §4.2: adapt to the expected answer — a "हाँ" needs a short pause, an explanation
 * a long one — and offer an "I need more time" mode to everyone (never inferred from how someone speaks).
 *
 * Phone mics are noisy and people pause mid-sentence, so automatic ends are deliberately a little
 * generous; the person can always tap the mic to send at once, or hold it while they talk (see `manual`).
 */
import { FIELDS } from "../core/fields";
import type { Step } from "../core/session";

/** Silence Sarvam's own voice detector waits before it closes a segment (live mode). */
export const SERVER_SILENCE_MS = 600;
/** In manual (tap-to-send) mode: a long pause still ends the turn, so the mic never stays open. */
export const MANUAL_SAFETY_SILENCE_MS = 4_000;

export interface Endpointing {
  /** Silence after speech that ends the turn (record-then-upload path, measured on the phone). */
  silenceMs: number;
  /** Live path: extra wait after Sarvam closes a segment; new speech in this window continues the turn. */
  graceMs: number;
  /** Hard cap on one utterance. */
  maxMs: number;
  /** Give up if no speech starts within this time. */
  startTimeoutMs: number;
  /** The person decides when they are done (tap to send, or hold to talk): no automatic end except a long safety pause. */
  manual?: boolean;
}

export function endpointFor(step: Step, extended = false, manual = false): Endpointing {
  let silenceMs: number;
  if (step.kind === "confirm") silenceMs = 1_000; // yes / no / a corrected number
  else if (step.kind === "ask") silenceMs = FIELDS[step.field]?.numeric ? 1_400 : 1_300; // "पचास साल" / "हाँ है"
  else silenceMs = 1_800; // open: "what do you need?", or a question on the results screen
  if (extended) silenceMs = Math.round(silenceMs * 1.9);
  const graceMs = Math.max(300, silenceMs - SERVER_SILENCE_MS);
  const base = extended ? { maxMs: 25_000, startTimeoutMs: 10_000 } : { maxMs: 12_000, startTimeoutMs: 6_000 };
  if (manual) return { silenceMs: MANUAL_SAFETY_SILENCE_MS, graceMs: MANUAL_SAFETY_SILENCE_MS, maxMs: 30_000, startTimeoutMs: 10_000, manual: true };
  return { silenceMs, graceMs, ...base };
}
