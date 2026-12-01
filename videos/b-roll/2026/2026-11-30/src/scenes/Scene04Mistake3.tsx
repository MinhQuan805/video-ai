import React from 'react';
import { AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  faArrowPointer,
  faCheck,
  faPlay,
  faShield,
  faTriangleExclamation,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';
import { FaIcon } from '../common';

// Strict 3-Color Palette: Pure White, Neutral Cool Grey, Crisp Warm Orange
const WHITE = '#FFFFFF';
const GREY_50 = '#F4F4F5';
const GREY_100 = '#E4E4E7';
const GREY_200 = '#D4D4D8';
const GREY_400 = '#A1A1AA';
const ORANGE = '#F97316';
const ORANGE_LIGHT = '#FB923C';
const ORANGE_SOFT = '#FFF7ED';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const RING_RADIUS = 34;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Phase 3 — Scene 04 (688 -> 914f | 226f = 7.53s):
 * Rich 3-Act White / Cool Grey / Warm Orange Motion Choreography:
 * - Act 1 (f0..68): 3 floating Test Shield cards get swiped/skipped off-screen by an orange Fast-Forward puck.
 * - Act 2 (f68..150): AI Spark puck zips across, rapidly assembling a live multi-widget UI with a shimmer sweep.
 * - Act 3 (f150..226): Cursor skips safe button -> clicks unguarded button -> dual shockwaves, orange fracture,
 *   and open-space physical gravity collapse across all detached UI modules.
 */
export const Scene04Mistake3: React.FC = () => {
  const f = useCurrentFrame(); // 0..226
  const { fps } = useVideoConfig();

  const sp = (delay: number, damping = 20, stiffness = 140, mass = 0.85) =>
    spring({
      frame: f - delay,
      fps,
      config: { damping, stiffness, mass },
    });

  // Act 1: Fast-Forward Skip Puck (f18..64)
  const skipIn = clamp01(sp(18, 20, 150)) * (1 - clamp01(sp(54, 20, 150)));
  const sweep = clamp01(sp(20, 19, 110));
  const skipX = 340 + sweep * 380;
  const skipY = 62 + sweep * 185;

  // Act 2: Rapid AI Facade Assembly (f62..150)
  const aiBuilderVis = clamp01(sp(62, 20, 150)) * (1 - clamp01(sp(96, 20, 150)));
  const bMove1 = sp(64, 20, 130);
  const bMove2 = sp(78, 20, 130);
  const builderX = 260 + (540 - 260) * bMove1 + (780 - 540) * bMove2;
  const builderY = 180 + (110 - 180) * bMove1 + (210 - 110) * bMove2;

  const shellIn = clamp01(sp(64, 21, 140));
  const topBarIn = clamp01(sp(68, 20, 150));
  const leftWidgetIn = clamp01(sp(73, 19, 145));
  const rightWidgetIn = clamp01(sp(78, 19, 145));
  const dockIn = clamp01(sp(84, 19, 145));

  const shimmerX = interpolate(f, [96, 140], [-180, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shimmerVis = f >= 96 && f <= 142 ? 1 : 0;

  // Act 3: Cursor Click & Open-Space Gravity Collapse (f146..226)
  const collapse = clamp01(sp(184, 13, 165, 0.9));
  const shakeX =
    f >= 182 ? Math.sin((f - 182) * 1.45) * Math.exp(-(f - 182) * 0.2) * 10 : 0;

  const ringProg = clamp01(sp(78, 24, 90)) * (1 - collapse * 0.72);
  const ringOffset = RING_CIRCUMFERENCE * (1 - ringProg * 0.86);

  const hover = clamp01(sp(164, 20, 145));
  const tap = f >= 179 && f <= 189 ? Math.sin(((f - 179) / 10) * Math.PI) : 0;
  const badgePop = clamp01(sp(186, 15, 170));

  // Cursor trajectory in 1080x410 stage coordinates
  const cursorIn = clamp01(sp(146, 20, 135));
  const cMove1 = clamp01(sp(148, 21, 125));
  const cMove2 = clamp01(sp(162, 20, 125));
  const cMove3 = clamp01(sp(189, 20, 120));

  const cursorX =
    520 +
    (435 - 520) * cMove1 +
    (762 - 435) * cMove2 +
    (804 - 762) * cMove3;
  const cursorY =
    365 +
    (286 - 365) * cMove1 +
    (286 - 286) * cMove2 +
    (316 - 286) * cMove3;

  const ripple1 = clamp01((f - 182) / 20);
  const ripple2 = clamp01((f - 186) / 22);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== ACT 1: FLOATING TEST SHIELD CARDS SWIPED AWAY ================== */}
      {f < 76 && (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          {[0, 1, 2].map((idx) => {
            const inP = clamp01(sp(idx * 4, 20, 150));
            const outP = clamp01(sp(26 + idx * 6, 17, 135));
            const dir = idx === 1 ? -1 : 1;

            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: 260,
                  top: 48 + idx * 84,
                  width: 560,
                  height: 68,
                  borderRadius: 20,
                  backgroundColor: WHITE,
                  border: `1.5px solid ${interpolateColors(outP, [0, 0.35], [GREY_100, ORANGE_LIGHT])}`,
                  boxShadow: '0 14px 32px rgba(15, 23, 42, 0.11), 0 3px 8px rgba(15, 23, 42, 0.05)',
                  padding: '0 20px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: inP * (1 - outP),
                  transform: `translateX(${(1 - inP) * -36 + outP * dir * 360}px) translateY(${outP * -24}px) rotate(${outP * dir * 16}deg) scale(${0.92 + inP * 0.08 - outP * 0.12})`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      backgroundColor: interpolateColors(outP, [0, 0.4], [GREY_50, ORANGE_SOFT]),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FaIcon
                      icon={faShield}
                      size={18}
                      color={interpolateColors(outP, [0, 0.4], [GREY_400, ORANGE])}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div
                      style={{
                        width: 160 + (idx % 2) * 40,
                        height: 12,
                        borderRadius: 999,
                        backgroundColor: GREY_200,
                      }}
                    />
                    <div
                      style={{
                        width: 95,
                        height: 10,
                        borderRadius: 999,
                        backgroundColor: GREY_100,
                      }}
                    />
                  </div>
                </div>

                {/* Unchecked Dashed Gate Circle */}
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    border: `2px dashed ${interpolateColors(outP, [0, 0.3], [GREY_200, ORANGE])}`,
                  }}
                />
              </div>
            );
          })}

          {/* Fast-Forward Skip Puck */}
          {skipIn > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: skipX - 36,
                top: skipY - 36,
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: WHITE,
                border: `2.5px solid ${ORANGE}`,
                boxShadow: '0 16px 34px rgba(249, 115, 22, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                opacity: skipIn,
                transform: `scale(${0.7 + skipIn * 0.3})`,
                zIndex: 10,
              }}
            >
              <FaIcon icon={faPlay} size={16} color={ORANGE} />
              <FaIcon icon={faPlay} size={16} color={ORANGE} />
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================== ACT 2 & 3: MULTI-WIDGET UI BUILD -> OPEN-SPACE COLLAPSE ================== */}
      {f >= 64 && (
        <div
          style={{
            position: 'absolute',
            left: 200,
            top: 22,
            width: 680,
            height: 316,
            padding: '22px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'visible',
            opacity: shellIn,
            transform: `translateX(${shakeX}px) translateY(${(1 - shellIn) * 24}px) scale(${0.95 + shellIn * 0.05})`,
          }}
        >
          {/* Inner Clipped Card Shell + Shimmer Sweep */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 28,
              backgroundColor: WHITE,
              border: `1.5px solid ${interpolateColors(collapse, [0, 1], [GREY_100, 'rgba(249, 115, 22, 0.45)'])}`,
              boxShadow: '0 22px 48px rgba(15, 23, 42, 0.14), 0 4px 12px rgba(15, 23, 42, 0.06)',
              overflow: 'hidden',
              opacity: 1 - collapse * 0.35,
            }}
          >
            {shimmerVis > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: -40,
                  bottom: -40,
                  left: shimmerX,
                  width: 160,
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0), rgba(249,115,22,0.09), rgba(255,255,255,0))',
                  transform: 'skewX(-22deg)',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>

          {/* 1. Top Header Strip */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: topBarIn,
              transform: `translate(${collapse * -10}px, ${(1 - topBarIn) * -14 + collapse * 22}px) rotate(${collapse * -6}deg)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: GREY_200 }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: GREY_200 }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: GREY_100 }} />
            </div>

            {/* Bypassed Test Shield + OFF Switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FaIcon
                icon={faShield}
                size={16}
                color={interpolateColors(collapse, [0, 1], [GREY_400, ORANGE])}
              />
              <div
                style={{
                  width: 40,
                  height: 22,
                  borderRadius: 999,
                  backgroundColor: interpolateColors(collapse, [0, 1], [GREY_100, ORANGE_SOFT]),
                  border: `1px solid ${interpolateColors(collapse, [0, 1], [GREY_200, ORANGE])}`,
                  padding: 2,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    backgroundColor: WHITE,
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.16)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* 2 & 3. Middle Split Widgets (Left Circular Progress + Right Live Wave Bars) */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            {/* Left Widget: Circular SVG Ring + Skeleton Bars */}
            <div
              style={{
                width: 296,
                height: 136,
                borderRadius: 20,
                backgroundColor: interpolateColors(collapse, [0, 1], [GREY_50, ORANGE_SOFT]),
                border: `1.5px solid ${interpolateColors(collapse, [0, 1], [GREY_100, 'rgba(249, 115, 22, 0.42)'])}`,
                padding: '0 22px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                opacity: leftWidgetIn,
                transform: `translate(${(1 - leftWidgetIn) * -32 + collapse * -26}px, ${collapse * 52}px) rotate(${collapse * -14}deg)`,
              }}
            >
              <svg width={84} height={84} viewBox="0 0 84 84">
                <circle
                  cx={42}
                  cy={42}
                  r={RING_RADIUS}
                  fill="none"
                  stroke={GREY_200}
                  strokeWidth={8}
                />
                <circle
                  cx={42}
                  cy={42}
                  r={RING_RADIUS}
                  fill="none"
                  stroke={ORANGE}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={ringOffset}
                  transform="rotate(-90 42 42)"
                />
              </svg>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    width: 120,
                    height: 13,
                    borderRadius: 999,
                    backgroundColor: interpolateColors(collapse, [0, 1], [GREY_200, ORANGE_LIGHT]),
                  }}
                />
                <div
                  style={{
                    width: 82,
                    height: 11,
                    borderRadius: 999,
                    backgroundColor: interpolateColors(collapse, [0, 1], [GREY_100, 'rgba(251, 146, 60, 0.45)']),
                  }}
                />
              </div>
            </div>

            {/* Right Widget: 6 Live Wave Equalizer Bars */}
            <div
              style={{
                width: 310,
                height: 136,
                borderRadius: 20,
                backgroundColor: interpolateColors(collapse, [0, 1], [GREY_50, ORANGE_SOFT]),
                border: `1.5px solid ${interpolateColors(collapse, [0, 1], [GREY_100, 'rgba(249, 115, 22, 0.42)'])}`,
                padding: '0 26px',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                paddingBottom: 26,
                opacity: rightWidgetIn,
                transform: `translate(${(1 - rightWidgetIn) * 32 + collapse * 28}px, ${collapse * 60}px) rotate(${collapse * 16}deg)`,
              }}
            >
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const waveH =
                  (1 - collapse) * (36 + 26 * Math.sin(f * 0.22 + i * 0.8)) + collapse * 9;
                const barBase = i % 2 === 0 ? ORANGE_LIGHT : GREY_200;
                return (
                  <div
                    key={i}
                    style={{
                      width: 14,
                      height: Math.max(9, waveH),
                      borderRadius: 999,
                      backgroundColor: interpolateColors(collapse, [0, 1], [barBase, ORANGE]),
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* 4 & 5. Bottom 2-Button Dock */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              height: 56,
              opacity: dockIn,
              transform: `translateY(${(1 - dockIn) * 24}px)`,
            }}
          >
            {/* Safe Primary Button */}
            <div
              style={{
                flex: 1,
                height: 56,
                borderRadius: 16,
                backgroundColor: GREY_50,
                border: `1.5px solid ${GREY_100}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                transform: `translate(${collapse * -18}px, ${collapse * 66}px) rotate(${collapse * -11}deg)`,
              }}
            >
              <div
                style={{
                  width: 124,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: GREY_200,
                }}
              />
              <FaIcon icon={faCheck} size={15} color={GREY_400} />
            </div>

            {/* Unguarded Edge-Case Button */}
            <div
              style={{
                position: 'relative',
                width: 180,
                height: 56,
                borderRadius: 16,
                backgroundColor: interpolateColors(
                  clamp01(hover * 0.35 + collapse * 0.65),
                  [0, 0.35, 1],
                  [GREY_50, ORANGE_SOFT, ORANGE]
                ),
                border:
                  hover > 0.25 || collapse > 0.1
                    ? `2px solid ${ORANGE}`
                    : `1.5px dashed ${GREY_200}`,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translate(${collapse * 22}px, ${collapse * 74}px) rotate(${collapse * 14}deg) scale(${1 - 0.12 * tap})`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: 72,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: interpolateColors(hover, [0, 1], [GREY_200, ORANGE]),
                  opacity: 1 - collapse,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  opacity: collapse,
                  transform: `scale(${0.6 + collapse * 0.4})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={faTriangleExclamation} size={20} color={WHITE} />
              </div>
            </div>
          </div>

          {/* Diagonal Orange Lightning Fracture */}
          {f >= 184 && (
            <svg
              width={680}
              height={316}
              viewBox="0 0 680 316"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: collapse,
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <path
                d="M 335 18 L 302 96 L 356 142 L 312 248 L 348 308"
                fill="none"
                stroke={ORANGE}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Center Pop-In Crash Medallion */}
          {f >= 186 && (
            <div
              style={{
                position: 'absolute',
                left: 340 - 42,
                top: 158 - 42,
                width: 84,
                height: 84,
                borderRadius: '50%',
                backgroundColor: WHITE,
                border: `3px solid ${ORANGE}`,
                boxShadow: '0 18px 40px rgba(249, 115, 22, 0.32)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: badgePop,
                transform: `scale(${0.5 + badgePop * 0.5})`,
                zIndex: 15,
              }}
            >
              <FaIcon icon={faTriangleExclamation} size={36} color={ORANGE} />
            </div>
          )}
        </div>
      )}

      {/* AI Builder Spark Puck (f62..108) */}
      {aiBuilderVis > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: builderX - 32,
            top: builderY - 32,
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: WHITE,
            border: `2px solid ${ORANGE}`,
            boxShadow: '0 14px 32px rgba(249, 115, 22, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: aiBuilderVis,
            transform: `scale(${0.7 + aiBuilderVis * 0.3})`,
            zIndex: 12,
          }}
        >
          <FaIcon icon={faWandMagicSparkles} size={22} color={ORANGE} />
        </div>
      )}

      {/* Dual Concentric Orange Click Shockwaves */}
      {f >= 182 && ripple1 < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 762 - 48,
            top: 286 - 48,
            width: 96,
            height: 96,
            borderRadius: '50%',
            border: `2.5px solid ${ORANGE}`,
            opacity: (1 - ripple1) * 0.78,
            transform: `scale(${0.4 + ripple1 * 1.35})`,
            pointerEvents: 'none',
          }}
        />
      )}
      {f >= 186 && ripple2 < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 762 - 48,
            top: 286 - 48,
            width: 96,
            height: 96,
            borderRadius: '50%',
            border: `2px solid ${ORANGE_LIGHT}`,
            opacity: (1 - ripple2) * 0.65,
            transform: `scale(${0.4 + ripple2 * 1.6})`,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Floating Tactile Pointer Cursor (f146..226) */}
      {f >= 146 && cursorIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX - 28,
            top: cursorY - 28,
            width: 56,
            height: 56,
            borderRadius: '50%',
            backgroundColor: WHITE,
            border: `2px solid ${ORANGE}`,
            boxShadow: '0 14px 30px rgba(249, 115, 22, 0.24), 0 4px 10px rgba(15, 23, 42, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: cursorIn,
            transform: `scale(${cursorIn * (1 - 0.16 * tap)})`,
            zIndex: 18,
          }}
        >
          <FaIcon icon={faArrowPointer} size={22} color={ORANGE} />
        </div>
      )}
    </AbsoluteFill>
  );
};
