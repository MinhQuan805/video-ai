import { useEffect, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import gsap from 'gsap';

export { gsap };

/**
 * Returns an easing function compatible with Remotion's interpolate()
 * Example eases: 'power2.out', 'power3.out', 'power4.out', 'back.out(1.7)', 'elastic.out(1, 0.3)', 'expo.out'
 */
export const getGsapEase = (easeString: string): ((t: number) => number) => {
  return gsap.parseEase(easeString);
};

/**
 * Hook to drive a GSAP timeline deterministically with Remotion's current frame.
 * Ensures 100% reproducible frame-by-frame rendering without rAF drift.
 */
export const useGsapTimeline = (
  buildTimeline: (tl: gsap.core.Timeline) => void,
  deps: React.DependencyList = []
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });
    buildTimeline(tl);
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, deps);

  if (tlRef.current) {
    tlRef.current.seek(frame / fps, false);
  }

  return tlRef;
};
