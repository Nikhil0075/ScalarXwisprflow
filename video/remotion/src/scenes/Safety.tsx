import { Audio, Video } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Cue, Tag } from "../components/Caption";
import { Phone } from "../components/Phone";
import { C } from "../theme";

const CLIP = staticFile("clips/07_safety.mp4");

/** Clip 7: asked "how many days?", it won't make a number up (≈12.5 s). */
export const Safety: React.FC = () => (
  <Backdrop>
    <Phone>
      {/* src 59.5–67.5 — the question, quiet under vo_11 */}
      <Video name="Question" src={CLIP} trimBefore={1785} durationInFrames={240} volume={0.12} />
      {/* src 68.4–73.3 — "सर्टिफिकेट बनने का समय अस्पताल और प्रक्रिया पर निर्भर करता है" */}
      <Video name="Honest answer" src={CLIP} trimBefore={2052} playbackRate={1.1} from={240} durationInFrames={134} />
    </Phone>
    <Sequence from={3} layout="none" name="vo_11">
      <Audio src={staticFile("voice/vo_11.mp3")} />
    </Sequence>
    <Tag text="🛡 No made-up numbers" color={C.ink} />
    <Cue from={6} dur={230} who="user" text="How many days does the certificate take?" />
    <Cue from={244} dur={128} who="app" text="It depends on the hospital and the process." sub="Not in the official sources → it won't invent a number." />
  </Backdrop>
);
