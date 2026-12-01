import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface ConnectorItem {
  name: string;
  desc: string;
  logoSrc: string;
  logoSize?: number;
  connected?: boolean;
}

export interface ConnectorCatalogPanelProps {
  title?: string;
  tabs?: string[];
  searchQuery?: string;
  connectors?: ConnectorItem[];
  delay?: number;
  width?: number;
  scale?: number;
  showCursor?: boolean;
  style?: React.CSSProperties;
}

// macOS-style vector simulated cursor
const SimulatedCursor: React.FC<{
  x: number;
  y: number;
  isClicking?: boolean;
}> = ({ x, y, isClicking = false }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      pointerEvents: 'none',
      zIndex: 100,
      transform: `scale(${isClicking ? 0.88 : 1.0})`,
      transformOrigin: 'top left',
      transition: 'transform 0.08s ease',
      filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.32))',
    }}
  >
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 3L10.07 20.97L12.58 13.58L19.97 11.07L3 3Z"
        fill="#1A1816"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

// Expanding circular click ripple wave
const ClickRipple: React.FC<{
  x: number;
  y: number;
  progress: number;
  color?: string;
}> = ({ x, y, progress, color = '#C6532A' }) => {
  if (progress <= 0 || progress >= 1) return null;
  const scale = 0.2 + progress * 2.2;
  const opacity = (1 - progress) * 0.8;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 36,
        height: 36,
        marginLeft: -18,
        marginTop: -18,
        borderRadius: '50%',
        border: `3px solid ${color}`,
        transform: `scale(${scale})`,
        opacity,
        pointerEvents: 'none',
        zIndex: 90,
      }}
    />
  );
};

