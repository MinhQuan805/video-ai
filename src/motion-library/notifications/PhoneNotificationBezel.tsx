import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface NotificationItem {
  id?: string;
  app: 'zalo' | 'gmail' | 'slack' | 'telegram' | 'generic';
  appName?: string;
  sender: string;
  message: string;
  timeAgo: string;
  iconBg?: string;
}

export interface PhoneNotificationBezelProps {
  delay?: number;
  width?: number;
  height?: number;
  titleIsland?: string;
  notifications?: NotificationItem[];
  vibrateStart?: number;
  vibrateEnd?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * PhoneNotificationBezel: iPhone Dynamic Island bezel frame with
 * live sound wave pulsing, haptic shockwaves, and stacking app notifications
 * (as seen in high-impact mobile overload scenes).
 */
export const PhoneNotificationBezel: React.FC<PhoneNotificationBezelProps> = ({
  delay = 0,
  width = 520,
  height = 490,
  titleIsland = 'CUỘC GỌI & TIN',
  notifications,
  vibrateStart = 10,
  vibrateEnd = 80,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEntrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, mass: 0.85, stiffness: 140 },
  });

  // Haptic tremor / vibration calculation
  const isVibrating = frame >= vibrateStart && frame <= vibrateEnd;
  const vibrateX = isVibrating ? Math.sin(frame * 2.4) * 2.0 : 0;
  const vibrateY = isVibrating ? Math.cos(frame * 1.8) * 1.2 : 0;
  const vibrateRotate = isVibrating ? Math.sin(frame * 2.4) * 0.7 : 0;

  const defaultNotifications: NotificationItem[] = [
    {
      id: '1',
      app: 'zalo',
      sender: 'Khách Hàng (Zalo)',
      message: '"File ở đâu rồi anh?"',
      timeAgo: 'Vừa xong',
    },
    {
      id: '2',
      app: 'gmail',
      sender: 'Đội Dự Án (Mail)',
      message: '"Khách chốt chưa chị?"',
      timeAgo: '1p trước',
    },
  ];

  const notifList = notifications || defaultNotifications;

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {/* Multi-ring Sonic Shockwaves expanding outward during vibration */}
      {isVibrating && (
        <>
          {[0, 8, 16].map((offset, idx) => {
            const phase = ((frame + offset) % 24) / 24;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  width: width - 20,
                  height: height - 20,
                  borderRadius: 56,
                  border: `2px dashed ${COLORS.terracotta}`,
                  transform: `scale(${1 + phase * 0.2})`,
                  opacity: (1 - phase) * 0.35,
                  pointerEvents: 'none',
                }}
              />
            );
          })}
        </>
      )}

      {/* iPhone Dark Bezel Container */}
      <div
        style={{
          width,
          height,
          backgroundColor: '#18181B',
          borderRadius: 44,
          padding: 14,
          boxSizing: 'border-box',
          border: '2.5px solid rgba(29, 28, 26, 0.25)',
          boxShadow: '0 26px 64px rgba(0, 0, 0, 0.18)',
          transform: `translateY(${interpolate(phoneEntrance, [0, 1], [60, 0]) + vibrateY}px) translateX(${vibrateX}px) rotate(${vibrateRotate}deg) scale(${interpolate(phoneEntrance, [0, 1], [0.88, 1])})`,
          opacity: phoneEntrance,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Screen Paper Canvas */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FAF9F5',
            borderRadius: 32,
            overflow: 'hidden',
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            gap: 14,
          }}
        >
          {/* Dynamic Island Header */}
          <div
            style={{
              width: 175,
              height: 34,
              backgroundColor: '#000000',
              borderRadius: 20,
              margin: '0 auto 8px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 14px',
              boxSizing: 'border-box',
            }}
          >
            {/* Pulsing Equalizer Audio Bars */}
            <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              {[0, 1, 2].map((i) => {
                const barH = isVibrating ? 6 + Math.abs(Math.sin(frame * 0.45 + i * 1.5)) * 10 : 6;
                return (
                  <div
                    key={i}
                    style={{
                      width: 3.5,
                      height: barH,
                      backgroundColor: COLORS.terracottaBright,
                      borderRadius: 2,
                    }}
                  />
                );
              })}
            </div>
            <span
              style={{
                color: '#FFF',
                fontSize: 12,
                fontFamily: FONTS.inter,
                fontWeight: 800,
                letterSpacing: 0.4,
              }}
            >
              {isVibrating ? titleIsland : '09:41'}
            </span>
            <FaIcon icon="bell" size={12} color={COLORS.terracottaBright} />
          </div>

          {/* Staggered Notifications */}
          {notifList.map((item, index) => {
            const notifSpring = spring({
              frame: Math.max(0, frame - delay - 12 - index * 14),
              fps,
              config: SPRING_PRESETS.pop,
            });

            return (
              <div
                key={item.id || index}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 20,
                  padding: '14px 18px',
                  border: `1.5px solid ${COLORS.cardBorder}`,
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
                  transform: `scale(${notifSpring}) translateY(${interpolate(notifSpring, [0, 1], [20, 0])}px)`,
                  opacity: notifSpring,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                {/* App Icon Circle */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor:
                      item.app === 'zalo'
                        ? '#0068FF'
                        : item.app === 'gmail'
                          ? '#EA4335'
                          : item.app === 'slack'
                            ? '#4A154B'
                            : COLORS.terracottaLight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#FFF',
                    fontWeight: 900,
                    fontSize: item.app === 'zalo' ? 13 : 18,
                    fontFamily: FONTS.inter,
                  }}
                >
                  {item.app === 'zalo' ? (
                    'Zalo'
                  ) : item.app === 'gmail' ? (
                    <FaIcon icon="envelope" size={22} color="#FFF" />
                  ) : item.app === 'slack' ? (
                    <FaIcon icon="hashtag" size={20} color="#FFF" />
                  ) : (
                    <FaIcon icon="message" size={20} color={COLORS.terracotta} />
                  )}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: FONTS.inter,
                      fontSize: 14,
                      fontWeight: 700,
                      color: COLORS.inkPrimary,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.sender}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.inter,
                      fontSize: 13,
                      fontWeight: 500,
                      color: COLORS.inkSecondary,
                      marginTop: 3,
                    }}
                  >
                    {item.message}
                  </div>
                </div>

                {/* Timestamp */}
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 12,
                    fontWeight: 600,
                    color: COLORS.inkMuted,
                  }}
                >
                  {item.timeAgo}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
