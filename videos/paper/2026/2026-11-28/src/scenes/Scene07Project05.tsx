import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { faArrowUp, faBookOpen, faCheck, faFileLines, faStar } from '@fortawesome/free-solid-svg-icons';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
  ProjectTile,
} from './common';

const SPINES = [
  { color: '#C85228', w: 54, h: 170 },
  { color: '#D97706', w: 46, h: 152 },
  { color: '#2E7D74', w: 50, h: 164 },
  { color: '#EAD9B8', w: 44, h: 148 },
  { color: '#22304A', w: 52, h: 172 },
  { color: '#EAB308', w: 58, h: 166 }, // Target Book #5 (Quản lý thời gian)
  { color: '#1E1D1B', w: 48, h: 158 },
  { color: '#8C3B2B', w: 50, h: 168 },
  { color: '#4A7FB5', w: 46, h: 154 },
  { color: '#A7C4A0', w: 50, h: 162 },
  { color: '#2E7D74', w: 48, h: 156 },
];

const SPINE_GAP = 14;
const SHELF_W = 780;
const TOTAL_SPINES_W = SPINES.reduce((acc, s) => acc + s.w, 0) + (SPINES.length - 1) * SPINE_GAP;
const SPINE_LAYOUT = (() => {
  let x = (SHELF_W - TOTAL_SPINES_W) / 2;
  return SPINES.map((sp) => {
    const centerX = x + sp.w / 2;
    x += sp.w + SPINE_GAP;
    return { ...sp, centerX };
  });
})();

const QUERY_TEXT = 'Sách quản lý thời gian?';

/**
 * Scene 07 — Project 05: Kho lưu trữ kiến thức (1226 -> 1610 frames | 40.86s -> 53.66s)
 * - 7A Title + "★ Yêu thích nhất" Pill (f0..62, FULLSCREEN)
 * - 7B 3D Wooden Bookshelf + Doors Open + Ingestion + Doors Close + ✓ (f60..198, FULLSCREEN)
 * - 7C Library Query + Sweeping Scanner Rectangle + Book Cover & Excerpt Reveal (f198..384, SPLIT)
 */
