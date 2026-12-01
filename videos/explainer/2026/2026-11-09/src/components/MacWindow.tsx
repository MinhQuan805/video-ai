import React from 'react';
import { useCurrentFrame } from 'remotion';
import { motionProgress } from '../motion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';

export interface MacWindowProps {
  width?: number | string;
  height?: number | string;
  url?: string;
  title?: string;
  titleIcon?: React.ReactNode;
  dark?: boolean;
  revealAt?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const MacWindow: React.FC<MacWindowProps> = ({
  width = 960,
  height,
  url,
  title,
  titleIcon,
  dark = false,
  revealAt = 0,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const glint = motionProgress(frame, revealAt + 4, 22);
  const edgeOpacity = 0.7 * 4 * glint * (1 - glint);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: dark ? '#1C1C1E' : '#FFFFFF',
        borderRadius: 24,
        border: '2px solid #2785f5',
        boxShadow: 'none',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          zIndex: 1,
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          border: '2px solid transparent',
          borderImage: `linear-gradient(100deg, transparent ${100 * glint - 18}%, #bbecff ${100 * glint}%, transparent ${100 * glint + 18}%) 1`,
          opacity: edgeOpacity,
        }}
      />
      {/* macOS Window Chrome Header */}
      <div
        style={{
          height: url ? 64 : 52,
          backgroundColor: dark ? '#2C2C2E' : '#F6F6F6',
          borderBottom: dark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E5E5E7',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          gap: 18,
          flexShrink: 0,
        }}
      >
        {/* Traffic Lights */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#FF5F56', border: '0.5px solid rgba(0,0,0,0.12)' }} />
          <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#FFBD2E', border: '0.5px solid rgba(0,0,0,0.12)' }} />
          <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#27C93F', border: '0.5px solid rgba(0,0,0,0.12)' }} />
        </div>

        {/* URL Bar or Title */}
        {url ? (
          <div
            style={{
              flex: 1,
              backgroundColor: dark ? '#1C1C1E' : '#FFFFFF',
              borderRadius: 12,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              border: dark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #E0E0E2',
              padding: '0 18px',
            }}
          >
            <FaIcon icon="lock" size={16} color={dark ? '#8E8E93' : '#999999'} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                fontWeight: 600,
                color: dark ? '#D1D5DB' : '#4B5563',
                letterSpacing: '-0.2px',
              }}
            >
              {url}
            </span>
          </div>
        ) : title ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: dark ? '#D1D5DB' : '#4B5563',
            }}
          >
            {titleIcon}
            <span>{title}</span>
          </div>
        ) : (
          <div style={{ flex: 1 }} />
        )}

        <div style={{ width: 56 }} />
      </div>

      {/* Body Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {children}
      </div>
    </div>
  );
};

