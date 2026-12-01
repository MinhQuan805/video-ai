import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../motion/gsap';

// Deterministic pseudo-random generator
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
    x: cx + z0 * sx,
    y: cy + z1 * sy,
  };
}

export interface ScatterModelItem {
  name: string;
  color: string;
  centroid: [number, number]; // [x, y] in plot space
  count?: number;
}

export interface ResearchScatterPlotCardProps {
  title?: string;
  subTitle?: string;
  aiClusterBadge?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  models?: ScatterModelItem[];
  humanModel?: ScatterModelItem;
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
}

export const ResearchScatterPlotCard: React.FC<ResearchScatterPlotCardProps> = ({
  title = 'STORYSCOPE: PHÂN TÁCH KHÔNG GIAN VĂN PHONG',
  subTitle = 'Linear Discriminant Analysis',
  aiClusterBadge = 'CÁC MÔ HÌNH AI',
  xAxisLabel = 'LD1 (Trục phân tách chính)',
  yAxisLabel = 'LD2',
  models = [
    { name: 'Claude', color: '#D9534F', centroid: [-0.3, -2.6], count: 40 },
    { name: 'DeepSeek', color: '#F0AD4E', centroid: [1.3, 0.7], count: 35 },
    { name: 'Gemini', color: '#5CB85C', centroid: [1.2, 1.0], count: 35 },
    { name: 'GPT', color: '#5BC0DE', centroid: [0.6, -0.5], count: 40 },
    { name: 'Kimi', color: '#9B59B6', centroid: [0.7, 0.4], count: 30 },
  ],
  humanModel = {
    name: 'Human',
    color: '#9E8272',
    centroid: [-3.5, 0.9],
    count: 75,
  },
  width = 900,
  height = 540,
  delay = 0,
  scale = 1,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = Math.max(0, currentFrame - delay);

  const easeOut = getGsapEase('power3.out');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Entrance (0 - 18f)
  const cardProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 2. AI Cluster Dots Flourish (6 - 36f)
  const aiProgress = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 3. Human Cluster Dots Flourish (30 - 58f)
  const humanProgress = interpolate(frame, [30, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 4. Centroid Diamond Pops
  const aiDiamondPop = interpolate(frame, [22, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const humanDiamondPop = interpolate(frame, [44, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Plot Dimensions
  const plotW = 720;
  const plotH = 370;

  // Coordinate mapping functions: X [-7.0, 4.5], Y [-6.5, 5.5]
  const mapX = (x: number) => ((x - -7.0) / 11.5) * plotW;
  const mapY = (y: number) => ((5.5 - y) / 12.0) * plotH;

  // Generate deterministic scatter points
  const scatterPoints = useMemo(() => {
    const list: Array<{
      x: number;
      y: number;
      color: string;
      size: number;
      isHuman: boolean;
      seed: number;
    }> = [];

    // Human Points (Left Cluster)
    const hCount = humanModel.count ?? 75;
    for (let i = 0; i < hCount; i++) {
      const pt = genGaussian(i * 3 + 1, humanModel.centroid[0], humanModel.centroid[1], 1.1, 0.85);
      list.push({
        x: pt.x,
        y: pt.y,
        color: humanModel.color,
        size: 4 + (i % 3) * 1.5,
        isHuman: true,
        seed: i,
      });
    }

    // AI Models Points (Right side)
    models.forEach((m, mIdx) => {
      const count = m.count ?? 30;
      for (let i = 0; i < count; i++) {
        const pt = genGaussian(mIdx * 500 + i * 3, m.centroid[0], m.centroid[1], 0.8, 0.85);
        list.push({
          x: pt.x,
          y: pt.y,
          color: m.color,
          size: 4 + (i % 3) * 1.5,
          isHuman: false,
          seed: mIdx * 500 + i,
        });
      }
    });

    return list;
  }, [models, humanModel]);

  const allLegends = [...models, humanModel];

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        padding: '32px 42px 28px',
        boxSizing: 'border-box',
        border: '1.5px solid rgba(26, 24, 22, 0.08)',
        boxShadow: '0 20px 48px rgba(26, 24, 22, 0.08)',
        transform: `scale(${scale * cardProgress}) translateY(${(1 - cardProgress) * 40}px)`,
        opacity: cardProgress,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Header with orange dot */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: '#C6532A',
              flexShrink: 0,
            }}
          />
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 22,
              fontWeight: 900,
              color: '#1A1816',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            {title}
          </div>
        </div>

        {subTitle && (
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace, sans-serif',
              fontSize: 16,
              fontWeight: 600,
              color: '#7A848C',
              letterSpacing: '0.2px',
            }}
          >
            {subTitle}
          </div>
        )}
      </div>

      {/* 2. Main Plot Area */}
      <div
        style={{
          position: 'relative',
          width: plotW,
          height: plotH,
          margin: '0 auto',
          border: '1.5px solid #1A1816',
          backgroundColor: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        {/* Axes lines (X: LD2=0, Y: LD1=0) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: mapY(0),
            height: 1,
            backgroundColor: 'rgba(26, 24, 22, 0.18)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: mapX(0),
            width: 1,
            backgroundColor: 'rgba(26, 24, 22, 0.18)',
          }}
        />

        {/* AI Cluster Pill Badge */}
        {aiClusterBadge && (
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: mapX(0.7) - 80,
              padding: '6px 16px',
              borderRadius: 8,
              backgroundColor: 'rgba(37, 99, 235, 0.08)',
              border: '1px solid rgba(37, 99, 235, 0.25)',
              fontFamily: 'Inter, sans-serif',
              fontSize: 15,
              fontWeight: 800,
              color: '#2563EB',
              letterSpacing: '0.5px',
              zIndex: 5,
              opacity: aiProgress,
            }}
          >
            {aiClusterBadge}
          </div>
        )}

        {/* SVG Scatter Dots Canvas */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: plotW,
            height: plotH,
            pointerEvents: 'none',
          }}
        >
          {scatterPoints.map((pt, i) => {
            const isHuman = pt.isHuman;
            const prog = isHuman ? humanProgress : aiProgress;
            const staggerDelay = (pt.seed % 15) * 0.04;
            const dotProgress = Math.max(0, Math.min(1, (prog - staggerDelay) / 0.6));
            if (dotProgress <= 0) return null;

            const px = mapX(pt.x);
            const py = mapY(pt.y);

            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={pt.size * dotProgress}
                fill={pt.color}
                opacity={0.45 * dotProgress}
              />
            );
          })}
        </svg>

        {/* AI Models Diamond Centroids */}
        {models.map((m, idx) => {
          const cx = mapX(m.centroid[0]);
          const cy = mapY(m.centroid[1]);
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: cx - 12,
                top: cy - 12,
                width: 24,
                height: 24,
                backgroundColor: m.color,
                border: '3px solid #FFFFFF',
                boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                transform: `rotate(45deg) scale(${aiDiamondPop})`,
                opacity: aiDiamondPop,
                zIndex: 10,
              }}
            />
          );
        })}

        {/* Human Diamond Centroid */}
        <div
          style={{
            position: 'absolute',
            left: mapX(humanModel.centroid[0]) - 14,
            top: mapY(humanModel.centroid[1]) - 14,
            width: 28,
            height: 28,
            backgroundColor: humanModel.color,
            border: '3.5px solid #FFFFFF',
            boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
            transform: `rotate(45deg) scale(${humanDiamondPop})`,
            opacity: humanDiamondPop,
            zIndex: 10,
          }}
        />

        {/* Bottom Right Legend Box */}
        <div
          style={{
            position: 'absolute',
            right: 14,
            bottom: 14,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid rgba(26, 24, 22, 0.15)',
            borderRadius: 6,
            padding: '8px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            zIndex: 20,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            opacity: cardProgress,
          }}
        >
          {allLegends.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: item.color,
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#1A1816',
                }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. X-Axis Label */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 18,
          fontWeight: 800,
          color: '#1A1816',
          textAlign: 'center',
          marginTop: 6,
        }}
      >
        {xAxisLabel}
      </div>
    </div>
  );
};
