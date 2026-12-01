import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../core/gsap';
import { FaIcon } from '../../shared/FaIcon';

// Reusable animated fluffy cloud component
const FluffyCloud: React.FC<{
  width: number;
  height: number;
  style?: React.CSSProperties;
}> = ({ width, height, style }) => (
  <svg width={width} height={height} viewBox="0 0 120 54" fill="none" style={style}>
    {/* Base pill */}
    <rect x="10" y="22" width="100" height="28" rx="14" fill="#FFFFFF" />
    {/* Overlapping puffs */}
    <circle cx="34" cy="24" r="18" fill="#FFFFFF" />
    <circle cx="60" cy="18" r="22" fill="#FFFFFF" />
    <circle cx="86" cy="24" r="18" fill="#FFFFFF" />
  </svg>
);

export interface OpenBookPortalCardProps {
  delay?: number;
  scale?: number;
  bookWidth?: number;
  bookHeight?: number;
  coverColor?: string;
  pageColor?: string;
  lineColor?: string;
  showOrb?: boolean;
  orbSize?: number;
  orbBackground?: string;
  showMoon?: boolean;
  showStars?: boolean;
  showClouds?: boolean;
  tagText?: string;
  tagColor?: string;
  centerBadge?: React.ReactNode;
  portalContent?: React.ReactNode;
  style?: React.CSSProperties;
}

