import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';
import { RunningLedBorder } from './RunningLedBorder';

export interface BrandIdentityStudioCardProps {
  commandTitle?: string;
  brandName?: string;
  accentColor?: string;
  subBadgeText?: string;
  paletteColors?: string[];
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
  showRunningLed?: boolean;
  style?: React.CSSProperties;
}

/**
 * BrandIdentityStudioCard:
 * Generic identity design card showing real-time mobile app retheming:
 * - Left: Mobile wireframe transitioning from monochrome to new brand theme color
 * - Right: Brand name typewriter, interactive 4-color palette swatches, squircle logo generation,
 *   and verified clean stamp badge.
 */
export const BrandIdentityStudioCard: React.FC<BrandIdentityStudioCardProps> = ({
  commandTitle = 'brand-studio',
  brandName = 'Nova',
  accentColor = '#FF6422',
  subBadgeText = 'nothing of original left',
  paletteColors = ['#FF6422', '#0F172A', '#FFF7ED', '#FFFFFF'],
  width = 860,
  height = 600,
  delay = 0,
  scale = 1,
  showRunningLed = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main card
  const cardSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });

  const cardOpacity = interpolate(cardSpring, [0, 1], [0, 1]);
  const cardScale = interpolate(cardSpring, [0, 1], [0.93, 1]) * scale;

  // Typewriter effect for brandName
  const typingStart = delay + 6;
  const nameChars = brandName.length;
  const charProgress = interpolate(frame, [typingStart, typingStart + 28], [0, nameChars], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const typedCount = Math.floor(charProgress);
  const currentTypedName = brandName.slice(0, typedCount);

  // Blinking caret
  const caretVisible = Math.floor((frame - delay) / 8) % 2 === 0;

  // Palette switch frame
  const isPaletteReady = frame >= delay + 36;
  const paletteSpring = spring({
    frame: Math.max(0, frame - delay - 36),
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 200 },
  });

  // Logo switch frame
  const _isLogoReady = frame >= delay + 46;
  void _isLogoReady;
  const logoSpring = spring({
    frame: Math.max(0, frame - delay - 46),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 220 },
  });

  // Badge pop spring
  const badgeSpring = spring({
    frame: Math.max(0, frame - delay - 52),
    fps,
    config: { damping: 13, mass: 0.5, stiffness: 220 },
  });

  // Active theme color on phone
  const phoneThemeColor = isPaletteReady ? accentColor : '#0F172A';
  const logoInitial = brandName.length > 0 ? brandName[0].toUpperCase() : 'N';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        boxShadow:
          '0 24px 60px rgba(0, 0, 0, 0.08), 0 0 40px rgba(255, 100, 34, 0.08)',
        border: '1.5px solid rgba(226, 232, 240, 0.9)',
        padding: '20px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        overflow: 'hidden',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        ...style,
      }}
    >
      {/* 1. Running LED Border */}
      {showRunningLed && (
        <RunningLedBorder
          width={width}
          height={height}
          borderRadius={24}
          color="#FF6B00"
          id="brand-studio-led"
        />
      )}

      {/* 2. Top Header Bar: Command Title */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #F1F5F9',
          paddingBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#FF6422',
              boxShadow: '0 0 8px #FF6422',
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              fontWeight: 700,
              color: '#0F172A',
              letterSpacing: '-0.3px',
            }}
          >
            {commandTitle}
          </span>
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: '#10B981',
            backgroundColor: '#ECFDF5',
            padding: '3px 10px',
            borderRadius: 12,
            border: '1px solid #A7F3D0',
          }}
        >
          ● Active
        </span>
      </div>

      {/* 3. Main Split Stage: Phone Mockup (Left) & Brand Design Specs (Right) */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          flex: 1,
          alignItems: 'center',
          marginTop: 10,
        }}
      >
        {/* Left: Mobile Screen Wireframe */}
        <div
          style={{
            width: 250,
            height: 480,
            backgroundColor: '#0F172A',
            borderRadius: 36,
            padding: 8,
            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)',
            border: '4px solid #1E293B',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Dynamic Island Pill */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 72,
              height: 18,
              backgroundColor: '#000000',
              borderRadius: 20,
              zIndex: 10,
            }}
          />

          {/* Screen Content */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#FAFAF9',
              borderRadius: 28,
              padding: '42px 14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              overflow: 'hidden',
              transition: 'background-color 0.4s ease',
            }}
          >
            {/* Header Greeting */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>Hello,</div>
                <div style={{ fontSize: 18, color: '#0F172A', fontWeight: 800 }}>
                  {currentTypedName || brandName}
                </div>
              </div>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 12,
                  backgroundColor: phoneThemeColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: 16,
                  transition: 'background-color 0.4s ease',
                }}
              >
                {logoInitial}
              </div>
            </div>

            {/* Featured Hero Banner */}
            <div
              style={{
                backgroundColor: phoneThemeColor,
                borderRadius: 16,
                padding: '14px 12px',
                color: '#FFFFFF',
                boxShadow: isPaletteReady
                  ? '0 10px 20px rgba(255, 100, 34, 0.3)'
                  : '0 10px 20px rgba(15, 23, 42, 0.15)',
                transition: 'background-color 0.4s ease',
              }}
            >
              <div style={{ fontSize: 11, opacity: 0.9, fontWeight: 500 }}>NEW IDENTITY</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>
                Custom Architecture
              </div>
            </div>

            {/* List Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: '10px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 8,
                      backgroundColor: isPaletteReady ? `${accentColor}1A` : '#F1F5F9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 3,
                        backgroundColor: phoneThemeColor,
                      }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        width: '60%',
                        height: 7,
                        backgroundColor: '#CBD5E1',
                        borderRadius: 4,
                      }}
                    />
                    <div
                      style={{
                        width: '35%',
                        height: 5,
                        backgroundColor: '#E2E8F0',
                        borderRadius: 4,
                        marginTop: 4,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Action Button */}
            <div
              style={{
                marginTop: 'auto',
                backgroundColor: phoneThemeColor,
                color: '#FFFFFF',
                borderRadius: 12,
                padding: '10px',
                textAlign: 'center',
                fontWeight: 700,
                fontSize: 13,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'background-color 0.4s ease',
              }}
            >
              Launch App
            </div>
          </div>
        </div>

        {/* Right: Brand Specs Inspector */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            justifyContent: 'center',
          }}
        >
          {/* 1. Name Generation Section */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: 16,
              padding: '14px 18px',
              border: '1px solid #E2E8F0',
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: '#64748B',
                fontWeight: 700,
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              1. Brand Name
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '-1px',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                marginTop: 2,
              }}
            >
              <span>{currentTypedName}</span>
              {caretVisible && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 3,
                    height: 32,
                    backgroundColor: '#FF6422',
                  }}
                />
              )}
            </div>
          </div>

          {/* 2. Color Palette Swatches */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: 16,
              padding: '14px 18px',
              border: '1px solid #E2E8F0',
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: '#64748B',
                fontWeight: 700,
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              2. Palette Tokens
            </div>
            <div
              style={{
                display: 'flex',
                gap: 10,
                marginTop: 8,
                transform: `scale(${interpolate(paletteSpring, [0, 1], [0.85, 1])})`,
                opacity: interpolate(paletteSpring, [0, 1], [0.3, 1]),
              }}
            >
              {paletteColors.map((hex, i) => (
                <div
                  key={hex + i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: hex,
                      border: '2px solid rgba(0,0,0,0.08)',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                    }}
                  />
                  <span style={{ fontSize: 10, color: '#64748B', fontWeight: 600 }}>
                    {hex}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Logo & Clean Verification Badge */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: 16,
              padding: '14px 18px',
              border: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  color: '#64748B',
                  fontWeight: 700,
                  letterSpacing: 0.5,
                  textTransform: 'uppercase',
                }}
              >
                3. App Icon & Verification
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginTop: 6,
                }}
              >
                {/* Logo Squircle */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: accentColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontWeight: 900,
                    fontSize: 28,
                    boxShadow: '0 8px 18px rgba(255, 100, 34, 0.4)',
                    transform: `scale(${interpolate(logoSpring, [0, 1], [0.6, 1])}) rotate(${interpolate(logoSpring, [0, 1], [-20, 0])}deg)`,
                    opacity: interpolate(logoSpring, [0, 1], [0, 1]),
                  }}
                >
                  {logoInitial}
                </div>

                {/* Sub Badge */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    transform: `scale(${interpolate(badgeSpring, [0, 1], [0.8, 1])})`,
                    opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <FaIcon icon="check" size={12} color="#059669" /> 100% Unique Design
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: '#64748B',
                    }}
                  >
                    {subBadgeText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
