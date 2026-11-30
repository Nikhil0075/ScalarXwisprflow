import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { rise } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { Orb } from "../components/Orb";
import { C, FONT, s } from "../theme";

/** vo_13 (Hindi, the app's own voice): "Sahayak Setu — to every government help, in just one voice…" */
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Backdrop>
      <Audio src={staticFile("voice/vo_13.mp3")} />
      <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, alignItems: "center", justifyContent: "center", gap: 22 }}>
        <div style={rise(frame, 0)}>
          <Orb size={170} />
        </div>
        <div style={{ ...rise(frame, 6), fontSize: 130, fontWeight: 800, lineHeight: 1.05 }}>सहायक सेतु</div>
        <div style={{ ...rise(frame, 12), fontSize: 50, fontWeight: 700, color: C.inkSoft }}>हर सरकारी मदद तक, बस एक आवाज़ में।</div>
        <div style={{ ...rise(frame, 18), fontSize: 38, fontWeight: 600, color: C.inkSoft }}>To every government help, in just one voice.</div>
        <div style={{ ...rise(frame, s(3.5)), marginTop: 26, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 50, fontWeight: 800, background: `linear-gradient(90deg, ${C.saffron}, ${C.coral})`, color: "white", padding: "12px 40px", borderRadius: 999 }}>
            🎤 sahayak-setu-six.vercel.app
          </div>
          <div style={{ fontSize: 36, fontWeight: 700 }}>github.com/Nikhil0075/ScalarXwisprflow</div>
        </div>
        <div style={{ ...rise(frame, s(5)), position: "absolute", bottom: 60, fontSize: 30, fontWeight: 700, color: C.inkSoft }}>
          Scaler × Wispr Flow · India Runs on Voice
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
