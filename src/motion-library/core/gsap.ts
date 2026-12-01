import gsap from 'gsap';

export { gsap };

/**
 * Parses any GSAP easing string and returns an easing function compatible with Remotion.
 * Examples: 'power3.out', 'back.out(2)', 'elastic.out(1, 0.3)', 'expo.out'
 */
export const getGsapEase = (easeString: string): ((progress: number) => number) => {
  return gsap.parseEase(easeString);
};

export const GSAP_EASES = {
  // Apple-grade smooth decelerations
  expoOut: 'expo.out',
  power4Out: 'power4.out',
  power3Out: 'power3.out',
  power2Out: 'power2.out',

  // Bouncy & overshoot curves
  backOut: 'back.out(1.7)',
  backHeavy: 'back.out(2.4)',
  elasticOut: 'elastic.out(1, 0.4)',
  bounceOut: 'bounce.out',

  // Smooth transitions
  power3InOut: 'power3.inOut',
  sineInOut: 'sine.inOut',
};

/**
 * Deterministic Remotion-compatible interpolation powered by GSAP easing engine.
 * Works synchronously on every frame without rAF drift or DOM dependencies.
 */
export const interpolateGsap = (
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number],
  ease: string = GSAP_EASES.power3Out
): number => {
  const [inStart, inEnd] = inputRange;
  const [outStart, outEnd] = outputRange;

  if (inEnd <= inStart) return outStart;

  const progress = Math.max(0, Math.min(1, (frame - inStart) / (inEnd - inStart)));
  const easeFn = gsap.parseEase(ease);
  const easedProgress = easeFn(progress);

  return outStart + (outEnd - outStart) * easedProgress;
};
