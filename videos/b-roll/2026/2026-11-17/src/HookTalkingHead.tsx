import React from 'react';
import { AbsoluteFill, Loop, OffthreadVideo, staticFile } from 'remotion';

export const HookTalkingHead: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Loop durationInFrames={39}>
        <OffthreadVideo
          src={staticFile('videos/b-roll/2026-11-17/hook_source.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Loop>
    </AbsoluteFill>
  );
};
