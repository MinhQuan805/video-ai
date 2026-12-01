import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['700', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface StepTitleProps {
  title: string;
  durationInFrames: number;
  top?: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const StepTitle: React.FC<StepTitleProps> = ({
  title,
  durationInFrames,
  top = 340,
}) => {
  const frame = useCurrentFrame();

  // Snappy Apple Ease Out entrance: 16 frames, no jitter
  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(entrance, [0, 1], [0.92, 1]);
  const translateY = interpolate(entrance, [0, 1], [24, 0]);

  // Smooth exit at the end
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        top,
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
      <h1
        style={{
          margin: 0,
          fontFamily: `${montserratFont}, sans-serif`,
          fontSize: 80,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.18,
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
