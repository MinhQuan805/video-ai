import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { BROLL_THEME } from './theme';
import { BrollSequence, BrollShot } from './BrollSequence';

export interface BrollLayoutProps {
  shots: BrollShot[];
  audioSrc?: string;
  children?: React.ReactNode;
}

export const BrollLayout: React.FC<BrollLayoutProps> = ({
  shots,
  audioSrc,
  children,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      {/* 1. Multi-Cam B-Roll Sequence Background */}
      <BrollSequence shots={shots} />

      {/* 2. Soft Vignette Overlay to enhance legibility of center card & captions */}
      <AbsoluteFill
        style={{
          background: BROLL_THEME.colors.vignetteOverlay,
          pointerEvents: 'none',
        }}
      />

      {/* 3. Audio Voiceover */}
      {audioSrc && (
        <Audio src={audioSrc.startsWith('http') ? audioSrc : staticFile(audioSrc)} />
      )}

      {/* 4. Center Cards & Overlays */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
