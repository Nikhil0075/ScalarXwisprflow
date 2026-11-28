/**
 * How long to wait in silence before deciding the person has finished speaking.
 * Research blueprint §4.2: adapt to the expected answer — a "हाँ" needs a short pause, an explanation
 * a long one — and offer an "I need more time" mode to everyone (never inferred from how someone speaks).
 */
import { FIELDS } from "../core/fields";
import type { Step } from "../core/session";

export interface Endpointing {
  /** Silence after speech that ends the turn. */
  silenceMs: number;
  /** Hard cap on one utterance. */
  maxMs: number;
  /** Give up if no speech starts within this time. */
  startTimeoutMs: number;
}

export function endpointFor(step: Step, extended = false): Endpointing {
  let silenceMs: number;
  if (step.kind === "confirm") silenceMs = 650; // yes / no / a corrected number
  else if (step.kind === "ask") silenceMs = FIELDS[step.field]?.numeric ? 950 : 800; // "पचास साल" / "हाँ है"
  else silenceMs = 1300; // open: "what do you need?", or a question on the results screen
  return extended
    ? { silenceMs: Math.round(silenceMs * 1.9), maxMs: 25_000, startTimeoutMs: 10_000 }
    : { silenceMs, maxMs: 12_000, startTimeoutMs: 6_000 };
}
