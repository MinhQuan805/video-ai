import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface ClaudeChatInputBarProps {
  variant?: 'full' | 'pill';
  command?: string;
  query?: string;
  delay?: number;
  fileName?: string;
  placeholder?: string;
  modelName?: string;
  width?: number;
  scale?: number;
  showCursor?: boolean;
  style?: React.CSSProperties;
}

/**
 * ClaudeChatInputBar: Faithful recreation of the Anthropic Claude / AI Chat prompt input bar
 * Supports two variants:
 * 1. 'full': Rich multi-line card with file attachment badge, draggable cursor, [Chat | Cowork] toggle, model selector & send button.
 * 2. 'pill': Compact single-line prompt pill bar with command badge (/scrape), active query/caret, model selector & send button.
 */
export const ClaudeChatInputBar: React.FC<ClaudeChatInputBarProps> = ({
  variant = 'full',
  command,
  query,
  delay = 0,
  fileName = 'prompt.txt',
  placeholder = 'How can I help you today?',
  modelName = 'Opus 5 High',
  width = 720,
  scale = 1,
  showCursor = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Caret blink (toggle every 8 frames)
  const isCaretVisible = Math.floor(frame / 8) % 2 === 0;

  // ========================================================
  // VARIANT 1: 'pill' (Compact single-line Claude command pill bar)
  // ========================================================
  if (variant === 'pill') {
    return (
      <div
        style={{
          width,
          backgroundColor: '#FFFFFF',
          borderRadius: 22,
          border: '1.5px solid rgba(0, 0, 0, 0.08)',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
          boxSizing: 'border-box',
          opacity: interpolate(entrance, [0, 0.2], [0, 1]),
          transform: `translateY(${interpolate(entrance, [0, 1], [20, 0])}px) scale(${scale})`,
          ...style,
        }}
      >
        {command && (
          <span
            style={{
              backgroundColor: '#FEF3C7',
              color: '#B45309',
              padding: '6px 14px',
              borderRadius: 12,
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {command}
          </span>
        )}

        <span
          style={{
            fontFamily: FONTS.inter,
            fontSize: 22,
            fontWeight: 600,
            color: '#1C1C1E',
            flex: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {query || placeholder}
          <span
            style={{
              opacity: isCaretVisible ? 1 : 0,
              color: COLORS.terracotta,
              fontWeight: 900,
              marginLeft: 2,
            }}
          >
            |
          </span>
        </span>

        <span
          style={{
            fontFamily: FONTS.inter,
            fontSize: 15,
            color: '#8E8E93',
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          {modelName}
        </span>

        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: COLORS.terracotta,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0,
            boxShadow: '0 4px 10px rgba(200, 82, 40, 0.3)',
          }}
        >
          <FaIcon icon="arrow-up" size={16} color="#FFFFFF" />
        </div>
      </div>
    );
  }

  // ========================================================
  // VARIANT 2: 'full' (Rich multi-line card)
  // ========================================================
  const fileEntrance = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: SPRING_PRESETS.pop,
  });

  // Cursor movement
  const cursorProgress = interpolate(frame, [delay + 10, delay + 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(cursorProgress, [0, 1], [180, 56]);
  const cursorY = interpolate(cursorProgress, [0, 1], [100, 30]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: '24px 28px',
        border: `2px solid ${COLORS.terracotta}`,
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(200, 82, 40, 0.08)',
        boxSizing: 'border-box',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.94, 1]) * scale})`,
        opacity: entrance,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        ...style,
      }}
    >
      {/* 1. Top File Attachment Badge & Draggable Cursor */}
      <div style={{ position: 'relative', height: 48, display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#F8FAFC',
            border: '1.5px solid #E2E8F0',
            borderRadius: 12,
            padding: '8px 14px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
            transform: `scale(${fileEntrance})`,
            opacity: fileEntrance,
          }}
        >
          <FaIcon icon="file" size={15} color={COLORS.terracotta} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 700,
              color: COLORS.inkPrimary,
            }}
          >
            {fileName}
          </span>
        </div>

        {/* Mouse cursor pointer hovering on attachment */}
        {showCursor && (
          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY,
              pointerEvents: 'none',
              zIndex: 30,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#1E1D1B">
              <path d="M3 3l7 18 3-7 7-3L3 3z" />
            </svg>
          </div>
        )}
      </div>

      {/* 2. Middle Input Text Line with Caret */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 34 }}>
        <span
          style={{
            fontFamily: FONTS.inter,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.inkPrimary,
            letterSpacing: -0.4,
          }}
        >
          {placeholder}
        </span>
        {isCaretVisible && (
          <span
            style={{
              display: 'inline-block',
              width: 2.5,
              height: 26,
              backgroundColor: COLORS.terracotta,
              borderRadius: 1,
            }}
          />
        )}
      </div>

      {/* 3. Bottom Toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 10,
          borderTop: '1px solid rgba(29, 28, 26, 0.06)',
        }}
      >
        {/* Left Side: Info icon + [Chat | Cowork] pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              backgroundColor: '#F1F5F9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaIcon icon="circle-info" size={13} color="#64748B" />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F1F5F9',
              borderRadius: 10,
              padding: '3px 4px',
              gap: 4,
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 8,
                padding: '4px 12px',
                fontFamily: FONTS.inter,
                fontSize: 12,
                fontWeight: 700,
                color: COLORS.inkPrimary,
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
            >
              Chat
            </div>
            <div
              style={{
                padding: '4px 10px',
                fontFamily: FONTS.inter,
                fontSize: 12,
                fontWeight: 600,
                color: '#64748B',
              }}
            >
              Cowork
            </div>
          </div>
        </div>

        {/* Right Side: Model Name + Mic + Orange Send Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: FONTS.inter, fontSize: 13, fontWeight: 700, color: '#475569' }}>
              {modelName}
            </span>
            <FaIcon icon="circle-question" size={12} color="#94A3B8" />
          </div>

          <FaIcon icon="microphone" size={15} color="#64748B" />

          {/* Orange Send Button */}
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: COLORS.terracotta,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(200, 82, 40, 0.3)',
            }}
          >
            <FaIcon icon="arrow-up" size={16} color="#FFFFFF" />
          </div>
        </div>
      </div>
    </div>
  );
};