export const ConnectorCatalogPanel: React.FC<ConnectorCatalogPanelProps> = ({
  title = 'Connectors',
  tabs = ['Yours', 'Discover'],
  searchQuery = 'Gmail',
  connectors = [
    {
      name: 'Gmail',
      desc: 'Draft replies, summarize threads & search inbox',
      logoSrc: 'icon/Gmail.png',
      logoSize: 44,
      connected: true,
    },
    {
      name: 'Google Drive',
      desc: 'Search, read, and upload files instantly',
      logoSrc: 'icon/drive.png',
      logoSize: 40,
      connected: false,
    },
    {
      name: 'Google Calendar',
      desc: 'Manage schedule and coordinate meetings',
      logoSrc: 'icon/google-calendar.png',
      logoSize: 40,
      connected: false,
    },
  ],
  delay = 0,
  width = 860,
  scale = 1,
  showCursor = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = Math.max(0, frame - delay);

  // Entrance spring
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { mass: 0.6, damping: 14, stiffness: 180 },
  });

  // Typing in search box (frame 12 -> 34)
  const charsTyped = Math.max(
    0,
    Math.min(searchQuery.length, Math.floor((relFrame - 12) / 4))
  );
  const currentSearch = relFrame >= 12 ? searchQuery.slice(0, charsTyped) : '';
  const caretVisible = Math.floor(relFrame / 6) % 2 === 0;

  // Cursor gliding from search box to + Add button of Gmail
  const cursorX = interpolate(relFrame, [25, 48], [width * 0.62, width * 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorY = interpolate(relFrame, [25, 48], [42, 182], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const isClicking = relFrame >= 50 && relFrame <= 56;
  const isConnected = relFrame >= 52;
  const connectSpring = spring({
    frame: Math.max(0, relFrame - 52),
    fps,
    config: { mass: 0.4, damping: 9, stiffness: 240 },
  });

  const rippleProgress = interpolate(relFrame, [50, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        border: '1.5px solid rgba(255, 255, 255, 0.9)',
        boxShadow:
          '0 28px 65px rgba(0, 0, 0, 0.22), 0 8px 24px rgba(0, 0, 0, 0.12)',
        overflow: 'hidden',
        padding: '24px 32px 36px 32px',
        boxSizing: 'border-box',
        opacity: enterSpring,
        transform: `scale(${enterSpring * scale})`,
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* 1. Header: Title, Tabs & Search Box */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 20,
          borderBottom: '1px solid #EAE5D9',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: '#1A1816',
              letterSpacing: '-0.3px',
            }}
          >
            {title}
          </span>
          <div
            style={{
              display: 'flex',
              gap: 6,
              backgroundColor: '#ECE5D8',
              padding: 4,
              borderRadius: 10,
            }}
          >
            {tabs.map((tab, idx) => {
              const isSelected = idx === 1; // "Discover" is selected by default in video
              return (
                <span
                  key={tab}
                  style={{
                    padding: '4px 14px',
                    fontSize: 14,
                    fontWeight: isSelected ? 700 : 600,
                    color: isSelected ? '#1A1816' : '#8C857B',
                    backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                    borderRadius: 7,
                    boxShadow: isSelected
                      ? '0 2px 6px rgba(0, 0, 0, 0.06)'
                      : 'none',
                  }}
                >
                  {tab}
                </span>
              );
            })}
          </div>
        </div>

        {/* Authentic Search Box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#F4EFE6',
            border: '1px solid #EAE5D9',
            borderRadius: 10,
            padding: '8px 16px',
            width: 260,
            boxSizing: 'border-box',
          }}
        >
          <FaIcon icon="search" size={15} color="#8C857B" />
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: '#1A1816',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {currentSearch}
            {caretVisible && (
              <span
                style={{
                  display: 'inline-block',
                  width: 2,
                  height: 18,
                  backgroundColor: '#C6532A',
                  marginLeft: 2,
                }}
              />
            )}
          </span>
        </div>
      </div>

      {/* 2. Category Subheader */}
      <div
        style={{
          marginTop: 22,
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#8C857B',
            textTransform: 'uppercase',
            letterSpacing: '0.8px',
          }}
        >
          Top Connectors
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#8C857B',
            backgroundColor: '#ECE5D8',
            padding: '2px 8px',
            borderRadius: 6,
          }}
        >
          50+
        </span>
      </div>

      {/* 3. Connectors List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {connectors.map((c, idx) => {
          const isTargetRow = idx === 0;
          const rowConnected = isTargetRow ? isConnected : c.connected;

          const rowBg =
            isTargetRow && rowConnected
              ? 'rgba(198, 83, 42, 0.10)'
              : '#F4EFE6';
          const rowBorder =
            isTargetRow && rowConnected
              ? '1.5px solid #C6532A'
              : '1px solid #EAE5D9';
          const rowOpacity = isTargetRow ? 1 : idx === 1 ? 0.8 : 0.55;

          return (
            <div
              key={c.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderRadius: 16,
                backgroundColor: rowBg,
                border: rowBorder,
                opacity: rowOpacity,
                transition: 'all 0.15s ease',
              }}
            >
              {/* Logo + Details */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Img
                  src={staticFile(c.logoSrc)}
                  alt={c.name}
                  style={{
                    width: c.logoSize ?? 42,
                    height: c.logoSize ?? 42,
                    objectFit: 'contain',
                  }}
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: '#1A1816',
                      }}
                    >
                      {c.name}
                    </span>
                    {isTargetRow && (
                      <FaIcon icon="check" size={13} color="#10B981" />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: '#8C857B',
                      marginTop: 3,
                      fontWeight: 500,
                    }}
                  >
                    {c.desc}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              {rowConnected ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 18px',
                    borderRadius: 10,
                    backgroundColor: '#C6532A',
                    color: '#FFFFFF',
                    fontSize: 14,
                    fontWeight: 800,
                    transform: `scale(${isTargetRow ? connectSpring : 1})`,
                    boxShadow: '0 4px 14px rgba(198, 83, 42, 0.4)',
                  }}
                >
                  <FaIcon icon="check" size={12} color="#FFFFFF" />
                  <span>Đã kết nối</span>
                </div>
              ) : (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#ECE5D8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1A1816',
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  +
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 4. Simulated Gliding Cursor & Click Ripple */}
      {showCursor && (
        <>
          <SimulatedCursor
            x={cursorX}
            y={cursorY}
            isClicking={isClicking}
          />
          {relFrame >= 50 && (
            <ClickRipple
              x={width * 0.92}
              y={182}
              progress={rippleProgress}
              color="#C6532A"
            />
          )}
        </>
      )}
    </div>
  );
};
