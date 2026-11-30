import { Composition, Folder, Still } from "remotion";
import { SahayakDemo } from "./SahayakDemo";
import { Thumbnail } from "./Thumbnail";
import { Aadhaar } from "./scenes/Aadhaar";
import { Disability } from "./scenes/Disability";
import { EndCard } from "./scenes/EndCard";
import { FollowUp } from "./scenes/FollowUp";
import { Hook } from "./scenes/Hook";
import { HowItWorks } from "./scenes/HowItWorks";
import { Odia } from "./scenes/Odia";
import { Problem } from "./scenes/Problem";
import { Safety } from "./scenes/Safety";
import { Title } from "./scenes/Title";
import { Vision } from "./scenes/Vision";

const base = { width: 1920, height: 1080, fps: 30 } as const;

// Scene lengths (frames) — keep in sync with SahayakDemo.tsx.
// Total = sum − 10 fades × 8 = 5448 − 80 = 5368 frames = 2:58.9
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SahayakDemo" component={SahayakDemo} durationInFrames={5368} {...base} />
    <Still id="Thumbnail" component={Thumbnail} width={1920} height={1080} />
    <Folder name="Scenes">
      <Composition id="Hook" component={Hook} durationInFrames={200} {...base} />
      <Composition id="Problem" component={Problem} durationInFrames={664} {...base} />
      <Composition id="Title" component={Title} durationInFrames={298} {...base} />
      <Composition id="Disability" component={Disability} durationInFrames={1218} {...base} />
      <Composition id="FollowUp" component={FollowUp} durationInFrames={484} {...base} />
      <Composition id="Odia" component={Odia} durationInFrames={554} {...base} />
      <Composition id="Aadhaar" component={Aadhaar} durationInFrames={442} {...base} />
      <Composition id="HowItWorks" component={HowItWorks} durationInFrames={360} {...base} />
      <Composition id="Safety" component={Safety} durationInFrames={376} {...base} />
      <Composition id="Vision" component={Vision} durationInFrames={574} {...base} />
      <Composition id="EndCard" component={EndCard} durationInFrames={278} {...base} />
    </Folder>
  </>
);
