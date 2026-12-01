import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SPRING_PRESETS } from '../core/tokens';

export interface DraftIterationCompareProps {
  delay?: number;
  width?: number;
  height?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * DraftIterationCompare: Two scrapped draft paper sheets with diagonal slash strikes (/)
 * contrasted against a pristine, structured master card with orange bullet points.
 */
export const DraftIterationCompare: React.FC<DraftIterationCompareProps> = ({
  delay = 0,
  width = 680,
  height = 420,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Staggered sheet 1 and 2 appearances
  const sheet1Spring = spring({ frame: Math.max(0, frame - delay - 4), fps, config: SPRING_PRESETS.pop });
  const sheet2Spring = spring({ frame: Math.max(0, frame - delay - 14), fps, config: SPRING_PRESETS.pop });

  // Diagonal slash draws
  const slash1Progress = interpolate(frame, [delay + 12, delay + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slash2Progress = interpolate(frame, [delay + 24, delay + 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Master card drops in with spring
  const masterSpring = spring({
    frame: Math.max(0, frame - delay - 36),
    fps,
    config: { damping: 13, mass: 0.7, stiffness: 170 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.92, 1]) * scale})`,
        opacity: entrance,
        ...style,
      }}
    >
      {/* LEFT: 2 REJECTED DRAFT SHEETS */}
      {/* 1. Rejected Sheet 1 (Top Left, rotated -8 deg) */}
      <div
        style={{
          position: 'absolute',
          left: 10,
          top: 30,
          width: 190,
          height: 240,
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          border: '1.5px solid rgba(26,24,22,0.12)',
          boxShadow: '0 12px 30px rgba(26,24,22,0.08)',
          transform: `rotate(-8deg) scale(${sheet1Spring})`,
          opacity: sheet1Spring,
          padding: '16px 18px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          zIndex: 5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: '#716E68' }} />
          <div style={{ height: 8, width: 70, borderRadius: 4, backgroundColor: '#716E68' }} />
        </div>
        <div style={{ height: 6, width: '90%', borderRadius: 3, backgroundColor: '#D4CFCA' }} />
        <div style={{ height: 6, width: '75%', borderRadius: 3, backgroundColor: '#D4CFCA' }} />

        {/* Diagonal Slash Line */}
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          viewBox="0 0 190 240"
        >
          <line
            x1="35"
            y1="210"
            x2="155"
            y2="30"
            stroke="#1A1816"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="240"
            strokeDashoffset={(1 - slash1Progress) * 240}
          />
        </svg>
      </div>

      {/* 2. Rejected Sheet 2 (Bottom Left, rotated -4 deg) */}
      <div
        style={{
          position: 'absolute',
          left: 20,
          top: 170,
          width: 190,
          height: 240,
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          border: '1.5px solid rgba(26,24,22,0.12)',
          boxShadow: '0 14px 34px rgba(26,24,22,0.08)',
          transform: `rotate(-4deg) scale(${sheet2Spring})`,
          opacity: sheet2Spring,
          padding: '16px 18px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          zIndex: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: '#716E68' }} />
          <div style={{ height: 8, width: 70, borderRadius: 4, backgroundColor: '#716E68' }} />
        </div>
        <div style={{ height: 6, width: '90%', borderRadius: 3, backgroundColor: '#D4CFCA' }} />
        <div style={{ height: 6, width: '75%', borderRadius: 3, backgroundColor: '#D4CFCA' }} />

        {/* Diagonal Slash Line */}
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          viewBox="0 0 190 240"
        >
          <line
            x1="35"
            y1="210"
            x2="155"
            y2="30"
            stroke="#1A1816"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="240"
            strokeDashoffset={(1 - slash2Progress) * 240}
          />
        </svg>
      </div>

      {/* RIGHT: PRISTINE FINAL DOCUMENT CARD */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          top: 10,
          width: 380,
          height: 400,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          border: '2px solid rgba(26,24,22,0.12)',
          boxShadow: '0 24px 60px rgba(26,24,22,0.14)',
          padding: '32px 36px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          transform: `translateY(${interpolate(masterSpring, [0, 1], [60, 0])}px) scale(${masterSpring})`,
          opacity: masterSpring,
          zIndex: 15,
        }}
      >
        {/* Header: Dark app box + title bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, backgroundColor: '#1E1D1B' }} />
          <div style={{ height: 12, width: 160, borderRadius: 6, backgroundColor: '#1E1D1B' }} />
        </div>

        {/* 4 Bullet Points with Terracotta Dots */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 10 }}>
          {[92, 78, 88, 65].map((widthPercent, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: COLORS.terracotta,
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  height: 10,
                  width: `${widthPercent}%`,
                  borderRadius: 5,
                  backgroundColor: '#1E1D1B',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
