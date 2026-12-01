import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TALKING_HEAD_THEME } from './theme';

export interface CaptionPhrase {
  text: string;
  startFrame: number;
  endFrame: number;
}

export interface SubtleCaptionProps {
  phrases: CaptionPhrase[];
  topOffset?: number;
  textColor?: string;
  pillBg?: string;
}

export const SubtleCaption: React.FC<SubtleCaptionProps> = ({
  phrases,
  topOffset = 1040,
  textColor = '#F0EFEA',
  pillBg = 'rgba(0, 0, 0, 0.36)',
}) => {
  const frame = useCurrentFrame();

  const currentPhrase = phrases.find(
    (p) => frame >= p.startFrame && frame <= p.endFrame
  );

  if (!currentPhrase) {
    return null;
  }

  // Smooth 4-frame fade in and 4-frame fade out
  const fadeInFrames = 4;
  const fadeOutFrames = 4;
  const relIn = frame - currentPhrase.startFrame;
  const relOut = currentPhrase.endFrame - frame;

  let opacity = 1;
  if (relIn < fadeInFrames) {
    opacity = interpolate(relIn, [0, fadeInFrames], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (relOut < fadeOutFrames) {
    opacity = interpolate(relOut, [0, fadeOutFrames], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: topOffset,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 40px',
        opacity,
        zIndex: 35,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          padding: '10px 28px',
          borderRadius: 24,
          backgroundColor: pillBg,
          backdropFilter: 'blur(12px)',
          textAlign: 'center',
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        }}
      >
        <span
          style={{
            fontFamily: TALKING_HEAD_THEME.fonts.serif,
            fontSize: 34,
            fontWeight: 400,
            fontStyle: 'normal',
            color: textColor,
            letterSpacing: '0.02em',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
          }}
        >
          {currentPhrase.text}
        </span>
      </div>
    </div>
  );
};
