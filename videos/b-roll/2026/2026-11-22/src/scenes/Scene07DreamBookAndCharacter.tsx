import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

// Reusable animated fluffy cloud component matching sample image
const FluffyCloud: React.FC<{
  width: number;
  height: number;
  style?: React.CSSProperties;
}> = ({ width, height, style }) => (
  <svg width={width} height={height} viewBox="0 0 120 54" fill="none" style={style}>
    {/* Base pill */}
    <rect x="10" y="22" width="100" height="28" rx="14" fill="#FFFFFF" />
    {/* Overlapping puffs */}
    <circle cx="34" cy="24" r="18" fill="#FFFFFF" />
    <circle cx="60" cy="18" r="22" fill="#FFFFFF" />
    <circle cx="86" cy="24" r="18" fill="#FFFFFF" />
  </svg>
);

export const Scene07DreamBookAndCharacter: React.FC = () => {
  const frame = useCurrentFrame();

  const easeOut = getGsapEase('power3.out');
  const backOut = getGsapEase('back.out(1.5)');

  // ================= 1. PART A: CHATGPT OPEN BOOK + NIGHT DREAM ORB (0 - 80f) =================
  // Book entrance: opens and springs up from bottom (0 - 24f)
  const bookEntrance = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const bookY = interpolate(bookEntrance, [0, 1], [60, 0]);

  // Dream Orb blooms and rises from the open book (8 - 32f)
  const orbScale = interpolate(frame, [8, 32], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const orbOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "• lại là mơ" pill pops up (24 - 42f)
  const pillPop = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Alive dream floating motion
  const orbBreath = Math.sin(frame * 0.08) * 4;

  // 10 Cloud drift speeds & phases for living floating effect
  const driftC1 = Math.sin(frame * 0.06) * 12;
  const driftC2 = Math.sin(frame * 0.05 + 1) * 14;
  const driftC3 = Math.sin(frame * 0.07 + 2) * 10;
  const driftC4 = Math.cos(frame * 0.05 + 0.5) * 11;
  const driftC5 = Math.sin(frame * 0.06 + 3) * 13;
  const driftC6 = Math.cos(frame * 0.07 + 1.5) * 12;
  const driftC7 = Math.sin(frame * 0.05 + 4) * 10;
  const driftC8 = Math.sin(frame * 0.06 + 2) * 9;
  const driftC9 = Math.cos(frame * 0.05 + 2.5) * 11;
  const driftC10 = Math.sin(frame * 0.07 + 3.5) * 10;

  // Star twinkling
  const starOpacity1 = 0.4 + Math.sin(frame * 0.18) * 0.5;
  const starOpacity2 = 0.3 + Math.cos(frame * 0.22) * 0.5;
  const starOpacity3 = 0.4 + Math.sin(frame * 0.25 + 1.5) * 0.5;

  // Text lines write-on effect across the book pages (12 - 32f)
  const linesProgress = interpolate(frame, [12, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // ================= 2. TRANSITION FROM PART A TO PART B (76 - 92f) =================
  const switchProgress = interpolate(frame, [76, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // ================= 3. PART B: GEMINI CHARACTER DRESSING UP (85 - 165f) =================
  // Base Mannequin pop in (88 - 106f)
  const baseMannequinPop = interpolate(frame, [88, 106], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Hair drape (104 - 120f)
  const hairProgress = interpolate(frame, [104, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Round glasses (118 - 132f)
  const glassesProgress = interpolate(frame, [118, 132], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Blue Scarf (130 - 144f)
  const scarfProgress = interpolate(frame, [130, 144], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // Trench coat (142 - 156f)
  const coatProgress = interpolate(frame, [142, 156], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });

  // Heart fades out as character gets buried under layers (150 - 165f)
  const heartFade = interpolate(frame, [150, 165], [1, 0.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
        <div
          style={{
            width: 860,
            height: 640,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 24px 50px rgba(0, 0, 0, 0.38))',
          }}
        >
          {/* ================= PART A: CHATGPT OPEN BOOK + DREAM ORB ================= */}
          {frame < 95 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 1 - switchProgress,
                transform: `scale(${1 - switchProgress * 0.15}) translateY(${switchProgress * -30}px)`,
              }}
            >
              {/* 1. CIRCULAR NIGHT DREAM ORB (Bầu trời đêm mộng mơ) */}
              <div
                style={{
                  position: 'absolute',
                  top: 20,
                  width: 440,
                  height: 440,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 40% 35%, #1F2E5C 0%, #121A36 100%)',
                  boxShadow: '0 24px 64px rgba(18, 26, 54, 0.45), 0 4px 16px rgba(18, 26, 54, 0.2)',
                  transform: `scale(${orbScale}) translateY(${orbBreath}px)`,
                  opacity: orbOpacity,
                  overflow: 'visible', // Cho phép mây chớm bay ra ngoài mép tạo chiều sâu 3D
                  zIndex: 2,
                }}
              >
                {/* Crescent Moon in top right */}
                <div
                  style={{
                    position: 'absolute',
                    top: 55,
                    right: 80,
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    boxShadow: '9px 9px 0 0 #FCEBB6',
                    transform: 'rotate(20deg)',
                  }}
                />

                {/* Sparkling Stars */}
                <span
                  style={{
                    position: 'absolute',
                    left: 95,
                    top: 85,
                    color: '#FFFFFF',
                    fontSize: 14,
                    opacity: starOpacity1,
                  }}
                >
                  ✦
                </span>
                <span
                  style={{
                    position: 'absolute',
                    left: 200,
                    top: 45,
                    color: '#FFFFFF',
                    fontSize: 10,
                    opacity: starOpacity2,
                  }}
                >
                  ●
                </span>
                <span
                  style={{
                    position: 'absolute',
                    right: 170,
                    top: 140,
                    color: '#FFFFFF',
                    fontSize: 12,
                    opacity: starOpacity3,
                  }}
                >
                  ✦
                </span>
                <span
                  style={{
                    position: 'absolute',
                    left: 175,
                    top: 170,
                    color: '#FFFFFF',
                    fontSize: 10,
                    opacity: starOpacity1,
                  }}
                >
                  ●
                </span>
                <span
                  style={{
                    position: 'absolute',
                    right: 90,
                    top: 240,
                    color: '#FFFFFF',
                    fontSize: 10,
                    opacity: starOpacity2,
                  }}
                >
                  ✦
                </span>

                {/* 10 LIVING FLOATING FLUFFY CLOUDS */}
                {/* Cloud 1 (Top left) */}
                <FluffyCloud
                  width={90}
                  height={42}
                  style={{
                    position: 'absolute',
                    top: 65,
                    left: 110 + driftC1,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 2 (Top center) */}
                <FluffyCloud
                  width={98}
                  height={44}
                  style={{
                    position: 'absolute',
                    top: 65,
                    left: 215 + driftC2,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 3 (Top right - pops out slightly over moon edge) */}
                <FluffyCloud
                  width={94}
                  height={42}
                  style={{
                    position: 'absolute',
                    top: 90,
                    right: 30 + driftC3,
                    filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.22))',
                  }}
                />
                {/* Cloud 4 (Row 2 left) */}
                <FluffyCloud
                  width={88}
                  height={40}
                  style={{
                    position: 'absolute',
                    top: 135,
                    left: 45 + driftC4,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 5 (Row 2 middle right) */}
                <FluffyCloud
                  width={95}
                  height={42}
                  style={{
                    position: 'absolute',
                    top: 155,
                    left: 195 + driftC5,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 6 (Row 2 right) */}
                <FluffyCloud
                  width={84}
                  height={38}
                  style={{
                    position: 'absolute',
                    top: 185,
                    right: 70 + driftC6,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 7 (Row 3 center left) */}
                <FluffyCloud
                  width={86}
                  height={40}
                  style={{
                    position: 'absolute',
                    top: 225,
                    left: 105 + driftC7,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 8 (Row 4 bottom left) */}
                <FluffyCloud
                  width={84}
                  height={38}
                  style={{
                    position: 'absolute',
                    top: 295,
                    left: 30 + driftC8,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 9 (Row 4 bottom middle) */}
                <FluffyCloud
                  width={92}
                  height={40}
                  style={{
                    position: 'absolute',
                    top: 335,
                    left: 145 + driftC9,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
                {/* Cloud 10 (Row 4 bottom right) */}
                <FluffyCloud
                  width={88}
                  height={40}
                  style={{
                    position: 'absolute',
                    top: 295,
                    right: 80 + driftC10,
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
                  }}
                />
              </div>

              {/* 2. "• lại là mơ" PILL (Bật nảy ở góc dưới bên phải quả cầu) */}
              <div
                style={{
                  position: 'absolute',
                  top: 375,
                  right: 160,
                  backgroundColor: '#FFFFFF',
                  padding: '10px 28px',
                  borderRadius: 26,
                  boxShadow: '0 8px 24px rgba(26,24,22,0.14), 0 2px 6px rgba(26,24,22,0.06)',
                  border: '1.5px solid rgba(26,24,22,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  zIndex: 20,
                  transform: `scale(${pillPop}) translateY(${orbBreath * 0.5}px)`,
                  opacity: pillPop,
                }}
              >
                <div style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: '#2B3840' }} />
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#1A1816',
                    letterSpacing: 0.3,
                  }}
                >
                  lại là mơ
                </span>
              </div>

              {/* 3. OPEN BOOK (Cuốn sách mở chân thực phía dưới) */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 25,
                  width: 760,
                  height: 220,
                  transform: `translateY(${bookY}px)`,
                  opacity: bookEntrance,
                  zIndex: 10,
                }}
              >
                {/* Outer Navy Cover (Viền bìa sách xanh navy đậm) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: -5,
                    backgroundColor: '#19233C',
                    borderRadius: '8px 8px 18px 18px',
                    boxShadow: '0 20px 48px rgba(25, 35, 60, 0.22)',
                  }}
                />

                {/* Left Page */}
                <div
                  style={{
                    position: 'absolute',
                    left: 4,
                    top: 4,
                    bottom: 4,
                    width: 372,
                    backgroundColor: '#FFFFFF',
                    borderRadius: '6px 14px 14px 6px',
                    boxShadow: 'inset -6px 0 12px rgba(26,24,22,0.05)',
                    padding: '30px 36px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-around',
                  }}
                >
                  <div
                    style={{
                      width: `${linesProgress * 84}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 92}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 76}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 88}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                </div>

                {/* Right Page */}
                <div
                  style={{
                    position: 'absolute',
                    right: 4,
                    top: 4,
                    bottom: 4,
                    width: 372,
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px 6px 6px 14px',
                    boxShadow: 'inset 6px 0 12px rgba(26,24,22,0.05)',
                    padding: '30px 36px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-around',
                  }}
                >
                  <div
                    style={{
                      width: `${linesProgress * 88}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 76}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 94}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                  <div
                    style={{
                      width: `${linesProgress * 82}%`,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(26,24,22,0.16)',
                    }}
                  />
                </div>

                {/* Center Book Spine Groove */}
                <div
                  style={{
                    position: 'absolute',
                    left: 376,
                    top: 0,
                    bottom: 0,
                    width: 8,
                    background: 'linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.02), rgba(0,0,0,0.12))',
                  }}
                />

                {/* ChatGPT Badge at Center Bottom Spine (Khớp 100% hình mẫu) */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: -22,
                    transform: 'translateX(-50%)',
                    width: 58,
                    height: 58,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 8px 24px rgba(26, 24, 22, 0.16), 0 2px 6px rgba(26, 24, 22, 0.08)',
                    border: '1.5px solid rgba(26, 24, 22, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 30,
                  }}
                >
                  <Img
                    src={staticFile('logo/chatgpt.png')}
                    alt="ChatGPT"
                    style={{
                      width: 34,
                      height: 34,
                      objectFit: 'contain',
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================= PART B: GEMINI CHARACTER DRESSED UP (Frame 85 - 165) ================= */}
          {frame >= 85 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: switchProgress,
                transform: `scale(${baseMannequinPop})`,
              }}
            >
              {/* Paper Mannequin SVG Stage */}
              <div style={{ position: 'relative', width: 340, height: 440, display: 'flex', justifyContent: 'center' }}>
                <svg width="340" height="440" viewBox="0 0 340 440" style={{ overflow: 'visible' }}>
                  {/* Head Oval */}
                  <ellipse cx="170" cy="90" rx="36" ry="46" fill="#FAF8F5" stroke="#1A1816" strokeWidth="3" />
                  {/* Neck */}
                  <rect x="156" y="136" width="28" height="26" fill="#FAF8F5" stroke="#1A1816" strokeWidth="2.5" />
                  {/* Shoulders & Torso */}
                  <path
                    d="M 110,162 L 60,230 L 70,410 L 270,410 L 280,230 L 230,162 Z"
                    fill="#FAF8F5"
                    stroke="#1A1816"
                    strokeWidth="3"
                  />

                  {/* Red Dashed Heart in Chest (Mục tiêu thực sự của nhân vật) */}
                  <g style={{ opacity: heartFade }}>
                    <path
                      d="M 170,225 C 170,215 152,195 136,208 C 118,222 136,248 170,272 C 204,248 222,222 204,208 C 188,195 170,215 170,225 Z"
                      fill="none"
                      stroke="#E63946"
                      strokeWidth="3"
                      strokeDasharray="4 4"
                    />
                  </g>

                  {/* Layer: Hair / Veil */}
                  {hairProgress > 0 && (
                    <g style={{ opacity: hairProgress }}>
                      <path
                        d="M 125,75 C 120,130 115,220 110,300 L 135,300 C 135,210 138,130 145,85 Z"
                        fill="#D8DEE4"
                        stroke="#1A1816"
                        strokeWidth="2"
                        opacity="0.8"
                      />
                      <path
                        d="M 215,75 C 220,130 225,220 230,300 L 205,300 C 205,210 202,130 195,85 Z"
                        fill="#D8DEE4"
                        stroke="#1A1816"
                        strokeWidth="2"
                        opacity="0.8"
                      />
                    </g>
                  )}

                  {/* Layer: Glasses */}
                  {glassesProgress > 0 && (
                    <g style={{ transform: `scale(${glassesProgress})`, transformOrigin: '170px 88px' }}>
                      <circle cx="150" cy="88" r="16" fill="none" stroke="#1A1816" strokeWidth="2.5" />
                      <circle cx="190" cy="88" r="16" fill="none" stroke="#1A1816" strokeWidth="2.5" />
                      <line x1="166" y1="88" x2="174" y2="88" stroke="#1A1816" strokeWidth="2.5" />
                    </g>
                  )}

                  {/* Layer: Blue Scarf */}
                  {scarfProgress > 0 && (
                    <g style={{ opacity: scarfProgress }}>
                      <path
                        d="M 140,140 C 150,150 190,150 200,140 L 205,175 C 185,185 155,185 135,175 Z"
                        fill="#1D3557"
                        stroke="#1A1816"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M 170,165 L 185,270 L 160,265 Z"
                        fill="#1D3557"
                        stroke="#1A1816"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {/* Layer: Trench Coat Body */}
                  {coatProgress > 0 && (
                    <g style={{ opacity: coatProgress }}>
                      <path
                        d="M 110,165 L 55,235 L 65,410 L 160,410 L 145,210 Z"
                        fill="#F1FAEE"
                        stroke="#1A1816"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M 230,165 L 285,235 L 275,410 L 180,410 L 195,210 Z"
                        fill="#F1FAEE"
                        stroke="#1A1816"
                        strokeWidth="2.5"
                      />
                    </g>
                  )}
                </svg>

                {/* Gemini Icon Badge on Character */}
                <div
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 20,
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                    border: '1.5px solid rgba(26,24,22,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Img
                    src={staticFile('logo/gemini.png')}
                    alt="Gemini"
                    style={{ width: 30, height: 30, objectFit: 'contain' }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
