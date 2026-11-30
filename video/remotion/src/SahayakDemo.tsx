import { fade } from "@remotion/transitions/fade";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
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

/** 8-frame cross-fade between scenes (each one shortens the total by 8 frames). */
export const FADE = 8;
const t = () => fade();
const timing = () => linearTiming({ durationInFrames: FADE });

/** The full submission video. Scene lengths match the compositions in Root.tsx. */
export const SahayakDemo: React.FC = () => (
  <TransitionSeries name="Demo timeline">
    <TransitionSeries.Sequence name="Hook" durationInFrames={200}>
      <Hook />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Problem" durationInFrames={664}>
      <Problem />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Title" durationInFrames={298}>
      <Title />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Disability (Hindi)" durationInFrames={1218}>
      <Disability />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Follow-up" durationInFrames={484}>
      <FollowUp />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Odia farmer" durationInFrames={554}>
      <Odia />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Aadhaar QR" durationInFrames={442}>
      <Aadhaar />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="How it works" durationInFrames={360}>
      <HowItWorks />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Safety" durationInFrames={376}>
      <Safety />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="Vision + keyless" durationInFrames={574}>
      <Vision />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={t()} timing={timing()} />
    <TransitionSeries.Sequence name="End card" durationInFrames={278}>
      <EndCard />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
