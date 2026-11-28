/**
 * Tiny non-verbal feedback: synthesized earcons (no audio files) + haptics.
 * Users who can't read get instant confirmation that a tap or a word "landed".
 */
type Cue = "tap" | "listen" | "heard" | "chip" | "error" | "success";

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, gain = 0.08, type: OscillatorType = "sine") {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + start;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const VIBRATE: Record<Cue, number | number[]> = {
  tap: 8,
  listen: 15,
  heard: [10, 40, 10],
  chip: 6,
  error: [40, 60, 40],
  success: [20, 50, 20, 50, 40],
};

export function cue(kind: Cue) {
  try {
    navigator.vibrate?.(VIBRATE[kind]);
  } catch {
    /* not supported */
  }
  switch (kind) {
    case "tap":
      return tone(660, 0, 0.06, 0.05, "triangle");
    case "listen":
      tone(523, 0, 0.12);
      return tone(784, 0.1, 0.16);
    case "heard":
      tone(784, 0, 0.1);
      return tone(587, 0.09, 0.14);
    case "chip":
      return tone(1046, 0, 0.07, 0.04, "triangle");
    case "error":
      tone(330, 0, 0.16, 0.07, "triangle");
      return tone(262, 0.14, 0.2, 0.07, "triangle");
    case "success":
      [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.22, 0.06));
      return;
  }
}