export const Scene07Project05: React.FC = () => {
  const f = useCurrentFrame(); // 0..384 (global 1226..1610)

  // === 7A: Title + Favorite Badge (f0..62) ===
  const titleIn = easeBack(f, 0, 14);
  const favIn = easeBack(f, 28, 42);
  const titleOut = 1 - easeIO(f, 52, 62);

  // === 7B: 3D Bookshelf (f60..198) ===
  const shelfIn = easeExpo(f, 60, 74);
  const shelfOut = 1 - easeIO(f, 188, 198);
  const doorOpen = easeOut(f, 66, 82);
  const doorClose = easeIO(f, 166, 182);
  const leftDoorDeg = interpolate(doorOpen, [0, 1], [0, -64]) + interpolate(doorClose, [0, 1], [0, 64]);
  const rightDoorDeg = interpolate(doorOpen, [0, 1], [0, 64]) + interpolate(doorClose, [0, 1], [0, -64]);

  const bookFly = easeExpo(f, 92, 114);
  const articleFly = easeExpo(f, 112, 134);
  const ytFly = easeExpo(f, 134, 158);
  const checkPop = easeBack(f, 178, 190);

  // === 7C: Library Query & Book Scanner (f198..384, SPLIT) ===
  const qIn = easeExpo(f, 198, 212);
  const qOut = 1 - easeIO(f, 374, 384);
  const typedCount = Math.floor(
    interpolate(f, [258, 314], [0, QUERY_TEXT.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const cursorBlink = Math.floor(f / 7) % 2 === 0 && f >= 248 && f < 332;

  // NHẤP NHÁY: Terracotta scanner box sweeps/hops across book spines, locking onto index 5
  const scanActive = f >= 264 && f < 338;
  const scanHop = easeIO(f, 266, 320);
  const scanTargetIdx = Math.min(5, Math.floor(scanHop * 6));
  const targetSpine = SPINE_LAYOUT[scanTargetIdx];
  const lockFlash = f >= 320 && f < 336 ? 0.5 + 0.5 * Math.sin(((f - 320) / 6) * Math.PI) : 0;

  // Book Cover + Excerpt Reveal (f336..384)
  const shelfHide = 1 - easeIO(f, 332, 342);
  const resultIn = easeBack(f, 338, 354);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== 7A: TITLE + FAVORITE PILL (FULLSCREEN) ================== */}
      {f < 63 && titleOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 440,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: titleOut,
            transform: `scale(${interpolate(titleOut, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ transform: `scale(${titleIn})` }}>
            <ProjectTile kind="books" size={184} />
          </div>
          {f >= 26 && (
            <div
              style={{
                marginTop: 28,
                padding: '12px 28px',
                borderRadius: 999,
                backgroundColor: PAPER_ACCENT,
                boxShadow: '0 10px 26px rgba(200,82,40,0.28)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: FONTS.inter,
                fontSize: 28,
                fontWeight: 800,
                color: '#FFFFFF',
                opacity: Math.min(1, favIn * 1.4),
                transform: `scale(${favIn}) rotate(-2deg)`,
              }}
            >
              <FaIcon icon={faStar} size={22} color="#FDE68A" />
              <span>Yêu thích nhất</span>
            </div>
          )}
        </div>
      )}

      {/* ================== 7B: 3D WOODEN BOOKSHELF (FULLSCREEN) ================== */}
      {f >= 60 && f < 199 && shelfOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: shelfIn * shelfOut,
            transform: `scale(${interpolate(shelfOut, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Top Compact Header */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 260,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <ProjectTile kind="books" size={84} />
            <div style={{ marginTop: 12, fontFamily: FONTS.frauncesNormal, fontSize: 42, fontWeight: 800, color: PAPER_INK, lineHeight: 1.08 }}>
              Kho lưu trữ
            </div>
            <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 42, fontWeight: 700, color: PAPER_ACCENT, lineHeight: 1.08 }}>
              kiến thức
            </div>
          </div>

          {/* 3D Bookcase Stage */}
          <div
            style={{
              position: 'absolute',
              left: 220,
              top: 560,
              width: 640,
              height: 490,
              perspective: 1200,
            }}
          >
            {/* Ground shadow */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 438,
                width: 560,
                height: 44,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(30,29,27,0.18) 0%, rgba(30,29,27,0) 75%)',
              }}
            />

            {/* Plant & Desk Lamp on top of bookcase */}
            <div style={{ position: 'absolute', left: 95, top: 20, display: 'flex', alignItems: 'flex-end', gap: 16 }}>
              <div style={{ width: 42, height: 34, borderRadius: '6px 6px 14px 14px', backgroundColor: '#C85228' }} />
            </div>
            <div style={{ position: 'absolute', left: 103, top: -6, width: 26, height: 32, borderRadius: '50% 50% 0 50%', backgroundColor: '#2E7D74', transform: 'rotate(-20deg)' }} />
            <div style={{ position: 'absolute', right: 115, top: -4, width: 46, height: 34, borderRadius: '16px 16px 4px 4px', backgroundColor: PAPER_ACCENT }} />
            <div style={{ position: 'absolute', right: 135, top: 30, width: 6, height: 26, backgroundColor: '#5C4328' }} />

            {/* Bookcase Wooden Frame */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 54,
                width: 520,
                height: 396,
                borderRadius: 16,
                backgroundColor: '#C89D66',
                border: '10px solid #A97E49',
                boxShadow: '0 20px 44px rgba(30,29,27,0.16)',
                boxSizing: 'border-box',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Shelf 1 (Pre-filled + flying red book) */}
              <div style={{ height: 108, backgroundColor: '#7A5835', borderRadius: 8, padding: '0 14px', display: 'flex', alignItems: 'flex-end', gap: 6 }}>
                {['#2E7D74', '#EAB308', '#4A7FB5', '#EAD9B8', '#22304A'].map((c, i) => (
                  <div key={i} style={{ width: 26, height: 74 + (i % 2) * 14, borderRadius: '4px 4px 0 0', backgroundColor: c }} />
                ))}
                {/* Target flying book */}
                {f >= 92 && (
                  <div
                    style={{
                      width: 30,
                      height: 84,
                      borderRadius: '4px 4px 0 0',
                      backgroundColor: PAPER_ACCENT,
                      transform: `translate(${interpolate(bookFly, [0, 1], [-220, 0])}px, ${interpolate(bookFly, [0, 1], [-150, 0])}px) rotate(${interpolate(bookFly, [0, 1], [-28, 0])}deg)`,
                      opacity: Math.min(1, bookFly * 1.5),
                    }}
                  />
                )}
              </div>

              {/* Shelf 2 (Middle shelf + flying article) */}
              <div style={{ height: 108, backgroundColor: '#7A5835', borderRadius: 8, padding: '0 14px', display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                {['#8C3B2B', '#A7C4A0', '#22304A', '#D97706'].map((c, i) => (
                  <div key={i} style={{ width: 28, height: 76 + (i % 2) * 10, borderRadius: '4px 4px 0 0', backgroundColor: c }} />
                ))}
                {f >= 112 && (
                  <div
                    style={{
                      marginLeft: 18,
                      width: 96,
                      height: 68,
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                      padding: 10,
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      transform: `translate(${interpolate(articleFly, [0, 1], [220, 0])}px, ${interpolate(articleFly, [0, 1], [-140, 0])}px)`,
                      opacity: Math.min(1, articleFly * 1.5),
                    }}
                  >
                    <FaIcon icon={faFileLines} size={22} color="#2E7D74" />
                    <div style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: 'rgba(30,29,27,0.2)' }} />
                  </div>
                )}
              </div>

              {/* Shelf 3 (Bottom shelf + YouTube card) */}
              <div style={{ height: 108, backgroundColor: '#7A5835', borderRadius: 8, padding: '0 14px', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                {f >= 134 && (
                  <div
                    style={{
                      width: 112,
                      height: 76,
                      borderRadius: 12,
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 8,
                      transform: `translate(${interpolate(ytFly, [0, 1], [260, 0])}px, ${interpolate(ytFly, [0, 1], [-90, 0])}px)`,
                      opacity: Math.min(1, ytFly * 1.5),
                    }}
                  >
                    <Img src={staticFile('icon/youtube.png')} style={{ width: 54, height: 54, objectFit: 'contain' }} />
                  </div>
                )}
                {['#2E7D74', '#EAB308', '#C85228', '#22304A'].map((c, i) => (
                  <div key={i} style={{ width: 26, height: 74 + (i % 2) * 12, borderRadius: '4px 4px 0 0', backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* Left & Right Swinging Glass Doors */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 54,
                width: 260,
                height: 396,
                borderRadius: '14px 0 0 14px',
                border: '8px solid #B58A54',
                backgroundColor: 'rgba(235, 245, 255, 0.22)',
                boxSizing: 'border-box',
                transformOrigin: 'left center',
                transform: `rotateY(${leftDoorDeg}deg)`,
                zIndex: 10,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 320,
                top: 54,
                width: 260,
                height: 396,
                borderRadius: '0 14px 14px 0',
                border: '8px solid #B58A54',
                backgroundColor: 'rgba(235, 245, 255, 0.22)',
                boxSizing: 'border-box',
                transformOrigin: 'right center',
                transform: `rotateY(${rightDoorDeg}deg)`,
                zIndex: 10,
              }}
            />

            {/* Closing Checkmark Badge */}
            {f >= 178 && (
              <div
                style={{
                  position: 'absolute',
                  right: 36,
                  top: 32,
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: PAPER_ACCENT,
                  border: '3.5px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(200,82,40,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${checkPop})`,
                  zIndex: 20,
                }}
              >
                <FaIcon icon={faCheck} size={26} color="#FFFFFF" />
              </div>
            )}

            {/* Clean Callout Labels */}
            {f >= 98 && doorClose < 0.3 && (
              <div style={{ position: 'absolute', left: -30, top: 120, fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: PAPER_INK, opacity: (1 - doorClose * 3) * bookFly }}>
                Sách
              </div>
            )}
            {f >= 118 && doorClose < 0.3 && (
              <div style={{ position: 'absolute', right: -45, top: 195, fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: PAPER_INK, opacity: (1 - doorClose * 3) * articleFly }}>
                Bài báo
              </div>
            )}
            {f >= 140 && doorClose < 0.3 && (
              <div style={{ position: 'absolute', left: -35, top: 340, fontFamily: FONTS.inter, fontSize: 23, fontWeight: 700, color: PAPER_INK, opacity: (1 - doorClose * 3) * ytFly }}>
                Video
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================== 7C: LIBRARY QUERY & SCANNER (SPLIT) ================== */}
      {f >= 198 && qOut > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: qIn * qOut }}>
          {/* Title */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 225,
              textAlign: 'center',
              fontFamily: FONTS.frauncesNormal,
              fontSize: 64,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
            }}
          >
            Hỏi thư viện
          </div>

          {/* Row of Book Spines + Scanner Box */}
          {shelfHide > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 150,
                top: 335,
                width: 780,
                opacity: shelfHide,
                transform: `scale(${interpolate(shelfHide, [0, 1], [0.95, 1])})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: SPINE_GAP, height: 180 }}>
                {SPINES.map((sp, idx) => {
                  const pop = easeExpo(f, 200 + idx * 1.5, 212 + idx * 1.5);
                  const isTarget = scanActive && idx === scanTargetIdx;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: sp.w,
                        height: sp.h * pop,
                        boxSizing: 'border-box',
                        borderRadius: '8px 8px 2px 2px',
                        backgroundColor: sp.color,
                        border: '1.5px solid rgba(30,29,27,0.12)',
                        transform: isTarget ? 'translateY(-10px)' : 'none',
                        boxShadow: isTarget ? '0 10px 20px rgba(200,82,40,0.28)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
              {/* Wooden Shelf Line */}
              <div style={{ height: 10, borderRadius: 5, backgroundColor: '#C89D66', marginTop: 2 }} />

              {/* NHẤP NHÁY: Terracotta Scanner Box centered symmetrically on target spine */}
              {scanActive && (
                <div
                  style={{
                    position: 'absolute',
                    left: targetSpine.centerX - (targetSpine.w + 18) / 2,
                    top: 180 - targetSpine.h - 10 - 9,
                    width: targetSpine.w + 18,
                    height: targetSpine.h + 18,
                    boxSizing: 'border-box',
                    borderRadius: 12,
                    border: `4px solid ${PAPER_ACCENT}`,
                    boxShadow: `0 0 ${Math.round(16 + lockFlash * 22)}px rgba(200,82,40,${0.35 + lockFlash * 0.45})`,
                    backgroundColor: `rgba(200,82,40,${0.08 + lockFlash * 0.16})`,
                  }}
                />
              )}
            </div>
          )}

          {/* Search Pill Bar */}
          {shelfHide > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 165,
                top: 590,
                width: 750,
                height: 82,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.10)',
                boxShadow: '0 12px 28px rgba(30,29,27,0.08)',
                padding: '0 18px 0 24px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: shelfHide,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Img src={staticFile('icon/claude.png')} style={{ width: 34, height: 34, objectFit: 'contain' }} />
                <span style={{ fontFamily: FONTS.inter, fontSize: 25, fontWeight: 600, color: typedCount > 0 ? CARD_INK : 'rgba(30,29,27,0.4)' }}>
                  {typedCount === 0 ? 'Hỏi gì cũng được' : QUERY_TEXT.slice(0, typedCount)}
                  {cursorBlink && <span style={{ color: PAPER_ACCENT, fontWeight: 800 }}>|</span>}
                </span>
              </div>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  backgroundColor: PAPER_ACCENT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={faArrowUp} size={20} color="#FFFFFF" />
              </div>
            </div>
          )}

          {/* Pulled-out Book Cover + Excerpt Card Reveal */}
          {f >= 336 && (
            <div
              style={{
                position: 'absolute',
                left: 165,
                top: 375,
                width: 750,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
                opacity: Math.min(1, resultIn * 1.4),
                transform: `scale(${0.86 + resultIn * 0.14})`,
              }}
            >
              {/* Featured Book Cover */}
              <div
                style={{
                  width: 210,
                  height: 270,
                  borderRadius: 18,
                  background: 'linear-gradient(155deg, #FBBF24 0%, #EAB308 100%)',
                  boxShadow: '0 18px 38px rgba(30,29,27,0.16)',
                  padding: 24,
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  transform: 'rotate(-4deg)',
                }}
              >
                <FaIcon icon={faBookOpen} size={46} color={PAPER_ACCENT} />
                <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 28, fontWeight: 800, color: CARD_INK, textAlign: 'center', lineHeight: 1.15 }}>
                  Quản lý thời gian
                </div>
              </div>

              {/* Excerpt Card */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 24,
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid rgba(200,82,40,0.22)`,
                  boxShadow: '0 16px 36px rgba(30,29,27,0.10)',
                  padding: '28px 30px',
                }}
              >
                <div style={{ fontFamily: FONTS.inter, fontSize: 20, fontWeight: 700, color: PAPER_ACCENT, marginBottom: 10 }}>
                  Trang 12
                </div>
                <div style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 700, color: CARD_INK, lineHeight: 1.35 }}>
                  “Làm việc sâu 90 phút mỗi sáng, ưu tiên việc quan trọng.”
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
