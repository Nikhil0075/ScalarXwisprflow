import { Audio, Video } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Cue, Tag } from "../components/Caption";
import { Phone } from "../components/Phone";
import { C } from "../theme";

const CLIP = staticFile("clips/03_farmer_odia.mp4");

/** Clip 3: Odia sharecropper asking about crop insurance (≈18 s). */
export const Odia: React.FC = () => (
  <Backdrop>
    <Phone>
      {/* src 15.4–20.9 — "ମୁଁ ଭାଗ ଚାଷ କରେ, ଫସଲ ନଷ୍ଟ ହେଲେ ବୀମା ମିଳିବ କି?" */}
      <Video name="Ask (Odia)" src={CLIP} trimBefore={462} playbackRate={1.1} durationInFrames={150} />
      {/* src 21.0–30.6 — thinking and the follow-up question, quiet under vo_08 */}
      <Video name="Under vo_08" src={CLIP} trimBefore={630} from={150} durationInFrames={289} volume={0.1} />
      {/* src 54.0–58.15 — "ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନାରେ ଆପଣ ଯୋଗ୍ୟ ଲାଗୁଛନ୍ତି" */}
      <Video name="Answer (Odia)" src={CLIP} trimBefore={1620} playbackRate={1.1} from={439} durationInFrames={113} />
    </Phone>
    <Sequence from={153} layout="none" name="vo_08">
      <Audio src={staticFile("voice/vo_08.mp3")} />
    </Sequence>
    <Tag text="🌾 Farmers · ଓଡ଼ିଆ (Odia)" color={C.leaf} />
    <Cue from={4} dur={146} who="user" text="I'm a sharecropper. My crop was ruined — will I get insurance?" sub="ମୁଁ ଭାଗ ଚାଷ କରେ, ଫସଲ ନଷ୍ଟ ହେଲେ ବୀମା ମିଳିବ କି?" />
    <Cue from={442} dur={108} who="app" text="You look eligible for the PM Fasal Bima Yojana (crop insurance)." sub="ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନାରେ ଆପଣ ଯୋଗ୍ୟ ଲାଗୁଛନ୍ତି।" />
  </Backdrop>
);
