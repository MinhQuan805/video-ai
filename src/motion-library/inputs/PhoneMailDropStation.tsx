import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface PhoneOrbitAvatar {
  icon: string | React.ReactNode;
  bgColor: string;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  size?: number;
  delay?: number;
}

export interface PhoneMailDropStationProps {
  appIcon?: React.ReactNode;
  phoneDelay?: number;
  avatars?: PhoneOrbitAvatar[];
  envelopeCount?: number;
  delay?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export const PhoneMailDropStation: React.FC<PhoneMailDropStationProps> = ({
  appIcon,
  phoneDelay = 0,
  avatars = [
    { icon: <FaIcon icon="user" size={20} color="#FFF" />, bgColor: '#C6532A', top: 50, left: -26, size: 50, delay: 4 },
    { icon: <FaIcon icon="code" size={18} color="#FFF" />, bgColor: '#2B2D42', top: 65, right: -26, size: 48, delay: 10 },
    { icon: <FaIcon icon="user-tie" size={18} color="#FFF" />, bgColor: '#8D99AE', bottom: 85, left: -24, size: 46, delay: 16 },
    { icon: <FaIcon icon="lightbulb" size={18} color="#FFF" />, bgColor: '#DDA15E', bottom: 50, right: -24, size: 48, delay: 22 },
  ],
  envelopeCount = 4,
  delay = 0,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({
    frame: Math.max(0, frame - delay - phoneDelay),
    fps,
    config: { mass: 0.6, damping: 12, stiffness: 190 },
  });

  const envelopeSeals = ['#C6532A', '#2B2D42', '#8D99AE', '#DDA15E'];
  const envelopeRotations = [2, -2, -3, 5];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 60,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {/* 1. Phone with Orbit Avatars */}
      <div
        style={{
          position: 'relative',
          width: 185,
          height: 350,
          backgroundColor: '#1E1E1E',
          borderRadius: 40,
          padding: 12,
          boxShadow: '0 24px 48px -12px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${phoneSpring})`,
          opacity: phoneSpring,
        }}
      >
        {/* Notch */}
        <div style={{ width: 55, height: 5, borderRadius: 3, backgroundColor: '#3A3A3A', marginBottom: 12 }} />

        {/* Screen */}
        <div
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: '#F4EFE6',
            borderRadius: 30,
            padding: '18px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxSizing: 'border-box',
          }}
        >
          {appIcon || (
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 18,
                backgroundColor: 'rgba(235, 94, 40, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <FaIcon icon="fire" size={26} color="#EB5E28" />
            </div>
          )}
          <div style={{ width: '85%', height: 10, borderRadius: 5, backgroundColor: '#3A3A3A', marginBottom: 16 }} />
          <div style={{ width: '92%', height: 38, borderRadius: 10, backgroundColor: '#FFF', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 10 }} />
          <div style={{ width: '92%', height: 38, borderRadius: 10, backgroundColor: '#FFF', border: '1px solid rgba(0,0,0,0.06)' }} />
        </div>

        {/* Avatars */}
        {avatars.map((av, idx) => {
          const avSpring = spring({
            frame: Math.max(0, frame - delay - (av.delay ?? idx * 6)),
            fps,
            config: { mass: 0.4, damping: 8, stiffness: 220 },
          });

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: av.top,
                bottom: av.bottom,
                left: av.left,
                right: av.right,
                width: av.size ?? 48,
                height: av.size ?? 48,
                borderRadius: '50%',
                backgroundColor: av.bgColor,
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                boxShadow: '0 8px 18px rgba(0,0,0,0.2)',
                transform: `scale(${avSpring})`,
              }}
            >
              {av.icon}
            </div>
          );
        })}
      </div>

      {/* 2. Mail Slot & Envelopes Dropping In */}
      <div style={{ position: 'relative', width: 320, height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            width: 290,
            height: 12,
            borderRadius: 6,
            backgroundColor: '#E5E1D8',
            border: '1px solid rgba(0,0,0,0.06)',
            marginBottom: 16,
          }}
        />

        <div style={{ position: 'relative', width: 280, height: 280 }}>
          {Array.from({ length: envelopeCount }).map((_, idx) => {
            const dropDelay = 2 + idx * 5;
            const dropSpring = spring({
              frame: Math.max(0, frame - delay - dropDelay),
              fps,
              config: { mass: 0.7, damping: 12, stiffness: 160 },
            });

            const topOffset = idx * 34;
            const sealColor = envelopeSeals[idx % envelopeSeals.length];
            const rot = envelopeRotations[idx % envelopeRotations.length];

            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  top: topOffset,
                  left: idx * 4,
                  width: 250,
                  height: 154,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 14px 30px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.05)',
                  transform: `translateY(${interpolate(dropSpring, [0, 1], [-380, 0])}px) rotate(${rot}deg)`,
                  opacity: dropSpring,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="250" height="154" style={{ position: 'absolute', top: 0, left: 0 }}>
                  <path d="M 0 0 L 125 82 L 250 0" fill="none" stroke="#E5E1D8" strokeWidth="2.5" />
                  <circle cx="125" cy="82" r="9" fill={sealColor} />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
