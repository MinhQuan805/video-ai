import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Hook1Video, Hook2Video, TOTAL_DURATION_HOOK1, TOTAL_DURATION_HOOK2 } from './TalkingHeadVideo';

const ProjectRoot: React.FC = () => <>
  <Composition id="talking-head-2026-11-22-hook1" component={Hook1Video} durationInFrames={TOTAL_DURATION_HOOK1} fps={30} width={1080} height={1920} />
  <Composition id="talking-head-2026-11-22-hook2" component={Hook2Video} durationInFrames={TOTAL_DURATION_HOOK2} fps={30} width={1080} height={1920} />
</>;
registerRoot(ProjectRoot);
