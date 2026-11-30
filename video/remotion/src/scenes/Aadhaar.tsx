import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { rise } from "../components/anim";
import { Backdrop } from "../components/Backdrop";
import { Tag } from "../components/Caption";
import { C, FONT } from "../theme";

const CLIP = staticFile("clips/05_aadhaar_scan.mp4");

/** Clip 5: quick start by scanning the sample (fictional) Aadhaar QR shown on a second screen (≈15 s). */
export const Aadhaar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Backdrop>
      <AbsoluteFill style={{ left: 110, top: 200, width: 1120, height: 630, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 70px rgba(59,31,14,0.28)" }}>
        {/* Sped-up parts are pre-rendered files (playbackRate > 1 renders blank with this footage). */}
        {/* src 7–15 at 2× — privacy promise before the camera opens */}
        <Video name="Promise" src={staticFile("clips/05_promise_2x.mp4")} durationInFrames={120} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* src 17–29 at 3× — scanning the sample QR, "whose card is this?" */}
        <Video name="Scan" src={staticFile("clips/05_scan_3x.mp4")} from={120} durationInFrames={120} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* src 29–40 at 3× — read-back of name, age, district → yes */}
        <Video name="Read-back" src={staticFile("clips/05_readback_3x.mp4")} from={240} durationInFrames={110} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* src 39.8–42.8 — greeted by name: "नमस्ते रमेश जी…" (fades out) */}
        <Video
          name="Greeting"
          src={CLIP}
          trimBefore={1194}
          from={350}
          durationInFrames={92}
          volume={(f) => interpolate(f, [0, 50, 85], [1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <Sequence from={3} layout="none" name="vo_09">
        <Audio src={staticFile("voice/vo_09.mp3")} />
      </Sequence>
      <Tag text="🪪 Quick start: Aadhaar QR" />
      <div style={{ position: "absolute", left: 1290, top: 220, width: 540, fontFamily: FONT, color: C.ink, display: "flex", flexDirection: "column", gap: 22 }}>
        {[
          [20, "📱", "Read only on the phone"],
          [95, "✓", "Only name, age, district"],
          [190, "🔒", "Nothing is saved"],
          [255, "🙅", "Never the Aadhaar number"],
        ].map(([at, icon, text]) => (
          <div key={text as string} style={{ ...rise(frame, at as number), fontSize: 42, fontWeight: 800, background: "white", borderRadius: 24, padding: "18px 26px", boxShadow: "0 10px 26px rgba(59,31,14,0.10)" }}>
            {icon} {text}
          </div>
        ))}
        <div style={{ ...rise(frame, 330), fontSize: 28, fontWeight: 700, color: C.inkSoft }}>Shown: a fictional sample card, not a real person.</div>
      </div>
    </Backdrop>
  );
};
