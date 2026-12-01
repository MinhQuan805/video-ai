import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import captionsData from '../captions.json';
import { easeOut, FONTS, isSplitMode, PAPER_ACCENT, PAPER_INK } from './scenes/common';

interface CaptionWord {
  text: string;
  start_frame: number;
  end_frame: number;
}

interface CaptionPhrase {
  id: number;
  start_frame: number;
  end_frame: number;
  words: CaptionWord[];
}

const phrases = captionsData as CaptionPhrase[];

/**
 * Sample-matched kinetic phrase captions with silky GSAP power3.out entrance.
 */
export const PaperCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const isSplit = isSplitMode(frame);

  const activePhrase = phrases.find((p) => frame >= p.start_frame && frame < p.end_frame);
  if (!activePhrase) return null;

  const localF = frame - activePhrase.start_frame;
  const enter = easeOut(localF, 0, 7);
  const enterY = interpolate(enter, [0, 1], [10, 0]);
  const topPos = isSplit ? 985 : 1280;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPos,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 90px',
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: enter,
        transform: `translateY(${enterY}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px 16px',
          maxWidth: 880,
          textAlign: 'center',
        }}
      >
        {activePhrase.words.map((word, idx) => {
          const nextWord = activePhrase.words[idx + 1];
          const wordEnd = nextWord ? nextWord.start_frame : activePhrase.end_frame;
          const isActive = frame >= word.start_frame && frame < wordEnd;

          return (
            <span
              key={`${activePhrase.id}-${idx}`}
              style={{
                fontFamily: FONTS.inter,
                fontSize: 56,
                fontWeight: 900,
                letterSpacing: '-1px',
                lineHeight: 1.15,
                color: isActive ? PAPER_ACCENT : PAPER_INK,
                display: 'inline-block',
                textShadow: isActive
                  ? '0 4px 18px rgba(200, 82, 40, 0.22)'
                  : '0 2px 10px rgba(255, 255, 255, 0.95)',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
