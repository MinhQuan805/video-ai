import React from 'react';
import { Composition, registerRoot } from 'remotion';
import {
  Hook1Video,
  Hook1PaperSplitVideo,
  Hook2BRollVideo,
  TOTAL_DURATION_HOOK1,
  TOTAL_DURATION_HOOK2,
} from './TalkingHeadVideo';

const ProjectRoot: React.FC = () => <>
  <Composition id="talking-head-2026-11-22" component={Hook1Video} durationInFrames={TOTAL_DURATION_HOOK1} fps={30} width={1080} height={1920} />
  <Composition id="paper-2026-11-30" component={Hook1PaperSplitVideo} durationInFrames={TOTAL_DURATION_HOOK1} fps={30} width={1080} height={1920} />
  <Composition id="b-roll-2026-12-07" component={Hook2BRollVideo} durationInFrames={TOTAL_DURATION_HOOK2} fps={30} width={1080} height={1920} />
</>;
registerRoot(ProjectRoot);
