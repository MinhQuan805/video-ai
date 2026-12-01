import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step1BigCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step1BigCard: React.FC<Step1BigCardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const scale = interpolate(entrance, [0, 1], [0.93, 1]);

  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  const item1Progress = interpolate(frame, [8, 24], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const item2Progress = interpolate(frame, [18, 34], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 350,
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
          width: 720,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          padding: '28px 36px',
          boxSizing: 'border-box',
          fontFamily: montserratFont,
        }}
      >
        <div
          style={{
            fontSize: 26,
            fontWeight: 900,
            color: '#1D1D1F',
            marginBottom: 20,
            letterSpacing: '-0.3px',
          }}
        >
          Ý TƯỞNG MVP
        </div>

        {/* Item 1 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 14,
            opacity: item1Progress,
            transform: `translate3d(0, ${(1 - item1Progress) * 12}px, 0)`,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: '#0071E3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0, 113, 227, 0.3)',
            }}
          >
            <FaIcon icon="check" size={18} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: '#1D1D1F' }}>
            1 Vấn đề thực tế
          </span>
        </div>

        {/* Item 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: item2Progress,
            transform: `translate3d(0, ${(1 - item2Progress) * 12}px, 0)`,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: '#34C759',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(52, 199, 89, 0.3)',
            }}
          >
            <FaIcon icon="check" size={18} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: '#1D1D1F' }}>
            Làm xong dùng ngay
          </span>
        </div>
      </div>
    </div>
  );
};
