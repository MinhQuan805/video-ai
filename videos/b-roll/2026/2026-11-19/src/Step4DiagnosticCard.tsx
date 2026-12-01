import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface Step4DiagnosticCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step4DiagnosticCard: React.FC<Step4DiagnosticCardProps> = ({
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

  // Bug row reveals early (frame 6)
  const bugRowProgress = interpolate(frame, [6, 22], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // AI Fix row reveals at frame 34
  const fixRowProgress = interpolate(frame, [34, 50], [0, 1], {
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
          padding: '24px 28px',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          boxSizing: 'border-box',
        }}
      >
        {/* Header Pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: '#EA580C',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            BƯỚC 04 • PHẢN HỒI LỖI
          </span>
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: '#86868B',
            }}
          >
            Vòng lặp sửa nhanh
          </span>
        </div>

        {/* Step 1: Issue detected */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(255, 59, 48, 0.08)',
            border: '1px solid rgba(255, 59, 48, 0.2)',
            borderRadius: 16,
            padding: '16px 20px',
            opacity: bugRowProgress,
            transform: `translate3d(0, ${interpolate(bugRowProgress, [0, 1], [10, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              backgroundColor: '#FF3B30',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="triangleExclamation" size={16} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 21, fontWeight: 800, color: '#1D1D1F' }}>
            Lỗi nút lưu dữ liệu chưa nhận
          </span>
        </div>

        {/* Arrow connector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            color: '#86868B',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          <FaIcon icon="arrowDown" size={14} color="#86868B" />
          <span>Báo lỗi ngắn gọn cho AI sửa</span>
        </div>

        {/* Step 2: Resolved by AI */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(52, 199, 89, 0.1)',
            border: '1px solid rgba(52, 199, 89, 0.25)',
            borderRadius: 16,
            padding: '16px 20px',
            opacity: fixRowProgress,
            transform: `translate3d(0, ${interpolate(fixRowProgress, [0, 1], [10, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              backgroundColor: '#34C759',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="circleCheck" size={16} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 21, fontWeight: 800, color: '#1D1D1F' }}>
            AI đã fix code &amp; hoạt động trơn tru
          </span>
        </div>
      </div>
    </div>
  );
};
