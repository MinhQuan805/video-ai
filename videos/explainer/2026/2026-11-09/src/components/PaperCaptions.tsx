import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import captionsData from '../captions.json';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

interface CaptionWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface CaptionChunk {
  startFrame: number;
  endFrame: number;
  words: CaptionWord[];
}

const captionChunks: CaptionChunk[] = [];

for (const phrase of captionsData as any[]) {
  const words: CaptionWord[] = phrase.words || [];
  if (!words || words.length === 0) continue;

  const chunkSize = 3;
  for (let i = 0; i < words.length; i += chunkSize) {
    const chunkWords = words.slice(i, i + chunkSize);
    const sFrame = chunkWords[0].startFrame;
    const eFrame = i + chunkSize < words.length ? words[i + chunkSize].startFrame : chunkWords[chunkWords.length - 1].endFrame + 8;
    captionChunks.push({
      startFrame: sFrame,
      endFrame: eFrame,
      words: chunkWords,
    });
  }
}

const KEYWORDS_SET = new Set([
  'claude', 'code', 'ai', 'sales', 'chuyên', 'gia', 'khách', 'hàng', 'miễn', 'phí',
  'cài', 'đặt', 'mô', 'tả', 'doanh', 'nghiệp', 'chân', 'dung', 'lý', 'tưởng', 'icp',
  'thành', 'phố', 'lĩnh', 'vực', 'website', 'quảng', 'cáo', 'tuyển', 'trạch', 'viên',
  'cầu', 'thủ', 'đội', 'hình', 'chủ', 'email', 'xác', 'thực', 'cá', 'nhân', 'hóa',
  'trò', 'chuyện', 'lịch', 'hẹn', 'follow-up', 'hộp', 'thư', '100%', 'mã', 'nguồn', 'mở',
  'cursor', 'codex', 'ide', 'harvey', 'lead', 'leads'
]);

function isKeyword(rawText: string): boolean {
  const clean = rawText.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '').trim();
  if (KEYWORDS_SET.has(clean)) return true;
  const stripped = rawText.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '').trim();
  if (stripped.length > 0 && /^[A-Z0-9]/.test(stripped) && stripped !== 'Nếu' && stripped !== 'Nó' && stripped !== 'Bạn' && stripped !== 'Rồi') {
    return true;
  }
  return false;
}

export interface PaperCaptionsProps {
  layoutMode?: 'split' | 'ui-full';
}

export const PaperCaptions: React.FC<PaperCaptionsProps> = ({ layoutMode = 'split' }) => {
  const frame = useCurrentFrame();

  const activeChunk = captionChunks.find(
    (c) => frame >= c.startFrame && frame < c.endFrame
  );

  if (!activeChunk) return null;

  const topPos = layoutMode === 'ui-full' ? 1580 : 920;

  return (
    <div
      style={{
        position: 'absolute',
        top: topPos,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 960,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '12px 16px',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {activeChunk.words.map((w, idx) => {
        const isSpoken = frame >= w.startFrame;
        const opacity = interpolate(
          frame,
          [w.startFrame, w.startFrame + 4],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        const translateY = interpolate(
          frame,
          [w.startFrame, w.startFrame + 4],
          [6, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        const highlight = isKeyword(w.word);

        return (
          <span
            key={idx}
            style={{
              fontFamily: FONTS.inter,
              fontSize: 66,
              fontWeight: 900,
              letterSpacing: '-1.5px',
              color: highlight ? '#C85228' : '#222222',
              textShadow: highlight
                ? '0 4px 18px rgba(200, 82, 40, 0.25)'
                : '0 2px 10px rgba(0, 0, 0, 0.06)',
              opacity: isSpoken ? opacity : 0,
              transform: isSpoken ? `translateY(${translateY}px)` : 'translateY(6px)',
              transition: 'color 0.1s ease',
              display: 'inline-block',
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