export const OpenBookPortalCard: React.FC<OpenBookPortalCardProps> = ({
  delay = 0,
  scale = 1,
  bookWidth = 760,
  bookHeight = 220,
  coverColor = '#19233C',
  pageColor = '#FFFFFF',
  lineColor = 'rgba(26, 24, 22, 0.16)',
  showOrb = true,
  orbSize = 440,
  orbBackground = 'radial-gradient(circle at 40% 35%, #1F2E5C 0%, #121A36 100%)',
  showMoon = true,
  showStars = true,
  showClouds = true,
  tagText,
  tagColor = '#2B3840',
  centerBadge,
  portalContent,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = Math.max(0, currentFrame - delay);

  const easeOut = getGsapEase('power3.out');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Book entrance: opens and springs up from bottom (0 - 24f)
  const bookEntrance = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const bookY = interpolate(bookEntrance, [0, 1], [60, 0]);

  // 2. Portal Orb blooms and rises from the open book (8 - 32f)
  const orbScale = interpolate(frame, [8, 32], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const orbOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Optional tag pill pops up (24 - 42f)
  const pillPop = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // 4. Subtle living floating motion for the orb
  const orbBreath = Math.sin(frame * 0.08) * 4;

  // Cloud drift speeds & phases for living floating effect
  const driftC1 = Math.sin(frame * 0.06) * 12;
  const driftC2 = Math.sin(frame * 0.05 + 1) * 14;
  const driftC3 = Math.sin(frame * 0.07 + 2) * 10;
  const driftC4 = Math.cos(frame * 0.05 + 0.5) * 11;
  const driftC5 = Math.sin(frame * 0.06 + 3) * 13;
  const driftC6 = Math.cos(frame * 0.07 + 1.5) * 12;
  const driftC7 = Math.sin(frame * 0.05 + 4) * 10;
  const driftC8 = Math.sin(frame * 0.06 + 2) * 9;
  const driftC9 = Math.cos(frame * 0.05 + 2.5) * 11;
  const driftC10 = Math.sin(frame * 0.07 + 3.5) * 10;

  // Star twinkling
  const starOpacity1 = 0.4 + Math.sin(frame * 0.18) * 0.5;
  const starOpacity2 = 0.3 + Math.cos(frame * 0.22) * 0.5;
  const starOpacity3 = 0.4 + Math.sin(frame * 0.25 + 1.5) * 0.5;

  // Text lines write-on effect across the book pages (12 - 32f)
  const linesProgress = interpolate(frame, [12, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  const pageHalfWidth = (bookWidth - 16) / 2;

  return (
    <div
      style={{
        width: 860,
        height: 640,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {/* ================= 1. CIRCULAR PORTAL ORB (Bầu trời đêm / Cổng ý tưởng) ================= */}
      {showOrb && (
        <div
          style={{
            position: 'absolute',
            top: 20,
            width: orbSize,
            height: orbSize,
            borderRadius: '50%',
            background: orbBackground,
            boxShadow:
              '0 24px 64px rgba(18, 26, 54, 0.45), 0 4px 16px rgba(18, 26, 54, 0.2)',
            transform: `scale(${orbScale}) translateY(${orbBreath}px)`,
            opacity: orbOpacity,
            overflow: 'visible',
            zIndex: 2,
          }}
        >
          {/* Custom portal content takes priority if passed */}
          {portalContent ? (
            portalContent
          ) : (
            <>
              {/* Crescent Moon */}
              {showMoon && (
                <div
                  style={{
                    position: 'absolute',
                    top: 55,
                    right: 80,
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    boxShadow: '9px 9px 0 0 #FCEBB6',
                    transform: 'rotate(20deg)',
                  }}
                />
              )}

              {/* Sparkling Stars */}
              {showStars && (
                <>
                  <div style={{ position: 'absolute', left: 95, top: 85, opacity: starOpacity1 }}>
                    <FaIcon icon="star" size={11} color="#FFFFFF" />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: 200,
                      top: 45,
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      opacity: starOpacity2,
                    }}
                  />
                  <div style={{ position: 'absolute', right: 170, top: 140, opacity: starOpacity3 }}>
                    <FaIcon icon="star" size={10} color="#FFFFFF" />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: 175,
                      top: 170,
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      opacity: starOpacity1,
                    }}
                  />
                  <div style={{ position: 'absolute', right: 90, top: 240, opacity: starOpacity2 }}>
                    <FaIcon icon="star" size={9} color="#FFFFFF" />
                  </div>
                </>
              )}

              {/* Living Floating Fluffy Clouds */}
              {showClouds && (
                <>
                  <FluffyCloud
                    width={90}
                    height={42}
                    style={{
                      position: 'absolute',
                      top: 65,
                      left: 110 + driftC1,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={98}
                    height={44}
                    style={{
                      position: 'absolute',
                      top: 65,
                      left: 215 + driftC2,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={94}
                    height={42}
                    style={{
                      position: 'absolute',
                      top: 90,
                      right: 30 + driftC3,
                      filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.22))',
                    }}
                  />
                  <FluffyCloud
                    width={88}
                    height={40}
                    style={{
                      position: 'absolute',
                      top: 135,
                      left: 45 + driftC4,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={95}
                    height={42}
                    style={{
                      position: 'absolute',
                      top: 155,
                      left: 195 + driftC5,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={84}
                    height={38}
                    style={{
                      position: 'absolute',
                      top: 185,
                      right: 70 + driftC6,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={86}
                    height={40}
                    style={{
                      position: 'absolute',
                      top: 225,
                      left: 105 + driftC7,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={84}
                    height={38}
                    style={{
                      position: 'absolute',
                      top: 295,
                      left: 30 + driftC8,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={92}
                    height={40}
                    style={{
                      position: 'absolute',
                      top: 335,
                      left: 145 + driftC9,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                  <FluffyCloud
                    width={88}
                    height={40}
                    style={{
                      position: 'absolute',
                      top: 295,
                      right: 80 + driftC10,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                    }}
                  />
                </>
              )}
            </>
          )}
        </div>
      )}

      {/* ================= 2. OPTIONAL FLOATING PILL TAG ================= */}
      {tagText && (
        <div
          style={{
            position: 'absolute',
            top: 375,
            right: 160,
            backgroundColor: '#FFFFFF',
            padding: '10px 28px',
            borderRadius: 26,
            boxShadow: '0 8px 24px rgba(26,24,22,0.14), 0 2px 6px rgba(26,24,22,0.06)',
            border: '1.5px solid rgba(26,24,22,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            zIndex: 20,
            transform: `scale(${pillPop}) translateY(${orbBreath * 0.5}px)`,
            opacity: pillPop,
          }}
        >
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: 5,
              backgroundColor: tagColor,
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 28,
              fontWeight: 800,
              color: '#1A1816',
              letterSpacing: 0.3,
            }}
          >
            {tagText}
          </span>
        </div>
      )}

      {/* ================= 3. OPEN BOOK BASE (Cuốn sách mở) ================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 25,
          width: bookWidth,
          height: bookHeight,
          transform: `translateY(${bookY}px)`,
          opacity: bookEntrance,
          zIndex: 10,
        }}
      >
        {/* Outer Hardcover Base */}
        <div
          style={{
            position: 'absolute',
            inset: -5,
            backgroundColor: coverColor,
            borderRadius: '8px 8px 18px 18px',
            boxShadow: '0 20px 48px rgba(25, 35, 60, 0.22)',
          }}
        />

        {/* Left Page */}
        <div
          style={{
            position: 'absolute',
            left: 4,
            top: 4,
            bottom: 4,
            width: pageHalfWidth,
            backgroundColor: pageColor,
            borderRadius: '6px 14px 14px 6px',
            boxShadow: 'inset -6px 0 12px rgba(26,24,22,0.05)',
            padding: '30px 36px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
          }}
        >
          <div
            style={{
              width: `${linesProgress * 84}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 92}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 76}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 88}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
        </div>

        {/* Right Page */}
        <div
          style={{
            position: 'absolute',
            right: 4,
            top: 4,
            bottom: 4,
            width: pageHalfWidth,
            backgroundColor: pageColor,
            borderRadius: '14px 6px 6px 14px',
            boxShadow: 'inset 6px 0 12px rgba(26,24,22,0.05)',
            padding: '30px 36px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
          }}
        >
          <div
            style={{
              width: `${linesProgress * 88}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 76}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 94}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
          <div
            style={{
              width: `${linesProgress * 82}%`,
              height: 4,
              borderRadius: 2,
              backgroundColor: lineColor,
            }}
          />
        </div>

        {/* Center Book Spine Groove */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            top: 0,
            bottom: 0,
            width: 8,
            background:
              'linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.02), rgba(0,0,0,0.12))',
          }}
        />

        {/* Optional Center Badge at Bottom Spine */}
        {centerBadge && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -22,
              transform: 'translateX(-50%)',
              width: 58,
              height: 58,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow:
                '0 8px 24px rgba(26, 24, 22, 0.16), 0 2px 6px rgba(26, 24, 22, 0.08)',
              border: '1.5px solid rgba(26, 24, 22, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 30,
            }}
          >
            {centerBadge}
          </div>
        )}
      </div>
    </div>
  );
};
