import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { getGsapEase } from '@/motion/gsap';
import { GithubFolderTree } from '@/motion-library/folders/GithubFolderTree';
import {
  ACCENT,
  ACCENT_DARK,
  ACCENT_SOFT,
  ease,
  INK,
  Line,
  PAPER,
  SHADOW,
  WHITE,
} from './common';

const EXPO_OUT = getGsapEase('expo.out');

/**
 * Phase 2A (6.94s - 11.22s | 128f):
 * "Nếu bạn chỉ cần làm 1 landing page hay 1 app nhỏ thì chuyện đó hoàn toàn khả thi."
 * Creative Paper Snap-Builder Simulation:
 * 1) Empty dashed Blueprint Canvas + Prompt spark at top.
 * 2) Navbar, Hero section, and Mini-App strip physically fly in and snap onto the grid with dropRecoil.
 * 3) Diagonal sheen sweeps blueprint -> finished Landing/App + "Khả thi ✓" stamp slams onto corner.
 */
const Phase2SmallApp: React.FC = () => {
  const f = useCurrentFrame();

  const frameEnter = ease(f, 0, 10, 'out');
  const sparkTravel = ease(f, 6, 20, 'io');

  // 3 physical snap blocks
  const navSnap = ease(f, 16, 30, 'back');
  const heroSnap = ease(f, 30, 46, 'back');
  const stripSnap = ease(f, 46, 62, 'back');

  // Recoil of frame when Hero & Strip lock in
  const recoilHero = Math.sin(ease(f, 40, 50, 'out') * Math.PI) * 5;
  const recoilStrip = Math.sin(ease(f, 56, 66, 'out') * Math.PI) * 4;

  // Progress 0 -> 100%
  const buildPct = Math.round(
    interpolate(f, [16, 66], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  // Diagonal sweep turning dashed blueprint into solid finished page
  const finishSweep = interpolate(f, [66, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });

  // Final stamp "Khả thi ✓"
  const stampPop = ease(f, 76, 90, 'back');
  const stampRing = ease(f, 78, 98, 'out');

  return (
    <AbsoluteFill>
      {/* Top Prompt Spark Pill */}
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 14,
          width: 340,
          height: 50,
          background: WHITE,
          border: `1.8px solid ${ACCENT}`,
          borderRadius: 999,
          boxShadow: '0 8px 18px rgba(26,24,22,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          transform: `translateY(${(1 - frameEnter) * -14}px)`,
          opacity: frameEnter,
          zIndex: 20,
        }}
      >
        <FaIcon icon="sparkles" size={18} color={ACCENT} />
        <span style={{ fontSize: 19, fontWeight: 800, color: INK }}>Landing · App nhỏ</span>
        <span
          style={{
            marginLeft: 4,
            background: ACCENT_SOFT,
            color: ACCENT,
            fontSize: 15,
            fontWeight: 900,
            padding: '3px 10px',
            borderRadius: 999,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {buildPct}%
        </span>
      </div>

      {/* Travelling Orange Energy Spark into Canvas */}
      {f >= 6 && f <= 22 && (
        <div
          style={{
            position: 'absolute',
            left: 633,
            top: interpolate(sparkTravel, [0, 1], [62, 106]),
            width: 14,
            height: 14,
            borderRadius: 99,
            background: ACCENT,
            boxShadow: '0 0 16px rgba(216,118,85,0.85)',
            opacity: 1 - ease(f, 18, 22, 'out'),
            zIndex: 19,
          }}
        />
      )}

      {/* Main Blueprint-to-Live Paper Canvas */}
      <div
        style={{
          position: 'absolute',
          left: 225,
          top: 84 + recoilHero + recoilStrip,
          width: 830,
          height: 410,
          transform: `scale(${0.93 + frameEnter * 0.07})`,
          opacity: frameEnter,
          background: WHITE,
          borderRadius: 28,
          border: `2px ${finishSweep > 0.5 ? 'solid' : 'dashed'} ${
            finishSweep > 0.5 ? ACCENT : 'rgba(216,118,85,0.55)'
          }`,
          boxShadow: SHADOW,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Subtle Paper Blueprint Grid Background (fades out once built) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: (1 - finishSweep) * 0.45,
            backgroundImage:
              'linear-gradient(to right, rgba(216,118,85,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,118,85,0.14) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            pointerEvents: 'none',
          }}
        />

        {/* Diagonal Sweep Sheen */}
        {f >= 66 && f <= 88 && (
          <div
            style={{
              position: 'absolute',
              top: -60,
              left: interpolate(finishSweep, [0, 1], [-220, 960]),
              width: 140,
              height: 560,
              background: 'linear-gradient(90deg, transparent, rgba(216,118,85,0.22), transparent)',
              transform: 'rotate(18deg)',
              pointerEvents: 'none',
              zIndex: 18,
            }}
          />
        )}

        {/* Block 1: Navbar Snaps Down */}
        <div
          style={{
            height: 60,
            background: PAPER,
            borderBottom: '1.5px solid rgba(26,24,22,0.08)',
            padding: '0 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `translateY(${(1 - navSnap) * -48}px)`,
            opacity: ease(f, 16, 22, 'out'),
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FaIcon icon="globe" size={20} color={ACCENT} />
            <span style={{ fontSize: 21, fontWeight: 800, color: INK }}>Landing</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Line width={56} height={8} opacity={0.28} />
            <Line width={56} height={8} opacity={0.28} />
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 10,
                background: ACCENT,
                color: WHITE,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              Bắt đầu
            </div>
          </div>
        </div>

        {/* Canvas Body */}
        <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 2 }}>
          {/* Block 2: Hero Section Snaps In */}
          <div
            style={{
              height: 172,
              borderRadius: 20,
              background: ACCENT_SOFT,
              border: `1.8px ${finishSweep > 0.5 ? 'solid' : 'dashed'} rgba(216,118,85,0.45)`,
              padding: '0 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `translateX(${(1 - heroSnap) * -70}px) scale(${0.9 + heroSnap * 0.1})`,
              opacity: ease(f, 30, 36, 'out'),
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <FaIcon icon="rocket" size={22} color={ACCENT} />
                <Line width={220} height={15} opacity={0.78} color={ACCENT} />
              </div>
              <Line width={300} height={10} opacity={0.30} />
              <div
                style={{
                  marginTop: 4,
                  alignSelf: 'flex-start',
                  padding: '9px 22px',
                  borderRadius: 12,
                  background: ACCENT,
                  color: WHITE,
                  fontSize: 17,
                  fontWeight: 800,
                  boxShadow: '0 6px 14px rgba(216,118,85,0.28)',
                }}
              >
                CTA
              </div>
            </div>

            <div
              style={{
                width: 124,
                height: 124,
                borderRadius: 22,
                background: WHITE,
                border: '1.5px solid rgba(216,118,85,0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="bolt" size={48} color={ACCENT} />
            </div>
          </div>

          {/* Block 3: Mini App Feature Strip Snaps Up */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              gap: 18,
              transform: `translateY(${(1 - stripSnap) * 44}px) scale(${0.92 + stripSnap * 0.08})`,
              opacity: ease(f, 46, 52, 'out'),
            }}
          >
            {[
              { icon: 'bolt', label: 'App nhỏ', w: 120 },
              { icon: 'sliders', label: 'Tùy biến', w: 105 },
              { icon: 'circle-check', label: 'Chạy ngay', w: 110 },
            ].map((tile) => (
              <div
                key={tile.label}
                style={{
                  flex: 1,
                  background: PAPER,
                  borderRadius: 18,
                  padding: '0 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: WHITE,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <FaIcon icon={tile.icon} size={20} color={ACCENT} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: INK }}>{tile.label}</span>
                  <Line width={tile.w} height={8} opacity={0.26} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stamp Badge: "Khả thi ✓" slams onto top-right corner */}
      {f >= 74 && (
        <div
          style={{
            position: 'absolute',
            left: 880,
            top: 48,
            width: 240,
            height: 76,
            transform: `scale(${0.65 + stampPop * 0.35}) rotate(-4deg)`,
            opacity: ease(f, 76, 82, 'out'),
            background: ACCENT,
            border: `4px solid ${WHITE}`,
            borderRadius: 999,
            boxShadow: '0 14px 30px rgba(216, 118, 85, 0.42)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            zIndex: 25,
          }}
        >
          <FaIcon icon="circle-check" size={28} color={WHITE} />
          <span style={{ fontSize: 28, fontWeight: 900, color: WHITE, letterSpacing: '-0.5px' }}>
            Khả thi
          </span>

          {stampRing < 1 && (
            <div
              style={{
                position: 'absolute',
                width: 140 + stampRing * 140,
                height: 60 + stampRing * 90,
                borderRadius: 999,
                border: `3px solid ${ACCENT}`,
                opacity: 1 - stampRing,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * Phase 2B (11.22s - 16.50s | 159f):
 * "Còn với những hệ thống lớn như CRM, việc làm lại từ đầu rất khó, kể cả bạn có team dev xịn."
 * Kinetic Enterprise CRM Architecture -> Cracks & Shatters under load (system collapse):
 * - Rotating concentric blueprint rings + spinning gears inside CRM Core
 * - 2-wave module eruption + cross-module wires + racing orange packets
 * - "Team Dev" card stalls at 38% -> jagged cracks spread across CRM Core ->
 *   wires snap and the entire CRM hub + 6 modules + Team Dev card fracture & collapse with gravity.
 */
const Phase2CrmComplex: React.FC = () => {
  const f = useCurrentFrame();

  const hubEnter = ease(f, 0, 12, 'back');
  const ringRotA = f * 0.45;
  const ringRotB = -f * 0.65;
  const gearSpin = f >= 96 ? 96 * 3.2 : f * 3.2;

  const lineWave1 = interpolate(f, [10, 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO_OUT });
  const lineWave2 = interpolate(f, [36, 66], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO_OUT });
  const crossWire = interpolate(f, [56, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO_OUT });

  // Tension buildup -> cracks -> shatter & collapse
  const devEnter = ease(f, 68, 80, 'back');
  const devPct = Math.round(interpolate(f, [72, 92], [6, 38], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO_OUT }));
  const crackDraw = interpolate(f, [86, 97], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO_OUT });
  const isPreCrack = f >= 86 && f < 98;
  const isShattered = f >= 97;

  // High-frequency tension tremor right before shattering
  const shakeX = isPreCrack ? Math.sin(f * 2.4) * 7 : 0;
  const shakeY = isPreCrack ? Math.cos(f * 2.9) * 4 : 0;

  // Shatter timeline t in [0, 1] over f97..f159
  const collapseT = Math.max(0, Math.min(1, (f - 97) / 56));
  const wireSnapFade = isShattered ? 1 - ease(f, 97, 107, 'out') : 1;
  const shockRing = ease(f, 96, 124, 'out');

  const modules = [
    { label: 'Leads', icon: 'users', x: 96, y: 58, delay: 14, wave: 1, fallRot: -18, fallDx: -45, fallDelay: 0 },
    { label: 'Pipeline', icon: 'network-wired', x: 64, y: 224, delay: 40, wave: 2, fallRot: 14, fallDx: -60, fallDelay: 3 },
    { label: 'Billing', icon: 'file-invoice-dollar', x: 112, y: 392, delay: 48, wave: 2, fallRot: -22, fallDx: -30, fallDelay: 5 },
    { label: 'Email', icon: 'envelope', x: 974, y: 58, delay: 22, wave: 1, fallRot: 19, fallDx: 45, fallDelay: 1 },
    { label: 'CSKH', icon: 'comment-dots', x: 1006, y: 224, delay: 30, wave: 1, fallRot: -15, fallDx: 60, fallDelay: 4 },
    { label: 'Report', icon: 'chart', x: 958, y: 392, delay: 56, wave: 2, fallRot: 21, fallDx: 30, fallDelay: 6 },
  ];

  const hubCenter = { x: 640, y: 248 };

  const quadPt = (p0: { x: number; y: number }, p1: { x: number; y: number }, p2: { x: number; y: number }, t: number) => ({
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y,
  });

  // Reusable CRM Hub Card visual (rendered intact before f97, or inside 3 polygon shards after f97)
  const renderHubCard = () => (
    <div
      style={{
        width: 330,
        height: 240,
        background: WHITE,
        borderRadius: 34,
        border: `3px solid ${isPreCrack || isShattered ? ACCENT : INK}`,
        boxShadow: '0 20px 44px rgba(26,24,22,0.22)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 16,
            background: PAPER,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img src={staticFile('icon/hubspot.png')} style={{ width: 38, height: 38, objectFit: 'contain' }} />
        </div>
        <div style={{ transform: `rotate(${gearSpin}deg)`, display: 'flex' }}>
          <FaIcon icon="gear" size={28} color={ACCENT} />
        </div>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 16,
            background: PAPER,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img src={staticFile('icon/salesforce.png')} style={{ width: 42, height: 42, objectFit: 'contain' }} />
        </div>
      </div>

      <span style={{ fontSize: 48, fontWeight: 900, color: INK, letterSpacing: '-1.2px', lineHeight: 1 }}>
        CRM
      </span>

      {/* Jagged Fracture Crack Lines across the Hub */}
      {f >= 86 && (
        <svg width={330} height={240} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <path
            d="M 162 0 L 146 58 L 178 104 L 154 148 L 188 240"
            fill="none"
            stroke={ACCENT}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={320}
            strokeDashoffset={320 * (1 - crackDraw)}
          />
          <path
            d="M 0 128 L 88 112 L 154 148 L 245 124 L 330 142"
            fill="none"
            stroke={INK}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={380}
            strokeDashoffset={380 * (1 - crackDraw)}
          />
        </svg>
      )}
    </div>
  );

  // 3 fractured shards of the CRM Hub once shattered
  const shards = [
    {
      clip: 'polygon(0% 0%, 52% 0%, 46% 48%, 0% 54%)',
      dx: -95,
      dy: 260,
      rot: -24,
    },
    {
      clip: 'polygon(52% 0%, 100% 0%, 100% 58%, 46% 48%)',
      dx: 105,
      dy: 290,
      rot: 26,
    },
    {
      clip: 'polygon(0% 54%, 46% 48%, 100% 58%, 100% 100%, 0% 100%)',
      dx: -12,
      dy: 360,
      rot: 11,
    },
  ];

  // Shatter debris sparks
  const sparks = [
    { angle: -2.4, dist: 190 },
    { angle: -1.1, dist: 210 },
    { angle: -0.4, dist: 230 },
    { angle: 0.5, dist: 200 },
    { angle: 1.9, dist: 185 },
    { angle: 2.7, dist: 220 },
  ];

  return (
    <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
      {/* Concentric Blueprint Rings (fade and fracture out on collapse) */}
      <div
        style={{
          position: 'absolute',
          left: hubCenter.x - 195,
          top: hubCenter.y - 195,
          width: 390,
          height: 390,
          borderRadius: 999,
          border: '2px dashed rgba(216,118,85,0.28)',
          transform: `rotate(${ringRotA}deg) scale(${(0.75 + hubEnter * 0.25) * (1 + collapseT * 0.25)})`,
          opacity: ease(f, 4, 16, 'out') * wireSnapFade,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: hubCenter.x - 255,
          top: hubCenter.y - 255,
          width: 510,
          height: 510,
          borderRadius: 999,
          border: '1.5px dashed rgba(26,24,22,0.16)',
          transform: `rotate(${ringRotB}deg) scale(${(0.8 + hubEnter * 0.2) * (1 + collapseT * 0.3)})`,
          opacity: ease(f, 8, 22, 'out') * wireSnapFade,
          pointerEvents: 'none',
        }}
      />

      {/* Collapse Shockwave Ring + Debris Sparks */}
      {isShattered && shockRing < 1 && (
        <div
          style={{
            position: 'absolute',
            left: hubCenter.x - (130 + shockRing * 260),
            top: hubCenter.y - (130 + shockRing * 260),
            width: (130 + shockRing * 260) * 2,
            height: (130 + shockRing * 260) * 2,
            borderRadius: 999,
            border: `4px solid ${ACCENT}`,
            opacity: (1 - shockRing) * 0.85,
            pointerEvents: 'none',
          }}
        />
      )}
      {isShattered &&
        sparks.map((s, idx) => {
          const sp = ease(f, 97, 126, 'out');
          const sx = hubCenter.x + Math.cos(s.angle) * s.dist * sp;
          const sy = hubCenter.y + Math.sin(s.angle) * s.dist * sp + sp * sp * 110;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: sx - 7,
                top: sy - 7,
                width: 14,
                height: 14,
                borderRadius: 4,
                background: idx % 2 === 0 ? ACCENT : INK,
                transform: `rotate(${sp * 160}deg) scale(${1 - sp * 0.5})`,
                opacity: 1 - sp,
                pointerEvents: 'none',
                zIndex: 22,
              }}
            />
          );
        })}

      {/* SVG Conduits + Cross-Links (snap & retract when shattered) */}
      <svg
        width={1280}
        height={595}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: wireSnapFade }}
      >
        {[
          [modules[0], modules[1]],
          [modules[1], modules[2]],
          [modules[3], modules[4]],
          [modules[4], modules[5]],
        ].map(([a, b], i) => {
          const ax = a.x + 105;
          const ay = a.y + 42;
          const bx = b.x + 105;
          const by = b.y + 42;
          const len = 240;
          return (
            <line
              key={`cross-${i}`}
              x1={ax}
              y1={ay}
              x2={bx}
              y2={by}
              stroke="rgba(216,118,85,0.40)"
              strokeWidth={2.5}
              strokeDasharray="8 8"
              strokeDashoffset={len * (1 - crossWire)}
            />
          );
        })}

        {modules.map((m, idx) => {
          const isLeft = m.x < 640;
          const targetX = isLeft ? m.x + 210 : m.x;
          const targetY = m.y + 42;
          const ctrlX = (hubCenter.x + targetX) / 2;
          const ctrlY = (hubCenter.y + targetY) / 2 + (idx % 2 === 0 ? -18 : 18);
          const d = `M ${hubCenter.x} ${hubCenter.y} Q ${ctrlX} ${ctrlY}, ${targetX} ${targetY}`;
          const len = 460;
          const wave = m.wave === 1 ? lineWave1 : lineWave2;
          const dashOffset = len * (1 - wave);
          const packetT = (f * 0.025 + idx * 0.22) % 1;
          const pt = quadPt(hubCenter, { x: ctrlX, y: ctrlY }, { x: targetX, y: targetY }, packetT);

          return (
            <g key={m.label}>
              <path
                d={d}
                fill="none"
                stroke={isPreCrack ? ACCENT : 'rgba(216,118,85,0.65)'}
                strokeWidth={isPreCrack ? 4 : 3.2}
                strokeDasharray={len}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
              {wave > 0.85 && !isShattered && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={6.5}
                  fill={isPreCrack ? ACCENT_DARK : ACCENT}
                  stroke={WHITE}
                  strokeWidth={2}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* 6 Surrounding CRM Modules — detach and tumble down with gravity on shatter */}
      {modules.map((m, idx) => {
        const p = ease(f, m.delay, m.delay + 12, 'back');
        const bob = isShattered ? 0 : Math.sin(f * 0.08 + idx) * 2.5;
        const tFall = Math.max(0, Math.min(1, (f - (98 + m.fallDelay)) / 48));
        const gravY = tFall * tFall * 360;
        const fallX = tFall * m.fallDx;
        const fallRot = tFall * m.fallRot;
        const fallOpacity = tFall > 0.55 ? interpolate(tFall, [0.55, 1], [1, 0]) : 1;

        return (
          <div
            key={m.label}
            style={{
              position: 'absolute',
              left: m.x,
              top: m.y,
              width: 210,
              height: 84,
              transform: `translate(${fallX}px, ${bob + gravY}px) rotate(${fallRot}deg) scale(${0.74 + p * 0.26})`,
              opacity: ease(f, m.delay, m.delay + 7, 'out') * fallOpacity,
              background: WHITE,
              borderRadius: 22,
              border: `2px solid ${isPreCrack || isShattered ? ACCENT : 'rgba(216,118,85,0.35)'}`,
              boxShadow: '0 10px 24px rgba(26,24,22,0.12)',
              padding: '0 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                background: ACCENT_SOFT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FaIcon icon={m.icon} size={22} color={ACCENT} />
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: INK }}>{m.label}</span>
          </div>
        );
      })}

      {/* Center Hub: Intact before f97, Fractured 3 Shards collapsing after f97 */}
      {!isShattered ? (
        <div
          style={{
            position: 'absolute',
            left: hubCenter.x - 165,
            top: hubCenter.y - 120,
            transform: `scale(${0.8 + hubEnter * 0.2})`,
            opacity: ease(f, 0, 8, 'out'),
            zIndex: 10,
          }}
        >
          {renderHubCard()}
        </div>
      ) : (
        shards.map((shard, idx) => {
          const grav = collapseT * collapseT;
          const fade = collapseT > 0.65 ? interpolate(collapseT, [0.65, 1], [1, 0]) : 1;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: hubCenter.x - 165,
                top: hubCenter.y - 120,
                clipPath: shard.clip,
                transform: `translate(${shard.dx * collapseT}px, ${shard.dy * grav}px) rotate(${shard.rot * collapseT}deg)`,
                opacity: fade,
                zIndex: 11 + idx,
              }}
            >
              {renderHubCard()}
            </div>
          );
        })
      )}

      {/* Bottom: "Team Dev" Card stalling at 38% then tilting & falling */}
      {f >= 68 && (
        <div
          style={{
            position: 'absolute',
            left: 410,
            top: 405,
            width: 460,
            height: 86,
            transform: `translateY(${(1 - devEnter) * 20 + collapseT * collapseT * 260}px) rotate(${
              collapseT * -10
            }deg) scale(${0.9 + devEnter * 0.1})`,
            opacity: ease(f, 70, 78, 'out') * (collapseT > 0.6 ? interpolate(collapseT, [0.6, 1], [1, 0]) : 1),
            background: WHITE,
            borderRadius: 22,
            border: `2px solid ${isPreCrack || isShattered ? ACCENT : 'rgba(26,24,22,0.14)'}`,
            boxShadow: SHADOW,
            padding: '0 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 15,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: ACCENT_SOFT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FaIcon icon="user-tie" size={22} color={ACCENT} />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: INK }}>Team Dev</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: ACCENT }}>{devPct}%</span>
            </div>
            <div style={{ height: 10, borderRadius: 99, background: PAPER, overflow: 'hidden' }}>
              <div style={{ width: `${devPct}%`, height: '100%', background: ACCENT, borderRadius: 99 }} />
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * Phase 2C (16.50s - 20.94s | 133f):
 * "Mà dùng phần mềm có sẵn thì phí thuê bao mỗi tháng cũng có thể khiến bạn stress."
 */
const Phase2SaasStress: React.FC = () => {
  const f = useCurrentFrame();

  const bills = [
    { month: 'Tháng 1', cost: '$99', start: 6, top: 270 },
    { month: 'Tháng 2', cost: '$299', start: 26, top: 185 },
    { month: 'Tháng 3', cost: '$599', start: 46, top: 100 },
  ];

  const totalAmount = Math.round(
    interpolate(f, [8, 76], [99, 599], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const meterPct = interpolate(f, [8, 76], [22, 96], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const meterEnter = ease(f, 10, 24, 'back');

  return (
    <AbsoluteFill>
      {bills.map((b, idx) => {
        const p = ease(f, b.start, b.start + 14, 'back');
        const op = ease(f, b.start, b.start + 8, 'out');
        const nextHit = idx < bills.length - 1 ? ease(f, bills[idx + 1].start, bills[idx + 1].start + 10, 'out') : 0;
        const recoilY = Math.sin(nextHit * Math.PI) * 8;

        return (
          <div
            key={b.month}
            style={{
              position: 'absolute',
              left: 110 + idx * 18,
              top: b.top + recoilY,
              width: 510,
              height: 124,
              transform: `translateY(${(1 - p) * -40}px) scale(${0.92 + p * 0.08})`,
              opacity: op,
              background: WHITE,
              borderRadius: 22,
              border: `2px solid ${idx === 2 ? ACCENT : 'rgba(26,24,22,0.12)'}`,
              boxShadow: SHADOW,
              padding: '0 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: idx + 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: PAPER,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Img src={staticFile('icon/stripe.png')} style={{ width: 38, height: 38, objectFit: 'contain' }} />
              </div>
              <span style={{ fontSize: 26, fontWeight: 700, color: INK }}>{b.month}</span>
            </div>

            <div
              style={{
                background: ACCENT_SOFT,
                borderRadius: 14,
                padding: '10px 20px',
                fontSize: 30,
                fontWeight: 900,
                color: ACCENT,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              -{b.cost}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: 710,
          top: 98,
          width: 460,
          height: 310,
          transform: `translateY(${(1 - meterEnter) * 24}px) scale(${0.9 + meterEnter * 0.1})`,
          opacity: ease(f, 10, 18, 'out'),
          background: WHITE,
          borderRadius: 28,
          border: `2px solid ${ACCENT}`,
          boxShadow: SHADOW,
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FaIcon icon="receipt" size={22} color={ACCENT} />
            <span style={{ fontSize: 24, fontWeight: 700, color: INK }}>Phí thuê bao</span>
          </div>
          <span
            style={{
              background: ACCENT_SOFT,
              color: ACCENT,
              fontSize: 18,
              fontWeight: 800,
              padding: '6px 14px',
              borderRadius: 999,
            }}
          >
            /tháng
          </span>
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            color: ACCENT,
            letterSpacing: '-2px',
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          ${totalAmount}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              height: 18,
              borderRadius: 99,
              background: PAPER,
              overflow: 'hidden',
              border: '1px solid rgba(26,24,22,0.08)',
            }}
          >
            <div
              style={{
                width: `${meterPct}%`,
                height: '100%',
                borderRadius: 99,
                background: ACCENT,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Phase 2D (20.94s - 25.30s | 131f):
 * "Nhiều công cụ bạn thấy trên mạng có lựa chọn open source và đó là thứ mình hướng đến."
 * Reuses shared GithubFolderTree (motion-github-repo-folder) for Odoo open-source repo in unified Orange palette.
 */
const Phase2GithubFolders: React.FC = () => {
  const f = useCurrentFrame();
  const badgeEnter = ease(f, 0, 12, 'back');

  const odooItems = [
    { name: 'addons/crm', type: 'folder' as const, timeAgo: '2 days ago' },
    { name: 'addons/sale', type: 'folder' as const, timeAgo: '3 days ago' },
    { name: 'odoo', type: 'folder' as const, timeAgo: 'last week' },
    { name: 'setup', type: 'folder' as const, timeAgo: 'last month' },
    { name: 'odoo-bin', type: 'file' as const, timeAgo: 'last month' },
    { name: 'README.md', type: 'file' as const, timeAgo: 'last month' },
  ];

  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      {/* Top Odoo + GitHub Open Source Pill */}
      <div
        style={{
          marginTop: 12,
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          background: WHITE,
          border: `2px solid ${ACCENT}`,
          borderRadius: 999,
          padding: '10px 26px',
          boxShadow: '0 10px 24px rgba(26,24,22,0.14)',
          transform: `translateY(${(1 - badgeEnter) * -16}px) scale(${0.9 + badgeEnter * 0.1})`,
          opacity: ease(f, 0, 7, 'out'),
        }}
      >
        <Img src={staticFile('icon/GitHub.png')} style={{ width: 28, height: 28, objectFit: 'contain' }} />
        <span style={{ fontSize: 22, fontWeight: 800, color: INK }}>odoo / odoo</span>
        <span
          style={{
            background: ACCENT_SOFT,
            color: ACCENT,
            fontSize: 16,
            fontWeight: 800,
            padding: '4px 12px',
            borderRadius: 999,
          }}
        >
          Open Source
        </span>
      </div>

      {/* Shared GithubFolderTree (motion-github-repo-folder style) */}
      <GithubFolderTree
        authorName="odoo"
        authorSub="and contributors"
        avatarInitial="O"
        avatarColor={ACCENT}
        accentBarColor={ACCENT}
        folderIconColor={ACCENT}
        timeAgo="last week"
        items={odooItems}
        width={880}
        scale={1.04}
        delay={4}
        stagger={4}
      />
    </AbsoluteFill>
  );
};

export const Phase2Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  if (kind === 'body-small-app') return <Phase2SmallApp />;
  if (kind === 'body-crm-complex') return <Phase2CrmComplex />;
  if (kind === 'body-saas-stress') return <Phase2SaasStress />;
  return <Phase2GithubFolders />;
};
