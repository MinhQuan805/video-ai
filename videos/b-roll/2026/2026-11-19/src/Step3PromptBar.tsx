import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface Step3PromptBarProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step3PromptBar: React.FC<Step3PromptBarProps> = ({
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

  // Prompt typing effect: starts at frame 12, types full string by frame 48
  const fullPrompt = 'Tạo app ghi chú tối giản: phân loại thẻ & thêm nhanh';
  const typeProgress = interpolate(frame, [12, 48], [0, fullPrompt.length], {
    easing: Easing.linear,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const typedLength = Math.floor(typeProgress);
  const displayedPrompt = fullPrompt.slice(0, typedLength);

  const isBlinkingCursor = Math.floor(frame / 8) % 2 === 0;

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                backgroundColor: '#D97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="terminal" size={14} color="#FFFFFF" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#1D1D1F' }}>
              Claude Code • AI Generator
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#34C759',
              backgroundColor: 'rgba(52, 199, 89, 0.12)',
              padding: '4px 10px',
              borderRadius: 8,
            }}
          >
            Sẵn sàng nhận lệnh
          </span>
        </div>

        {/* Prompt Input Box */}
        <div
          style={{
            backgroundColor: '#F5F5F7',
            borderRadius: 16,
            padding: '16px 20px',
            border: '1.5px solid #E5E5EA',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minHeight: 32 }}>
            <span style={{ color: '#0071E3', fontWeight: 800, fontSize: 20 }}>&gt;</span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 20,
                fontWeight: 700,
                color: '#1D1D1F',
                letterSpacing: '-0.2px',
              }}
            >
              {displayedPrompt}
            </span>
            {frame < 60 && (
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 22,
                  backgroundColor: '#0071E3',
                  opacity: isBlinkingCursor ? 1 : 0,
                  marginLeft: 2,
                }}
              />
            )}
          </div>

          {/* Send Button */}
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: frame >= 48 ? '#0071E3' : '#E5E5EA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: frame >= 48 ? '0 4px 14px rgba(0, 113, 227, 0.4)' : 'none',
              transform: frame >= 48 ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.2s ease',
            }}
          >
            <FaIcon icon="arrowUp" size={18} color={frame >= 48 ? '#FFFFFF' : '#86868B'} />
          </div>
        </div>

        {/* Tip Footnote */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaIcon icon="lightbulb" size={14} color="#0071E3" />
          <span style={{ fontSize: 15, fontWeight: 600, color: '#86868B' }}>
            Nói rõ công nghệ (Next.js, Tailwind) và tính năng cần ưu tiên
          </span>
        </div>
      </div>
    </div>
  );
};
