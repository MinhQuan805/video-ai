import React from 'react';
import { useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import captionsData from './captions.json';
import { FPS } from './common';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface CaptionPhrase {
  id: string;
  startMs: number;
  endMs: number;
  text: string;
}

const phrases = captionsData as CaptionPhrase[];

/**
 * Plain bold white Montserrat captions at top: 1280 (matched to b-roll 2026-12-18).
 * Suppressed completely during Hook (frame < 178) per user instruction.
 */
export const BRollCaptions: React.FC<{ top?: number }> = ({ top = 1280 }) => {
  const frame = useCurrentFrame();
  if (frame < 178) return null;

  const nowMs = (frame * 1000) / FPS;
  const active = phrases.find((p) => nowMs >= p.startMs && nowMs < p.endMs);
  if (!active) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        top,
        width: 920,
        minHeight: 96,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#FFFFFF',
        fontFamily: `${montserratFont}, sans-serif`,
        fontSize: 64,
        fontWeight: 900,
        lineHeight: 1.18,
        letterSpacing: '0.5px',
        textShadow: '0 4px 18px rgba(0, 0, 0, 0.80), 0 2px 6px rgba(0, 0, 0, 0.60)',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {active.text}
    </div>
  );
};
