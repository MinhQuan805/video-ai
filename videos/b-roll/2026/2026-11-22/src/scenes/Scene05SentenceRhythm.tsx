import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene05SentenceRhythm: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Entrance of the entire composition (0 - 20f)
  const enterProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 2. Pulse / Jitter for the 3 '?' question marks (frame 15 - 65)
  const questionPop = interpolate(frame, [15, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const jitterY = Math.sin(frame * 0.35) * 2;

  // 3. Transformation of the 3 question pills into Solid Terracotta Orange Pills (frame 65 - 82)
  const orangePillsPop = interpolate(frame, [65, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // 4. Staggered reveal of the 4 long over-explanation orange bars (frame 75 - 130)
  // Bar 1 (75 - 95f)
  const bar1Progress = interpolate(frame, [75, 93], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  // Bar 2 (83 - 101f)
  const bar2Progress = interpolate(frame, [83, 101], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  // Bar 3 (91 - 109f)
  const bar3Progress = interpolate(frame, [91, 109], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  // Bar 4 (99 - 118f)
  const bar4Progress = interpolate(frame, [99, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Pill styling constants
  const pillH = 46;
  const pillRadius = 23;
  const baseBg = '#FFFFFF'; // Màu trắng nổi bật trên nền video B-roll
  const orangeAccent = '#FF7A45';

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Full Center Stage for B-roll */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 880,
            transform: `translateY(${interpolate(enterProgress, [0, 1], [30, 0])}px)`,
            opacity: enterProgress,
            display: 'flex',
            flexDirection: 'column',
            filter: 'drop-shadow(0 6px 16px rgba(0, 0, 0, 0.35))',
          }}
        >
          {/* ================= SECTION 1: NGƯỜI VIẾT ================= */}
          <div style={{ marginBottom: 44 }}>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                letterSpacing: 3,
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              NGƯỜI VIẾT
            </div>

            {/* Row 1 Human Pills */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 95, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 175, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 56, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              {/* Pill viền chấm đứt vị trí 4 */}
              <div
                style={{
                  width: 105,
                  height: pillH,
                  borderRadius: pillRadius,
                  border: '2px dotted #8E989D',
                  backgroundColor: 'transparent',
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ width: 130, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 85, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 155, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
            </div>

            {/* Row 2 Human Pills */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              {/* Pill viền chấm đứt vị trí 1 */}
              <div
                style={{
                  width: 105,
                  height: pillH,
                  borderRadius: pillRadius,
                  border: '2px dotted #8E989D',
                  backgroundColor: 'transparent',
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ width: 130, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 56, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 175, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 105, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              {/* Pill viền chấm đứt vị trí 6 */}
              <div
                style={{
                  width: 125,
                  height: pillH,
                  borderRadius: pillRadius,
                  border: '2px dotted #8E989D',
                  backgroundColor: 'transparent',
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ width: 110, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
            </div>
          </div>

          {/* ================= SECTION 2: AI ================= */}
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 34,
                fontWeight: 900,
                color: orangeAccent,
                textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                letterSpacing: 3,
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              AI
            </div>

            {/* Row 1 AI Pills */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 95, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 175, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 56, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />

              {/* Special Pill 1: Question mark (?) transforms into Solid Orange Pill */}
              {frame < 65 ? (
                <div
                  style={{
                    width: 105,
                    height: pillH,
                    borderRadius: pillRadius,
                    border: '2px dotted #C6532A',
                    backgroundColor: 'transparent',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 28,
                    fontWeight: 900,
                    color: orangeAccent,
                    transform: `scale(${questionPop}) translateY(${jitterY}px)`,
                    opacity: questionPop,
                  }}
                >
                  ?
                </div>
              ) : (
                <div
                  style={{
                    width: 105,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    transform: `scale(${orangePillsPop})`,
                    opacity: orangePillsPop,
                  }}
                />
              )}

              <div style={{ width: 130, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 85, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 155, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
            </div>

            {/* Row 2 AI Pills */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              {/* Special Pill 2: Question mark (?) transforms into Solid Orange Pill */}
              {frame < 65 ? (
                <div
                  style={{
                    width: 105,
                    height: pillH,
                    borderRadius: pillRadius,
                    border: '2px dotted #C6532A',
                    backgroundColor: 'transparent',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 28,
                    fontWeight: 900,
                    color: orangeAccent,
                    transform: `scale(${questionPop}) translateY(${jitterY}px)`,
                    opacity: questionPop,
                  }}
                >
                  ?
                </div>
              ) : (
                <div
                  style={{
                    width: 105,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    transform: `scale(${orangePillsPop})`,
                    opacity: orangePillsPop,
                  }}
                />
              )}

              <div style={{ width: 130, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 56, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 175, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
              <div style={{ width: 105, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />

              {/* Special Pill 3: Question mark (?) transforms into Solid Orange Pill */}
              {frame < 65 ? (
                <div
                  style={{
                    width: 125,
                    height: pillH,
                    borderRadius: pillRadius,
                    border: '2px dotted #C6532A',
                    backgroundColor: 'transparent',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 28,
                    fontWeight: 900,
                    color: orangeAccent,
                    transform: `scale(${questionPop}) translateY(${jitterY}px)`,
                    opacity: questionPop,
                  }}
                >
                  ?
                </div>
              ) : (
                <div
                  style={{
                    width: 125,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    transform: `scale(${orangePillsPop})`,
                    opacity: orangePillsPop,
                  }}
                />
              )}

              <div style={{ width: 110, height: pillH, borderRadius: pillRadius, backgroundColor: baseBg }} />
            </div>

            {/* ================= 4 LONG OVER-EXPLANATION ORANGE BARS (HÌNH MẪU 3) ================= */}
            {frame >= 74 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 4 }}>
                {/* Bar 1 */}
                <div
                  style={{
                    width: bar1Progress * 650,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    opacity: bar1Progress,
                  }}
                />
                {/* Bar 2 */}
                <div
                  style={{
                    width: bar2Progress * 740,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    opacity: bar2Progress,
                  }}
                />
                {/* Bar 3 */}
                <div
                  style={{
                    width: bar3Progress * 580,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    opacity: bar3Progress,
                  }}
                />
                {/* Bar 4 */}
                <div
                  style={{
                    width: bar4Progress * 820,
                    height: pillH,
                    borderRadius: pillRadius,
                    backgroundColor: orangeAccent,
                    boxShadow: '0 2px 6px rgba(26, 24, 22, 0.08)',
                    opacity: bar4Progress,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
