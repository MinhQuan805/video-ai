import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene03ScaleOutline: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');
  const backOut = getGsapEase('back.out(1.5)');

  // Entrance for 61.000 text
  const enterProgress = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Slider filter movement across the cards (frame 15 - 80)
  // Quét từ PHẢI sang TRÁI và quét hết qua luôn (x: 980 -> -50)
  const sliderProgress = interpolate(frame, [15, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  const sliderX = interpolate(sliderProgress, [0, 1], [980, -50]);
  const sliderOpacity = interpolate(sliderX, [-10, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Strikethrough for "từ vựng / câu chữ" pill (frame 85 - 110, khớp "không đến từ từ vựng")
  const strikeProgress = interpolate(frame, [85, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Part B: Transition to Lined Notebook Sheet (frame 122 - 185, khớp "mà nằm ở cách dàn bài được dựng lên")
  const sheetProgress = interpolate(frame, [122, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const sheetY = interpolate(sheetProgress, [0, 1], [70, 0]);
  const sheetOpacity = interpolate(sheetProgress, [0, 1], [0, 1]);

  // Curve drawing animation on the lined notebook card (frame 134 - 172)
  const curveDrawProgress = interpolate(frame, [134, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });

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
        {/* Part A: 61.000 + Filter Scanning Stream (Frames 0 - 125) */}
        {frame < 126 && (
          <div
            style={{
              width: 960,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: interpolate(frame, [118, 125], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {/* Top Header: 61.000 + câu chuyện + pill câu chữ */}
            <div
              style={{
                width: 920,
                display: 'flex',
                alignItems: 'baseline',
                marginBottom: 36,
                transform: `translateY(${interpolate(enterProgress, [0, 1], [30, 0])}px)`,
                opacity: enterProgress,
              }}
            >
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 88,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textShadow: '0 3px 16px rgba(0, 0, 0, 0.95), 0 0 8px rgba(0, 0, 0, 0.7)',
                  lineHeight: 1,
                  letterSpacing: '-2px',
                }}
              >
                61.000
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
                  opacity: 0.88,
                  marginLeft: 18,
                }}
              >
                câu chuyện
              </div>

              {/* "câu chữ" pill with red strikethrough */}
              <div
                style={{
                  marginLeft: 'auto',
                  position: 'relative',
                  backgroundColor: '#FFFFFF',
                  padding: '10px 26px',
                  borderRadius: 26,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(26,24,22,0.08)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#1A1816',
                }}
              >
                câu chữ
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: 12,
                    width: `${strikeProgress * 84}%`,
                    height: 2.5,
                    backgroundColor: '#C6532A',
                    transform: 'translateY(-50%)',
                  }}
                />
              </div>
            </div>

            {/* Scanning Stream Stage - KHÔNG DÙNG HỘP CONTAINER BAO NGOÀI (Khớp 100% video mẫu) */}
            <div
              style={{
                position: 'relative',
                width: 960,
                height: 330,
                overflow: 'visible',
              }}
            >
              {/* LAYER 1: Overlapping Document Text Cards (Bên trái bộ lọc, cascade gối đầu) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `polygon(0 0, ${sliderX + 2}px 0, ${sliderX + 2}px 100%, 0 100%)`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  boxSizing: 'border-box',
                }}
              >
                {[0, 1, 2].map((row) => {
                  const isMiddle = row === 1;
                  const cardH = isMiddle ? 96 : 74;
                  return (
                    <div
                      key={row}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                      }}
                    >
                      {Array.from({ length: 35 }).map((_, c) => (
                        <div
                          key={c}
                          style={{
                            width: 76,
                            height: cardH,
                            backgroundColor: '#FFFFFF',
                            borderRadius: 8,
                            border: '1px solid rgba(26, 24, 22, 0.09)',
                            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                            flexShrink: 0,
                            marginRight: -48, // Tightly cascading stack
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: isMiddle ? 7 : 5,
                            padding: '0 8px',
                            boxSizing: 'border-box',
                            zIndex: c,
                          }}
                        >
                          <div style={{ width: '92%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          <div style={{ width: '80%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          <div style={{ width: '96%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          <div style={{ width: '74%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          <div style={{ width: '88%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          {isMiddle && (
                            <div style={{ width: '68%', height: 2.5, backgroundColor: 'rgba(26,24,22,0.26)', borderRadius: 2 }} />
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* LAYER 2: Spaced Story Climax Arc Cards (Bên phải bộ lọc: quét ra 5 thẻ đồ thị cao trào) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `polygon(${sliderX - 2}px 0, 100% 0, 100% 100%, ${sliderX - 2}px 100%)`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  boxSizing: 'border-box',
                }}
              >
                {[0, 1, 2].map((row) => {
                  const isMiddle = row === 1;
                  const cardH = isMiddle ? 96 : 74;
                  return (
                    <div
                      key={row}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                      }}
                    >
                      {Array.from({ length: 10 }).map((_, c) => (
                        <div
                          key={c}
                          style={{
                            width: 82,
                            height: cardH,
                            backgroundColor: '#FFFFFF',
                            borderRadius: isMiddle ? 14 : 10,
                            border: '1px solid rgba(26, 24, 22, 0.08)',
                            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                          }}
                        >
                          {/* 5-node Story Climax Arc - terracotta orange line with dark slate beads */}
                          {isMiddle ? (
                            <svg width="74" height="66" viewBox="0 0 74 66" fill="none">
                              <path
                                d="M 8 54 L 23 34 L 37 12 L 51 38 L 66 54"
                                stroke="#C6532A"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle cx="8" cy="54" r="3.6" fill="#2B3840" />
                              <circle cx="23" cy="34" r="3.6" fill="#2B3840" />
                              <circle cx="37" cy="12" r="4.2" fill="#2B3840" />
                              <circle cx="51" cy="38" r="3.6" fill="#2B3840" />
                              <circle cx="66" cy="54" r="3.6" fill="#2B3840" />
                            </svg>
                          ) : (
                            <svg width="68" height="46" viewBox="0 0 68 46" fill="none">
                              <path
                                d="M 8 36 L 22 22 L 34 10 L 46 24 L 60 36"
                                stroke="#C6532A"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle cx="8" cy="36" r="3" fill="#2B3840" />
                              <circle cx="22" cy="22" r="3" fill="#2B3840" />
                              <circle cx="34" cy="10" r="3.6" fill="#2B3840" />
                              <circle cx="46" cy="24" r="3" fill="#2B3840" />
                              <circle cx="60" cy="36" r="3" fill="#2B3840" />
                            </svg>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* SLIDER / SCANNER FILTER BAR (Quét từ phải sang trái rồi fade out khi ra ngoài lề) */}
              <div
                style={{
                  position: 'absolute',
                  left: sliderX - 22,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  opacity: sliderOpacity,
                  width: 44,
                  height: 320,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 22,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.06)',
                  border: '1.5px solid rgba(26,24,22,0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 30,
                  pointerEvents: 'none',
                }}
              >
                {/* Dark slate center indicator line */}
                <div
                  style={{
                    width: 3,
                    height: 250,
                    backgroundColor: '#2B3840',
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Part B: Lined Notebook Paper Card ("được dựng lên") + 5-Node Climax Arc (Khớp 100% hình mẫu 2) */}
        {frame >= 122 && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) translateY(${sheetY}px)`,
              opacity: sheetOpacity,
              width: 840,
              height: 480,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              boxShadow: '0 28px 68px rgba(0, 0, 0, 0.38), 0 8px 24px rgba(0, 0, 0, 0.22)',
              border: '1.5px solid rgba(255, 255, 255, 0.9)',
              padding: '40px 50px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Top-Right Pill Badge: "cách dựng" */}
            <div
              style={{
                position: 'absolute',
                top: -22,
                right: 40,
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                padding: '8px 26px',
                border: '1.5px solid rgba(26,24,22,0.08)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 28,
                fontWeight: 800,
                color: '#2D4852',
                zIndex: 10,
              }}
            >
              cách dựng
            </div>

            {/* Lined Notebook Rules */}
            {Array.from({ length: 11 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: '100%',
                  height: 2,
                  backgroundColor: 'rgba(26, 24, 22, 0.08)',
                  borderRadius: 1,
                }}
              />
            ))}

            {/* SVG Animated 5-Point Story Climax Curve */}
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: 820,
                height: 480,
                pointerEvents: 'none',
              }}
              viewBox="0 0 820 480"
              fill="none"
            >
              {/* Connecting Terracotta Orange Curve Line */}
              <path
                d="M 130 360 L 270 260 L 420 120 L 560 240 L 670 340"
                stroke="#C6532A"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={710}
                strokeDashoffset={710 * (1 - curveDrawProgress)}
              />

              {/* Node 1: Mở đầu (x: 130, y: 360) */}
              {frame >= 134 && (
                <g
                  style={{
                    transformOrigin: '130px 360px',
                    transform: `scale(${interpolate(frame, [134, 140], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                      easing: backOut,
                    })})`,
                  }}
                >
                  <circle cx="130" cy="360" r="14" fill="#385B66" />
                  <text
                    x="130"
                    y="418"
                    textAnchor="middle"
                    fill="#1A1816"
                    fontSize="32"
                    fontFamily="Inter, sans-serif"
                    fontWeight="800"
                  >
                    mở đầu
                  </text>
                </g>
              )}

              {/* Node 2: (x: 270, y: 260) */}
              {frame >= 143 && (
                <g
                  style={{
                    transformOrigin: '270px 260px',
                    transform: `scale(${interpolate(frame, [143, 149], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                      easing: backOut,
                    })})`,
                  }}
                >
                  <circle cx="270" cy="260" r="14" fill="#385B66" />
                </g>
              )}

              {/* Node 3: Cao trào (PEAK) (x: 420, y: 120) */}
              {frame >= 152 && (
                <g
                  style={{
                    transformOrigin: '420px 120px',
                    transform: `scale(${interpolate(frame, [152, 158], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                      easing: backOut,
                    })})`,
                  }}
                >
                  <circle cx="420" cy="120" r="17" fill="#385B66" />
                  <text
                    x="420"
                    y="72"
                    textAnchor="middle"
                    fill="#C6532A"
                    fontSize="36"
                    fontFamily="Inter, sans-serif"
                    fontWeight="900"
                  >
                    cao trào
                  </text>
                </g>
              )}

              {/* Node 4: (x: 560, y: 240) */}
              {frame >= 161 && (
                <g
                  style={{
                    transformOrigin: '560px 240px',
                    transform: `scale(${interpolate(frame, [161, 167], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                      easing: backOut,
                    })})`,
                  }}
                >
                  <circle cx="560" cy="240" r="14" fill="#385B66" />
                </g>
              )}

              {/* Node 5: Kết (x: 670, y: 340) */}
              {frame >= 168 && (
                <g
                  style={{
                    transformOrigin: '670px 340px',
                    transform: `scale(${interpolate(frame, [168, 174], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                      easing: backOut,
                    })})`,
                  }}
                >
                  <circle cx="670" cy="340" r="12" fill="#385B66" />
                  <text
                    x="670"
                    y="398"
                    textAnchor="middle"
                    fill="#1A1816"
                    fontSize="32"
                    fontFamily="Inter, sans-serif"
                    fontWeight="800"
                  >
                    kết
                  </text>
                </g>
              )}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
