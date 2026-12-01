import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { faEyeDropper } from '@fortawesome/free-solid-svg-icons';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  PAPER_INK,
  ProjectTile,
} from './common';

const SWATCHES = [
  { hex: '#22304A', label: '22304A', at: 108 },
  { hex: '#2E7D74', label: '2E7D74', at: 115 },
  { hex: '#A7C4A0', label: 'A7C4A0', at: 122 },
  { hex: '#EAD9B8', label: 'EAD9B8', at: 129 },
  { hex: '#E2603F', label: 'E2603F', at: 136 },
];

const SAMPLE_DOCS = [
  { color: '#EAB308', x: 245, rot: -8, delay: 46 },
  { color: '#60A5FA', x: 540, rot: 0, delay: 52 },
  { color: '#34D399', x: 835, rot: 8, delay: 58 },
];

/**
 * Scene 06 — Project 04: Bộ nhận diện thương hiệu (1007 -> 1226 frames | 33.56s -> 40.86s)
 * - 6A Title Card (f0..46, SPLIT)
 * - 6B 3 Sample Articles -> Claude Hub (f44..98, SPLIT)
 * - 6C Brand Kit May Đo + Eyedropper Swatches + Aa Fonts (f98..162, FULLSCREEN)
 * - 6D Brand Kit Applied to Website Mockup (f154..219, FULLSCREEN)
 */
