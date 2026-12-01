import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface VoiceWaveformPillProps {
  delay?: number;
  width?: number;
  height?: number;
  scale?: number;
  barColor?: string;
  activeBarColor?: string;
  badgeBg?: string;
  badgeIcon?: React.ReactNode;
  barsCount?: number;
  barWidth?: number;
  barGap?: number;
  isPlaying?: boolean;
  progress?: number;
  durationText?: string;
  style?: React.CSSProperties;
}

// Default realistic speech waveform pattern (normalized amplitudes 0.1 to 1.0)
const DEFAULT_SPEECH_PATTERN = [
  0.18, 0.22, 0.16, 0.28, 0.38, 0.32, 0.48, 0.62, 0.85, 0.92,
  0.78, 0.95, 0.88, 0.76, 0.82, 0.9, 0.72, 0.64, 0.78, 0.58,
  0.46, 0.38, 0.28, 0.22, 0.16, 0.16, 0.14,
];

export const VoiceWaveformPill: React.FC<VoiceWaveformPillProps> = ({
  delay = 0,
  width = 560,
  height = 72,
  scale = 1,
  barColor = '#C6532A',
  activeBarColor,
  badgeBg = '#FAF5F0',
  badgeIcon,
  barWidth = 4,
  barGap = 6,
  isPlaying = true,
  progress,
  durationText,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { mass: 0.6, damping: 14, stiffness: 180 },
  });

  const activeColor = activeBarColor || barColor;
  const maxBarHeight = height * 0.58;

  // Auto-calculated playhead progress if not explicitly passed
  const playhead =
    progress !== undefined
      ? progress
      : interpolate(frame, [delay + 10, delay + 120], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        boxShadow:
          '0 12px 34px rgba(26, 24, 22, 0.08), 0 2px 8px rgba(26, 24, 22, 0.04)',
        border: '1.5px solid rgba(26, 24, 22, 0.06)',
        padding: '0 22px 0 16px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transform: `scale(${entrance * scale}) translateY(${(1 - entrance) * 16}px)`,
        opacity: entrance,
        ...style,
      }}
    >
      {/* Left Icon Badge (Warm rounded disc) */}
      <div
        style={{
          width: height - 24,
          height: height - 24,
          borderRadius: (height - 24) / 2,
          backgroundColor: badgeBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {badgeIcon ? (
          badgeIcon
        ) : (
          // Default: Elegant Claude asterisk SVG in terracotta
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
              stroke={barColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Center Waveform Bars */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: barGap,
          flex: 1,
          height: '100%',
          padding: '0 18px',
        }}
      >
        {DEFAULT_SPEECH_PATTERN.map((amp, idx) => {
          // Staggered reveal per bar
          const barEntrance = spring({
            frame: Math.max(0, frame - (delay + 6 + idx * 0.8)),
            fps,
            config: { mass: 0.4, damping: 10, stiffness: 220 },
          });

          // Organic speech oscillation while playing
          const speechPulse = isPlaying
            ? 0.8 + Math.sin(frame * 0.18 + idx * 0.45) * 0.22
            : 1;

          const h = Math.max(4, amp * maxBarHeight * speechPulse * barEntrance);
          const isPassed = idx / DEFAULT_SPEECH_PATTERN.length <= playhead;

          return (
            <div
              key={idx}
              style={{
                width: barWidth,
                height: h,
                borderRadius: barWidth / 2,
                backgroundColor: isPassed ? activeColor : barColor,
                opacity: isPassed ? 1 : 0.45,
                transition: 'height 0.05s ease, opacity 0.1s ease',
              }}
            />
          );
        })}
      </div>

      {/* Optional Right Duration Text */}
      {durationText && (
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace, sans-serif',
            fontSize: 16,
            fontWeight: 700,
            color: '#8E989D',
            letterSpacing: 0.5,
            marginLeft: 8,
            flexShrink: 0,
          }}
        >
          {durationText}
        </div>
      )}
    </div>
  );
};
