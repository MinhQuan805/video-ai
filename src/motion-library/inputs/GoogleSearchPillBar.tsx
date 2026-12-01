import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface GoogleSearchPillBarProps {
  searchText?: string;
  logoSrc?: string;
  delay?: number;
  typeSpeed?: number;
  width?: number;
  height?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export const GoogleSearchPillBar: React.FC<GoogleSearchPillBarProps> = ({
  searchText = 'Claude desktop',
  logoSrc = 'icon/google.png',
  delay = 0,
  typeSpeed = 2,
  width = 540,
  height = 76,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { mass: 0.6, damping: 12, stiffness: 180 },
  });

  const typeStart = delay + 10;
  const charsTyped = Math.max(
    0,
    Math.min(searchText.length, Math.floor((frame - typeStart) / typeSpeed))
  );
  const currentText = searchText.slice(0, charsTyped);
  const caretVisible = Math.floor((frame - delay) / 6) % 2 === 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        opacity: entrance,
        transform: `scale(${entrance * scale})`,
        ...style,
      }}
    >
      {/* Floating Google Logo */}
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: 24,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          boxSizing: 'border-box',
        }}
      >
        <svg viewBox="0 0 24 24" width="52" height="52">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      </div>

      {/* Pill Search Input */}
      <div
        style={{
          width,
          height,
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          padding: '0 24px',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <FaIcon icon="search" size={24} color="#94A3B8" />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: '#1E293B',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            {currentText}
          </span>
          {caretVisible && (
            <span
              style={{
                display: 'inline-block',
                width: 2.5,
                height: 32,
                backgroundColor: '#C6532A',
                marginLeft: 3,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
