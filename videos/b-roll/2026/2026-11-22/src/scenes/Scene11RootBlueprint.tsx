import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene11RootBlueprint: React.FC = () => {
  const frame = useCurrentFrame();

  const backOut = getGsapEase('back.out(1.4)');
  const springNode = getGsapEase('back.out(1.7)');
  const easeOut = getGsapEase('power3.out');

  // 1. Prompt Bar floating at top (0 - 15f)
  const barEntrance = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 2. Hero Node "Cao trào" Entrance (10 - 32f)
  const heroProgress = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const heroScale = interpolate(heroProgress, [0, 1], [0.3, 1]);
  const heroOpacity = interpolate(heroProgress, [0, 1], [0, 1]);

  // 3. SVG Branch Lines Draw-on (20 - 55f)
  const linesProgress = interpolate(frame, [20, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 4. Staggered Sub-nodes Entrance
  // Node 1: Vấn đề (28 - 48f)
  const n1Prog = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springNode,
  });

  // Node 2: Kết mở (34 - 54f)
  const n2Prog = interpolate(frame, [34, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springNode,
  });

  // Node 3: Mở đầu (42 - 62f)
  const n3Prog = interpolate(frame, [42, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springNode,
  });

  // Node 4: Mạch phụ (48 - 68f)
  const n4Prog = interpolate(frame, [48, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springNode,
  });

  // Pulse effect when voiceover says "chỉnh lại tận gốc cách dựng bài" (75 - 110f)
  const pulseScale = interpolate(frame, [75, 84, 95], [1, 1.08, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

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
          boxSizing: 'border-box',
          zIndex: 1,
        }}
      >
        {/* Top Floating Prompt Pill Bar */}
        <div
          style={{
            width: 880,
            height: 96,
            backgroundColor: '#FFFFFF',
            borderRadius: 48,
            boxShadow: '0 28px 68px rgba(0, 0, 0, 0.38), 0 8px 24px rgba(0, 0, 0, 0.22)',
            border: '1.5px solid rgba(255, 255, 255, 0.9)',
            padding: '0 18px 0 24px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: barEntrance,
            marginBottom: 44,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Claude Asterisk Official Logo */}
            <Img
              src={staticFile('logo/claude.png')}
              alt="Claude"
              style={{ width: 44, height: 44, objectFit: 'contain' }}
            />

            {/* /emotion pill with Claude icon */}
            <div
              style={{
                backgroundColor: '#FDF2EE',
                borderRadius: 16,
                padding: '8px 20px',
                fontFamily: 'Inter, sans-serif',
                fontSize: 34,
                fontWeight: 900,
                color: '#C6532A',
                border: '1.5px solid rgba(198, 83, 42, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{ width: 28, height: 28, objectFit: 'contain' }}
              />
              <span>/emotion</span>
            </div>

            {/* Prompt Text */}
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 34,
                fontWeight: 700,
                color: '#1A1816',
              }}
            >
              viết truyện về lần chuyển nhà
            </div>
          </div>

          {/* Upward Send Circle Button */}
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 31,
              backgroundColor: '#C6532A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 19V5M12 5L5 12M12 5L19 12"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* ================= MIND MAP / STORY ARCHITECTURE TREE ================= */}
        <div
          style={{
            position: 'relative',
            width: 820,
            height: 400,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 20px 48px rgba(0, 0, 0, 0.35))',
          }}
        >
          {/* Curved SVG Connector Lines */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: 820,
              height: 400,
              pointerEvents: 'none',
              overflow: 'visible',
            }}
          >
            {/* Center (410, 55) is Cao trào */}
            {/* Branch 1: Cao trào (410, 55) -> Vấn đề (250, 155) */}
            <path
              d="M 410 55 C 410 105, 250 105, 250 155"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={220}
              strokeDashoffset={220 * (1 - linesProgress)}
            />

            {/* Branch 2: Cao trào (410, 55) -> Kết mở (570, 155) */}
            <path
              d="M 410 55 C 410 105, 570 105, 570 155"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={220}
              strokeDashoffset={220 * (1 - linesProgress)}
            />

            {/* Branch 3: Vấn đề (250, 195) -> Mở đầu (150, 285) */}
            <path
              d="M 250 195 C 250 240, 150 240, 150 285"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={180}
              strokeDashoffset={180 * (1 - linesProgress)}
            />

            {/* Branch 4: Cao trào (410, 55) -> Mạch phụ (450, 285) */}
            <path
              d="M 410 55 C 410 170, 450 200, 450 285"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={240}
              strokeDashoffset={240 * (1 - linesProgress)}
            />
          </svg>

          {/* Node 0 (Hero): Cao trào */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 410 - 140,
              width: 280,
              height: 86,
              backgroundColor: '#C6532A',
              borderRadius: 28,
              boxShadow: '0 6px 20px rgba(26, 24, 22, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 0.5,
              transform: `scale(${heroScale * pulseScale})`,
              opacity: heroOpacity,
              zIndex: 10,
            }}
          >
            Cao trào
          </div>

          {/* Node 1: Vấn đề */}
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 250 - 110,
              width: 220,
              height: 80,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              border: '2px solid #E2E8F0',
              boxShadow: '0 6px 18px rgba(26, 24, 22, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#1E293B',
              transform: `scale(${n1Prog})`,
              opacity: n1Prog,
              zIndex: 10,
            }}
          >
            Vấn đề
          </div>

          {/* Node 2: Kết mở */}
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 570 - 110,
              width: 220,
              height: 80,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              border: '2px solid #E2E8F0',
              boxShadow: '0 6px 18px rgba(26, 24, 22, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#1E293B',
              transform: `scale(${n2Prog})`,
              opacity: n2Prog,
              zIndex: 10,
            }}
          >
            Kết mở
          </div>

          {/* Node 3: Mở đầu */}
          <div
            style={{
              position: 'absolute',
              top: 270,
              left: 150 - 110,
              width: 220,
              height: 80,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              border: '2px solid #E2E8F0',
              boxShadow: '0 6px 18px rgba(26, 24, 22, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#1E293B',
              transform: `scale(${n3Prog})`,
              opacity: n3Prog,
              zIndex: 10,
            }}
          >
            Mở đầu
          </div>

          {/* Node 4: Mạch phụ */}
          <div
            style={{
              position: 'absolute',
              top: 270,
              left: 450 - 110,
              width: 220,
              height: 80,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              border: '2px solid #E2E8F0',
              boxShadow: '0 6px 18px rgba(26, 24, 22, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              color: '#1E293B',
              transform: `scale(${n4Prog})`,
              opacity: n4Prog,
              zIndex: 10,
            }}
          >
            Mạch phụ
          </div>
        </div>
      </div>
    </div>
  );
};
