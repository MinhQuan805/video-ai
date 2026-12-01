import React from 'react';
import { useCurrentFrame } from 'remotion';
import { GoogleSearchPillBar } from '@/motion-library/inputs/GoogleSearchPillBar';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ease, INK } from './common';

const WHITE = '#FFFFFF';
const PAPER = WHITE;
const SHADOW = '0 8px 22px rgba(26, 24, 22, 0.16)';

const icon = (name: string, size = 32, color = PAPER) => (
  <FaIcon icon={name} size={size} color={color} />
);

const Rule: React.FC<{ width: number | string; height?: number; color?: string; opacity?: number }> = ({
  width,
  height = 8,
  color = PAPER,
  opacity = 0.55,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: height / 2,
      background: color,
      opacity,
      flexShrink: 0,
    }}
  />
);

const Conduit: React.FC<{ x1: number; y1: number; x2: number; y2: number; progress: number }> = ({
  x1,
  y1,
  x2,
  y2,
  progress,
}) => {
  const d = `M ${x1} ${y1} L ${x2} ${y2}`;
  return (
    <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <path d={d} fill="none" stroke="rgba(216,118,85,0.22)" strokeWidth={5} strokeDasharray="6 8" strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={ACCENT}
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
      />
      {progress > 0.05 && progress < 0.98 && (
        <circle cx={x1 + (x2 - x1) * progress} cy={y1 + (y2 - y1) * progress} r={8.5} fill={ACCENT} />
      )}
    </svg>
  );
};

