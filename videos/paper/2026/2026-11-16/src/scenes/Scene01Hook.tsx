import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

// Deterministic seed PRNG for scatter dots matching StoryScope paper LDA plot
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function genGaussian(seed: number, cx: number, cy: number, sx: number, sy: number) {
  const u1 = Math.max(0.0001, pseudoRandom(seed));
  const u2 = pseudoRandom(seed + 1000);
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  const z1 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
  return {
    ld1: cx + z0 * sx,
    ld2: cy + z1 * sy,
  };
}

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Research Card Entrance (0 - 18f)
  const cardProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const cardY = interpolate(cardProgress, [0, 1], [40, 0]);
  const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1]);

  // 2. Stage 1: AI Cluster Flourish (0 - 55f) - "Đây là cách AI xây dựng một bài viết..."
  const aiProgress = interpolate(frame, [8, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 3. Stage 2: Human Cluster Flourish (50 - 90f) - "...và đây là cách con người thực sự viết."
  const humanProgress = interpolate(frame, [50, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Diamond centroid pops
  const aiDiamondPop = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const humanDiamondPop = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Plot Dimensions
  const plotW = 720;
  const plotH = 370;

  // Coordinate mapping functions: LD1 [-7.0, 4.5], LD2 [-6.5, 5.5]
  const mapX = (ld1: number) => ((ld1 - -7.0) / 11.5) * plotW;
  const mapY = (ld2: number) => ((5.5 - ld2) / 12.0) * plotH;

  // Generate deterministic scatter data matching paper LDA graph 100%
  const scatterData = useMemo(() => {
    const list: Array<{
      ld1: number;
      ld2: number;
      color: string;
      size: number;
      isHuman: boolean;
      seed: number;
    }> = [];

    // Human Points (Left Cluster, ~85 points around -3.5, 0.9)
    for (let i = 0; i < 85; i++) {
      const pt = genGaussian(i * 3 + 1, -3.5, 0.9, 1.1, 0.85);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#9E8272', // Brown / taupe matching paper Human color
        size: 4 + (i % 3) * 1.5,
        isHuman: true,
        seed: i,
      });
    }

    // AI Models Cluster (Right side, ~160 points total)
    // 1. Claude points (Red/Coral around -0.3, -2.6)
    for (let i = 0; i < 45; i++) {
      const pt = genGaussian(300 + i * 3, -0.3, -2.6, 0.85, 0.95);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#E11D48',
        size: 4 + (i % 3) * 1.5,
        isHuman: false,
        seed: 300 + i,
      });
    }

    // 2. GPT points (Blue around 0.6, -0.5)
    for (let i = 0; i < 35; i++) {
      const pt = genGaussian(500 + i * 3, 0.6, -0.5, 0.8, 0.9);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#3B82F6',
        size: 4 + (i % 3) * 1.5,
        isHuman: false,
        seed: 500 + i,
      });
    }

    // 3. Gemini points (Green around 1.3, 1.0)
    for (let i = 0; i < 35; i++) {
      const pt = genGaussian(700 + i * 3, 1.3, 1.0, 0.75, 0.85);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#22C55E',
        size: 4 + (i % 3) * 1.5,
        isHuman: false,
        seed: 700 + i,
      });
    }

    // 4. DeepSeek points (Orange around 1.4, 0.8)
    for (let i = 0; i < 25; i++) {
      const pt = genGaussian(900 + i * 3, 1.4, 0.8, 0.75, 0.85);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#F97316',
        size: 4 + (i % 3) * 1.5,
        isHuman: false,
        seed: 900 + i,
      });
    }

    // 5. Kimi points (Purple around 0.7, 0.4)
    for (let i = 0; i < 20; i++) {
      const pt = genGaussian(1100 + i * 3, 0.7, 0.4, 0.6, 0.65);
      list.push({
        ld1: pt.ld1,
        ld2: pt.ld2,
        color: '#A855F7',
        size: 4 + (i % 3) * 1.5,
        isHuman: false,
        seed: 1100 + i,
      });
    }

    return list;
  }, []);

  // Centroids matching paper
  const centroids = [
    { label: 'Human', ld1: -3.5, ld2: 0.9, color: '#6B4735', isHuman: true },
    { label: 'Claude', ld1: -0.3, ld2: -2.6, color: '#E11D48', isHuman: false },
    { label: 'GPT', ld1: 0.6, ld2: -0.5, color: '#2563EB', isHuman: false },
    { label: 'Kimi', ld1: 0.7, ld2: 0.4, color: '#9333EA', isHuman: false },
    { label: 'Gemini', ld1: 1.3, ld2: 1.0, color: '#16A34A', isHuman: false },
    { label: 'DeepSeek', ld1: 1.4, ld2: 0.8, color: '#EA580C', isHuman: false },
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
      {/* Upper Half Stage */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 960,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        {/* Research Paper Chart Card (Khớp 100% hình mẫu paper LDA plot) */}
        <div
          style={{
            width: 900,
            height: 570,
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            boxShadow: '0 20px 54px rgba(26, 24, 22, 0.1), 0 4px 16px rgba(26, 24, 22, 0.04)',
            border: '1.5px solid rgba(26, 24, 22, 0.08)',
            padding: '24px 34px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${cardY}px)`,
            opacity: cardOpacity,
            position: 'relative',
          }}
        >
          {/* Card Top Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#C6532A',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#2A2725',
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                }}
              >
                StoryScope: Phân tách không gian văn phong
              </span>
            </div>

            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace, sans-serif',
                fontSize: 18,
                fontWeight: 700,
                color: '#7A848C',
              }}
            >
              Linear Discriminant Analysis
            </div>
          </div>

          {/* Plot Area with Coordinate Axes and Border */}
          <div
            style={{
              position: 'relative',
              width: plotW,
              height: plotH,
              margin: '12px auto 0',
              border: '1.5px solid #1A1816',
              backgroundColor: '#FAFAF8',
              overflow: 'hidden',
            }}
          >
            {/* Subtle Grid Lines (x = 0, y = 0 axes) */}
            <div
              style={{
                position: 'absolute',
                left: mapX(0),
                top: 0,
                bottom: 0,
                width: 1,
                backgroundColor: 'rgba(26, 24, 22, 0.15)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: mapY(0),
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: 'rgba(26, 24, 22, 0.15)',
              }}
            />

            {/* Scatter Dots */}
            {scatterData.map((pt, idx) => {
              const prog = pt.isHuman ? humanProgress : aiProgress;
              if (prog <= 0) return null;

              // Scatter scale pop with organic stagger
              const dotScale = interpolate(
                prog,
                [0, 0.2 + (pt.seed % 30) * 0.02, 1],
                [0, 1.2, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: mapX(pt.ld1) - pt.size / 2,
                    top: mapY(pt.ld2) - pt.size / 2,
                    width: pt.size,
                    height: pt.size,
                    borderRadius: '50%',
                    backgroundColor: pt.color,
                    opacity: pt.isHuman ? 0.72 : 0.62,
                    transform: `scale(${dotScale})`,
                    pointerEvents: 'none',
                  }}
                />
              );
            })}

            {/* Centroid Diamonds (Khớp 100% hình mẫu) */}
            {centroids.map((c, idx) => {
              const pop = c.isHuman ? humanDiamondPop : aiDiamondPop;
              if (pop <= 0) return null;

              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: mapX(c.ld1),
                    top: mapY(c.ld2),
                    transform: `translate(-50%, -50%) rotate(45deg) scale(${pop})`,
                    width: 22,
                    height: 22,
                    backgroundColor: c.color,
                    border: '2.5px solid #FFFFFF',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                    zIndex: 15,
                  }}
                />
              );
            })}

            {/* Legend Box at Bottom Right (Khớp 100% hình mẫu) */}
            <div
              style={{
                position: 'absolute',
                right: 14,
                bottom: 12,
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                border: '1.2px solid rgba(26, 24, 22, 0.15)',
                borderRadius: 8,
                padding: '8px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
                zIndex: 20,
                boxShadow: '0 4px 12px rgba(26, 24, 22, 0.06)',
              }}
            >
              {[
                { name: 'Claude', color: '#E11D48' },
                { name: 'DeepSeek', color: '#EA580C' },
                { name: 'Gemini', color: '#16A34A' },
                { name: 'GPT', color: '#2563EB' },
                { name: 'Kimi', color: '#9333EA' },
                { name: 'Human', color: '#6B4735' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      backgroundColor: item.color,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#2A2725',
                      lineHeight: 1,
                    }}
                  >
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Highlight Labels on Chart (Human vs AI) */}
            {humanProgress > 0.4 && (
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  left: 30,
                  backgroundColor: '#FAF0EB',
                  border: '1.5px solid rgba(107, 71, 53, 0.3)',
                  padding: '6px 14px',
                  borderRadius: 12,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#6B4735',
                  zIndex: 20,
                }}
              >
                CON NGƯỜI (HUMAN)
              </div>
            )}

            {aiProgress > 0.4 && (
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  right: 170,
                  backgroundColor: '#F1F5F9',
                  border: '1.5px solid rgba(37, 99, 235, 0.25)',
                  padding: '6px 14px',
                  borderRadius: 12,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#2563EB',
                  zIndex: 20,
                }}
              >
                CÁC MÔ HÌNH AI
              </div>
            )}
          </div>

          {/* Bottom X-Axis (LD1) Label and Ticks */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginTop: 6,
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 20,
                fontWeight: 800,
                color: '#1A1816',
                letterSpacing: 0.5,
              }}
            >
              LD1 (Trục phân tách chính)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
