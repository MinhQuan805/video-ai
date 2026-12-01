import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandLogo, COLORS, Flip3DIn, FONTS, MaskReveal } from './common';

export const Scene2Step1Badge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Eyebrow Tag Mask Reveal
  const eyebrowProgress = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // 2. 3D Card Flip unfolding with elastic spring
  const cardSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { mass: 0.7, damping: 12, stiffness: 160 },
  });

  // 3. Step Title Mask Reveal
  const titleProgress = interpolate(frame, [12, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Exit transition
  const exitProgress = interpolate(frame, [50, 63], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.7, 0, 0.84, 0),
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.92]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 140,
        paddingRight: 140,
        paddingBottom: 80,
        boxSizing: 'border-box',
        opacity: exitOpacity,
        transform: `scale(${exitScale})`,
      }}
    >
      {/* Top Eyebrow Tag with Mask Reveal */}
      <div style={{ marginBottom: 36 }}>
        <MaskReveal progress={eyebrowProgress} direction="down">
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 30,
              fontWeight: 800,
              color: COLORS.accent,
              letterSpacing: '5px',
              textTransform: 'uppercase',
            }}
          >
            BƯỚC 01
          </div>
        </MaskReveal>
      </div>

      {/* 3D Perspective Card Flip-In */}
      <Flip3DIn progress={cardSpring} axis="Y" initialAngle={-80}>
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: 72,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45), 0 8px 24px rgba(0, 0, 0, 0.25)',
            border: '1.5px solid rgba(255, 255, 255, 0.9)',
          }}
        >
          <BrandLogo name="claude-code" size={160} />
        </div>
      </Flip3DIn>

      {/* Step Title with Mask Reveal */}
      <div style={{ marginTop: 44 }}>
        <MaskReveal progress={titleProgress} direction="up">
          <div
            style={{
              fontFamily: FONTS.title,
              fontSize: 98,
              fontWeight: 800,
              fontStyle: 'italic',
              color: '#FFFFFF',
              textShadow: '0 3px 16px rgba(0, 0, 0, 0.9), 0 0 8px rgba(0, 0, 0, 0.7)',
            }}
          >
            Cài Agent
          </div>
        </MaskReveal>
      </div>
    </AbsoluteFill>
  );
};
