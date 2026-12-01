import React from 'react';
import { AbsoluteFill, interpolateColors, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  faBolt,
  faCheck,
  faCode,
  faCompass,
  faGear,
  faServer,
  faShield,
} from '@fortawesome/free-solid-svg-icons';
import { FaIcon } from '../common';

// Strict 3-Color Palette: Pure White, Neutral Cool Grey, Crisp Warm Orange
const WHITE = '#FFFFFF';
const GREY_50 = '#F4F4F5';
const GREY_100 = '#E4E4E7';
const GREY_200 = '#D4D4D8';
const GREY_400 = '#A1A1AA';
const ORANGE = '#F97316';
const ORANGE_SOFT = '#FFF7ED';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const MODULE_SPECS = [
  { cx: 290, icon: faCode, initialTilt: -6 },
  { cx: 540, icon: faServer, initialTilt: 5 },
  { cx: 790, icon: faShield, initialTilt: -5 },
];

const TOP_CONDUITS = [
  'M 540 86 C 540 120, 290 112, 290 146',
  'M 540 86 L 540 146',
  'M 540 86 C 540 120, 790 112, 790 146',
];

const BOT_CONDUITS = [
  'M 290 228 C 290 262, 540 254, 540 286',
  'M 540 228 L 540 286',
  'M 790 228 C 790 262, 540 254, 540 286',
];

const SLIDER_TARGETS = [0.72, 0.88, 0.64];

/**
 * Phase 4 — Scene 05 Outro (932 -> 1107f | 175f = 5.83s):
 * "Architect System Control Finale" — Open Composition in White, Cool Grey, and Warm Orange.
 * - Act 1 (f0..69): Nimble AI Worker Hub spins up and launches 3 tilted floating System Modules.
 * - Act 2 (f69..175): Master Architect Console descends at apex, calibrates 3 sliders,
 *   draws architectural conduits down through every module into the AI gear, snapping the whole system straight.
 */
