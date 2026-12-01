import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene04OverExplanationChart: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');

  // Title entrance
  const titleProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // AI Bar rises from 0% to 77% (frames 5 to 35)
  const aiProgress = interpolate(frame, [5, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const aiHeight = interpolate(aiProgress, [0, 1], [0, 500]); // 500px represents 77%
  const aiNumber = Math.round(interpolate(aiProgress, [0, 1], [0, 77]));

  // Human Bar rises from 0% to 52% (frames 40 to 68)
  const humanProgress = interpolate(frame, [40, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const humanHeight = interpolate(humanProgress, [0, 1], [0, 340]); // 340px represents 52%
  const humanNumber = Math.round(interpolate(humanProgress, [0, 1], [0, 52]));

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Title centered at top */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 0,
          right: 0,
          textAlign: 'center',
          transform: `translateY(${interpolate(titleProgress, [0, 1], [30, 0])}px)`,
          opacity: titleProgress,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 64,
            fontWeight: 800,
            color: '#FFFFFF',
            textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
            letterSpacing: '-0.5px',
          }}
        >
          Giải thích{' '}
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 64,
            fontWeight: 800,
            color: '#FF7A45',
            textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
            letterSpacing: '-0.5px',
          }}
        >
          quá đà
        </span>
      </div>

      {/* Chart Canvas Area */}
      <div
        style={{
          position: 'absolute',
          top: 480,
          width: 820,
          height: 780,
        }}
      >
        {/* Y Axis Numbers & Dotted Guide Rules */}
        {[
          { label: '100', bottom: 650 },
          { label: '75', bottom: 490 },
          { label: '50', bottom: 330 },
          { label: '25', bottom: 170 },
        ].map((tick) => (
          <div
            key={tick.label}
            style={{
              position: 'absolute',
              bottom: tick.bottom,
              left: 0,
              right: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 60,
                fontFamily: 'Inter, sans-serif',
                fontSize: 26,
                fontWeight: 700,
                color: '#FFFFFF',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
                textAlign: 'right',
                paddingRight: 16,
              }}
            >
              {tick.label}
            </div>
            {/* Dotted Guide Line across chart */}
            <div
              style={{
                flex: 1,
                height: 1,
                borderTop: '1.5px dashed rgba(255, 255, 255, 0.45)',
              }}
            />
          </div>
        ))}

        {/* Baseline Floor Rule */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 66,
            right: 0,
            height: 1.5,
            backgroundColor: 'rgba(255, 255, 255, 0.65)',
          }}
        />

        {/* Bars Container */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 66,
            right: 0,
            height: 650,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 70,
          }}
        >
          {/* 1. AI Bar (Terracotta) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {/* 77% Counter Number */}
            <div
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 88,
                fontWeight: 900,
                color: '#FF7A45',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.95), 0 0 10px rgba(0, 0, 0, 0.8)',
                lineHeight: 1,
                marginBottom: 12,
                opacity: aiProgress,
                transform: `translateY(${interpolate(aiProgress, [0, 1], [20, 0])}px)`,
                letterSpacing: '-2px',
              }}
            >
              {aiNumber}%
            </div>

            {/* Solid Bar with highlight */}
            <div
              style={{
                width: 190,
                height: aiHeight,
                background: 'linear-gradient(180deg, #E06038 0%, #C6532A 100%)',
                borderRadius: '16px 16px 4px 4px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Left specular highlight strip */}
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  width: 5,
                  height: '85%',
                  backgroundColor: 'rgba(255, 255, 255, 0.35)',
                  borderRadius: 3,
                }}
              />
            </div>

            {/* Bottom Tag Pill: [Dot] AI */}
            <div
              style={{
                position: 'absolute',
                bottom: -52,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '10px 28px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1.2px solid rgba(26,24,22,0.08)',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#C6532A',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#1A1816',
                }}
              >
                AI
              </span>
            </div>
          </div>

          {/* 2. Human Bar (Deep Slate Teal) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              opacity: humanProgress,
            }}
          >
            {/* 52% Counter Number */}
            <div
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 88,
                fontWeight: 900,
                color: '#5EEAD4',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.95), 0 0 10px rgba(0, 0, 0, 0.8)',
                lineHeight: 1,
                marginBottom: 12,
                transform: `translateY(${interpolate(humanProgress, [0, 1], [20, 0])}px)`,
                letterSpacing: '-2px',
              }}
            >
              {humanNumber}%
            </div>

            {/* Solid Bar with highlight */}
            <div
              style={{
                width: 190,
                height: humanHeight,
                background: 'linear-gradient(180deg, #4A7A82 0%, #355E66 100%)',
                borderRadius: '16px 16px 4px 4px',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.4)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Left specular highlight strip */}
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  width: 5,
                  height: '80%',
                  backgroundColor: 'rgba(255, 255, 255, 0.35)',
                  borderRadius: 3,
                }}
              />
            </div>

            {/* Bottom Tag Pill: [Dot] Người viết */}
            <div
              style={{
                position: 'absolute',
                bottom: -52,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '10px 28px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1.2px solid rgba(26,24,22,0.08)',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#386369',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#1A1816',
                }}
              >
                Người viết
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
