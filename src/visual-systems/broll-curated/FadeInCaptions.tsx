import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { BROLL_THEME } from './theme';

export interface BrollCaptionWord {
  text: string;
  start_frame: number;
  end_frame: number;
  isKeyword?: boolean;
}

export interface BrollCaptionChunk {
  start_frame: number;
  end_frame: number;
  words: BrollCaptionWord[];
}

export interface FadeInCaptionsProps {
  chunks: BrollCaptionChunk[];
  topOffset?: number;
  fontSize?: number;
}

export const FadeInCaptions: React.FC<FadeInCaptionsProps> = ({
  chunks,
  topOffset = BROLL_THEME.layout.captionTop,
  fontSize = 58,
}) => {
  const frame = useCurrentFrame();

  // Find active chunk
  const activeChunk = chunks.find(
    (chunk) => frame >= chunk.start_frame && frame <= chunk.end_frame
  );

  if (!activeChunk || !activeChunk.words || activeChunk.words.length === 0) {
    return null;
  }

  // Smooth chunk fade out at boundary
  const chunkFadeOutFrames = 3;
  const chunkRelEnd = activeChunk.end_frame - frame;
  const chunkOpacity = chunkRelEnd < chunkFadeOutFrames
    ? interpolate(chunkRelEnd, [0, chunkFadeOutFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  return (
    <div
      style={{
        position: 'absolute',
        top: topOffset,
        left: 0,
        right: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 40px',
        boxSizing: 'border-box',
        zIndex: 90,
        opacity: chunkOpacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px 18px',
          maxWidth: 940,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          // Word-level fade-in animation
          const fadeInFrames = 3;
          const wordRel = frame - word.start_frame;

          // If the word hasn't started yet, keep it invisible
          if (wordRel < 0) {
            return (
              <span
                key={`${activeChunk.start_frame}-${idx}`}
                style={{
                  fontFamily: BROLL_THEME.fonts.sansBold,
                  fontSize,
                  fontWeight: 800,
                  color: 'transparent',
                  display: 'inline-block',
                }}
              >
                {word.text}
              </span>
            );
          }

          const wordOpacity = interpolate(wordRel, [0, fadeInFrames], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // Highlight color: Yellow for keywords, Crisp White for normal text
          const color = word.isKeyword
            ? BROLL_THEME.colors.captionKeywordYellow
            : BROLL_THEME.colors.captionWhite;

          return (
            <span
              key={`${activeChunk.start_frame}-${idx}`}
              style={{
                fontFamily: BROLL_THEME.fonts.sansBold,
                fontSize,
                fontWeight: 800,
                color,
                opacity: wordOpacity,
                display: 'inline-block',
                textShadow: BROLL_THEME.colors.captionShadow,
                letterSpacing: '-0.02em',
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
