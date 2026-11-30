import { interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** The app's voice orb: saffron→coral circle with pulsing rings. */
export const Orb: React.FC<{ size?: number; pulse?: boolean }> = ({ size = 220, pulse = true }) => {
  const frame = useCurrentFrame();
  const ring = (offset: number) => {
    const t = ((frame + offset) % 60) / 60;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `4px solid ${C.saffron}`,
          scale: String(1 + t * 0.6),
          opacity: pulse ? 0.5 * (1 - t) : 0,
        }}
      />
    );
  };
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {ring(0)}
      {ring(30)}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 30%, ${C.marigold}, ${C.saffron} 45%, ${C.coral})`,
          boxShadow: `0 20px 60px ${C.coral}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: size * 0.04,
        }}
      >
        {[0.35, 0.6, 0.85, 0.55, 0.3].map((h, i) => (
          <div
            key={i}
            style={{
              width: size * 0.05,
              borderRadius: 99,
              background: "white",
              height: size * h * (pulse ? interpolate(Math.sin((frame + i * 7) / 5), [-1, 1], [0.55, 1]) : 0.7) * 0.6,
            }}
          />
        ))}
      </div>
    </div>
  );
};