export const Scene05Outro: React.FC = () => {
  const f = useCurrentFrame(); // 0..175
  const { fps } = useVideoConfig();

  const sp = (delay: number, damping = 20, stiffness = 135, mass = 0.85) =>
    spring({
      frame: f - delay,
      fps,
      config: { damping, stiffness, mass },
    });

  // Bottom AI Worker Hub
  const aiIn = clamp01(sp(0, 19, 145));
  // Smooth continuous angular velocity: fast Act 1 -> steady governed Act 2 (zero rewind jump)
  const gearAngle = f <= 90 ? f * 6.5 : 90 * 6.5 + (f - 90) * 2.4;

  // Apex Master Architect Console
  const archIn = clamp01(sp(68, 20, 140));
  const compassAngle = -45 * (1 - archIn);

  // SVG Architectural Conduits
  const wireTop = clamp01(sp(80, 22, 115));
  const wireBot = clamp01(sp(94, 22, 115));
  const globalLock = clamp01(sp(96, 18, 150));

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== SVG ARCHITECTURAL CONTROL CONDUITS ================== */}
      <svg
        width={1080}
        height={410}
        viewBox="0 0 1080 410"
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        {/* Top Conduits: Architect Console -> 3 System Modules */}
        {TOP_CONDUITS.map((d, idx) => (
          <g key={`top-${idx}`}>
            {wireTop > 0.01 && (
              <>
                <path
                  d={d}
                  fill="none"
                  stroke={WHITE}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={0.85 * wireTop}
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireTop)}
                />
                <path
                  d={d}
                  fill="none"
                  stroke={GREY_200}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireTop)}
                />
                <path
                  d={d}
                  fill="none"
                  stroke={ORANGE}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireTop)}
                  opacity={0.9}
                />
              </>
            )}
            {globalLock > 0.6 && (
              <path
                d={d}
                fill="none"
                stroke={WHITE}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeDasharray="10 22"
                strokeDashoffset={-f * 1.8}
                opacity={0.85 * clamp01((globalLock - 0.6) / 0.4)}
              />
            )}
          </g>
        ))}

        {/* Bottom Conduits: 3 System Modules -> AI Worker Hub */}
        {BOT_CONDUITS.map((d, idx) => (
          <g key={`bot-${idx}`}>
            {wireBot > 0.01 && (
              <>
                <path
                  d={d}
                  fill="none"
                  stroke={WHITE}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={0.85 * wireBot}
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireBot)}
                />
                <path
                  d={d}
                  fill="none"
                  stroke={GREY_200}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireBot)}
                />
                <path
                  d={d}
                  fill="none"
                  stroke={ORANGE}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 * (1 - wireBot)}
                  opacity={0.9}
                />
              </>
            )}
            {globalLock > 0.7 && (
              <path
                d={d}
                fill="none"
                stroke={WHITE}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeDasharray="10 22"
                strokeDashoffset={-f * 1.8}
                opacity={0.85 * clamp01((globalLock - 0.7) / 0.3)}
              />
            )}
          </g>
        ))}
      </svg>

      {/* ================== APEX MASTER ARCHITECT CONSOLE (cx=540, cy=52) ================== */}
      {archIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 540 - 134,
            top: 52 - 34,
            width: 268,
            height: 68,
            borderRadius: 999,
            backgroundColor: WHITE,
            border: `2.5px solid ${ORANGE}`,
            boxShadow: '0 18px 42px rgba(249, 115, 22, 0.24), 0 4px 12px rgba(15, 23, 42, 0.08)',
            padding: '0 22px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: archIn,
            transform: `translateY(${(1 - archIn) * -28}px) scale(${0.92 + archIn * 0.08})`,
            zIndex: 6,
          }}
        >
          {/* Compass Emblem */}
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              backgroundColor: ORANGE_SOFT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${compassAngle}deg)`,
            }}
          >
            <FaIcon icon={faCompass} size={22} color={ORANGE} />
          </div>

          {/* 3 Precision Calibrating Sliders */}
          <div style={{ width: 148, display: 'flex', flexDirection: 'column', gap: 7 }}>
            {SLIDER_TARGETS.map((target, sIdx) => {
              const calP = clamp01(sp(74 + sIdx * 4, 20, 135));
              const fillPct = (0.22 + (target - 0.22) * calP) * 100;
              return (
                <div
                  key={sIdx}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: GREY_100,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: `${fillPct}%`,
                      height: '100%',
                      borderRadius: 999,
                      backgroundColor: ORANGE,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: `calc(${fillPct}% - 5px)`,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: WHITE,
                      border: `2px solid ${ORANGE}`,
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================== 3 MODULAR SYSTEM BLOCKS (Launched by AI -> Locked by Architect) ================== */}
      {MODULE_SPECS.map((mod, idx) => {
        const dealP = clamp01(sp(12 + idx * 7, 19, 130));
        const lockP = clamp01(sp(90 + idx * 5, 18, 160));

        const curX = 540 + (mod.cx - 540) * dealP;
        const bobY = Math.sin(f * 0.16 + idx) * 3 * (1 - lockP);
        const curY = 330 + (187 - 330) * dealP + bobY;
        const curTilt = mod.initialTilt * (1 - lockP);
        const curScale = 0.35 + dealP * 0.65;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: curX - 88,
              top: curY - 41,
              width: 176,
              height: 82,
              borderRadius: 20,
              backgroundColor: WHITE,
              border: `2px solid ${interpolateColors(lockP, [0, 1], [GREY_100, ORANGE])}`,
              boxShadow: '0 16px 36px rgba(15, 23, 42, 0.12), 0 3px 10px rgba(15, 23, 42, 0.05)',
              padding: '0 16px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              opacity: dealP,
              transform: `scale(${curScale}) rotate(${curTilt}deg)`,
              zIndex: 5,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: interpolateColors(lockP, [0, 1], [GREY_50, ORANGE_SOFT]),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FaIcon
                icon={mod.icon}
                size={18}
                color={interpolateColors(lockP, [0, 1], [GREY_400, ORANGE])}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <div
                style={{
                  width: 72,
                  height: 11,
                  borderRadius: 999,
                  backgroundColor: interpolateColors(lockP, [0, 1], [GREY_200, GREY_400]),
                }}
              />
              <div
                style={{
                  width: 48,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: GREY_100,
                }}
              />
            </div>

            {/* Verified Architect Check Badge */}
            {lockP > 0.02 && (
              <div
                style={{
                  position: 'absolute',
                  right: -10,
                  top: -10,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: ORANGE,
                  border: `2.5px solid ${WHITE}`,
                  boxShadow: '0 6px 14px rgba(249, 115, 22, 0.30)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${lockP})`,
                }}
              >
                <FaIcon icon={faCheck} size={13} color={WHITE} />
              </div>
            )}
          </div>
        );
      })}

      {/* ================== BOTTOM AI WORKER HUB (cx=540, cy=330) ================== */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 44,
          top: 330 - 44,
          width: 88,
          height: 88,
          borderRadius: '50%',
          backgroundColor: WHITE,
          border: `2.5px solid ${ORANGE}`,
          boxShadow: '0 16px 34px rgba(249, 115, 22, 0.22), 0 4px 12px rgba(15, 23, 42, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: aiIn,
          transform: `scale(${0.6 + aiIn * 0.4})`,
          zIndex: 6,
        }}
      >
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: '50%',
            border: `2px dashed ${GREY_200}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ transform: `rotate(${gearAngle}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FaIcon icon={faGear} size={34} color={ORANGE} />
          </div>
        </div>

        {/* Nimble Speed Corner Badge */}
        <div
          style={{
            position: 'absolute',
            right: -4,
            bottom: -4,
            width: 26,
            height: 26,
            borderRadius: '50%',
            backgroundColor: WHITE,
            border: `1.5px solid ${ORANGE}`,
            boxShadow: '0 4px 10px rgba(249, 115, 22, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FaIcon icon={faBolt} size={12} color={ORANGE} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
