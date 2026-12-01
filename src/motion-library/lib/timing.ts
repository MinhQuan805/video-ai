import { Easing, interpolate } from "remotion";

export const EASING_ENTER = Easing.bezier(0.16, 1, 0.3, 1);
export const EASING_EXIT = Easing.bezier(0.7, 0, 0.84, 0);

export function secondsToFrames(seconds: number, fps: number = 30): number {
  return Math.round(seconds * fps);
}

export function enterProgress(
  frame: number,
  duration: number = 30,
  delay: number = 0,
  easing = EASING_ENTER
): number {
  return interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}
