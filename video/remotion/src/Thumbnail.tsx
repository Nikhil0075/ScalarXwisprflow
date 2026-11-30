import { AbsoluteFill, Img, staticFile } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { Orb } from "./components/Orb";
import { Phone } from "./components/Phone";
import { C, FONT } from "./theme";

/**
 * YouTube thumbnail (1920×1080 still). Phone = clip 1 at src 38.5 s, the listening screen with live words
 * (public/clips/thumb_phone.png, extracted with ffmpeg; git-ignored like the other clips).
 */
export const Thumbnail: React.FC = () => (
  <Backdrop>
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink }}>
      {/* brand */}
      <div style={{ position: "absolute", left: 110, top: 96, display: "flex", alignItems: "center", gap: 28 }}>
        <Orb size={120} pulse={false} />
        <div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>सहायक सेतु</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: C.inkSoft, marginTop: 6 }}>Sahayak Setu</div>
        </div>
      </div>

      {/* hook */}
      <div style={{ position: "absolute", left: 110, top: 330, width: 1060 }}>
        <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 1.02 }}>बस बोलिए,</div>
        <div
          style={{
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 1.12,
            background: `linear-gradient(90deg, ${C.saffron}, ${C.coral})`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          मदद पाइए
        </div>
        <div style={{ fontSize: 58, fontWeight: 800, marginTop: 18 }}>Just speak. Get government help.</div>
      </div>

      {/* languages */}
      <div style={{ position: "absolute", left: 110, bottom: 96, display: "flex", gap: 18 }}>
        {["हिंदी", "Hinglish", "English", "ଓଡ଼ିଆ"].map((w) => (
          <div key={w} style={{ fontSize: 44, fontWeight: 800, background: "white", borderRadius: 999, padding: "8px 32px", boxShadow: "0 8px 20px rgba(59,31,14,0.10)" }}>
            {w}
          </div>
        ))}
        <div style={{ fontSize: 44, fontWeight: 800, background: C.leaf, color: "white", borderRadius: 999, padding: "8px 32px" }}>No signup</div>
      </div>
    </AbsoluteFill>

    {/* the app, listening */}
    <div style={{ position: "absolute", inset: 0, rotate: "4deg", transformOrigin: "1560px 540px" }}>
      <Phone x={1265} height={980} enter={false}>
        <Img src={staticFile("clips/thumb_phone.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Phone>
    </div>
  </Backdrop>
);
