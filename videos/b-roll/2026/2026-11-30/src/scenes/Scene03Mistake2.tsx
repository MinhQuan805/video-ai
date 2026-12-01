import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { faCheck, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import {
  dampedRecoil,
  easeBack,
  easeExpo,
  easeIO,
  FaIcon,
  FONT_UI,
  PAPER_ACCENT,
  PAPER_BG,
  PAPER_GREEN,
  PAPER_INK,
  PAPER_SHADOW,
  PAPER_WARM,
} from '../common';

/**
 * Phase 2 — Scene 03 Motion Beat 2 (520 -> 640f | 120f = 4.00s):
 * Bespoke Paper Blueprint Assembly & Loupe Inspection (ZERO generic 3-column icon cards):
 * 1) f0..34: Single App Blueprint Frame holds a tangled, overlapping mess of dashed blocks ("cả tính năng phức tạp").
 * 2) f26..36: Crisp terracotta scan wipe clears the mess into clean graph paper.
 * 3) f36..74: Three real UI layers (Navbar -> Hero/Chart -> Action Bar) physically assemble step-by-step.
 * 4) f74..114: A tactile glass Magnifying Loupe glides over each assembled layer, lighting up sequential ✓ checks.
 */
export const Scene03Mistake2: React.FC = () => {
  const f = useCurrentFrame(); // 0..120

  const frameIn = easeExpo(f, 0, 14);

  // Act 1: Tangled knot (f0..34) wiped clean at f26..36
  const wipeX = easeIO(f, 26, 36);
  const messJitter = f < 32 ? Math.sin(f * 0.85) * 2.5 : 0;

  // Act 2: Step-by-step real UI layers snapping onto the blueprint
  const part1In = easeExpo(f, 36, 48);
  const part2In = easeExpo(f, 48, 61);
  const part3In = easeExpo(f, 60, 73);

  const recoil1 = dampedRecoil(f, 48, 4);
  const recoil2 = dampedRecoil(f, 61, 4);
  const recoil3 = dampedRecoil(f, 73, 4);

  // Act 3: Magnifying Loupe glides over Part 1 (f76) -> Part 2 (f88) -> Part 3 (f100)
  const loupeIn = easeExpo(f, 70, 78);
  const loupeMove12 = easeIO(f, 82, 90);
  const loupeMove23 = easeIO(f, 94, 102);
  const loupeY =
    54 +
    interpolate(loupeMove12, [0, 1], [0, 118]) +
    interpolate(loupeMove23, [0, 1], [0, 126]);
  const loupeX =
    560 +
    interpolate(loupeMove12, [0, 1], [0, -70]) +
    interpolate(loupeMove23, [0, 1], [0, 50]);

  const check1 = f >= 78;
  const check2 = f >= 90;
  const check3 = f >= 102;

  const c1Pop = check1 ? easeBack(f, 78, 88) : 0;
  const c2Pop = check2 ? easeBack(f, 90, 100) : 0;
  const c3Pop = check3 ? easeBack(f, 102, 112) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', fontFamily: FONT_UI }}>
      {/* Transparent Floating Composition Container (170..910px, placed cleanly below speaker face, NO background) */}
      <div
        style={{
          position: 'absolute',
          left: 170,
          top: 24,
          width: 740,
          height: 364,
          opacity: frameIn,
          transform: `translateY(${(1 - frameIn) * 26}px) scale(${0.95 + frameIn * 0.05})`,
        }}
      >
        {/* Canvas Interior (width 740, height 364) */}
        <div style={{ position: 'relative', width: 740, height: 364, padding: '20px 28px', boxSizing: 'border-box' }}>
          {/* ================== ACT 1: TANGLED KNOT (clipped out by wipeX) ================== */}
          {wipeX < 0.99 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: `inset(0 0 0 ${wipeX * 100}%)`,
              }}
            >
              {/* Tangled wire squiggle */}
              <svg width={740} height={364} style={{ position: 'absolute', inset: 0 }}>
                <path
                  d="M 110 95 C 260 20, 210 270, 390 140 C 520 40, 440 290, 620 185"
                  fill="none"
                  stroke={PAPER_ACCENT}
                  strokeWidth={3.5}
                  strokeDasharray="8 6"
                  opacity={0.75}
                />
                <path
                  d="M 130 250 C 290 310, 310 60, 490 220 C 570 280, 600 90, 650 130"
                  fill="none"
                  stroke={PAPER_INK}
                  strokeWidth={2.5}
                  strokeDasharray="6 6"
                  opacity={0.35}
                />
              </svg>

              {/* Crooked overlapping blocks */}
              {[
                { l: 86, t: 62, w: 220, h: 92, r: -7 },
                { l: 255, t: 112, w: 250, h: 115, r: 6 },
                { l: 435, t: 74, w: 210, h: 100, r: -5 },
                { l: 170, t: 196, w: 260, h: 92, r: 8 },
                { l: 385, t: 185, w: 230, h: 98, r: -6 },
              ].map((b, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: b.l + messJitter * (idx % 2 === 0 ? 1 : -1),
                    top: b.t,
                    width: b.w,
                    height: b.h,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    border: `2px dashed ${idx === 1 ? PAPER_ACCENT : 'rgba(30,29,27,0.28)'}`,
                    boxShadow: '0 8px 20px rgba(30,29,27,0.08)',
                    transform: `rotate(${b.r}deg)`,
                    padding: 16,
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ height: 10, width: '75%', borderRadius: 5, backgroundColor: 'rgba(30,29,27,0.18)' }} />
                  <div style={{ height: 10, width: '50%', borderRadius: 5, backgroundColor: 'rgba(200,82,40,0.28)' }} />
                </div>
              ))}

              {/* Center Warning Icon */}
              <div
                style={{
                  position: 'absolute',
                  left: 336,
                  top: 148,
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  backgroundColor: PAPER_ACCENT,
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 10px 24px rgba(200,82,40,0.34)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={faTriangleExclamation} size={28} color="#FFFFFF" />
              </div>
            </div>
          )}

          {/* ================== ACT 2 & 3 PAPER BLUEPRINT BACKGROUND (wiped in f26..36) ================== */}
          {f >= 26 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 28,
                backgroundColor: PAPER_BG,
                border: '1.5px solid rgba(30, 29, 27, 0.10)',
                boxShadow: PAPER_SHADOW,
                overflow: 'hidden',
                clipPath: `inset(0 ${(1 - wipeX) * 100}% 0 0)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(to right, rgba(200, 82, 40, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(200, 82, 40, 0.07) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
            </div>
          )}

          {/* ================== ACT 2: STEP-BY-STEP MODULAR UI ASSEMBLY ================== */}
          {f >= 36 && (
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* PART 1: Clean App Navbar */}
              <div
                style={{
                  height: 62,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${check1 ? PAPER_GREEN : 'rgba(30, 29, 27, 0.12)'}`,
                  boxShadow: '0 6px 16px rgba(30, 29, 27, 0.06)',
                  padding: '0 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: part1In,
                  transform: `translateX(${(1 - part1In) * -32}px) translateY(${recoil1}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 9, backgroundColor: PAPER_INK }} />
                  <div style={{ width: 96, height: 12, borderRadius: 6, backgroundColor: PAPER_INK, opacity: 0.78 }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 54, height: 10, borderRadius: 5, backgroundColor: 'rgba(30,29,27,0.18)' }} />
                  <div style={{ width: 54, height: 10, borderRadius: 5, backgroundColor: 'rgba(30,29,27,0.18)' }} />
                  {check1 && (
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        backgroundColor: PAPER_GREEN,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `scale(${c1Pop})`,
                      }}
                    >
                      <FaIcon icon={faCheck} size={14} color="#FFFFFF" />
                    </div>
                  )}
                </div>
              </div>

              {/* PART 2: Hero + Mini Bar Chart Split */}
              {f >= 48 && (
                <div
                  style={{
                    height: 158,
                    borderRadius: 18,
                    backgroundColor: '#FFFFFF',
                    border: `2px solid ${check2 ? PAPER_GREEN : 'rgba(30, 29, 27, 0.12)'}`,
                    boxShadow: '0 8px 20px rgba(30, 29, 27, 0.06)',
                    padding: '18px 22px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 24,
                    opacity: part2In,
                    transform: `translateY(${(1 - part2In) * 20 + recoil2}px) scale(${0.96 + part2In * 0.04})`,
                  }}
                >
                  {/* Left: Editorial Text Skeleton */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ height: 16, width: '78%', borderRadius: 8, backgroundColor: PAPER_INK }} />
                    <div style={{ height: 11, width: '92%', borderRadius: 6, backgroundColor: 'rgba(30,29,27,0.18)' }} />
                    <div style={{ height: 11, width: '64%', borderRadius: 6, backgroundColor: 'rgba(30,29,27,0.14)' }} />
                  </div>

                  {/* Right: Clean Mini Ascending Bar Chart */}
                  <div
                    style={{
                      width: 210,
                      height: 114,
                      borderRadius: 14,
                      backgroundColor: PAPER_WARM,
                      padding: '14px 18px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: 12,
                      position: 'relative',
                    }}
                  >
                    {[
                      { h: 36, c: 'rgba(30,29,27,0.22)' },
                      { h: 56, c: 'rgba(30,29,27,0.42)' },
                      { h: 78, c: PAPER_ACCENT },
                    ].map((bar, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: bar.h * part2In,
                          borderRadius: '6px 6px 0 0',
                          backgroundColor: bar.c,
                        }}
                      />
                    ))}

                    {check2 && (
                      <div
                        style={{
                          position: 'absolute',
                          right: -10,
                          top: -10,
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          backgroundColor: PAPER_GREEN,
                          border: '2px solid #FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transform: `scale(${c2Pop})`,
                        }}
                      >
                        <FaIcon icon={faCheck} size={15} color="#FFFFFF" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* PART 3: Input + Primary Action Strip */}
              {f >= 60 && (
                <div
                  style={{
                    height: 68,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    border: `2px solid ${check3 ? PAPER_GREEN : 'rgba(30, 29, 27, 0.12)'}`,
                    boxShadow: '0 6px 16px rgba(30, 29, 27, 0.06)',
                    padding: '0 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    opacity: part3In,
                    transform: `translateY(${(1 - part3In) * 18 + recoil3}px)`,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: PAPER_WARM,
                      border: '1px solid rgba(30,29,27,0.08)',
                    }}
                  />
                  <div
                    style={{
                      width: 130,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: PAPER_ACCENT,
                    }}
                  />
                  {check3 && (
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        backgroundColor: PAPER_GREEN,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `scale(${c3Pop})`,
                      }}
                    >
                      <FaIcon icon={faCheck} size={14} color="#FFFFFF" />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Crisp Terracotta Wipe Beam during transition (f26..36) */}
          {f >= 26 && f <= 37 && (
            <div
              style={{
                position: 'absolute',
                left: wipeX * 740 - 3,
                top: 0,
                bottom: 0,
                width: 6,
                backgroundColor: PAPER_ACCENT,
                boxShadow: '0 0 22px rgba(200, 82, 40, 0.85)',
                zIndex: 25,
              }}
            />
          )}

          {/* ================== ACT 3: TACTILE MAGNIFYING LOUPE ================== */}
          {f >= 70 && (
            <div
              style={{
                position: 'absolute',
                left: loupeX - 44,
                top: loupeY - 44,
                width: 88,
                height: 88,
                opacity: loupeIn,
                transform: `scale(${0.8 + loupeIn * 0.2})`,
                pointerEvents: 'none',
                zIndex: 30,
              }}
            >
              {/* Loupe Glass Rim */}
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  border: `5px solid ${PAPER_INK}`,
                  backgroundColor: 'rgba(255, 255, 255, 0.26)',
                  boxShadow: '0 12px 26px rgba(30, 29, 27, 0.24), inset 0 2px 6px rgba(255,255,255,0.65)',
                }}
              />
              {/* Loupe Handle */}
              <div
                style={{
                  position: 'absolute',
                  left: 64,
                  top: 64,
                  width: 34,
                  height: 11,
                  borderRadius: 6,
                  backgroundColor: PAPER_ACCENT,
                  border: `2px solid ${PAPER_INK}`,
                  transform: 'rotate(45deg)',
                  transformOrigin: 'left center',
                }}
              />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
