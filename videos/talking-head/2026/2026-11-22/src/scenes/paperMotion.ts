import { interpolate } from 'remotion';
import { getGsapEase } from '@/motion/gsap';

const GSAP_OUT = getGsapEase('power3.out');

/** Snappy Apple-grade power3.out entrance curve (replaces sluggish 0-velocity start). */
export const smoothMotion = (frame: number, start: number, end: number): number =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: GSAP_OUT,
  });

/** Monotone Hermite clock: continuous speed across semantic anchors. */
export const paperClock = (frame: number, input: number[], output: number[]): number => {
  const last = input.length - 1;
  if (frame <= input[0]) return output[0];
  if (frame >= input[last]) return output[last];
  const spans = input.slice(1).map((x, i) => x - input[i]);
  const rates = spans.map((span, i) => (output[i + 1] - output[i]) / span);
  const speed = (i: number) => {
    if (i === 0 || i === last) return 0;
    const before = rates[i - 1];
    const after = rates[i];
    if (before * after <= 0) return 0;
    const a = 2 * spans[i] + spans[i - 1];
    const b = spans[i] + 2 * spans[i - 1];
    return (a + b) / (a / before + b / after);
  };
  const i = input.findIndex((x, index) => index > 0 && frame < x) - 1;
  const u = (frame - input[i]) / spans[i];
  const u2 = u * u;
  const u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * output[i]
    + (u3 - 2 * u2 + u) * spans[i] * speed(i)
    + (-2 * u3 + 3 * u2) * output[i + 1]
    + (u3 - u2) * spans[i] * speed(i + 1);
};
