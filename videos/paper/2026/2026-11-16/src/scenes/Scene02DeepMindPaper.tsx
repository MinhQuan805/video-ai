import React from 'react';
import { Img, interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';
import { PAPER_IMG_SRC } from './paper_base64';

export const Scene02DeepMindPaper: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Initial Card Entrance (0 - 20f)
  const enterProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const cardY = interpolate(enterProgress, [0, 1], [60, 0]);
  const cardOpacity = interpolate(enterProgress, [0, 1], [0, 1]);

  // 2. Authors Highlight (Maryland: 22 - 42f, Google DeepMind: 48 - 70f)
  const marylandHighlight = interpolate(frame, [22, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const deepmindHighlight = interpolate(frame, [48, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 3. Zoom & Pan to Abstract 93.2% text (75 - 110f)
  const zoomProgress = interpolate(frame, [75, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  // Base scale starts at 1.28 so the paper text is BIG, crisp, and prominent across the 860px card!
  const imgScale = interpolate(zoomProgress, [0, 1], [1.28, 1.65]);
  const imgY = interpolate(zoomProgress, [0, 1], [-15, -110]);
  const imgX = interpolate(zoomProgress, [0, 1], [36, 40]);

  // 5. 93% Popup Card Entrance (162 - 180f - khớp chính xác thời điểm nói "lên tới 93%")
  const popupProgress = interpolate(frame, [162, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const popupScale = interpolate(popupProgress, [0, 1], [0.4, 1]);
  const popupOpacity = interpolate(popupProgress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Paper texture canvas behind upper half */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 960,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        {/* Research Paper Document Card - Kích thước lớn, chữ to rõ ràng khớp 100% video mẫu */}
        <div
          style={{
            width: 860,
            height: 500,
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            border: '1.5px solid rgba(26, 24, 22, 0.08)',
            boxShadow: '0 20px 54px rgba(26, 24, 22, 0.12), 0 4px 16px rgba(26, 24, 22, 0.04)',
            overflow: 'hidden',
            position: 'relative',
            transform: `translateY(${cardY}px)`,
            opacity: cardOpacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Real Paper Image - Chữ to, nổi bật tiêu đề và affiliations */}
          <div
            style={{
              width: 675,
              height: 450,
              position: 'relative',
              transform: `translate(${imgX}px, ${imgY}px) scale(${imgScale})`,
              transformOrigin: 'center center',
              flexShrink: 0,
            }}
          >
            <Img
              src={PAPER_IMG_SRC}
              style={{
                width: 675,
                height: 450,
                display: 'block',
              }}
            />

            {/* Realistic Paper Highlighter 1 over: University of Maryland (x: 114) */}
            {marylandHighlight > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 217,
                  left: 114,
                  width: marylandHighlight * 198,
                  height: 21,
                  mixBlendMode: 'multiply',
                  background:
                    'linear-gradient(90deg, rgba(251, 146, 60, 0.44) 0%, rgba(249, 115, 22, 0.48) 85%, rgba(234, 88, 12, 0.54) 100%)',
                  transform: 'skewX(-4deg)',
                  borderRadius: '2px 5px 4px 2px',
                  boxShadow: '0 0 1.5px rgba(234, 88, 12, 0.3)',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Realistic Paper Highlighter 2 over: Google DeepMind (x: 318) */}
            {deepmindHighlight > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 217,
                  left: 318,
                  width: deepmindHighlight * 110,
                  height: 21,
                  mixBlendMode: 'multiply',
                  background:
                    'linear-gradient(90deg, rgba(251, 146, 60, 0.44) 0%, rgba(249, 115, 22, 0.48) 85%, rgba(234, 88, 12, 0.54) 100%)',
                  transform: 'skewX(-4deg)',
                  borderRadius: '2px 5px 4px 2px',
                  boxShadow: '0 0 1.5px rgba(234, 88, 12, 0.3)',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>

          {/* 93% Popup Card (Khớp 100% video sample) */}
          {frame >= 160 && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `translate(-50%, -50%) scale(${popupScale})`,
                opacity: popupOpacity,
                width: 380,
                height: 230,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                boxShadow: '0 24px 64px rgba(26, 24, 22, 0.22), 0 6px 20px rgba(26, 24, 22, 0.08)',
                border: '1.5px solid rgba(26, 24, 22, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
              }}
            >
              <div
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 108,
                  fontWeight: 900,
                  color: '#C6532A',
                  lineHeight: 1,
                  letterSpacing: '-2px',
                }}
              >
                93%
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'rgba(26, 24, 22, 0.7)',
                  marginTop: 8,
                }}
              >
                tỷ lệ chuẩn xác
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
