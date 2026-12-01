import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface PromptInputBarProps {
  promptText?: string;
  buttonText?: string;
  buttonColor?: string;
  icon?: React.ReactNode;
  delay?: number;
  typeSpeed?: number;
  width?: number;
  height?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export const PromptInputBar: React.FC<PromptInputBarProps> = ({
  promptText = 'AI Agent',
  buttonText = 'Gửi',
  buttonColor = '#C6532A',
  icon,
  delay = 0,
  typeSpeed = 2.5,
  width = 620,
  height = 96,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { mass: 0.6, damping: 13, stiffness: 180 },
  });

  const typeStart = delay + 6;
  const charsTyped = Math.max(
    0,
    Math.min(promptText.length, Math.floor((frame - typeStart) / typeSpeed))
  );
  const currentText = promptText.slice(0, charsTyped);
  const caretVisible = Math.floor((frame - delay) / 6) % 2 === 0;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04)',
        padding: '12px 16px 12px 24px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: entrance,
        transform: `scale(${entrance * scale})`,
        ...style,
      }}
    >
      {/* Left: Chat Icon + Typewritten Text */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            backgroundColor: '#F4EFE6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon || <FaIcon icon="comment" size={22} color="#C6532A" />}
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: '#1A1816',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.5px',
            }}
          >
            {currentText}
          </span>
          {caretVisible && (
            <span
              style={{
                display: 'inline-block',
                width: 3,
                height: 38,
                backgroundColor: buttonColor,
                marginLeft: 3,
                borderRadius: 1.5,
              }}
            />
          )}
        </div>
      </div>

      {/* Right: Pill Send Button */}
      <div
        style={{
          backgroundColor: buttonColor,
          color: '#FFFFFF',
          borderRadius: 20,
          padding: '12px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: `0 8px 20px ${buttonColor}44`,
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 800, fontFamily: 'system-ui' }}>{buttonText}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </div>
    </div>
  );
};
