import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface PaperFeatureDraftCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const PaperFeatureDraftCard: React.FC<PaperFeatureDraftCardProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [35, 0]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  // Line 1 Drawing: Frame 10 to 28
  const line1Progress = interpolate(frame, [10, 28], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 2 Drawing: Frame 28 to 48
  const line2Progress = interpolate(frame, [28, 48], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isLine2Active = frame >= 28 && frame <= 50;
  const pencilX = interpolate(line2Progress, [0, 1], [32, 420]);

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
      {/* Tactile Paper Sheet */}
      <div
        style={{
          position: 'relative',
          width: 680,
          backgroundColor: '#FCFAF6',
          borderRadius: 24,
          border: '1.5px solid rgba(0, 0, 0, 0.08)',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          padding: '24px 32px 30px 32px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          fontFamily: montserratFont,
        }}
      >
        {/* Top Binder Clip */}
        <div
          style={{
            position: 'absolute',
            top: -14,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 76,
            height: 22,
            backgroundColor: '#1D1D1F',
            borderRadius: 11,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
            zIndex: 10,
          }}
        />

        {/* Document Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1.5px dashed rgba(0, 0, 0, 0.12)',
            paddingBottom: 12,
            marginTop: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FaIcon icon="fileLines" size={16} color="#D97706" />
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 16,
                fontWeight: 800,
                color: '#1D1D1F',
              }}
            >
              notion-draft.md
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#0071E3',
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
            }}
          >
            TÍNH NĂNG CỐT LÕI
          </span>
        </div>

        {/* Feature Item 1 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            borderRadius: 14,
            padding: '14px 18px',
            opacity: line1Progress,
            transform: `translate3d(0, ${interpolate(line1Progress, [0, 1], [8, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              backgroundColor: '#0071E3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="check" size={14} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#1D1D1F' }}>
            1. Ghi chú cá nhân
          </span>
        </div>

        {/* Feature Item 2 with Pencil Draw */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            borderRadius: 14,
            padding: '14px 18px',
            opacity: line2Progress,
            transform: `translate3d(0, ${interpolate(line2Progress, [0, 1], [8, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              backgroundColor: '#34C759',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="check" size={14} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#1D1D1F' }}>
            2. Bộ lọc phân loại
          </span>

          {/* Animated Pencil writing indicator */}
          {isLine2Active && (
            <div
              style={{
                position: 'absolute',
                left: pencilX,
                top: -12,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#1D1D1F',
                color: '#FFFFFF',
                borderRadius: 8,
                padding: '4px 10px',
                fontSize: 12,
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                transform: 'translateY(-50%)',
              }}
            >
              <FaIcon icon="pencil" size={11} color="#FFD60A" />
              <span>Ghi nháp...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
