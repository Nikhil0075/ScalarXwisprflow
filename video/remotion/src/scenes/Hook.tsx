import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { rise } from "../components/anim";
import { C, FONT, s } from "../theme";

/** Opening: real-life shot at the vertical monitor + vo_01 (Hindi) with an English subtitle. */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <Video
        name="Monitor b-roll"
        src={staticFile("clips/04_monitor_broll.mp4")}
        trimBefore={s(13)}
        volume={0.18}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(interpolate(frame, [0, s(9)], [1.0, 1.08])),
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.7))" }} />
      <Sequence from={s(0.2)} layout="none">
        <Audio src={staticFile("voice/vo_01.mp3")} />
      </Sequence>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 90, fontFamily: FONT }}>
        <div style={{ ...rise(frame, s(0.6)), fontSize: 58, fontWeight: 800, color: "white", textAlign: "center", lineHeight: 1.2 }}>
          सरकारी मदद है… पर फ़ॉर्म पढ़ना मुश्किल है।
          <br />
          <span style={{ color: C.marigold }}>तो क्यों न बस बोलकर पूछें?</span>
        </div>
        <div style={{ ...rise(frame, s(1.2)), fontSize: 34, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginTop: 14 }}>
          The help exists… but the form is hard to read. So why not just ask, by speaking?
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
