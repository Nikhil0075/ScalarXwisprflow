import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";

/**
 * A phone-shaped frame for the portrait screen recordings (proxy is 746×1600).
 * Children are the <Video> layers, so each cut stays its own editable node.
 */
export const Phone: React.FC<{ children: React.ReactNode; x?: number; height?: number; enter?: boolean }> = ({ children, x = 300, height = 960, enter = true }) => {
  const frame = useCurrentFrame();
  const width = Math.round((height * 746) / 1600);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: (1080 - height) / 2 - 14,
        width: width + 28,
        height: height + 28,
        borderRadius: 64,
        background: "#1d120b",
        padding: 14,
        boxShadow: "0 40px 80px rgba(59,31,14,0.28), 0 8px 20px rgba(59,31,14,0.18)",
        translate: enter
          ? interpolate(frame, [0, 18], ["0px 60px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })
          : undefined,
        opacity: enter ? interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1,
      }}
    >
      <AbsoluteFill style={{ inset: 14, borderRadius: 50, overflow: "hidden", background: C.cream }}>{children}</AbsoluteFill>
    </div>
  );
};
