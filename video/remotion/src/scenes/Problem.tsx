import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { pop } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { C, FONT, s } from "../theme";

const SCHEMES: [string, string, string][] = [
  ["👵", "Pensions", "पेंशन"],
  ["🏥", "Health cover", "इलाज"],
  ["🏠", "Housing", "घर"],
  ["🎓", "Scholarships", "छात्रवृत्ति"],
  ["🌾", "Farming", "किसान"],
  ["♿", "Disability", "दिव्यांग"],
];
const WALLS = ["English-only portals", "Long forms", "Type, log in, OTP…"];

/** vo_02 + vo_03: help exists for every need, but the way in is closed. */
export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const blocked = interpolate(frame, [s(8.5), s(10)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Backdrop>
      <Audio src={staticFile("voice/vo_02.mp3")} />
      <Sequence from={s(13.6)} layout="none">
        <Audio src={staticFile("voice/vo_03.mp3")} />
      </Sequence>

      {/* Part 1: the help that exists, then the walls in front of it */}
      <Sequence durationInFrames={s(13.6)} layout="absolute-fill" name="Help exists">
        <AbsoluteFill style={{ padding: "110px 140px", fontFamily: FONT, color: C.ink }}>
          <div style={{ fontSize: 66, fontWeight: 800, ...pop(frame, 0) }}>Government help exists for almost every need</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 28,
              marginTop: 50,
              filter: `grayscale(${blocked})`,
              opacity: 1 - blocked * 0.55,
            }}
          >
            {SCHEMES.map(([icon, en, hi], i) => (
              <div
                key={en}
                style={{
                  ...pop(frame, s(1.2) + i * 9),
                  background: "white",
                  borderRadius: 32,
                  padding: "26px 32px",
                  display: "flex",
                  gap: 22,
                  alignItems: "center",
                  boxShadow: "0 10px 30px rgba(59,31,14,0.10)",
                }}
              >
                <span style={{ fontSize: 64 }}>{icon}</span>
                <span>
                  <div style={{ fontSize: 46, fontWeight: 800 }}>{en}</div>
                  <div style={{ fontSize: 34, color: C.inkSoft }}>{hi}</div>
                </span>
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 140, right: 140, bottom: 110, display: "flex", gap: 24, justifyContent: "center" }}>
            {WALLS.map((w, i) => (
              <div
                key={w}
                style={{
                  ...pop(frame, s(8.6) + i * 8),
                  background: C.ink,
                  color: "white",
                  fontSize: 44,
                  fontWeight: 700,
                  padding: "18px 34px",
                  borderRadius: 20,
                  rotate: `${(i - 1) * 2}deg`,
                }}
              >
                🚫 {w}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Part 2: who is shut out */}
      <Sequence from={s(13.6)} layout="absolute-fill" name="Shut out">
        <PeopleShutOut />
      </Sequence>
    </Backdrop>
  );
};

const PeopleShutOut: React.FC = () => {
  const frame = useCurrentFrame();
  const card = (at: number, icon: string, text: string) => (
    <div
      style={{
        ...pop(frame, at),
        width: 720,
        background: "white",
        borderRadius: 40,
        padding: "48px 44px",
        textAlign: "center",
        boxShadow: "0 16px 40px rgba(59,31,14,0.12)",
      }}
    >
      <div style={{ fontSize: 130 }}>{icon}</div>
      <div style={{ fontSize: 50, fontWeight: 800, marginTop: 10 }}>{text}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: "center", justifyContent: "center", gap: 70 }}>
      <div style={{ display: "flex", gap: 60 }}>
        {card(0, "👩‍👦", "A mother caring for a disabled son")}
        {card(s(2.2), "🧑‍🌾", "A sharecropper after a failed harvest")}
      </div>
      <div style={{ ...pop(frame, s(5)), fontSize: 64, fontWeight: 800, color: C.coral }}>🔒 The door is closed before it opens.</div>
    </AbsoluteFill>
  );
};
