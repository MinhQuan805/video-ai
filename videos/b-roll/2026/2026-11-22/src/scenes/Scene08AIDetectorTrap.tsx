import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene08AIDetectorTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Initial Card Entrance (0 - 18f)
  const cardProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const cardY = interpolate(cardProgress, [0, 1], [40, 0]);
  const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1]);

  // 2. Part A: Strike through 4 vocabulary pills (40 - 72f)
  const strike0 = interpolate(frame, [40, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const strike1 = interpolate(frame, [46, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const strike2 = interpolate(frame, [52, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const strike3 = interpolate(frame, [58, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Detector percentage drop: 95.5% -> 94.6% -> 93.9% (70 - 110f)
  const pctDropProgress = interpolate(frame, [70, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  const currentPct = (95.5 - pctDropProgress * 1.6).toFixed(1);

  // 3. Switch from Part A to Part B (Paper Note + Rubber Stamp) (140 - 158f)
  const switchProgress = interpolate(frame, [140, 158], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 4. Part B: Strike through em-dash on note (185 - 220f)
  const emDashStrike = interpolate(frame, [185, 215], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 5. Part B: Heavy Rubber Stamp Drop "VẪN LÀ AI" (245 - 272f)
  const stampProgress = interpolate(frame, [245, 268], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const stampScale = interpolate(stampProgress, [0, 1], [2.4, 1]);
  const stampOpacity = interpolate(stampProgress, [0, 1], [0, 1]);

  // Recoil vibration when stamp hits
  const recoilY = frame >= 268 && frame <= 285 ? Math.sin((frame - 268) * 0.8) * 3 * Math.exp(-(frame - 268) * 0.15) : 0;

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
        {/* Main Card (840 x 540) */}
        <div
          style={{
            width: 840,
            height: 540,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            boxShadow: '0 28px 68px rgba(0, 0, 0, 0.38), 0 8px 24px rgba(0, 0, 0, 0.22)',
            border: '1.5px solid rgba(255, 255, 255, 0.9)',
            padding: '38px 46px',
            position: 'relative',
            transform: `translateY(${cardY + recoilY}px)`,
            opacity: cardOpacity,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* ================= PART A: AI DETECTOR STAT (95.5% -> 93.9%) (Frame 0 - 150) ================= */}
          {frame < 158 && (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: 1 - switchProgress,
                transform: `translateX(${-switchProgress * 60}px)`,
              }}
            >
              {/* Top Section: Header & Vocabulary Pills matching Image 1 */}
              <div>
                {/* 1. Header: Claude Icon + MÁY DÒ AI */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Img
                    src={staticFile('logo/claude.png')}
                    alt="Claude"
                    style={{
                      width: 28,
                      height: 28,
                      objectFit: 'contain',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 26,
                      fontWeight: 800,
                      color: '#2A2725',
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    MÁY DÒ AI
                  </span>
                </div>

                {/* 2. 4 Vocabulary Pills under header: — | delve | tapestry | Tóm lại, */}
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 22 }}>
                  {/* Pill 0: — */}
                  <div
                    style={{
                      position: 'relative',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: strike0 > 0.5 ? 'rgba(140, 55, 23, 0.4)' : '#8C3717',
                      backgroundColor: '#FAF0EB',
                      padding: '8px 24px',
                      borderRadius: 16,
                      border: '1.5px solid rgba(198, 83, 42, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    —
                    {strike0 > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 6,
                          top: '50%',
                          width: `${strike0 * 78}%`,
                          height: 3,
                          backgroundColor: '#C6532A',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </div>

                  {/* Pill 1: delve */}
                  <div
                    style={{
                      position: 'relative',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: strike1 > 0.5 ? 'rgba(140, 55, 23, 0.4)' : '#8C3717',
                      backgroundColor: '#FAF0EB',
                      padding: '8px 24px',
                      borderRadius: 16,
                      border: '1.5px solid rgba(198, 83, 42, 0.15)',
                    }}
                  >
                    delve
                    {strike1 > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 8,
                          top: '50%',
                          width: `${strike1 * 84}%`,
                          height: 3,
                          backgroundColor: '#C6532A',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </div>

                  {/* Pill 2: tapestry */}
                  <div
                    style={{
                      position: 'relative',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: strike2 > 0.5 ? 'rgba(140, 55, 23, 0.4)' : '#8C3717',
                      backgroundColor: '#FAF0EB',
                      padding: '8px 24px',
                      borderRadius: 16,
                      border: '1.5px solid rgba(198, 83, 42, 0.15)',
                    }}
                  >
                    tapestry
                    {strike2 > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 8,
                          top: '50%',
                          width: `${strike2 * 86}%`,
                          height: 3,
                          backgroundColor: '#C6532A',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </div>

                  {/* Pill 3: Tóm lại, */}
                  <div
                    style={{
                      position: 'relative',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 26,
                      fontWeight: 700,
                      color: strike3 > 0.5 ? 'rgba(140, 55, 23, 0.4)' : '#8C3717',
                      backgroundColor: '#FAF0EB',
                      padding: '8px 24px',
                      borderRadius: 16,
                      border: '1.5px solid rgba(198, 83, 42, 0.15)',
                    }}
                  >
                    Tóm lại,
                    {strike3 > 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 8,
                          top: '50%',
                          width: `${strike3 * 86}%`,
                          height: 3,
                          backgroundColor: '#C6532A',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Middle Section: BẮT ĐƯỢC TRUYỆN AI + 95.5% (Left Aligned matching Image 1) */}
              <div style={{ marginTop: 16 }}>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 24,
                    fontWeight: 800,
                    color: '#7A848C',
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    textAlign: 'left',
                  }}
                >
                  BẮT ĐƯỢC TRUYỆN AI
                </div>

                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 134,
                    fontWeight: 900,
                    color: '#1A1816',
                    lineHeight: 1,
                    letterSpacing: '-4px',
                    textAlign: 'left',
                  }}
                >
                  {currentPct}%
                </div>
              </div>

              {/* Bottom Section: Progress Bar + Source Footnote matching Image 1 */}
              <div>
                <div
                  style={{
                    width: '100%',
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: 'rgba(26, 24, 22, 0.08)',
                    overflow: 'hidden',
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      width: `${(parseFloat(currentPct) / 100) * 100}%`,
                      height: '100%',
                      backgroundColor: '#C6532A',
                      borderRadius: 6,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 20,
                    fontWeight: 600,
                    color: 'rgba(26, 24, 22, 0.5)',
                    textAlign: 'left',
                  }}
                >
                  StoryScope, mục 4.2: trước và sau khi viết lại
                </div>
              </div>
            </div>
          )}

          {/* ================= PART B: SAMPLE TEXT + RUBBER STAMP "VẪN LÀ AI" (Frame 140 - 335) ================= */}
          {frame >= 140 && (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: switchProgress,
                transform: `translateX(${(1 - switchProgress) * 60}px)`,
                position: 'relative',
              }}
            >
              {/* Header Badges */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Img
                    src={staticFile('logo/claude.png')}
                    alt="Claude"
                    style={{
                      width: 26,
                      height: 26,
                      objectFit: 'contain',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#7A848C',
                    }}
                  >
                    đoạn văn AI
                  </span>
                </div>

                <div
                  style={{
                    position: 'relative',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 22,
                    fontWeight: 700,
                    color: emDashStrike > 0.5 ? '#C6532A' : '#7A848C',
                    backgroundColor: emDashStrike > 0.5 ? '#FAF0EB' : '#F5F5F7',
                    padding: '6px 18px',
                    borderRadius: 14,
                    border: emDashStrike > 0.5 ? '1px solid rgba(198, 83, 42, 0.25)' : '1px solid transparent',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {emDashStrike > 0.5 ? 'Đã xoá: — em dash' : '— em dash'}
                </div>
              </div>

              {/* Two-Column Interactive Layout: Text Evidence (Left) + Live Scanner Widget (Right) */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 28,
                  padding: '10px 4px',
                }}
              >
                {/* Column 1: Lined Sample Text with Em-dash Strikethrough Animation */}
                <div
                  style={{
                    flex: '1 1 430px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 27,
                    fontWeight: 600,
                    lineHeight: 1.62,
                    color: '#1A1816',
                    position: 'relative',
                    textAlign: 'left',
                  }}
                >
                  <p style={{ margin: '6px 0' }}>
                    Viết hay không nằm ở câu chữ,
                  </p>
                  <p style={{ margin: '6px 0' }}>
                    mà ở cách dựng bài. Mỗi đoạn
                  </p>
                  <p style={{ margin: '6px 0' }}>
                    một ý, một nhịp. Người đọc nhớ
                  </p>
                  <p style={{ margin: '6px 0' }}>
                    cảm xúc{' '}
                    <span
                      style={{
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0 6px',
                        borderRadius: 6,
                        backgroundColor: emDashStrike > 0.1 ? 'rgba(198, 83, 42, 0.12)' : 'transparent',
                      }}
                    >
                      <span
                        style={{
                          color: emDashStrike > 0.5 ? 'rgba(26, 24, 22, 0.3)' : '#C6532A',
                          fontWeight: 900,
                          fontSize: 28,
                        }}
                      >
                        —
                      </span>
                      {emDashStrike > 0 && (
                        <span
                          style={{
                            position: 'absolute',
                            left: 2,
                            top: '50%',
                            width: `${emDashStrike * 92}%`,
                            height: 3.5,
                            backgroundColor: '#C6532A',
                            borderRadius: 2,
                          }}
                        />
                      )}
                    </span>{' '}
                    không nhớ dấu câu.
                  </p>
                </div>

                {/* Column 2: Live AI Scanner / Diagnostic Widget (Motion Graphic) */}
                <div
                  style={{
                    width: 310,
                    height: 350,
                    backgroundColor: '#FAF9F6',
                    borderRadius: 22,
                    border: '1.5px solid rgba(26, 24, 22, 0.08)',
                    padding: '20px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.02)',
                  }}
                >
                  {/* Scanner Widget Header with Claude Logo Pulse */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Img
                        src={staticFile('logo/claude.png')}
                        alt="Claude"
                        style={{
                          width: 20,
                          height: 20,
                          objectFit: 'contain',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: 16,
                          fontWeight: 800,
                          color: '#7A848C',
                          letterSpacing: 1.2,
                          textTransform: 'uppercase',
                        }}
                      >
                        MÁY QUÉT CẤU TRÚC
                      </span>
                    </div>
                  </div>

                  {/* Primary Probability Metric (Drops slightly from 95.5% to 94.6% after strikethrough) */}
                  <div style={{ margin: '6px 0' }}>
                    <div
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 62,
                        fontWeight: 900,
                        color: '#1A1816',
                        lineHeight: 1,
                        letterSpacing: '-2px',
                      }}
                    >
                      {(95.5 - emDashStrike * 0.9).toFixed(1)}%
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: 15,
                          fontWeight: 700,
                          color: '#8C3717',
                          backgroundColor: '#FAF0EB',
                          padding: '4px 10px',
                          borderRadius: 8,
                          border: '1px solid rgba(198, 83, 42, 0.15)',
                        }}
                      >
                        {emDashStrike > 0.5 ? 'Xoá dấu: -0.9% (vô hiệu)' : 'Đang quét phân đoạn...'}
                      </span>
                    </div>
                  </div>

                  {/* Structural Diagnostic Layers (Visual Metaphor: Surface Words vs Deep Structure) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {/* Layer 1: Surface Vocabulary (Decreases to 0%) */}
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: 15,
                          fontWeight: 700,
                          color: '#7A848C',
                          marginBottom: 5,
                        }}
                      >
                        <span>Từ vựng bề mặt</span>
                        <span>{Math.round(interpolate(emDashStrike, [0, 1], [65, 0]))}%</span>
                      </div>
                      <div
                        style={{
                          width: '100%',
                          height: 7,
                          backgroundColor: 'rgba(26,24,22,0.08)',
                          borderRadius: 4,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${interpolate(emDashStrike, [0, 1], [65, 0])}%`,
                            height: '100%',
                            backgroundColor: '#7A848C',
                            borderRadius: 4,
                            transition: 'width 0.1s ease',
                          }}
                        />
                      </div>
                    </div>

                    {/* Layer 2: Discourse Architecture (Stays at 98% AI!) */}
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: 15,
                          fontWeight: 800,
                          color: '#C6532A',
                          marginBottom: 5,
                        }}
                      >
                        <span>Cấu trúc dàn bài</span>
                        <span>98% AI</span>
                      </div>
                      <div
                        style={{
                          width: '100%',
                          height: 7,
                          backgroundColor: 'rgba(26,24,22,0.08)',
                          borderRadius: 4,
                          overflow: 'hidden',
                          position: 'relative',
                        }}
                      >
                        <div
                          style={{
                            width: '98%',
                            height: '100%',
                            backgroundColor: '#C6532A',
                            borderRadius: 4,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* HEAVY RUBBER STAMP: "VẪN LÀ AI" (Climax Frame 245+) */}
              {frame >= 245 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(-7deg) scale(${stampScale})`,
                    opacity: stampOpacity,
                    border: '5px solid #C6532A',
                    padding: '14px 38px',
                    borderRadius: 18,
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    boxShadow: '0 20px 48px rgba(26, 24, 22, 0.14), 0 4px 12px rgba(26, 24, 22, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 25,
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 54,
                      fontWeight: 900,
                      color: '#C6532A',
                      letterSpacing: 3,
                      textTransform: 'uppercase',
                      lineHeight: 1,
                    }}
                  >
                    VẪN LÀ AI
                  </span>
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 16,
                      fontWeight: 800,
                      color: '#8C3717',
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      marginTop: 6,
                    }}
                  >
                    PHÁT HIỆN TỪ DÀN BÀI
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
