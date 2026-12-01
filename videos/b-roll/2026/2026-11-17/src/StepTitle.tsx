import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['700', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface StepTitleProps {
  title: string;
  durationInFrames: number;
}

export const StepTitle: React.FC<StepTitleProps> = ({
  title,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth spring entrance
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(entrance, [0, 1], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth exit at the end
  const exitStart = durationInFrames - 12;
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        top: 340,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Clean Large Title (Pure White, Soft subtle shadow, Safe Column for Mobile) */}
      <h1
        style={{
          margin: 0,
          fontFamily: `${montserratFont}, sans-serif`,
          fontSize: 82,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.15,
          letterSpacing: '-1.2px',
          textAlign: 'center',
          textTransform: 'none',
          textShadow:
            '0 2px 8px rgba(0, 0, 0, 0.85), 0 6px 24px rgba(0, 0, 0, 0.70), 0 0 18px rgba(0, 0, 0, 0.60)',
          maxWidth: 840,
          padding: '0 40px',
        }}
      >
        {title}
      </h1>
    </div>
  );
};
