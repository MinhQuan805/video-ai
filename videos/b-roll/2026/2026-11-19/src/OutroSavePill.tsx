import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface OutroSavePillProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const OutroSavePill: React.FC<OutroSavePillProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  const pulse = Math.sin(frame * 0.12) * 0.03;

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
        top: 390,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale + pulse})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: '#FFFFFF',
          borderRadius: 36,
          padding: '20px 36px',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.35), 0 2px 10px rgba(0, 0, 0, 0.08)',
          border: '1.5px solid rgba(255, 255, 255, 0.9)',
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            backgroundColor: '#0071E3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(0, 113, 227, 0.4)',
          }}
        >
          <FaIcon icon="bookmark" size={22} color="#FFFFFF" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 24, fontWeight: 900, color: '#1D1D1F' }}>
            LƯU LẠI ĐỂ LÀM THEO
          </span>
          <span style={{ fontSize: 15, fontWeight: 600, color: '#86868B' }}>
            Bắt đầu dự án app đầu tiên của bạn
          </span>
        </div>
      </div>
    </div>
  );
};
