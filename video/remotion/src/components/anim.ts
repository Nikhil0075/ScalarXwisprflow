import { Easing, interpolate } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fade + slide up, starting at frame `at`. */
export const rise = (frame: number, at: number) => ({
  opacity: interpolate(frame, [at, at + 10], [0, 1], clamp),
  translate: interpolate(frame, [at, at + 14], ["0px 30px", "0px 0px"], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
});

/** Fade + springy scale-in, starting at frame `at`. */
export const pop = (frame: number, at: number) => ({
  opacity: interpolate(frame, [at, at + 10], [0, 1], clamp),
  scale: String(interpolate(frame, [at, at + 14], [0.7, 1], { ...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1) })),
});

export const fade = (frame: number, at: number, len = 10) => interpolate(frame, [at, at + len], [0, 1], clamp);
