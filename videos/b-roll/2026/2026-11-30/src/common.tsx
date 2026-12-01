import React, { useEffect, useState } from 'react';
import { continueRender, delayRender, interpolate, Sequence, spring, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';

export { FaIcon };

export const FPS = 30;
export const TOTAL_DURATION_BROLL_1130 = 1107;

// Paper Editorial tokens matched 1:1 to paper 11-28
export const PAPER_INK = '#1E1D1B';
export const PAPER_MUTED = 'rgba(30, 29, 27, 0.52)';
export const PAPER_ACCENT = '#C85228';
export const PAPER_ACCENT_SOFT = '#FDF2EE';
export const PAPER_BG = '#FAF8F5';
export const PAPER_WARM = '#F4EFE6';
export const PAPER_GREEN = '#16A34A';
export const PAPER_GREEN_SOFT = '#ECFDF5';
export const PAPER_RED = '#DC2626';
export const PAPER_RED_SOFT = '#FEF2F2';
export const PAPER_SHADOW = '0 20px 46px rgba(26, 24, 22, 0.22), 0 4px 12px rgba(26, 24, 22, 0.08)';

export const PAPER_FONTS = {
  frauncesNormal: loadFraunces('normal', {
    weights: ['600', '700', '800'],
    subsets: ['vietnamese', 'latin'],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  frauncesItalic: loadFraunces('italic', {
    weights: ['600', '700', '800'],
    subsets: ['vietnamese', 'latin'],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  inter: loadInter('normal', {
    weights: ['400', '500', '600', '700', '800'],
    subsets: ['vietnamese', 'latin'],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  mono: loadMono('normal', {
    weights: ['500', '700'],
    subsets: ['latin'],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
};

const EASE_OUT = getGsapEase('power3.out');
const EASE_EXPO = getGsapEase('expo.out');
const EASE_BACK = getGsapEase('back.out(1.38)');
const EASE_IO = getGsapEase('power2.inOut');

export const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

export const easeExpo = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EXPO,
  });

export const easeBack = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_BACK,
  });

export const easeIO = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });

export const springVal = (f: number, delay = 0, config = { damping: 18, mass: 0.9, stiffness: 150 }) =>
  spring({
    frame: Math.max(0, f - delay),
    fps: FPS,
    config,
  });

export const dampedRecoil = (f: number, triggerFrame: number, amplitude = 12) => {
  const rel = f - triggerFrame;
  if (rel < 0 || rel > 20) return 0;
  return Math.sin(rel * 0.55) * Math.exp(-rel * 0.22) * amplitude;
};

let fontReady: Promise<void> | undefined;
export const useMontserratFont = () => {
  const [handle] = useState(() => delayRender('Load local Montserrat font'));
  useEffect(() => {
    fontReady ??= (async () => {
      const face = new FontFace(
        'VideoMontserrat',
        `url("${staticFile('b-roll/2026-11-30/fonts/Montserrat.ttf')}")`,
        { weight: '100 900' }
      );
      document.fonts.add(face);
      await face.load();
      await document.fonts.ready;
    })();
    fontReady
      .then(() => continueRender(handle))
      .catch((err) => {
        continueRender(handle);
        throw err;
      });
  }, [handle]);
};

export const FONT_UI = PAPER_FONTS.inter;
export const FONT_MONO = PAPER_FONTS.mono;

/**
 * Centered Paper Stage positioned cleanly in the lower-middle zone (y: 720..1180)
 * so the B-roll subject's face stays unobstructed above while captions sit safely at top: 1280.
 */
export const STAGE_W = 1080;
export const STAGE_H = 460;

export const PaperStage: React.FC<{
  children: React.ReactNode;
  duration: number;
  top?: number;
  height?: number;
}> = ({ children, duration, top = 720, height = STAGE_H }) => {
  const f = useCurrentFrame();
  const fadeIn = easeExpo(f, 0, 10);
  const fadeOut = 1 - easeIO(f, Math.max(8, duration - 10), duration);
  const opacity = fadeIn * fadeOut;
  const enterY = interpolate(fadeIn, [0, 1], [18, 0]);
  const exitScale = interpolate(fadeOut, [0, 1], [0.97, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top,
        width: STAGE_W,
        height,
        opacity,
        transform: `translateY(${enterY}px) scale(${exitScale})`,
        transformOrigin: 'center center',
        pointerEvents: 'none',
        fontFamily: PAPER_FONTS.inter,
      }}
    >
      <Sequence width={STAGE_W} height={height} name="Paper Editorial Stage">
        {children}
      </Sequence>
    </div>
  );
};
