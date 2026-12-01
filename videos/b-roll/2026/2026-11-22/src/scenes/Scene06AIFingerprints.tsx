import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene06AIFingerprints: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');
  const backOut = getGsapEase('back.out(1.5)');

  // ================= 1. ENTRANCE OF 3 MODELS (Frame 0 - 35) =================
  // Row 1: Claude
  const r1Progress = interpolate(frame, [4, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Row 2: ChatGPT
  const r2Progress = interpolate(frame, [12, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Row 3: Gemini
  const r3Progress = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Idle gentle breathing for Part A (frame 30 - 75)
  const idleFloat = Math.sin(frame * 0.15) * 3;

  // ================= 2. TRANSITION TO PART B (Frame 72 - 88) =================
  // ChatGPT & Gemini fade out smoothly
  const fadeOthers = interpolate(frame, [72, 86], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Claude container centers smoothly
  const centerClaude = interpolate(frame, [72, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  const claudeOffsetY = interpolate(centerClaude, [0, 1], [0, 140]);

  // ================= 3. PART B: CLAUDE FLAT ROLLING (Frame 85 - 180) =================
  // Dashed climax mountain arc fades in (85 - 105f)
  const climaxMountainOpacity = interpolate(frame, [85, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Claude disc rolls from right (x: 650) to left then rolls straight across the flat line (frame 90 - 165)
  const rollProgress = interpolate(frame, [90, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  // During Part A, Claude disc sits at x: 670. In Part B, rolls across from 670 to 120 (or rolls forward)
  const claudeDiscX = frame < 85 ? 670 : interpolate(rollProgress, [0, 1], [670, 120]);
  const claudeDiscRotation = frame < 85 ? 0 : interpolate(rollProgress, [0, 1], [0, -720]);

  // "đều đều" badge pops up beneath the flat line (115 - 135f)
  const badgeProgress = interpolate(frame, [115, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  const lineWidth = 860;
  const discSize = 104;
  const iconSize = 58;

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
        <div
          style={{
            width: lineWidth,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 40,
            filter: 'drop-shadow(0 8px 24px rgba(0, 0, 0, 0.45))',
          }}
        >
          {/* ================= ROW 1: CLAUDE ================= */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 140,
              transform: `translateY(${claudeOffsetY}px)`,
            }}
          >
            {/* Climax Mountain Outline (Part B: hiếm khi có cao trào) */}
            {frame >= 85 && (
              <div
                style={{
                  position: 'absolute',
                  left: 120,
                  top: -85,
                  width: 580,
                  height: 130,
                  opacity: climaxMountainOpacity,
                  pointerEvents: 'none',
                }}
              >
                <svg width="580" height="130" viewBox="0 0 580 130" fill="none">
                  {/* Dashed curve representing the expected Story Climax arc */}
                  <path
                    d="M 20 120 Q 290 -10 560 120"
                    stroke="#FF7A45"
                    strokeWidth="3.5"
                    strokeDasharray="6 6"
                    opacity="0.85"
                  />
                  {/* Climax label */}
                  <text
                    x="290"
                    y="22"
                    textAnchor="middle"
                    fill="#FF7A45"
                    fontFamily="Inter, sans-serif"
                    fontSize="26"
                    fontWeight="800"
                    opacity="0.95"
                  >
                    cao trào
                  </text>
                </svg>
              </div>
            )}

            {/* Horizontal Line */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: 38,
                width: lineWidth * r1Progress,
                height: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
              }}
            />

            {/* Label: Claude */}
            <div
              style={{
                position: 'absolute',
                left: 6,
                bottom: -2,
                fontFamily: 'Inter, sans-serif',
                fontSize: 38,
                fontWeight: 800,
                color: '#FFFFFF',
                textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                letterSpacing: 0.5,
                opacity: r1Progress,
                transform: `translateY(${interpolate(r1Progress, [0, 1], [15, 0])}px)`,
              }}
            >
              Claude
            </div>

            {/* White Circular 3D Disc with Official Claude Logo */}
            <div
              style={{
                position: 'absolute',
                left: claudeDiscX,
                bottom: 40,
                transform: `translateX(-50%) translateY(${frame < 75 ? idleFloat : 0}px) rotate(${claudeDiscRotation}deg) scale(${r1Progress})`,
                width: discSize,
                height: discSize,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 14px 34px rgba(26, 24, 22, 0.12), 0 3px 10px rgba(26, 24, 22, 0.05)',
                border: '1.5px solid rgba(26, 24, 22, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{
                  width: iconSize,
                  height: iconSize,
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* "đều đều" Badge beneath the flat line in Part B */}
            {frame >= 115 && (
              <div
                style={{
                  position: 'absolute',
                  left: 360,
                  bottom: -22,
                  backgroundColor: '#FFFFFF',
                  padding: '8px 24px',
                  borderRadius: 22,
                  boxShadow: '0 4px 16px rgba(26, 24, 22, 0.1)',
                  border: '1.2px solid rgba(26, 24, 22, 0.08)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 26,
                  fontWeight: 800,
                  color: '#C6532A',
                  transform: `scale(${badgeProgress})`,
                  opacity: badgeProgress,
                  zIndex: 5,
                }}
              >
                đều đều
              </div>
            )}
          </div>

          {/* ================= ROW 2: CHATGPT ================= */}
          {frame < 88 && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 140,
                opacity: fadeOthers,
              }}
            >
              {/* Horizontal Line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 38,
                  width: lineWidth * r2Progress,
                  height: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.65)',
                }}
              />

              {/* Label: ChatGPT */}
              <div
                style={{
                  position: 'absolute',
                  left: 6,
                  bottom: -2,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 38,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                  letterSpacing: 0.5,
                  opacity: r2Progress,
                  transform: `translateY(${interpolate(r2Progress, [0, 1], [15, 0])}px)`,
                }}
              >
                ChatGPT
              </div>

              {/* White Circular 3D Disc with Official ChatGPT Logo */}
              <div
                style={{
                  position: 'absolute',
                  left: 670,
                  bottom: 40,
                  transform: `translateX(-50%) translateY(${-idleFloat}px) scale(${r2Progress})`,
                  width: discSize,
                  height: discSize,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 14px 34px rgba(26, 24, 22, 0.12), 0 3px 10px rgba(26, 24, 22, 0.05)',
                  border: '1.5px solid rgba(26, 24, 22, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Img
                  src={staticFile('logo/chatgpt.png')}
                  alt="ChatGPT"
                  style={{
                    width: iconSize,
                    height: iconSize,
                    objectFit: 'contain',
                  }}
                />
              </div>
            </div>
          )}

          {/* ================= ROW 3: GEMINI ================= */}
          {frame < 88 && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 140,
                opacity: fadeOthers,
              }}
            >
              {/* Horizontal Line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 38,
                  width: lineWidth * r3Progress,
                  height: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.65)',
                }}
              />

              {/* Label: Gemini */}
              <div
                style={{
                  position: 'absolute',
                  left: 6,
                  bottom: -2,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 38,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                  letterSpacing: 0.5,
                  opacity: r3Progress,
                  transform: `translateY(${interpolate(r3Progress, [0, 1], [15, 0])}px)`,
                }}
              >
                Gemini
              </div>

              {/* White Circular 3D Disc with Official Gemini Logo */}
              <div
                style={{
                  position: 'absolute',
                  left: 670,
                  bottom: 40,
                  transform: `translateX(-50%) translateY(${idleFloat}px) scale(${r3Progress})`,
                  width: discSize,
                  height: discSize,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 14px 34px rgba(26, 24, 22, 0.12), 0 3px 10px rgba(26, 24, 22, 0.05)',
                  border: '1.5px solid rgba(26, 24, 22, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Img
                  src={staticFile('logo/gemini.png')}
                  alt="Gemini"
                  style={{
                    width: iconSize,
                    height: iconSize,
                    objectFit: 'contain',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
