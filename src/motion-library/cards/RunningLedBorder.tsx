import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface RunningLedBorderProps {
  width: number;
  height: number;
  borderRadius?: number;
  color?: string;
  glowColor?: string;
  baseBorderColor?: string;
  id?: string;
  strokeWidth?: number;
}

export const RunningLedBorder: React.FC<RunningLedBorderProps> = ({
  width,
  height,
  borderRadius = 28,
  color = '#0066FF',
  glowColor = 'rgba(56, 189, 248, 0.7)',
  baseBorderColor = 'rgba(255, 255, 255, 0.08)',
  id = 'led',
  strokeWidth = 2,
}) => {
  const frame = useCurrentFrame();

  const inset = strokeWidth / 2;
  const w = width - strokeWidth;
  const h = height - strokeWidth;
  const r = Math.max(0, borderRadius - inset);

  const straightWidth = Math.max(0, w - 2 * r);
  const straightHeight = Math.max(0, h - 2 * r);
  const cornerArc = (Math.PI / 2) * r;
  const perimeter = 2 * straightWidth + 2 * straightHeight + 4 * cornerArc;

  const cycleFrames = 90;
  const t = (frame % cycleFrames) / cycleFrames;
  const headPos = t * perimeter;

  const pulse = 0.85 + Math.sin(frame * 0.2) * 0.15;
  const gradientId = `running-led-${id}`;

  const pathD = `
    M ${inset + r} ${inset}
    H ${inset + r + straightWidth}
    A ${r} ${r} 0 0 1 ${inset + w} ${inset + r}
    V ${inset + r + straightHeight}
    A ${r} ${r} 0 0 1 ${inset + r + straightWidth} ${inset + h}
    H ${inset + r}
    A ${r} ${r} 0 0 1 ${inset} ${inset + r + straightHeight}
    V ${inset + r}
    A ${r} ${r} 0 0 1 ${inset + r} ${inset}
    Z
  `.replace(/\s+/g, ' ').trim();

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 5,
        overflow: 'visible',
      }}
      width={width}
      height={height}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0066FF" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Subtle track border */}
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={1}
        strokeOpacity={0.15}
      />

      {/* Primary Running Beam */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeDasharray={`${perimeter * 0.18} ${perimeter * 0.82}`}
        strokeDashoffset={-headPos}
        strokeLinecap="round"
        style={{
          filter: `drop-shadow(0 0 8px ${glowColor}) drop-shadow(0 0 16px ${color})`,
        }}
      />

      {/* Secondary Opposite Beam */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth * 0.9}
        strokeDasharray={`${perimeter * 0.14} ${perimeter * 0.86}`}
        strokeDashoffset={-(headPos + perimeter * 0.5)}
        strokeLinecap="round"
        opacity={pulse * 0.85}
        style={{
          filter: `drop-shadow(0 0 6px ${glowColor})`,
        }}
      />
    </svg>
  );
};
