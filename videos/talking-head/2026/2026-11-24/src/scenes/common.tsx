import React from 'react';
import { interpolate, Sequence, useCurrentFrame } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { SkeletonBlock } from '@/components/remocn/skeleton-block';

export const WHITE = '#FFFFFF';
export const PAPER = '#F4EFE6';
export const INK = '#1A1816';
export const ACCENT = '#D87655';
export const ACCENT_SOFT = '#FDF2EE';
export const MUTED = 'rgba(26,24,22,0.22)';
export const SHADOW = '0 10px 26px rgba(26, 24, 22, 0.16)';

export const NATIVE_W = 1280;
export const NATIVE_H = 595;
// Positioned cleanly with >=60px horizontal TikTok safe margin on both sides
export const STAGE = { x: 60, y: 105, width: 960, height: 446 };

const OUT = getGsapEase('power3.out');
const BACK = getGsapEase('back.out(1.5)');
const IO = getGsapEase('power2.inOut');

export const clamp = (n: number) => Math.max(0, Math.min(1, n));

export const ease = (f: number, a: number, b: number, mode: 'out' | 'back' | 'io' = 'out') =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: mode === 'back' ? BACK : mode === 'io' ? IO : OUT,
  });

export const Stage: React.FC<{ children: React.ReactNode; duration: number; y?: number; scale?: number }> = ({
  children,
  duration,
  y = STAGE.y,
  scale = 1,
}) => {
  const f = useCurrentFrame();
  const fadeIn = ease(f, 0, 5);
  const fadeOut = 1 - ease(f, Math.max(6, duration - 5), duration);
  const opacity = fadeIn * fadeOut;

  return (
    <div
      style={{
        position: 'absolute',
        left: STAGE.x,
        top: y,
        width: STAGE.width,
        height: STAGE.height,
        overflow: 'visible',
        opacity,
        transform: scale === 1 ? undefined : `scale(${scale})`,
        transformOrigin: 'center center',
        color: INK,
        fontFamily: 'VideoInter',
      }}
    >
      <div
        style={{
          width: NATIVE_W,
          height: NATIVE_H,
          transform: `scale(${STAGE.width / NATIVE_W})`,
          transformOrigin: 'top left',
          position: 'relative',
        }}
      >
        <Sequence width={NATIVE_W} height={NATIVE_H} name="Above-head Hook 1 Stage">
          {children}
        </Sequence>
      </div>
    </div>
  );
};

export const Line: React.FC<{ width?: number | string; height?: number; opacity?: number; color?: string }> = ({
  width = 180,
  height = 9,
  opacity = 0.24,
  color = INK,
}) => (
  <div style={{ opacity, width }}>
    <SkeletonBlock width={width} height={height} radius={height / 2} baseColor={color} highlightColor={color} speed={0} />
  </div>
);
