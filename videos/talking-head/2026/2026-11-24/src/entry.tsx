import React from 'react';
import { Composition, registerRoot } from 'remotion';
import {
  Hook1Video,
  Hook2PaperSplitVideo,
  Hook1BRollVideo,
  TOTAL_DURATION_HOOK1,
  TOTAL_DURATION_HOOK2,
} from './TalkingHeadVideo';

const ProjectRoot: React.FC = () => (
  <>
    <Composition
      id="talking-head-2026-11-24"
      component={Hook1Video}
      durationInFrames={TOTAL_DURATION_HOOK1}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="paper-2026-12-21"
      component={Hook2PaperSplitVideo}
      durationInFrames={TOTAL_DURATION_HOOK2}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="b-roll-2026-12-28"
      component={Hook1BRollVideo}
      durationInFrames={TOTAL_DURATION_HOOK1}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);

registerRoot(ProjectRoot);
