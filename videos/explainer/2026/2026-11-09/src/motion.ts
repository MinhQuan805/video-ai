import type { CSSProperties } from 'react';
import { Easing, interpolate } from 'remotion';

const settle = Easing.bezier(0.16, 1, 0.3, 1); // Crisp Apple ease-out
const snap = Easing.bezier(0.2, 0.9, 0.2, 1.02); // Slight snappy overshoot

export const motionProgress = (
  frame: number,
  start: number,
  duration = 20,
  easing = settle,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const snapProgress = (frame: number, start: number, duration = 14) =>
  motionProgress(frame, start, duration, snap);

export const revealOpacity = (progress: number) =>
  interpolate(progress, [0, 0.45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/**
 * Visible Apple-style slide + scale + fade entrance for MacWindow & hero cards.
 */
export const windowEntranceStyle = (
  frame: number,
  start = 0,
  duration = 20,
  travelY = 44,
): CSSProperties => {
  const p = motionProgress(frame, start, duration);
  return {
    opacity: revealOpacity(p),
    transform: `translateY(${interpolate(p, [0, 1], [travelY, 0])}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
  };
};

/**
 * Smooth staggered entrance for rows, chat bubbles, filter chips, and terminal steps.
 */
export const riseIn = (
  frame: number,
  start: number,
  distance = 22,
  duration = 16,
): CSSProperties => {
  const progress = motionProgress(frame, start, duration);
  return {
    opacity: revealOpacity(progress),
    transform: `translateY(${distance * (1 - progress)}px) scale(${interpolate(progress, [0, 1], [0.95, 1])})`,
  };
};

/**
 * Character-by-character typing slice for deterministic Remotion terminal animations.
 */
export const typedSlice = (
  text: string,
  frame: number,
  start: number,
  end: number,
) => {
  const count = Math.floor(
    interpolate(frame, [start, end], [0, text.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  return {
    visible: text.slice(0, count),
    active: frame >= start && frame < end,
    started: frame >= start,
  };
};
