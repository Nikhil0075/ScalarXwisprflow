import { Audio, Video } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Cue, Tag } from "../components/Caption";
import { Phone } from "../components/Phone";

const CLIP = staticFile("clips/02_followup.mp4");

/** Clip 2: asking more on the results screen — it remembers "brother" and names the scheme (≈16 s). */
export const FollowUp: React.FC = () => (
  <Backdrop>
    <Phone>
      {/* src 7.8–18.2 — the question being asked, quiet under vo_07 */}
      <Video name="Q asked" src={CLIP} trimBefore={234} durationInFrames={314} volume={0.1} />
      {/* src 18.3–24.45 — "आपके भाई के लिए व्हीलचेयर और अन्य सहायक उपकरण ADIP योजना के तहत मिल सकते हैं" */}
      <Video name="Answer" src={CLIP} trimBefore={549} playbackRate={1.1} from={314} durationInFrames={168} />
    </Phone>
    <Sequence from={3} layout="none" name="vo_07">
      <Audio src={staticFile("voice/vo_07.mp3")} />
    </Sequence>
    <Tag text="💬 Keep asking — it remembers" />
    <Cue from={12} dur={290} who="user" text="Tell me in detail about the wheelchair scheme." sub="(asked by voice, after the results)" />
    <Cue from={318} dur={160} who="app" text="For your brother, a wheelchair and other aids are available under the ADIP scheme." sub="Remembers who it is for · names the scheme" />
  </Backdrop>
);
