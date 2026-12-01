import React from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';
import { SkeletonBlock } from '@/components/remocn/skeleton-block';
import { smoothMotion } from './paperMotion';

export const INK = '#1A1816';
export const ACCENT = '#D87655';
export const ACCENT_SOFT = '#FDF2EE';
export const PAPER = '#F4EFE6';
export const MUTED = 'rgba(26,24,22,0.46)';
export const NATIVE_W = 1280;
export const NATIVE_H = 720;
export const STAGE = { x: 40, y: 165, width: 1000, height: 562 };
const OUT = getGsapEase('power3.out');
const IO = getGsapEase('power2.inOut');
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const ease = (f: number, a: number, b: number, io = false) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: io ? IO : OUT });

export const Stage: React.FC<{ children: React.ReactNode; duration: number; smooth?: boolean; y?: number; shadow?: boolean }> = ({ children, duration, smooth = false, y = STAGE.y }) => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, smooth ? 9 : 6);
  const exit = 1 - ease(f, Math.max(8, duration - 7), duration);
  const fade = enter * exit;
  const liftY = (1 - enter) * 14;
  return <div style={{ position: 'absolute', left: STAGE.x, top: y, width: STAGE.width, height: STAGE.height, overflow: 'visible', opacity: fade, transform: `translateY(${liftY}px)`, color: INK, fontFamily: 'VideoInter' }}>
    <div style={{ width: NATIVE_W, height: NATIVE_H, transform: `scale(${STAGE.width / NATIVE_W})`, transformOrigin: 'top left', position: 'relative' }}>
      <Sequence width={NATIVE_W} height={NATIVE_H} name="Above-head graphic viewport">{children}</Sequence>
    </div>
  </div>;
};

export const Line: React.FC<{ width?: number; height?: number; opacity?: number; color?: string }> = ({ width = 200, height = 8, opacity = 0.4, color = INK }) =>
  <div style={{ opacity }}><SkeletonBlock width={width} height={height} radius={height / 2} baseColor={color} highlightColor={color} speed={0} /></div>;

export const Label: React.FC<{ children: React.ReactNode; x?: number; y?: number; size?: number; opacity?: number; color?: string }> = ({ children, x = 0, y = 0, size = 52, opacity = 1, color = INK }) =>
  <div style={{ position: 'absolute', left: x, top: y, width: '100%', fontSize: size, fontWeight: 550, lineHeight: 1.2, color, opacity, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

export const Symbol: React.FC<{ icon: string; size?: number; opacity?: number; color?: string }> = ({ icon, size = 70, opacity = 1, color = INK }) =>
  <div style={{ color, opacity, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FaIcon icon={icon} size={size} /></div>;

/** RankClimb's sequential overtake choreography, adapted for conceptual SERP rows.
 * Removes Product Hunt votes, winner pill and fabricated metrics. */
export function rankPositions(frame: number, climbAt = 22) {
  const a = ease(frame, climbAt, climbAt + 22, true);
  const b = ease(frame, climbAt + 26, climbAt + 50, true);
  return [a, 1 + b, 2 - a - b];
}

export const RankRows: React.FC<{ width?: number; frame?: number; compact?: boolean; climbAt?: number }> = ({ width = 940, frame, compact = false, climbAt = 22 }) => {
  const current = useCurrentFrame();
  const f = frame ?? current;
  const positions = rankPositions(f, climbAt);
  const rowH = compact ? 76 : 104;
  const font = compact ? 42 : 56;
  return <div style={{ position: 'relative', width, height: rowH * 3 }}>
    {[0, 1, 2].map((i) => {
      const p = ease(f, i * 4, i * 4 + 14);
      const hero = i === 2;
      const y = positions[i] * rowH;
      return <div key={i} style={{ position: 'absolute', left: 0, top: 0, width, height: rowH, color: hero ? ACCENT : INK, opacity: p * (hero ? 1 : 0.42), transform: `translateY(${y + (1 - p) * 10}px)`, display: 'flex', alignItems: 'center', gap: compact ? 20 : 30, borderBottom: `1.5px solid ${hero ? ACCENT : 'rgba(255,255,255,0.16)'}` }}>
        <span style={{ width: compact ? 44 : 60, fontSize: compact ? 30 : 38, fontVariantNumeric: 'tabular-nums' }}>{Math.floor(positions[i] + 0.5) + 1}</span>
        <Symbol icon="globe" size={compact ? 32 : 42} color={hero ? ACCENT : INK} />
        {hero ? <span style={{ fontSize: font, fontWeight: 600 }}>Website</span> : <Line width={width * 0.5} height={compact ? 9 : 12} opacity={0.8} />}
        {hero && <div style={{ marginLeft: 'auto', opacity: ease(f, climbAt + 48, climbAt + 62) }}><FaIcon icon="arrow-up" size={compact ? 24 : 34} /></div>}
      </div>;
    })}
  </div>;
};

export const AnswerLines: React.FC<{ width?: number; brand?: boolean }> = ({ width = 540, brand = true }) =>
  <div style={{ width, position: 'relative', padding: '28px 0 28px 34px', borderLeft: '3px solid rgba(255,255,255,0.72)' }}>
    {brand && <div style={{ fontSize: 44, fontWeight: 600, marginBottom: 26, display: 'flex', gap: 18, alignItems: 'center' }}><FaIcon icon="quote-left" size={30} />Thương hiệu</div>}
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}><Line width={width - 64} /><Line width={width - 105} /><Line width={width - 175} /></div>
  </div>;

export const FlowPath: React.FC<{ d: string; progress: number; opacity?: number; color?: string }> = ({ d, progress, opacity = 1, color = INK }) =>
  <svg width={NATIVE_W} height={NATIVE_H} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
    <path d={d} fill="none" stroke={color} strokeWidth={3} opacity={opacity} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(progress)} />
  </svg>;

export const NativeFill = AbsoluteFill;
