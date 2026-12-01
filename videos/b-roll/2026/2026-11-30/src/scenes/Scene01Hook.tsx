import React from 'react';
import { AbsoluteFill } from 'remotion';
import { HookTitleOverlay } from '../HookTitleOverlay';

/**
 * Scene 01 — Hook (0 -> 178f | 0.00s -> 5.93s)
 * Pure sharp B-roll with Hook typography ONLY (no motion graphics, no captions).
 */
export const Scene01Hook: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <HookTitleOverlay durationInFrames={178} />
    </AbsoluteFill>
  );
};
