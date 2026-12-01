import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface Step1ScopeCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step1ScopeCard: React.FC<Step1ScopeCardProps> = ({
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

  const row1 = interpolate(frame, [4, 20], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const row2 = interpolate(frame, [8, 24], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
        top: 380,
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
          width: 660,
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderRadius: 28,
          padding: '28px 32px',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.24), 0 2px 8px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#0071E3',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
            }}
          >
            BƯỚC 01 • PHẠM VI Ý TƯỞNG
          </span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#86868B',
            }}
          >
            Bản MVP
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: '#F5F5F7',
            borderRadius: 18,
            padding: '16px 20px',
            opacity: row1,
            transform: `translate3d(0, ${interpolate(row1, [0, 1], [12, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              backgroundColor: '#0071E3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="lightbulb" size={18} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: '#1D1D1F' }}>
            Vấn đề thực tế gặp hằng ngày
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: '#F5F5F7',
            borderRadius: 18,
            padding: '16px 20px',
            opacity: row2,
            transform: `translate3d(0, ${interpolate(row2, [0, 1], [12, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              backgroundColor: '#34C759',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="bolt" size={18} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: '#1D1D1F' }}>
            Đủ nhỏ để làm và dùng thử ngay
          </span>
        </div>
      </div>
    </div>
  );
};