export const PaperSeoHook: React.FC = () => {
  const f = useCurrentFrame();
  const part1 = 1 - ease(f, 70, 78);
  const part2 = ease(f, 74, 84);
  const lift = ease(f, 28, 52, true);

  return (
    <>
      {/* PART 1: SEO Lên Top (Scaled up, no bottom text) */}
      <div style={{ position: 'absolute', inset: 0, opacity: part1, transform: 'scale(1.1)', transformOrigin: 'center center' }}>
        {/* Google Search Pill */}
        <div
          style={{
            position: 'absolute',
            left: 45,
            top: 255,
            transform: `translateX(${(1 - ease(f, 0, 12)) * -40}px)`,
            opacity: ease(f, 0, 10),
          }}
        >
          <GoogleSearchPillBar
            searchText="dịch vụ"
            width={280}
            height={68}
            delay={0}
            typeSpeed={2}
            style={{ fontFamily: 'VideoInter', filter: 'drop-shadow(0 8px 18px rgba(26,24,22,0.16))' }}
          />
        </div>

        <Conduit x1={335} y1={295} x2={385} y2={295} progress={ease(f, 8, 18)} />

        {/* 2. Google-style SERP List Card */}
        <div
          style={{
            position: 'absolute',
            left: 395,
            top: 165,
            width: 370,
            height: 260,
            background: WHITE,
            borderRadius: 24,
            boxShadow: SHADOW,
            padding: '18px 20px',
            boxSizing: 'border-box',
            opacity: ease(f, 8, 20),
            transform: `translateY(${(1 - ease(f, 8, 20)) * 18}px)`,
          }}
        >
          <div style={{ position: 'relative', height: 220 }}>
            {[0, 1, 2].map((i) => {
              const isHero = i === 2;
              const slot = isHero ? 2 - 2 * lift : i + lift;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: slot * 72,
                    width: '100%',
                    height: 62,
                    borderRadius: 12,
                    background: isHero ? '#FBEFEA' : 'rgba(26,24,22,0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '0 14px',
                    boxSizing: 'border-box',
                  }}
                >
                  <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 26, fontWeight: 800, color: isHero ? ACCENT : INK }}>
                    {isHero ? (lift > 0.5 ? '1' : '3') : i === 0 ? (lift > 0.5 ? '2' : '1') : '3'}
                  </span>
                  {icon(isHero ? 'globe' : 'file-lines', 20, isHero ? ACCENT : INK)}
                  {isHero ? (
                    <span style={{ fontSize: 22, fontWeight: 800, color: ACCENT }}>Website</span>
                  ) : (
                    <Rule width={180 - i * 35} height={8} color={INK} opacity={0.22} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Conduit x1={775} y1={295} x2={845} y2={295} progress={ease(f, 24, 38)} />

        {/* 3. Build Web Window (similar to MotionBuildApp) */}
        <div
          style={{
            position: 'absolute',
            left: 855,
            top: 160,
            width: 340,
            height: 270,
            background: WHITE,
            borderRadius: 24,
            boxShadow: SHADOW,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            opacity: ease(f, 30, 44),
            transform: `scale(${0.9 + 0.1 * ease(f, 30, 44)})`,
          }}
        >
          <div style={{ height: 34, padding: '0 14px', background: 'rgba(26,24,22,0.04)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF5F56' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FFBD2E' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#27C93F' }} />
            <div style={{ flex: 1, height: 18, borderRadius: 9, background: WHITE, marginLeft: 8 }} />
          </div>
          <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
            <div style={{ height: 86, borderRadius: 12, background: '#FBEFEA', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              {icon('globe', 34, ACCENT)}
              <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 30, fontWeight: 800, color: ACCENT }}>#1</span>
            </div>
            <Rule width="90%" height={8} color={INK} opacity={0.22} />
            <Rule width="65%" height={8} color={INK} opacity={0.16} />
          </div>
        </div>

      </div>

      {/* PART 2: AI Đề Xuất (Scaled up, no bottom text) */}
      <div style={{ position: 'absolute', inset: 0, opacity: part2, transform: 'scale(1.12)', transformOrigin: 'center center' }}>
        {/* Outlined Paper Document (Pure White) */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 175,
            width: 220,
            height: 255,
            background: WHITE,
            borderRadius: 10,
            boxShadow: SHADOW,
            padding: 20,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transform: `perspective(900px) rotateY(${(1 - ease(f, 74, 86)) * -45}deg)`,
          }}
        >
          <div style={{ height: 76, borderRadius: 6, background: '#FBEFEA', display: 'grid', placeItems: 'center' }}>
            {icon('globe', 38, ACCENT)}
          </div>
          <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 28, fontWeight: 700, color: INK }}>Nội dung</span>
          <Rule width="90%" height={6} color={INK} opacity={0.22} />
          <Rule width="70%" height={6} color={INK} opacity={0.18} />
        </div>

        <Conduit x1={350} y1={302} x2={495} y2={302} progress={ease(f, 82, 98)} />

        {/* Open AI Processor Ring */}
        <div
          style={{
            position: 'absolute',
            left: 515,
            top: 212,
            width: 180,
            height: 180,
            display: 'grid',
            placeItems: 'center',
            opacity: ease(f, 90, 106),
            transform: `scale(${0.88 + 0.12 * ease(f, 90, 106)})`,
          }}
        >
          <svg width={180} height={180} style={{ position: 'absolute', inset: 0, transform: `rotate(${f * 2}deg)` }}>
            <circle cx={90} cy={90} r={82} fill="none" stroke="rgba(244,239,230,0.35)" strokeWidth={2.5} />
            <circle cx={90} cy={90} r={82} fill="none" stroke={ACCENT} strokeWidth={4} strokeDasharray="110 410" strokeLinecap="round" />
          </svg>
          {icon('microchip', 64, ACCENT)}
          <span style={{ position: 'absolute', fontSize: 24, fontWeight: 800, color: PAPER, textShadow: '0 2px 6px rgba(0,0,0,0.5)' }}>
            AI
          </span>
        </div>

        <Conduit x1={715} y1={302} x2={860} y2={302} progress={ease(f, 102, 118)} />

        {/* 3. Brand Emblem / Shield Mark (No rectangular card) */}
        <div
          style={{
            position: 'absolute',
            left: 880,
            top: 175,
            width: 240,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: ease(f, 110, 122),
            transform: `scale(${0.86 + 0.14 * ease(f, 110, 122)})`,
          }}
        >
          <div
            style={{
              width: 148,
              height: 148,
              borderRadius: '50%',
              background: WHITE,
              boxShadow: SHADOW,
              display: 'grid',
              placeItems: 'center',
              position: 'relative',
            }}
          >
            {icon('building', 58, ACCENT)}
            <div
              style={{
                position: 'absolute',
                right: -6,
                bottom: -6,
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: ACCENT,
                boxShadow: SHADOW,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {icon('star', 24, WHITE)}
            </div>
          </div>
          <span
            style={{
              fontFamily: 'VideoPaperSerif',
              fontSize: 34,
              fontWeight: 800,
              color: WHITE,
              textShadow: '0 2px 10px rgba(0,0,0,0.45)',
            }}
          >
            Thương hiệu
          </span>
        </div>

      </div>
    </>
  );
};
