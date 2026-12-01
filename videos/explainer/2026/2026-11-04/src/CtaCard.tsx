import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../../../../../src/paper-engine/tokens';

export const CtaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  const bounceY = Math.sin(frame * 0.2) * 8;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        transform: `scale(${interpolate(enterSpring, [0, 1], [0.85, 1])})`,
        opacity: enterSpring,
        fontFamily: FONTS.inter,
      }}
    >
      {/* Brand icon */}
      <div style={{ width: 110, height: 100, marginBottom: 20 }}>
        <Img
          src={staticFile('icon/scrapegraph.png')}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Main CTA Card */}
      <div
        style={{
          width: 780,
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          border: '1.5px solid rgba(26, 24, 22, 0.1)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.8)',
          padding: '28px 36px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: '#64748B',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          Nhận link trải nghiệm
        </div>

        {/* Highlight Comment Box */}
        <div
          style={{
            backgroundColor: '#F1F5F9',
            border: `2px dashed ${COLORS.terracotta}`,
            borderRadius: 18,
            padding: '14px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transform: `translateY(${bounceY}px)`,
          }}
        >
          <span style={{ fontSize: 32 }}>💬</span>
          <span
            style={{
              fontFamily: FONTS.frauncesNormal,
              fontSize: 48,
              fontWeight: 800,
              color: COLORS.terracotta,
            }}
          >
            "Claude"
          </span>
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: '#475569',
            textAlign: 'center',
          }}
        >
          Bình luận bên dưới để nhận link trực tiếp 👇
        </div>
      </div>
    </div>
  );
};
