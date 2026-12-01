import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface HookBadgeProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const HookBadge: React.FC<HookBadgeProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  // Snappy Apple Ease Out entrance: 16 frames, no jitter
  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1]);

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
        top: 330,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderRadius: 24,
          padding: '16px 28px',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow:
            '0 20px 40px rgba(0, 0, 0, 0.22), 0 2px 8px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          fontFamily: montserratFont,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: '#0071E3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0, 113, 227, 0.35)',
          }}
        >
          <FaIcon icon="code" size={20} color="#FFFFFF" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: '#1D1D1F',
              letterSpacing: '-0.4px',
              fontFamily: montserratFont,
            }}
          >
            5 Bước Tự Làm App Cùng AI
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: '#636366',
              letterSpacing: '0.4px',
              fontFamily: montserratFont,
            }}
          >
            Chưa biết code vẫn tự làm được
          </span>
        </div>
      </div>
    </div>
  );
};
