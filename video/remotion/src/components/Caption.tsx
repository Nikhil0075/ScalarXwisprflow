import { Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";

type Who = "user" | "app";

const Bubble: React.FC<{ who: Who; text: string; sub?: string; dur: number }> = ({ who, text, sub, dur }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 8, dur - 8, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        opacity: fade,
        translate: interpolate(frame, [0, 10], ["0px 24px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: who === "user" ? "flex-end" : "flex-start",
      }}
    >
      <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: 2, color: C.inkSoft, textTransform: "uppercase" }}>
        {who === "user" ? "🗣 Person says" : "🔊 Sahayak Setu"}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 46,
          lineHeight: 1.22,
          fontWeight: 700,
          color: who === "user" ? C.ink : "white",
          background: who === "user" ? "white" : C.ink,
          padding: "22px 32px",
          borderRadius: 32,
          borderTopRightRadius: who === "user" ? 8 : 32,
          borderTopLeftRadius: who === "user" ? 32 : 8,
          boxShadow: "0 12px 30px rgba(59,31,14,0.14)",
          maxWidth: 860,
        }}
      >
        {text}
        {sub && <div style={{ fontSize: 30, fontWeight: 500, marginTop: 10, opacity: 0.72 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** One English subtitle for something said in the clip, shown on the right of the phone. */
export const Cue: React.FC<{ from: number; dur: number; who: Who; text: string; sub?: string; name?: string }> = ({ from, dur, who, text, sub, name }) => (
  <Sequence from={from} durationInFrames={dur} name={name ?? text.slice(0, 24)} layout="none">
    <div style={{ position: "absolute", left: 900, right: 110, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <Bubble who={who} text={text} sub={sub} dur={dur} />
      </div>
    </div>
  </Sequence>
);

/** Small label at the top-right naming what the viewer is watching. */
export const Tag: React.FC<{ text: string; color?: string }> = ({ text, color = C.saffron }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 900,
        top: 96,
        fontFamily: FONT,
        fontSize: 34,
        fontWeight: 800,
        color: "white",
        background: color,
        padding: "10px 26px",
        borderRadius: 999,
        opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      {text}
    </div>
  );
};
