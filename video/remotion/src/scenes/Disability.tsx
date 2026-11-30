import { Audio, Video } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Cue, Tag } from "../components/Caption";
import { Phone } from "../components/Phone";
import { C } from "../theme";

const CLIP = staticFile("clips/01_disability_hindi.mp4");

/**
 * Clip 1, Hindi disability journey (≈40 s). Speech parts play at 1.1× to fit the 3-minute limit.
 * Source times are in the comments; cue times are in scene frames (30 fps).
 */
export const Disability: React.FC = () => (
  <Backdrop>
    <Phone>
      {/* A · src 34.6–39.2 — "मेरा भाई चल नहीं सकता, उसको व्हीलचेयर चाहिए" */}
      {/* Its audio cuts off mid-"चाहिए" (the recorder muted the mic), so the same sentence from clip 4 plays instead. */}
      <Video name="A ask" src={CLIP} trimBefore={1038} playbackRate={1.1} durationInFrames={126} muted />
      {/* B · src 41.6–48.9 — thinking ("देख रही हूँ… रुकिए"), quiet under vo_05 */}
      <Video name="B thinking" src={CLIP} trimBefore={1248} from={126} durationInFrames={219} volume={0.12} />
      {/* C · src 53.6–61.8 — certificate question + "नहीं बना" */}
      <Video name="C certificate" src={CLIP} trimBefore={1608} playbackRate={1.1} from={345} durationInFrames={224} />
      {/* E · src 75.9–81.7 — read-back "₹15,000 महीना सही है?" + "हाँ, सही है" */}
      <Video name="E readback" src={CLIP} trimBefore={2277} playbackRate={1.1} from={569} durationInFrames={158} />
      {/* F · src 88.5–94.95 — "सबसे पहले ज़िला अस्पताल के मेडिकल बोर्ड या CSC से UDID कार्ड बनवाइए" */}
      <Video name="F first step" src={CLIP} trimBefore={2655} playbackRate={1.1} from={727} durationInFrames={176} />
      {/* G · under vo_06: result cards, a sample paper, what to say at the office (muted) */}
      <Video name="G1 results" src={CLIP} trimBefore={3090} from={903} durationInFrames={105} muted />
      <Video name="G2 sample paper" src={CLIP} trimBefore={3855} from={1008} durationInFrames={105} muted />
      <Video name="G3 office" src={CLIP} trimBefore={6720} from={1113} durationInFrames={102} muted />
    </Phone>

    {/* clip 4, src 4.6–8.9: "मेरा भाई चल नहीं सकता, उसको व्हीलचेयर चाहिए" — complete take (tools: user_wheelchair.wav) */}
    <Sequence from={6} layout="none" name="User line (clip 4 audio)">
      <Audio src={staticFile("voice/user_wheelchair.wav")} />
    </Sequence>
    <Sequence from={129} layout="none" name="vo_05">
      <Audio src={staticFile("voice/vo_05.mp3")} />
    </Sequence>
    <Sequence from={906} layout="none" name="vo_06">
      <Audio src={staticFile("voice/vo_06.mp3")} />
    </Sequence>

    <Sequence durationInFrames={903} layout="none" name="Tag hindi">
      <Tag text="♿ Disability help · Hindi" />
    </Sequence>
    <Cue from={3} dur={123} who="user" text="My brother can't walk. He needs a wheelchair." />
    <Cue from={135} dur={200} who="app" text="Okay… noted: a wheelchair for your brother." sub="It works out who the help is for." />
    <Cue from={351} dur={165} who="app" text="Does your brother have a disability certificate or UDID card?" />
    <Cue from={536} dur={33} who="user" text="Not yet." />
    <Cue from={573} dur={110} who="app" text="Household income ₹15,000 a month — is that right?" sub="Every number is read back first." />
    <Cue from={690} dur={37} who="user" text="Yes, that's right." />
    <Cue from={730} dur={170} who="app" text="First, get the UDID card made — at the district hospital's medical board, or online at a CSC." />
    <Sequence from={903} durationInFrames={105} layout="none" name="Tag results">
      <Tag text="✓ What he can get" color={C.leaf} />
    </Sequence>
    <Sequence from={1008} durationInFrames={105} layout="none" name="Tag sample">
      <Tag text="📄 A sample of every paper" color={C.leaf} />
    </Sequence>
    <Sequence from={1113} durationInFrames={102} layout="none" name="Tag office">
      <Tag text="🗣 What to say at the office" color={C.leaf} />
    </Sequence>
  </Backdrop>
);
