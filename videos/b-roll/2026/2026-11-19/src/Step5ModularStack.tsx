import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step5ModularStackProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step5ModularStack: React.FC<Step5ModularStackProps> = ({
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

  const block1 = interpolate(frame, [4, 18], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const block2 = interpolate(frame, [16, 30], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const block3 = interpolate(frame, [28, 42], [0, 1], {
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
        top: 360,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 660,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          padding: '20px 24px',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          boxSizing: 'border-box',
          fontFamily: montserratFont,
        }}
      >
        {/* Modular Layer 1 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#F5F5F7',
            borderRadius: 14,
            padding: '12px 18px',
            opacity: block1,
            transform: `translate3d(0, ${interpolate(block1, [0, 1], [8, 0])}px, 0)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                backgroundColor: '#0071E3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="box" size={14} color="#FFFFFF" />
            </div>
            <span style={{ fontSize: 19, fontWeight: 800, color: '#1D1D1F' }}>
              v1.0 Core Chạy Ổn Định
            </span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#34C759' }}>Hoàn tất</span>
        </div>

        {/* Modular Layer 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#F5F5F7',
            borderRadius: 14,
            padding: '12px 18px',
            opacity: block2,
            transform: `translate3d(0, ${interpolate(block2, [0, 1], [8, 0])}px, 0)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                backgroundColor: '#AF52DE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="plus" size={14} color="#FFFFFF" />
            </div>
            <span style={{ fontSize: 19, fontWeight: 800, color: '#1D1D1F' }}>
              +1 Tính Năng Mới
            </span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#AF52DE' }}>Nâng cấp</span>
        </div>

        {/* Modular Layer 3 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(52, 199, 89, 0.08)',
            border: '1px solid rgba(52, 199, 89, 0.25)',
            borderRadius: 14,
            padding: '12px 18px',
            opacity: block3,
            transform: `translate3d(0, ${interpolate(block3, [0, 1], [8, 0])}px, 0)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                backgroundColor: '#34C759',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="shieldHalved" size={14} color="#FFFFFF" />
            </div>
            <span style={{ fontSize: 19, fontWeight: 800, color: '#1D1D1F' }}>
              Kiểm Tra Xong Mới Làm Tiếp
            </span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#34C759' }}>Bền vững</span>
        </div>
      </div>
    </div>
  );
};