export const Scene06Project04: React.FC = () => {
  const f = useCurrentFrame(); // 0..219 (global 1007..1226)

  // === 6A: Title Card ===
  const titleIn = easeBack(f, 0, 14);
  const titleT1 = easeExpo(f, 8, 22);
  const titleT2 = easeExpo(f, 15, 29);
  const titleOut = 1 - easeIO(f, 38, 47);

  // === 6B: Sample Articles -> Claude ===
  const s6BIn = easeExpo(f, 44, 56);
  const s6BOut = 1 - easeIO(f, 90, 99);
  const claudeIn = easeBack(f, 56, 70);
  const converge = easeIO(f, 70, 90);
  const claudePulse =
    f >= 84 && f <= 96 ? 1 + 0.08 * Math.sin(((f - 84) / 12) * Math.PI) : 1;

  // === 6C: Brand Kit May Đo + Eyedropper ===
  const s6CIn = easeExpo(f, 98, 110);
  const s6COut = 1 - easeIO(f, 152, 162);
  const stampPop = easeBack(f, 116, 128);
  const fontCardsIn = easeExpo(f, 130, 144);

  // Eyedropper hops cleanly from swatch 0 -> 4 (f108..140)
  const dropperVisible = f >= 106 && f <= 145;
  const activeSwatchIdx = Math.min(4, Math.max(0, Math.floor((f - 108) / 7)));
  const dropperT = easeIO(f, 108, 136);
  const dropperX = interpolate(dropperT, [0, 1], [235, 845]);
  const dropperHopY = Math.abs(Math.sin(((f - 108) / 7) * Math.PI)) * 18;

  // === 6D: Brand Kit Applied to Website (f154..219) ===
  const s6DIn = easeExpo(f, 154, 168);
  const s6DOut = 1 - easeIO(f, 209, 219);
  const webHeroIn = easeExpo(f, 166, 182);
  const ctaPulse =
    f >= 186 && f <= 208 ? 1 + 0.06 * Math.sin(((f - 186) / 10) * Math.PI) : 1;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== 6A: TITLE CARD (SPLIT) ================== */}
      {f < 48 && titleOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 265,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: titleOut,
            transform: `scale(${interpolate(titleOut, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ transform: `scale(${titleIn})` }}>
            <ProjectTile kind="brand" size={184} />
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONTS.frauncesNormal,
              fontSize: 68,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
              lineHeight: 1.08,
              opacity: titleT1,
              transform: `translateY(${(1 - titleT1) * 18}px)`,
            }}
          >
            Nhận diện
          </div>
          <div
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 68,
              fontWeight: 700,
              color: PAPER_ACCENT,
              letterSpacing: '-1px',
              lineHeight: 1.12,
              opacity: titleT2,
              transform: `translateY(${(1 - titleT2) * 18}px)`,
            }}
          >
            thương hiệu
          </div>
        </div>
      )}

      {/* ================== 6B: SAMPLE ARTICLES -> CLAUDE HUB (SPLIT) ================== */}
      {f >= 44 && f < 100 && s6BOut > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: s6BIn * s6BOut }}>
          {SAMPLE_DOCS.map((doc) => {
            const pop = easeBack(f, doc.delay, doc.delay + 12);
            const curX = interpolate(converge, [0, 1], [doc.x, 540]);
            const curY = interpolate(converge, [0, 1], [305, 625]);
            const curScale = pop * interpolate(converge, [0, 1], [1, 0.35]);
            const curRot = interpolate(converge, [0, 1], [doc.rot, 0]);
            const curOp = Math.min(1, pop * 1.4) * (1 - Math.max(0, (converge - 0.7) / 0.3));

            return (
              <div
                key={doc.color}
                style={{
                  position: 'absolute',
                  left: curX - 96,
                  top: curY,
                  width: 192,
                  height: 224,
                  borderRadius: 20,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(30,29,27,0.09)',
                  boxShadow: '0 12px 26px rgba(30,29,27,0.09)',
                  padding: 16,
                  boxSizing: 'border-box',
                  opacity: curOp,
                  transform: `scale(${curScale}) rotate(${curRot}deg)`,
                }}
              >
                <div style={{ width: '100%', height: 64, borderRadius: 12, backgroundColor: doc.color, opacity: 0.85, marginBottom: 16 }} />
                <div style={{ height: 10, width: '88%', borderRadius: 5, backgroundColor: PAPER_INK, opacity: 0.78, marginBottom: 10 }} />
                <div style={{ height: 7, width: '96%', borderRadius: 4, backgroundColor: 'rgba(30,29,27,0.18)', marginBottom: 8 }} />
                <div style={{ height: 7, width: '74%', borderRadius: 4, backgroundColor: 'rgba(30,29,27,0.14)' }} />
              </div>
            );
          })}

          <div
            style={{
              position: 'absolute',
              left: 540 - 54,
              top: 610,
              transform: `scale(${claudeIn * claudePulse})`,
              opacity: Math.min(1, claudeIn * 1.4),
            }}
          >
            <AiHubTile size={108} />
          </div>
        </div>
      )}

      {/* ================== 6C: BRAND KIT MAY ĐO + EYEDROPPER (FULLSCREEN) ================== */}
      {f >= 98 && f < 163 && s6COut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s6CIn * s6COut,
            transform: `scale(${interpolate(s6COut, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Headline: Brand kit / may đo [của bạn] */}
          <div style={{ position: 'absolute', left: 160, top: 265, width: 760 }}>
            <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 66, fontWeight: 800, color: PAPER_INK, lineHeight: 1.05 }}>
              Brand kit
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 4 }}>
              <span style={{ fontFamily: FONTS.frauncesItalic, fontSize: 66, fontWeight: 700, color: PAPER_ACCENT, lineHeight: 1.05 }}>
                may đo
              </span>
              {f >= 116 && (
                <div
                  style={{
                    padding: '6px 20px',
                    borderRadius: 16,
                    border: `2.5px solid ${PAPER_ACCENT}`,
                    fontFamily: FONTS.frauncesItalic,
                    fontSize: 34,
                    fontWeight: 700,
                    color: PAPER_ACCENT,
                    transform: `rotate(-5deg) scale(${interpolate(stampPop, [0, 1], [1.65, 1])})`,
                    opacity: Math.min(1, stampPop * 1.5),
                  }}
                >
                  của bạn
                </div>
              )}
            </div>
          </div>

          {/* 5 Color Swatch Cards */}
          <div
            style={{
              position: 'absolute',
              left: 165,
              top: 470,
              width: 750,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            {SWATCHES.map((sw, idx) => {
              const cardIn = easeExpo(f, 99 + idx * 1.5, 110 + idx * 1.5);
              const filled = easeBack(f, sw.at, sw.at + 8);
              const isPickedNow = dropperVisible && activeSwatchIdx === idx;
              return (
                <div
                  key={sw.hex}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: cardIn,
                    transform: `translateY(${(1 - cardIn) * 18}px) scale(${isPickedNow ? 1.06 : 1})`,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: 200,
                      borderRadius: 20,
                      backgroundColor: filled > 0.35 ? sw.hex : '#FFFFFF',
                      border: '1.5px solid rgba(30,29,27,0.10)',
                      boxShadow: filled > 0.35
                        ? '0 12px 26px rgba(30,29,27,0.12)'
                        : '0 6px 16px rgba(30,29,27,0.05)',
                    }}
                  />
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: 'rgba(30,29,27,0.55)',
                      opacity: filled,
                    }}
                  >
                    {sw.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated Eyedropper hopping across swatches */}
          {dropperVisible && (
            <div
              style={{
                position: 'absolute',
                left: dropperX - 24,
                top: 405 - dropperHopY,
                transform: 'rotate(-15deg)',
                filter: 'drop-shadow(0 6px 14px rgba(30,29,27,0.25))',
                zIndex: 20,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(30,29,27,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={faEyeDropper} size={24} color={PAPER_INK} />
              </div>
            </div>
          )}

          {/* 2 Font Preview Cards (Aa Tiêu đề & Aa Nội dung) */}
          <div
            style={{
              position: 'absolute',
              left: 165,
              top: 745,
              width: 750,
              display: 'flex',
              gap: 20,
              opacity: fontCardsIn,
              transform: `translateY(${(1 - fontCardsIn) * 20}px)`,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 225,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.08)',
                boxShadow: '0 12px 28px rgba(30,29,27,0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 88, fontWeight: 800, color: '#22304A', lineHeight: 1 }}>
                Aa
              </div>
              <div style={{ marginTop: 12, fontFamily: FONTS.inter, fontSize: 22, fontWeight: 600, color: 'rgba(30,29,27,0.5)' }}>
                Tiêu đề
              </div>
            </div>
            <div
              style={{
                flex: 1,
                height: 225,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.08)',
                boxShadow: '0 12px 28px rgba(30,29,27,0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontFamily: FONTS.inter, fontSize: 86, fontWeight: 800, color: '#22304A', lineHeight: 1 }}>
                Aa
              </div>
              <div style={{ marginTop: 12, fontFamily: FONTS.inter, fontSize: 22, fontWeight: 600, color: 'rgba(30,29,27,0.5)' }}>
                Nội dung
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== 6D: WEBSITE MOCKUP USING BRAND KIT (FULLSCREEN) ================== */}
      {f >= 154 && s6DOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s6DIn * s6DOut,
            transform: `scale(${interpolate(s6DOut, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Compact Top Brand Kit Bar */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 270,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', gap: 10 }}>
              {SWATCHES.map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    backgroundColor: sw.hex,
                    border: '2px solid #FFFFFF',
                    boxShadow: '0 4px 10px rgba(30,29,27,0.12)',
                  }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontFamily: FONTS.frauncesNormal, fontSize: 38, fontWeight: 800, color: '#22304A' }}>Aa</span>
              <span style={{ fontFamily: FONTS.inter, fontSize: 36, fontWeight: 800, color: '#22304A' }}>Aa</span>
            </div>
          </div>

          {/* Browser Mockup Card */}
          <div
            style={{
              position: 'absolute',
              left: 140,
              top: 378,
              width: 800,
              height: 540,
              borderRadius: 28,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(30,29,27,0.10)',
              boxShadow: '0 22px 50px rgba(30,29,27,0.12)',
              overflow: 'hidden',
              transform: `translateY(${(1 - s6DIn) * 24}px)`,
            }}
          >
            {/* Browser Top Chrome */}
            <div
              style={{
                height: 56,
                backgroundColor: '#F5F2EC',
                borderBottom: '1.5px solid rgba(30,29,27,0.07)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
                gap: 10,
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444', opacity: 0.7 }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B', opacity: 0.7 }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981', opacity: 0.7 }} />
              <span style={{ marginLeft: 14, fontFamily: FONTS.inter, fontSize: 20, fontWeight: 600, color: 'rgba(30,29,27,0.48)' }}>
                maystudio.vn
              </span>
            </div>

            {/* Navy & Sage Hero Section */}
            <div
              style={{
                position: 'relative',
                height: 310,
                background: 'linear-gradient(135deg, #22304A 0%, #2C4A52 100%)',
                padding: '44px 48px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                opacity: webHeroIn,
              }}
            >
              {/* Decorative brand circle */}
              <div
                style={{
                  position: 'absolute',
                  right: -40,
                  top: -30,
                  width: 240,
                  height: 240,
                  borderRadius: '50%',
                  backgroundColor: '#2E7D74',
                  opacity: 0.55,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 70,
                  bottom: 35,
                  width: 110,
                  height: 110,
                  borderRadius: '50%',
                  backgroundColor: '#E2603F',
                }}
              />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 58, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.08 }}>
                  Mây Studio
                </div>
                <div style={{ marginTop: 8, fontFamily: FONTS.frauncesItalic, fontSize: 28, color: '#EAD9B8' }}>
                  Viết chậm, nghĩ sâu
                </div>
                <div
                  style={{
                    marginTop: 28,
                    display: 'inline-block',
                    padding: '12px 28px',
                    borderRadius: 14,
                    backgroundColor: '#E2603F',
                    fontFamily: FONTS.inter,
                    fontSize: 23,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    boxShadow: '0 8px 20px rgba(226,96,63,0.35)',
                    transform: `scale(${ctaPulse})`,
                  }}
                >
                  Đăng ký
                </div>
              </div>
            </div>

            {/* Bottom Content Blocks in Brand Palette */}
            <div style={{ padding: '26px 40px', display: 'flex', gap: 20 }}>
              {[
                { bg: '#F7F3E9', dot: '#22304A' },
                { bg: '#ECF3EA', dot: '#2E7D74' },
                { bg: '#FDF0EC', dot: '#E2603F' },
              ].map((b, idx) => {
                const cardPop = easeExpo(f, 174 + idx * 5, 188 + idx * 5);
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: 120,
                      borderRadius: 18,
                      backgroundColor: b.bg,
                      padding: 18,
                      boxSizing: 'border-box',
                      opacity: cardPop,
                      transform: `translateY(${(1 - cardPop) * 14}px)`,
                    }}
                  >
                    <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: b.dot, marginBottom: 14 }} />
                    <div style={{ height: 8, width: '80%', borderRadius: 4, backgroundColor: 'rgba(34,48,74,0.28)', marginBottom: 8 }} />
                    <div style={{ height: 8, width: '55%', borderRadius: 4, backgroundColor: 'rgba(34,48,74,0.16)' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
