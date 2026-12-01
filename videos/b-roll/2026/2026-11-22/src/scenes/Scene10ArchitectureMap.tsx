import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene10ArchitectureMap: React.FC = () => {
  const frame = useCurrentFrame();

  const backOut = getGsapEase('back.out(1.4)');
  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');

  // 1. Entrance of Floating Pill Bar (0 - 22f)
  const barEntrance = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const barY = interpolate(barEntrance, [0, 1], [60, 0]);
  const barOpacity = interpolate(barEntrance, [0, 1], [0, 1]);

  // 2. Part A: Audio Waveform Soundwave (0 - 65f)
  // While saying "muốn Claude viết tự nhiên như người"
  const waveOpacity = interpolate(frame, [55, 68], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });

  // 3. Part B: Typing Prompt Transition (65 - 150f)
  // While saying "bạn chỉ việc gõ thêm /emotion trước yêu cầu"
  const promptOpacity = interpolate(frame, [65, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Typing animation for "/emotion" pill & text prompt
  const tagPop = interpolate(frame, [65, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  const fullPromptText = 'viết truyện về lần chuyển nhà';
  const charsCount = Math.floor(
    interpolate(frame, [78, 118], [0, fullPromptText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedText = fullPromptText.slice(0, charsCount);
  const showCursor = frame < 135 && Math.floor(frame / 6) % 2 === 0;

  // 4. Send Button Click Impact (120 - 138f)
  const sendClick = interpolate(frame, [122, 126, 134], [1, 0.82, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Waveform Bar heights simulation (28 bars)
  const waveBarFrequencies = [
    8, 14, 20, 16, 28, 38, 48, 34, 52, 60, 42, 56, 64, 46, 58, 62, 40, 50, 36,
    44, 26, 32, 22, 28, 18, 14, 10, 6,
  ];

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
        {/* Floating AI Chat Prompt Box */}
        <div
          style={{
            width: 880,
            height: 114,
            backgroundColor: '#FFFFFF',
            borderRadius: 57,
            boxShadow: '0 28px 68px rgba(0, 0, 0, 0.38), 0 8px 24px rgba(0, 0, 0, 0.22)',
            border: '1.5px solid rgba(255, 255, 255, 0.9)',
            padding: '0 20px 0 24px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            transform: `translateY(${barY}px)`,
            opacity: barOpacity,
          }}
        >
          {/* Claude Icon Left Box */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 28,
              backgroundColor: '#FAF8F5',
              border: '1.5px solid rgba(26, 24, 22, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginRight: 16,
            }}
          >
            <Img
              src={staticFile('logo/claude.png')}
              alt="Claude"
              style={{ width: 48, height: 48, objectFit: 'contain' }}
            />
          </div>

          {/* ================= STAGE 1: Animated Soundwave (0 - 65f) ================= */}
          {waveOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                left: 110,
                right: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                height: 70,
                opacity: waveOpacity,
                pointerEvents: 'none',
              }}
            >
              {waveBarFrequencies.map((baseH, idx) => {
                // Organic breathing audio jitter
                const jitter = Math.sin(frame * 0.45 + idx * 0.6) * 12;
                const activeH = Math.max(6, baseH + jitter);
                return (
                  <div
                    key={idx}
                    style={{
                      width: 5,
                      height: activeH,
                      borderRadius: 3,
                      background: 'linear-gradient(180deg, #D45D31 0%, #C6532A 100%)',
                      opacity: 0.85,
                      transition: 'height 0.08s ease',
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* ================= STAGE 2: Typed Prompt with /emotion (65 - 150f) ================= */}
          {promptOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                left: 110,
                right: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: promptOpacity,
              }}
            >
              {/* Left text grouping */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, overflow: 'hidden' }}>
                {/* /emotion Highlight Tag with Claude Icon */}
                <div
                  style={{
                    backgroundColor: '#FDF2EE',
                    borderRadius: 16,
                    padding: '8px 20px',
                    border: '1.2px solid rgba(198, 83, 42, 0.35)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#C6532A',
                    letterSpacing: 0.4,
                    transform: `scale(${tagPop})`,
                    flexShrink: 0,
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

                {/* Typed Prompt String */}
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#1A1816',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {typedText}
                  {showCursor && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: 3.5,
                        height: 36,
                        backgroundColor: '#C6532A',
                        marginLeft: 4,
                      }}
                    />
                  )}
                </div>
              </div>

              {/* Orange Upward Send Button ↑ */}
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 31,
                  backgroundColor: '#C6532A',
                  boxShadow: '0 4px 14px rgba(26, 24, 22, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${sendClick})`,
                  flexShrink: 0,
                  marginLeft: 12,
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
          )}
        </div>
      </div>
    </div>
  );
};
