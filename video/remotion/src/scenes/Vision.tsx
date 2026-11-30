import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fade, pop, rise } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { Orb } from "../components/Orb";
import { C, FONT, s } from "../theme";

const PACKS: { icon: string; name: string; built?: boolean }[] = [
  { icon: "♿", name: "Disability", built: true },
  { icon: "🌾", name: "Farmers", built: true },
  { icon: "👵", name: "Pensions" },
  { icon: "🏥", name: "Health cover" },
  { icon: "🏠", name: "Housing" },
  { icon: "🎓", name: "Scholarships" },
  { icon: "🏛", name: "State schemes" },
];

/**
 * vo_12 (≈19 s): "Disability and farming are just the start. Every scheme is simply data: rules, questions,
 * papers, and sources. Pensions, healthcare, housing, scholarships — any public aid plugs into one voice.
 * No API keys needed: clone, run, done."
 */
export const Vision: React.FC = () => {
  const frame = useCurrentFrame();
  const keyless = s(14.2);
  const packsOut = interpolate(frame, [keyless - 8, keyless], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Backdrop>
      <Audio src={staticFile("voice/vo_12.mp3")} />
      <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, opacity: packsOut }}>
        {/* centre: one voice */}
        <div style={{ position: "absolute", left: 860, top: 380, ...rise(frame, 0) }}>
          <Orb size={200} />
          <div style={{ fontSize: 40, fontWeight: 800, textAlign: "center", marginTop: 18, marginLeft: -60, width: 320 }}>One voice</div>
        </div>
        {/* packs around it */}
        {PACKS.map((p, i) => {
          const angle = (i / PACKS.length) * Math.PI * 2 - Math.PI / 2;
          const x = 960 + Math.cos(angle) * 580 - 170;
          const y = 480 + Math.sin(angle) * 330 - 55;
          const at = p.built ? s(0.4) + i * 10 : s(7.4) + (i - 2) * 9;
          return (
            <div
              key={p.name}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 340,
                ...pop(frame, at),
                background: p.built ? C.green : "white",
                border: p.built ? `4px solid ${C.leaf}` : `4px dashed ${C.saffron}`,
                borderRadius: 28,
                padding: "16px 20px",
                display: "flex",
                gap: 14,
                alignItems: "center",
                boxShadow: "0 10px 26px rgba(59,31,14,0.10)",
              }}
            >
              <span style={{ fontSize: 52 }}>{p.icon}</span>
              <span>
                <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>{p.name}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: p.built ? C.leaf : C.saffron }}>{p.built ? "✓ built" : "+ plugs in"}</div>
              </span>
            </div>
          );
        })}
        {/* what a pack is */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center", gap: 18, opacity: fade(frame, s(3.2)) }}>
          <div style={{ fontSize: 40, fontWeight: 800, padding: "12px 0" }}>Each scheme = data:</div>
          {["rules", "questions", "papers", "sources"].map((w, i) => (
            <div key={w} style={{ ...pop(frame, s(3.6) + i * 8), fontSize: 40, fontWeight: 800, background: C.ink, color: "white", borderRadius: 999, padding: "12px 30px" }}>
              {w}
            </div>
          ))}
        </div>
      </AbsoluteFill>

      {/* keyless: clone, run, done */}
      <Sequence from={keyless} layout="absolute-fill" name="Keyless">
        <Keyless />
      </Sequence>
    </Backdrop>
  );
};

const Keyless: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: "center", justifyContent: "center", gap: 30 }}>
      <div style={{ ...rise(frame, 0), width: 1280, height: 720, borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 70px rgba(59,31,14,0.3)" }}>
        {/* git clone → npm install → "Ready" at 40× speed, then the app running on localhost */}
        <Sequence durationInFrames={s(2.6)} layout="absolute-fill" name="Terminal 40x">
          <Video src={staticFile("clips/06_terminal_40x.mp4")} muted style={{ width: "100%", height: "100%" }} />
        </Sequence>
        <Sequence from={s(2.6)} layout="absolute-fill" name="App on localhost">
          <Video src={staticFile("clips/06_app_2x.mp4")} muted style={{ width: "100%", height: "100%" }} />
        </Sequence>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {["🔑 No API keys", "git clone", "npm run dev", "✓ works"].map((w, i) => (
          <div key={w} style={{ ...pop(frame, 6 + i * 10), fontSize: 42, fontWeight: 800, background: i === 3 ? C.leaf : "white", color: i === 3 ? "white" : C.ink, borderRadius: 999, padding: "10px 30px" }}>
            {w}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
