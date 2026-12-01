import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface RunningLedBorderProps {
  width: number;
  height: number;
  borderRadius?: number;
  color?: string; // Default bright orange: '#FF6B00'
  speed?: number; // Pixels per frame, default: 4 (gentle)
  ledLength?: number; // Length of the glowing bead, default: 140
  strokeWidth?: number; // Default: 2.5
  baseBorderColor?: string; // Subtle outline: 'rgba(255, 107, 0, 0.25)'
  id?: string;
}

/**
 * RunningLedBorder: Đường viền LED màu cam chạy nhẹ nhẹ quanh thẻ (Apple/Nick Saraev style)
 * Thiết kế tinh tế, ánh sáng mềm mại (soft diffuse bloom), 2 vệt sáng lướt êm đối xứng.
 */
export const RunningLedBorder: React.FC<RunningLedBorderProps> = ({
  width,
  height,
  borderRadius = 24,
  color = '#FF6B00',
  speed = 4,
  ledLength = 140,
  strokeWidth = 2.5,
  baseBorderColor = 'rgba(255, 107, 0, 0.22)',
  id = 'led',
}) => {
  const frame = useCurrentFrame();

  // Chu vi hình chữ nhật bo góc
  const straightX = Math.max(0, width - 2 * borderRadius);
  const straightY = Math.max(0, height - 2 * borderRadius);
  const perimeter = 2 * straightX + 2 * straightY + 2 * Math.PI * borderRadius;

  // 2 vệt sáng đối xứng chạy êm ái quanh chu vi
  const halfPerimeter = perimeter / 2;
  const gap = Math.max(10, halfPerimeter - ledLength);
  const dashArray = `${ledLength} ${gap}`;
  const offset = -(frame * speed) % perimeter;

  const filterId = `led-glow-${id}`;
  const gradId = `led-grad-${id}`;

  return (
    <svg
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 40,
        overflow: 'visible',
      }}
    >
      <defs>
        {/* Soft diffuse bloom filter */}
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Gradient màu cam với tâm sáng rực rỡ */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFA439" />
          <stop offset="50%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FF4500" />
        </linearGradient>
      </defs>

      {/* 1. Đường viền cơ bản thanh mảnh màu cam nhạt */}
      {baseBorderColor && (
        <rect
          x={strokeWidth / 2}
          y={strokeWidth / 2}
          width={width - strokeWidth}
          height={height - strokeWidth}
          rx={borderRadius}
          ry={borderRadius}
          fill="none"
          stroke={baseBorderColor}
          strokeWidth={1.5}
        />
      )}

      {/* 2. Vệt LED cam chạy nhẹ nhẹ xung quanh viền */}
      <rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={width - strokeWidth}
        height={height - strokeWidth}
        rx={borderRadius}
        ry={borderRadius}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        strokeDashoffset={offset}
        strokeLinecap="round"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
};
