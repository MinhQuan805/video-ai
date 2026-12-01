import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';

export interface KineticTitleBadgeProps {
  step?: string;
  category?: string;
  mainText?: string;
  accentText?: string;
  delay?: number;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

/**
 * KineticTitleBadge: High-end editorial header block with step pill badge,
 * category tracking, and contrasting serif/sans bold text with terracotta accent.
 */
export const KineticTitleBadge: React.FC<KineticTitleBadgeProps> = ({
  step,
  category,
  mainText = 'Hợp nhất dữ liệu',
  accentText = 'tức thì',
  delay = 0,
  align = 'center',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
        opacity: entrance,
        gap: 8,
        ...style,
      }}
    >
      {/* Eyebrow Pill */}
      {(step || category) && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${COLORS.cardBorder}`,
            padding: '6px 16px',
            borderRadius: 999,
            boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
          }}
        >
          {step && (
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                color: COLORS.terracotta,
                letterSpacing: 1,
              }}
            >
              {step}
            </span>
          )}
          {step && category && (
            <span style={{ color: COLORS.inkMuted, fontSize: 11 }}>•</span>
          )}
          {category && (
            <span
              style={{
                fontFamily: FONTS.inter,
                fontSize: 12,
                fontWeight: 700,
                color: COLORS.inkSecondary,
              }}
            >
              {category}
            </span>
          )}
        </div>
      )}

      {/* Main Headline */}
      <div
        style={{
          fontFamily: FONTS.frauncesNormal || FONTS.title,
          fontSize: 48,
          fontWeight: 800,
          color: COLORS.inkPrimary,
          lineHeight: 1.15,
          letterSpacing: -1,
        }}
      >
        <span>{mainText} </span>
        {accentText && (
          <span style={{ color: COLORS.terracotta }}>{accentText}</span>
        )}
      </div>
    </div>
  );
};
