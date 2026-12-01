import { interpolate, spring, SpringConfig } from "remotion";
import { SPRING_PRESETS } from "./tokens";

export interface SmoothEntranceConfig {
  frame: number;
  fps?: number;
  delay?: number;
  config?: Partial<SpringConfig>;
  distanceY?: number;
  startScale?: number;
  startBlur?: number;
  enableBlur?: boolean;
  enableIdleFloat?: boolean;
  idleFloatSpeed?: number;
  idleFloatAmplitude?: number;
}

export interface SmoothEntranceResult {
  translateY: number;
  scale: number;
  opacity: number;
  filter: string;
  progress: number;
  idleRotate: number;
}

/**
 * Smooth Apple/Minimalist Reel entrance calculation:
 * Translates Y + Scale + Fast Opacity Settle + Continuous organic idle breathing.
 */
export const getSmoothEntrance = ({
  frame,
  fps = 30,
  delay = 0,
  config = SPRING_PRESETS.snappy,
  distanceY = 24,
  startScale = 0.94,
  startBlur = 0,
  enableBlur = false,
  enableIdleFloat = true,
  idleFloatSpeed = 0.06,
  idleFloatAmplitude = 2.5,
}: SmoothEntranceConfig): SmoothEntranceResult => {
  const currentFrame = Math.max(0, frame - delay);

  const progress = spring({
    frame: currentFrame,
    fps,
    config,
  });

  const baseTranslateY = interpolate(progress, [0, 1], [distanceY, 0], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [startScale, 1], {
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(progress, [0, 0.65, 1], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  const blurVal =
    enableBlur && startBlur > 0
      ? interpolate(progress, [0, 0.7, 1], [startBlur, 0, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  let idleY = 0;
  let idleRotate = 0;
  if (enableIdleFloat && currentFrame > 10) {
    const floatTime = currentFrame - 10;
    const blendIn = Math.min(1, floatTime / 15);
    idleY = Math.sin(floatTime * idleFloatSpeed) * idleFloatAmplitude * blendIn;
    idleRotate = Math.sin(floatTime * idleFloatSpeed * 0.7) * 0.4 * blendIn;
  }

  return {
    translateY: baseTranslateY + idleY,
    scale,
    opacity,
    filter: blurVal > 0 ? `blur(${blurVal}px)` : "none",
    progress,
    idleRotate,
  };
};

/**
 * Natural physics damped oscillation for recoil, mechanical impacts, and tremors
 */
export const dampedOscillation = (
  frame: number,
  trigger: number,
  duration = 20,
  amplitude = 12,
  frequency = 0.6,
  decay = 0.18
): number => {
  const rel = frame - trigger;
  if (rel < 0 || rel > duration) return 0;
  return Math.sin(rel * frequency) * Math.exp(-rel * decay) * amplitude;
};

/**
 * Continuous organic idle float/breathing
 */
export const continuousFloat = (
  frame: number,
  speed = 0.06,
  amplitude = 5
): number => {
  return Math.sin(frame * speed) * amplitude;
};
