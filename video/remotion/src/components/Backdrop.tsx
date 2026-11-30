import { AbsoluteFill } from "remotion";
import { C } from "../theme";

/** Warm cream background with soft saffron glow, like the app. */
export const Backdrop: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 700px at 78% 18%, ${C.cream2} 0%, ${C.cream} 55%), ${C.cream}`,
    }}
  >
    <AbsoluteFill style={{ background: `radial-gradient(500px 500px at 8% 95%, ${C.marigold}33, transparent 70%)` }} />
    {children}
  </AbsoluteFill>
);
