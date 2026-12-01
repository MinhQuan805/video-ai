import React from 'react';
import { useCurrentFrame } from 'remotion';
import captionsData from './captions.json';
import { COLORS, FONTS, getSceneLayoutMode } from './scenes/common';

interface CaptionWord {
  text: string;
  start_frame: number;
  end_frame: number;
}

interface CaptionChunk {
  start_frame: number;
  end_frame: number;
  words: CaptionWord[];
}

const captionChunks: CaptionChunk[] = [];

for (const phrase of (captionsData as any)) {
  const words: CaptionWord[] = phrase.words || [];
  if (!words || words.length === 0) continue;

  if (words.length <= 3) {
    captionChunks.push({
      start_frame: words[0].start_frame,
      end_frame: words[words.length - 1].end_frame + 6,
      words,
    });
  } else {
    const mid = Math.ceil(words.length / 2);
    const chunk1 = words.slice(0, mid);
    const chunk2 = words.slice(mid);
    captionChunks.push({
      start_frame: chunk1[0].start_frame,
      end_frame: chunk2[0].start_frame,
      words: chunk1,
    });
    captionChunks.push({
      start_frame: chunk2[0].start_frame,
      end_frame: chunk2[chunk2.length - 1].end_frame + 6,
      words: chunk2,
    });
  }
}

export const PaperCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const mode = getSceneLayoutMode(frame);

  const activeChunk = captionChunks.find(
    (c) => frame >= c.start_frame && frame < c.end_frame
  );

  if (!activeChunk) return null;

  // Vị trí động:
  // - 'split': Nằm giữa motion graphic và người nói (top: 920)
  // - 'ui-full': Nằm ở vùng an toàn đáy phía dưới UI motion toàn màn hình (top: 1540)
  const topPos = mode === 'ui-full' ? 1540 : 920;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPos,
        left: 0,
        right: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
        padding: '0 80px',
        boxSizing: 'border-box',
        pointerEvents: 'none',
        transition: 'top 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px 18px',
          maxWidth: 920,
          textAlign: 'center',
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const nextWord = activeChunk.words[idx + 1];
          const wordEnd = nextWord ? nextWord.start_frame : word.end_frame + 4;
          const isActive = frame >= word.start_frame && frame < wordEnd;
          return (
            <span
              key={`${activeChunk.start_frame}-${idx}`}
              style={{
                fontFamily: FONTS.inter,
                fontSize: 54,
                fontWeight: 900,
                color: isActive ? COLORS.terracotta : COLORS.inkPrimary,
                letterSpacing: '-1.5px',
                lineHeight: 1.25,
                transform: isActive ? 'scale(1.08)' : 'scale(1)',
                display: 'inline-block',
                transition: 'transform 0.08s ease, color 0.08s ease',
                textShadow: isActive
                  ? '0 4px 16px rgba(226, 101, 67, 0.25)'
                  : '0 2px 8px rgba(0, 0, 0, 0.06)',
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
