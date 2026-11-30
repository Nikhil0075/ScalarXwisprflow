import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { rise } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { Orb } from "../components/Orb";
import { C, FONT, s } from "../theme";

/** vo_04: "This is Sahayak Setu. One screen. No signup. You tap, and you speak…" */
export const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const pill = (at: number, text: string, bg: string) => (
    <div style={{ ...rise(frame, at), background: bg, borderRadius: 999, padding: "14px 40px", fontSize: 48, fontWeight: 800 }}>{text}</div>
  );
  return (
    <Backdrop>
      <Audio src={staticFile("voice/vo_04.mp3")} />
      <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: "center", justifyContent: "center", gap: 30 }}>
        <div style={rise(frame, 0)}>
          <Orb size={190} />
        </div>
        <div style={{ ...rise(frame, 6), fontSize: 150, fontWeight: 800, lineHeight: 1.05 }}>सहायक सेतु</div>
        <div style={{ ...rise(frame, 12), fontSize: 60, fontWeight: 700, color: C.inkSoft }}>Sahayak Setu · a voice bridge to government help</div>
        <div style={{ display: "flex", gap: 24, marginTop: 16 }}>
          {pill(s(2.2), "One screen", C.yellow)}
          {pill(s(3.2), "No signup", C.peach)}
          {pill(s(4.4), "Tap & speak", C.green)}
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          {pill(s(6.0), "हिंदी", "white")}
          {pill(s(6.6), "Hinglish", "white")}
          {pill(s(7.2), "English", "white")}
          {pill(s(7.9), "ଓଡ଼ିଆ", "white")}
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
