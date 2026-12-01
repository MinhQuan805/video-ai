import React from 'react';
import { useCurrentFrame } from 'remotion';
import captionsData from './captions.json';

interface CaptionWord {
  text: string;
  start_frame: number;
  end_frame: number;
  is_keyword?: boolean;
}

interface CaptionChunk {
  start_frame: number;
  end_frame: number;
  text?: string;
  words: CaptionWord[];
}

const captionChunks: CaptionChunk[] = captionsData as any;

export const BRollCaptions: React.FC = () => {
  const frame = useCurrentFrame();

  const activeChunk = captionChunks.find(
    (c) => frame >= c.start_frame && frame < c.end_frame
  );

  if (!activeChunk) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 480,
        left: 0,
        right: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
        padding: '0 120px',
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          maxWidth: 840,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
            fontSize: 66,
            fontWeight: 900,
            color: '#FFFFFF',
            textAlign: 'center',
            textShadow:
              '0 4px 20px rgba(0, 0, 0, 0.95), 0 2px 6px #000000, 0 0 16px rgba(0, 0, 0, 0.9)',
            letterSpacing: '-0.5px',
            lineHeight: 1.2,
          }}
        >
          {activeChunk.text}
        </span>
      </div>
    </div>
  );
};
