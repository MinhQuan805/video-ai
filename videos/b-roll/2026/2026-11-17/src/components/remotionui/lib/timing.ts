import { Easing } from "remotion";

export const EASING_ENTER = Easing.bezier(0.16, 1, 0.3, 1);
export const EASING_EXIT = Easing.bezier(0.7, 0, 0.84, 0);

export function secondsToFrames(seconds: number, fps: number = 30): number {
  return Math.round(seconds * fps);
}
