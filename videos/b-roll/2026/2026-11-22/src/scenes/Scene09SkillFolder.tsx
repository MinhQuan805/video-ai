import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene09SkillFolder: React.FC = () => {
  const frame = useCurrentFrame();

  const backOut = getGsapEase('back.out(1.3)');
  const springPill = getGsapEase('back.out(1.7)');
  const easeOut = getGsapEase('power3.out');

  // 1. Folder Entrance (0 - 22f)
  const folderProgress = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const folderY = interpolate(folderProgress, [0, 1], [80, 0]);
  const folderScale = interpolate(folderProgress, [0, 1], [0.82, 1]);
  const folderOpacity = interpolate(folderProgress, [0, 1], [0, 1]);

  // 2. Paper Insert Peeking Out (22 - 48f)
  const paperProgress = interpolate(frame, [22, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const paperShiftY = interpolate(paperProgress, [0, 1], [0, -32]);

  // 3. Claude Asterisk Bloom & Pop (14 - 38f)
  const logoProgress = interpolate(frame, [14, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.3, 1]);
  const logoRotate = interpolate(logoProgress, [0, 1], [-25, 0]);

  // 4. /emotion Pill Badge Dropdown (40 - 65f)
  const pillProgress = interpolate(frame, [40, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springPill,
  });
  const pillScale = interpolate(pillProgress, [0, 1], [0.4, 1]);
  const pillY = interpolate(pillProgress, [0, 1], [-15, 0]);
  const pillOpacity = interpolate(pillProgress, [0, 1], [0, 1]);

  // Idle Floating Breathing
  const idleY = Math.sin(frame * 0.08) * 4;

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Full Center Stage for B-roll */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        {/* Dossier Folder Wrapper */}
        <div
          style={{
            position: 'relative',
            width: 580,
            height: 380,
            transform: `translateY(${folderY + idleY}px) scale(${folderScale})`,
            opacity: folderOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            filter: 'drop-shadow(0 28px 60px rgba(0, 0, 0, 0.42))',
          }}
        >
          {/* --- Folder Back Tab --- */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 20,
              width: 220,
              height: 48,
              backgroundColor: '#B2431E',
              borderRadius: '20px 20px 0 0',
              boxShadow: 'inset 0 4px 8px rgba(255, 255, 255, 0.15)',
            }}
          />

          {/* --- Folder Back Body --- */}
          <div
            style={{
              position: 'absolute',
              top: 36,
              left: 0,
              width: 580,
              height: 344,
              backgroundColor: '#B2431E',
              borderRadius: 32,
              boxShadow: '0 24px 60px rgba(26, 24, 22, 0.16), 0 8px 24px rgba(26, 24, 22, 0.08)',
            }}
          />

          {/* --- Interior White Paper Document (Peeking Upwards) --- */}
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 36,
              width: 508,
              height: 280,
              backgroundColor: '#FFFFFF',
              borderRadius: '20px 20px 0 0',
              border: '1.5px solid rgba(26, 24, 22, 0.06)',
              boxShadow: '0 -4px 16px rgba(26, 24, 22, 0.06)',
              transform: `translateY(${paperShiftY}px)`,
              padding: '24px 30px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {/* Ruled lines inside document */}
            <div style={{ width: '40%', height: 6, backgroundColor: '#E2E8F0', borderRadius: 3 }} />
            <div style={{ width: '85%', height: 4, backgroundColor: '#EDF2F7', borderRadius: 2 }} />
            <div style={{ width: '70%', height: 4, backgroundColor: '#EDF2F7', borderRadius: 2 }} />
            <div style={{ width: '60%', height: 4, backgroundColor: '#EDF2F7', borderRadius: 2 }} />
          </div>

          {/* --- Front Pocket of Dossier Folder --- */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: 580,
              height: 290,
              background: 'linear-gradient(180deg, #D45D31 0%, #C6532A 100%)',
              borderRadius: '0 0 32px 32px',
              borderTop: '2px solid rgba(255, 255, 255, 0.22)',
              boxShadow: 'inset 0 2px 6px rgba(255, 255, 255, 0.2), 0 16px 40px rgba(26, 24, 22, 0.12)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 3,
            }}
          >
            {/* Claude Sparkle / Asterisk Official Logo in Pure White */}
            <div
              style={{
                transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
                opacity: logoProgress,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{
                  width: 118,
                  height: 118,
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
              />
            </div>

            {/* /emotion Pill Tag placed at bottom border with Claude Icon */}
            <div
              style={{
                position: 'absolute',
                bottom: -24,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '8px 24px',
                border: '1.5px solid rgba(198, 83, 42, 0.3)',
                boxShadow: '0 8px 24px rgba(26, 24, 22, 0.1), 0 2px 6px rgba(26, 24, 22, 0.06)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#C6532A',
                letterSpacing: 0.5,
                transform: `scale(${pillScale}) translateY(${pillY}px)`,
                opacity: pillOpacity,
                zIndex: 5,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{ width: 26, height: 26, objectFit: 'contain' }}
              />
              <span>/emotion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
