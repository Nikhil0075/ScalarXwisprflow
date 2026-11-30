import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { fade, pop } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { C, FONT, s } from "../theme";

const STEPS: { icon: string; title: string; sub: string; ai: boolean }[] = [
  { icon: "🗣", title: "You speak", sub: "Hindi · Hinglish · English · Odia", ai: false },
  { icon: "🤖", title: "AI listens", sub: "understands messy speech", ai: true },
  { icon: "⚖️", title: "Rules engine decides", sub: "official scheme rules", ai: false },
  { icon: "🤖", title: "AI explains", sub: "in your language", ai: true },
];

/** vo_10: "the AI never decides who is eligible. A fixed rules engine … does that. The AI only listens and explains." */
export const HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Backdrop>
      <Audio src={staticFile("voice/vo_10.mp3")} />
      <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: "center", justifyContent: "center", gap: 60 }}>
        <div style={{ ...pop(frame, 0), fontSize: 72, fontWeight: 800 }}>The AI never decides who is eligible.</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {STEPS.map((st, i) => (
            <div key={st.title} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  ...pop(frame, s(1.5) + i * s(1.6)),
                  width: 360,
                  height: 330,
                  borderRadius: 36,
                  padding: 26,
                  background: st.ai ? "white" : i === 2 ? C.green : C.yellow,
                  border: i === 2 ? `5px solid ${C.leaf}` : "5px solid transparent",
                  boxShadow: "0 14px 34px rgba(59,31,14,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  scale: i === 2 ? "1.06" : undefined,
                }}
              >
                <div style={{ fontSize: 84 }}>{st.icon}</div>
                <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.1, marginTop: 6 }}>{st.title}</div>
                <div style={{ fontSize: 28, fontWeight: 600, color: C.inkSoft, marginTop: 8 }}>{st.sub}</div>
              </div>
              {i < STEPS.length - 1 && <div style={{ fontSize: 60, color: C.saffron, opacity: fade(frame, s(2.3) + i * s(1.6)) }}>→</div>}
            </div>
          ))}
        </div>
        <div style={{ opacity: fade(frame, s(8)), fontSize: 40, fontWeight: 700, color: C.inkSoft }}>
          Every number is read back to you before it is used.
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
