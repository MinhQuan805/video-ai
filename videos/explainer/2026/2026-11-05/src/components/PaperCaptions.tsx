import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import captionsData from '../captions.json';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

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

for (const phrase of captionsData as any[]) {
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

// Bảng từ khóa quan trọng cần highlight màu cam theo mẫu của người dùng
const KEYWORDS_SET = new Set([
  'replica', 'claude', 'code', '11', 'app', 'store', 'google', 'play', 'reddit',
  'backend', 'back-end', 'slotted', 'tiếp', 'theo', 'miễn', 'phí', 'nhân', 'bản', 'thuê', 'bao',
  'đánh', 'giá', 'dựng', 'lại', 'tái', 'tạo', 'thương', 'hiệu', 'dấu', 'ấn', 'clone'
]);

function isKeyword(rawText: string): boolean {
  const clean = rawText.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '').trim();
  if (KEYWORDS_SET.has(clean)) return true;
  // Bất kỳ từ nào viết hoa chữ cái đầu (Brand name, proper noun) hoặc chứa số
  const stripped = rawText.replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '').trim();
  if (stripped.length > 0 && /^[A-Z0-9]/.test(stripped) && stripped !== 'Giờ' && stripped !== 'Sau' && stripped !== 'Bạn') {
    return true;
  }
  return false;
}

export interface PaperCaptionsProps {
  layoutMode?: 'split' | 'ui-full';
}

/**
 * PaperCaptions: Phong cách Caption Master
 * - Chữ to rõ ràng (fontSize: 66, fontWeight: 900)
 * - Từng từ xuất hiện mượt mà (fade-in mờ hiện rõ dần theo word.start_frame)
 * - Keyword được highlight màu cam rực rỡ (#C85228), các từ còn lại màu đen đậm (#2E2D2B)
 */
export const PaperCaptions: React.FC<PaperCaptionsProps> = ({ layoutMode = 'split' }) => {
  const frame = useCurrentFrame();

  const activeChunk = captionChunks.find(
    (c) => frame >= c.start_frame && frame < c.end_frame
  );

  if (!activeChunk) return null;

  // Vị trí:
  // - 'split': Nằm giữa motion graphic và người nói (top: 915)
  // - 'ui-full': Nằm ở đáy phía dưới (top: 1540)
  const topPos = layoutMode === 'ui-full' ? 1540 : 915;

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
        padding: '0 60px',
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
          gap: '12px 20px',
          maxWidth: 960,
          textAlign: 'center',
        }}
      >
        {activeChunk.words.map((word, idx) => {
          // Transition in: mờ hiện rõ dần từ start_frame trong 4-5 frame
          const wordProgress = interpolate(
            frame,
            [word.start_frame - 2, word.start_frame + 3],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          // Nếu chưa tới thời điểm từ này xuất hiện, giữ độ mờ = 0 (ẩn)
          const opacity = wordProgress;
          const translateY = interpolate(wordProgress, [0, 1], [6, 0]);

          const isKey = isKeyword(word.text);
          const textColor = isKey ? '#C85228' : '#2E2D2B';

          return (
            <span
              key={`${activeChunk.start_frame}-${idx}`}
              style={{
                fontFamily: FONTS.inter,
                fontSize: 66,
                fontWeight: 900,
                color: textColor,
                letterSpacing: '-1.5px',
                lineHeight: 1.2,
                display: 'inline-block',
                opacity,
                transform: `translateY(${translateY}px)`,
                textShadow: isKey
                  ? '0 4px 18px rgba(200, 82, 40, 0.22)'
                  : '0 2px 10px rgba(0, 0, 0, 0.08)',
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

