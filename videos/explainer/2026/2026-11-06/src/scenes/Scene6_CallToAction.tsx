import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

export const Scene6_CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pop-in spring for the big "Google" text
  const badgeSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 220 },
  });

  const scale = interpolate(badgeSpring, [0, 1], [0.6, 1]);
  const opacity = interpolate(badgeSpring, [0, 0.2], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Big "Google" Pop Badge floating on lower chest area */}
      <div
        style={{
          position: 'absolute',
          top: 1420,
          left: '50%',
          transform: `translateX(-50%) scale(${scale})`,
          opacity,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          padding: '16px 40px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 40,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
          border: '2px solid rgba(0, 0, 0, 0.08)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <span
          style={{
            fontFamily: FONTS.inter,
            fontSize: 72,
            fontWeight: 900,
            letterSpacing: '-2px',
            color: '#1D1D1F',
          }}
        >
          “<span style={{ color: '#4285F4' }}>G</span>
          <span style={{ color: '#EA4335' }}>o</span>
          <span style={{ color: '#FBBC05' }}>o</span>
          <span style={{ color: '#4285F4' }}>g</span>
          <span style={{ color: '#34A853' }}>l</span>
          <span style={{ color: '#EA4335' }}>e</span>”
        </span>
      </div>
    </div>
  );
};

