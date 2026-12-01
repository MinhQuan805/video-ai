import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';
import { RunningLedBorder } from './RunningLedBorder';

export interface AppStoreListingCardProps {
  appName?: string;
  appSlogan?: string;
  appByline?: string;
  actionText?: string;
  logoLetter?: string;
  logoColor?: string;
  badges?: string[];
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
  showRunningLed?: boolean;
  style?: React.CSSProperties;
}

export const AppStoreListingCard: React.FC<AppStoreListingCardProps> = ({
  appName = 'Slotted',
  appSlogan = 'Scheduling, minus the bloat',
  appByline = 'by you',
  actionText = 'GET',
  logoLetter = 'S',
  logoColor = '#FF6422',
  badges = ['landing page', 'store listing', 'live on your domain'],
  width = 860,
  height = 640,
  delay = 0,
  scale = 1,
  showRunningLed = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  const cardOpacity = interpolate(cardEntrance, [0, 1], [0, 1]);
  const cardScale = interpolate(cardEntrance, [0, 1], [0.93, 1]) * scale;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.09)',
        padding: '24px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '1.5px solid rgba(226, 232, 240, 0.9)',
        overflow: 'hidden',
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        ...style,
      }}
    >
      {showRunningLed && (
        <RunningLedBorder
          width={width}
          height={height}
          borderRadius={28}
          color="#0066FF"
          id="store-listing"
        />
      )}

      {/* Header Info Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              backgroundColor: logoColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(255, 100, 34, 0.35)',
            }}
          >
            <span style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF', fontFamily: 'system-ui' }}>
              {logoLetter}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', letterSpacing: '-1px' }}>
              {appName}
            </span>
            <span style={{ fontSize: 17, color: '#64748B', fontWeight: 600 }}>{appSlogan}</span>
            <span style={{ fontSize: 19, color: '#0066FF', fontWeight: 800 }}>{appByline}</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#0066FF',
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: 800,
            padding: '10px 28px',
            borderRadius: 999,
            boxShadow: '0 6px 16px rgba(0, 102, 255, 0.35)',
          }}
        >
          {actionText}
        </div>
      </div>

      {/* Center Phone Mockups Preview */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
        {badges.map((b, idx) => (
          <div
            key={b}
            style={{
              width: 170,
              height: 310,
              borderRadius: 24,
              border: '2.5px solid #0F172A',
              backgroundColor: '#FFFFFF',
              padding: '8px 8px 10px 8px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 8, fontWeight: 700 }}>9:41</span>
              <div style={{ width: 34, height: 9, borderRadius: 4, backgroundColor: '#0F172A' }} />
              <div style={{ width: 10, height: 5, borderRadius: 1.5, border: '1px solid #0F172A' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: logoColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 900 }}>
                {logoLetter}
              </div>
              <span style={{ fontSize: 11, fontWeight: 800 }}>{appName}</span>
            </div>
            <div style={{ flex: 1, backgroundColor: '#FFF5F0', borderRadius: 8, border: '1px solid rgba(255, 100, 34, 0.15)' }} />
          </div>
        ))}
      </div>

      {/* Badges Footer */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
        {badges.map((badge, idx) => {
          const bSpring = spring({
            frame: Math.max(0, frame - delay - 14 - idx * 8),
            fps,
            config: { damping: 13, mass: 0.5, stiffness: 200 },
          });

          return (
            <div
              key={badge}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#0066FF',
                color: '#FFFFFF',
                padding: '9px 20px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
                boxShadow: '0 6px 16px rgba(0, 102, 255, 0.3)',
                opacity: bSpring,
                transform: `scale(${interpolate(bSpring, [0, 1], [0.85, 1])})`,
              }}
            >
              <FaIcon icon="check" size={14} color="#FFFFFF" />
              <span>{badge}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
