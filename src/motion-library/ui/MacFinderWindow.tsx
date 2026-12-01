import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';

export interface MacFinderFileItem {
  id?: string;
  name?: string;
  type: 'folder' | 'data' | 'doc' | 'sheet';
  color?: string;
  isSelected?: boolean;
}

export interface MacFinderWindowProps {
  delay?: number;
  width?: number;
  scale?: number;
  files?: MacFinderFileItem[];
  showCursor?: boolean;
  clickDelay?: number;
  style?: React.CSSProperties;
}

/**
 * MacFinderWindow: macOS Finder file manager window with traffic light buttons,
 * Finder icon header, folder & document file grid, and reactive cursor click selection.
 */
export const MacFinderWindow: React.FC<MacFinderWindowProps> = ({
  delay = 0,
  width = 720,
  scale = 1,
  files,
  showCursor = true,
  clickDelay = 22,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Staggered traffic light buttons in Finder window
  const dot1 = spring({ frame: Math.max(0, frame - delay - 4), fps, config: SPRING_PRESETS.pop });
  const dot2 = spring({ frame: Math.max(0, frame - delay - 6), fps, config: SPRING_PRESETS.pop });
  const dot3 = spring({ frame: Math.max(0, frame - delay - 8), fps, config: SPRING_PRESETS.pop });

  // Cursor movement towards file 2 (DATA file)
  const cursorProgress = interpolate(frame, [delay + 10, delay + clickDelay], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(cursorProgress, [0, 1], [120, 275]);
  const cursorY = interpolate(cursorProgress, [0, 1], [180, 130]);

  const isClicking = frame >= delay + clickDelay && frame <= delay + clickDelay + 5;
  const isSelected = frame >= delay + clickDelay;

  // Reactive hop / jump physics when clicked
  const elapsedClick = Math.max(0, frame - (delay + clickDelay));
  const clickHop = elapsedClick > 0 && elapsedClick < 16
    ? Math.sin(elapsedClick * 0.65) * Math.exp(-elapsedClick * 0.22) * 10
    : 0;

  const defaultFiles: MacFinderFileItem[] = [
    { id: '1', type: 'folder', color: '#60A5FA' },
    { id: '2', name: 'DATA', type: 'data', color: '#10B981', isSelected: true },
    { id: '3', name: 'DOC', type: 'doc', color: '#F59E0B' },
    { id: '4', type: 'sheet', color: '#94A3B8' },
  ];

  const fileList = files || defaultFiles;

  return (
    <div
      style={{
        position: 'relative',
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        border: '1.5px solid rgba(26, 24, 22, 0.12)',
        boxShadow: '0 24px 55px rgba(26, 24, 22, 0.10), 0 2px 6px rgba(26,24,22,0.04)',
        overflow: 'hidden',
        boxSizing: 'border-box',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.94, 1]) * scale})`,
        opacity: entrance,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* 1. macOS Window Titlebar with Traffic Lights */}
      <div
        style={{
          height: 48,
          backgroundColor: '#F8F7F4',
          borderBottom: '1px solid rgba(26, 24, 22, 0.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 16,
        }}
      >
        {/* Traffic Light Buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FF5F56', transform: `scale(${dot1})` }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FFBD2E', transform: `scale(${dot2})` }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#27C93F', transform: `scale(${dot3})` }} />
        </div>

        {/* Finder Icon & Search Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 12 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 5,
              backgroundColor: '#3B82F6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 900, fontFamily: FONTS.inter }}>
              F
            </span>
          </div>
          <div style={{ width: 130, height: 12, borderRadius: 6, backgroundColor: 'rgba(26, 24, 22, 0.1)' }} />
        </div>
      </div>

      {/* 2. Files Grid Row */}
      <div
        style={{
          padding: '38px 32px 46px 32px',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {fileList.map((item, index) => {
          const isItemTarget = index === 1;
          const jumpY = isItemTarget ? -clickHop : 0;

          return (
            <div
              key={item.id || index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `translateY(${jumpY}px)`,
                position: 'relative',
              }}
            >
              {/* Checkmark Badge if selected */}
              {isItemTarget && isSelected && (
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: -8,
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    backgroundColor: COLORS.terracotta,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 10px rgba(198,83,42,0.4)',
                    zIndex: 20,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              )}

              {/* 1. Folder Item */}
              {item.type === 'folder' && (
                <div
                  style={{
                    width: 82,
                    height: 66,
                    borderRadius: 14,
                    backgroundColor: item.color || '#60A5FA',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 18px rgba(96,165,250,0.25)',
                  }}
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                  </svg>
                </div>
              )}

              {/* 2. Data File */}
              {item.type === 'data' && (
                <div
                  style={{
                    width: 74,
                    height: 92,
                    borderRadius: 12,
                    backgroundColor: '#F3F4F6',
                    border: isItemTarget && isSelected ? `2px solid ${COLORS.terracotta}` : '1.5px solid #E5E7EB',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      backgroundColor: item.color || '#10B981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                      <rect x="3" y="12" width="4" height="8" rx="1" />
                      <rect x="10" y="8" width="4" height="12" rx="1" />
                      <rect x="17" y="4" width="4" height="16" rx="1" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', fontFamily: FONTS.inter }}>
                    {item.name || 'DATA'}
                  </span>
                </div>
              )}

              {/* 3. Doc File */}
              {item.type === 'doc' && (
                <div
                  style={{
                    width: 74,
                    height: 92,
                    borderRadius: 12,
                    backgroundColor: '#F3F4F6',
                    border: '1.5px solid #E5E7EB',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      backgroundColor: item.color || '#F59E0B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d="M12 19l7-7 3 3-7 7-3-3z" />
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                      <path d="M2 2l7.586 7.586" />
                      <circle cx="11" cy="11" r="2" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', fontFamily: FONTS.inter }}>
                    {item.name || 'DOC'}
                  </span>
                </div>
              )}

              {/* 4. Sheet / Text File */}
              {item.type === 'sheet' && (
                <div
                  style={{
                    width: 74,
                    height: 92,
                    borderRadius: 12,
                    backgroundColor: '#F8FAFC',
                    border: '1.5px solid #E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    padding: '12px 14px',
                    boxSizing: 'border-box',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                  }}
                >
                  <div style={{ width: '100%', height: 4, borderRadius: 2, backgroundColor: '#94A3B8' }} />
                  <div style={{ width: '100%', height: 3, borderRadius: 1.5, backgroundColor: '#CBD5E1' }} />
                  <div style={{ width: '100%', height: 3, borderRadius: 1.5, backgroundColor: '#CBD5E1' }} />
                  <div style={{ width: '70%', height: 3, borderRadius: 1.5, backgroundColor: '#CBD5E1', alignSelf: 'flex-start' }} />
                </div>
              )}

              {/* File Subtitle Bar */}
              <div style={{ width: 44, height: 7, borderRadius: 3.5, backgroundColor: 'rgba(26, 24, 22, 0.12)' }} />
            </div>
          );
        })}

        {/* Animated Mouse Cursor Clicking */}
        {showCursor && (
          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY,
              pointerEvents: 'none',
              transform: `scale(${isClicking ? 0.8 : 1})`,
              transition: 'transform 0.05s',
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
    </div>
  );
};
