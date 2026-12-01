import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { getGsapEase } from '@/motion/gsap';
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
const POWER3_IO = getGsapEase('power3.inOut');

/**
 * Hook 1A: "Mình thấy dạo gần đây trend vibe coding rất hay."
 * Dynamic Paper Prompt-to-Tool Fan-Out + Rising Trend Sparkline:
 * 1) f0..24: Tactile Prompt Capsule types "Vibe Coding" -> Send button clicks with recoil.
 * 2) f22..52: Glowing orange Bezier trails shoot down as 3 large tool cards (Claude Code, Cursor, Lovable)
 *    fan out in a dynamic arc (-6deg, 0deg, +6deg) + rising "Trend" arrow draws up on the side.
 */
const HookVibeCard: React.FC = () => {
  const f = useCurrentFrame();

  const barEnter = ease(f, 0, 10, 'back');
  const titleText = 'Vibe Coding';
  const typedLen = Math.round(
    interpolate(f, [4, 22], [0, titleText.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  // Send button click pulse at f22..30
  const sendPress = ease(f, 22, 26, 'out') * (1 - ease(f, 26, 32, 'out'));
  const barRecoil = Math.sin(ease(f, 22, 32, 'out') * Math.PI) * 5;

  // Conduit shoot & trend line draw
  const trailDraw = interpolate(f, [24, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });
  const trendDraw = interpolate(f, [18, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });

  const tools = [
    { src: 'icon/claude-code.png', x: 255, y: 245, rot: -7, delay: 26 },
    { src: 'icon/cursor.png', x: 552, y: 222, rot: 0, delay: 32 },
    { src: 'icon/lovable.png', x: 849, y: 245, rot: 7, delay: 38 },
  ];

  const promptOrigin = { x: 640, y: 146 };

  return (
    <AbsoluteFill>
      {/* Rising Trend Sparkline Card (Top-Right flanking Prompt) */}
      {f >= 14 && (
        <div
          style={{
            position: 'absolute',
            left: 960,
            top: 48,
            width: 210,
            height: 98,
            background: WHITE,
            border: `2px solid ${ACCENT}`,
            borderRadius: 24,
            boxShadow: SHADOW,
            padding: '12px 18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `scale(${0.75 + ease(f, 14, 26, 'back') * 0.25}) rotate(3deg)`,
            opacity: ease(f, 14, 22, 'out'),
            zIndex: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 17, fontWeight: 900, color: ACCENT, letterSpacing: '0.4px' }}>TREND</span>
            <FaIcon icon="bolt" size={16} color={ACCENT} />
          </div>
          <svg width={170} height={42} viewBox="0 0 170 42" style={{ overflow: 'visible' }}>
            <path
              d="M 6 36 L 52 26 L 88 30 L 156 6"
              fill="none"
              stroke={ACCENT}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={210}
              strokeDashoffset={210 * (1 - trendDraw)}
            />
            {trendDraw > 0.85 && (
              <circle cx={156} cy={6} r={6} fill={ACCENT} stroke={WHITE} strokeWidth={2.5} />
            )}
          </svg>
        </div>
      )}

      {/* Curved Orange Energy Trails shooting from Prompt Capsule to the 3 Tool Cards */}
      <svg width={1280} height={595} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {tools.map((t, idx) => {
          const tx = t.x + 88;
          const ty = t.y + 12;
          const cx = (promptOrigin.x + tx) / 2;
          const cy = promptOrigin.y + 42;
          const d = `M ${promptOrigin.x} ${promptOrigin.y} Q ${cx} ${cy}, ${tx} ${ty}`;
          const len = 340;
          const packetT = Math.min(1, Math.max(0, (f - (24 + idx * 3)) / 18));
          const px = (1 - packetT) * (1 - packetT) * promptOrigin.x + 2 * (1 - packetT) * packetT * cx + packetT * packetT * tx;
          const py = (1 - packetT) * (1 - packetT) * promptOrigin.y + 2 * (1 - packetT) * packetT * cy + packetT * packetT * ty;

          return (
            <g key={t.src}>
              <path
                d={d}
                fill="none"
                stroke="rgba(216,118,85,0.45)"
                strokeWidth={3.5}
                strokeDasharray={len}
                strokeDashoffset={len * (1 - trailDraw)}
                strokeLinecap="round"
              />
              {f >= 24 + idx * 3 && packetT < 1 && (
                <circle cx={px} cy={py} r={7} fill={ACCENT} stroke={WHITE} strokeWidth={2.5} />
              )}
            </g>
          );
        })}
      </svg>

      {/* Top Centered Paper Prompt Capsule */}
      <div
        style={{
          position: 'absolute',
          left: 330,
          top: 46 + barRecoil,
          width: 590,
          height: 102,
          transform: `translateY(${(1 - barEnter) * -22}px) scale(${0.90 + barEnter * 0.10})`,
          opacity: ease(f, 0, 7, 'out'),
          background: WHITE,
          border: `2.2px solid ${f >= 24 ? ACCENT : 'rgba(26,24,22,0.12)'}`,
          borderRadius: 999,
          boxShadow: '0 16px 38px rgba(26, 24, 22, 0.18)',
          padding: '0 18px 0 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 15,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <FaIcon icon="sparkles" size={30} color={ACCENT} />
          <span
            style={{
              fontSize: 42,
              fontWeight: 800,
              color: INK,
              letterSpacing: '-0.8px',
            }}
          >
            {titleText.slice(0, typedLen)}
            {f < 25 && <span style={{ color: ACCENT }}>|</span>}
          </span>
        </div>

        {/* Send Button */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 999,
            background: ACCENT,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${1 - sendPress * 0.16})`,
            boxShadow: '0 8px 18px rgba(216,118,85,0.35)',
          }}
        >
          <FaIcon icon="arrow-up" size={26} color={WHITE} />
        </div>
      </div>

      {/* 3 Fanned-Out Large Tool Cards */}
      {tools.map((item, idx) => {
        const p = ease(f, item.delay, item.delay + 14, 'back');
        const bob = Math.sin(f * 0.09 + idx * 1.4) * 5;
        return (
          <div
            key={item.src}
            style={{
              position: 'absolute',
              left: item.x,
              top: item.y,
              width: 176,
              height: 176,
              borderRadius: 40,
              background: WHITE,
              border: '2px solid rgba(26,24,22,0.10)',
              boxShadow: '0 16px 36px rgba(26,24,22,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateY(${(1 - p) * -44 + bob}px) rotate(${item.rot * p}deg) scale(${0.65 + p * 0.35})`,
              opacity: ease(f, item.delay, item.delay + 7, 'out'),
              zIndex: idx === 1 ? 10 : 8,
            }}
          >
            <div
              style={{
                width: 144,
                height: 144,
                borderRadius: 30,
                background: PAPER,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Img
                src={staticFile(item.src)}
                style={{ width: 96, height: 96, objectFit: 'contain', borderRadius: 20 }}
              />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Hook 1B: "Mọi người đang dành cả tháng để tự code những thứ chỉ mất 5 phút để mua."
 * Unified Orange (#D87655) & Paper palette:
 * 1) f0..58: Paper Web App builds module-by-module centered (1 -> 30 NGÀY).
 * 2) f56..78: Landing Checkout Card ("Trang đích") fades in while the built Web App smoothly
 *    shrinks and packs directly INTO the left Product Image slot of "Trang đích".
 * 3) f78..129: "5 PHÚT" badge + "Mua ngay" activate -> cursor glides smoothly & clicks "Mua ngay".
 */
const HookBuildAppCompare: React.FC = () => {
  const f = useCurrentFrame();

  const winEnter = ease(f, 0, 10, 'out');
  const days = Math.min(
    30,
    Math.max(1, Math.round(interpolate(f, [6, 54], [1, 30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })))
  );
  const buildPct = Math.round(
    interpolate(f, [6, 54], [8, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const gearRot = f * 4.5;

  const m1 = ease(f, 8, 18, 'back');
  const m2 = ease(f, 18, 28, 'back');
  const m3 = ease(f, 28, 38, 'back');
  const m4 = ease(f, 38, 48, 'back');

  const packFly = interpolate(f, [56, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: POWER3_IO,
  });

  const appCenterX = interpolate(packFly, [0, 1], [640, 396]);
  const appCenterY = interpolate(packFly, [0, 1], [265, 308]) - Math.sin(packFly * Math.PI) * 26;
  const appScale = interpolate(packFly, [0, 1], [1, 0.295]);
  const appTilt = Math.sin(packFly * Math.PI) * -4;

  const landingOpacity = interpolate(f, [56, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });
  const landingScale = interpolate(f, [56, 70], [0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });

  const slotLand = interpolate(f, [75, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const slotBounce = 1 + Math.sin(slotLand * Math.PI) * 0.055;
  const packActivate = ease(f, 75, 86, 'out');

  const cursorMove = interpolate(f, [84, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: POWER3_IO,
  });
  const clickDown =
    ease(f, 100, 105, 'out') * (1 - ease(f, 105, 111, 'out'));
  const rippleProgress = ease(f, 102, 120, 'out');
  const isClicked = f >= 103;

  const cursorX = interpolate(cursorMove, [0, 1], [730, 565]);
  const cursorY = interpolate(cursorMove, [0, 1], [410, 315]) - Math.sin(cursorMove * Math.PI) * 24;
  const cursorScale = 1 - clickDown * 0.2;
  const buttonScale = 1 - clickDown * 0.07;

  return (
    <AbsoluteFill>
      {/* Landing / Checkout Card ("Trang đích") */}
      {f >= 54 && (
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 62,
            width: 800,
            height: 430,
            opacity: landingOpacity,
            transform: `scale(${landingScale})`,
            transformOrigin: 'center center',
            background: WHITE,
            borderRadius: 28,
            border: `2px solid ${packActivate > 0.4 ? ACCENT : 'rgba(26,24,22,0.12)'}`,
            boxShadow: '0 18px 42px rgba(26, 24, 22, 0.18)',
            overflow: 'visible',
          }}
        >
          {/* Floating "5 PHÚT" Badge (Unified Orange / Dark Ink) */}
          <div
            style={{
              position: 'absolute',
              top: -24,
              right: 26,
              zIndex: 25,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              background: isClicked ? ACCENT : WHITE,
              border: `2px solid ${ACCENT}`,
              borderRadius: 999,
              padding: '8px 22px',
              boxShadow: '0 10px 24px rgba(26,24,22,0.16)',
              transform: `scale(${0.7 + packActivate * 0.3})`,
              opacity: packActivate,
            }}
          >
            <FaIcon icon={isClicked ? 'circle-check' : 'clock'} size={20} color={isClicked ? WHITE : ACCENT} />
            <span
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: isClicked ? WHITE : ACCENT,
                letterSpacing: '-0.5px',
              }}
            >
              5 PHÚT
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 26,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header Bar ("Trang đích") */}
            <div
              style={{
                height: 68,
                background: ACCENT,
                padding: '0 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 26, fontWeight: 700, color: WHITE }}>Trang đích</span>
              <div
                style={{
                  opacity: packActivate,
                  transform: `scale(${0.6 + packActivate * 0.4})`,
                  display: 'flex',
                }}
              >
                <FaIcon icon="circle-check" size={24} color={WHITE} />
              </div>
            </div>

            {/* Body */}
            <div
              style={{
                flex: 1,
                padding: '30px 34px',
                display: 'flex',
                alignItems: 'center',
                gap: 34,
              }}
            >
              {/* Product Image Slot */}
              <div
                style={{
                  position: 'relative',
                  width: 244,
                  height: 244,
                  borderRadius: 26,
                  background: packActivate > 0.35 ? ACCENT_SOFT : '#FFF7F4',
                  border: `2.5px ${packActivate > 0.35 ? 'solid' : 'dashed'} ${
                    packActivate > 0.35 ? ACCENT : 'rgba(216,118,85,0.45)'
                  }`,
                  transform: `scale(${slotBounce})`,
                  boxShadow: packActivate > 0.5 ? '0 10px 24px rgba(216,118,85,0.20)' : 'none',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: -10,
                    right: -10,
                    width: 48,
                    height: 48,
                    borderRadius: 15,
                    background: ACCENT,
                    border: `3px solid ${WHITE}`,
                    boxShadow: '0 6px 14px rgba(26,24,22,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: packActivate,
                    transform: `scale(${0.5 + packActivate * 0.5})`,
                    zIndex: 12,
                  }}
                >
                  <FaIcon icon="bag-shopping" size={21} color={WHITE} />
                </div>
              </div>

              {/* Right Info & "Mua ngay" CTA */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: 24,
                    borderRadius: 99,
                    background: ACCENT,
                    opacity: 0.25 + packActivate * 0.75,
                    transform: `scaleX(${0.65 + packActivate * 0.35})`,
                    transformOrigin: 'left center',
                  }}
                />
                <div
                  style={{
                    width: '74%',
                    height: 14,
                    borderRadius: 99,
                    background: 'rgba(26,24,22,0.22)',
                  }}
                />

                <div
                  style={{
                    position: 'relative',
                    marginTop: 10,
                    height: 76,
                    borderRadius: 20,
                    background: isClicked
                      ? ACCENT_DARK
                      : packActivate > 0.35
                        ? ACCENT
                        : 'rgba(216,118,85,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    transform: `scale(${buttonScale})`,
                    boxShadow: packActivate > 0.5 ? '0 10px 22px rgba(216,118,85,0.30)' : 'none',
                  }}
                >
                  <FaIcon icon={isClicked ? 'check' : 'cart-shopping'} size={26} color={WHITE} />
                  <span style={{ fontSize: 28, fontWeight: 800, color: WHITE }}>
                    {isClicked ? 'Đã mua' : 'Mua ngay'}
                  </span>

                  {f >= 101 && rippleProgress < 1 && (
                    <div
                      style={{
                        position: 'absolute',
                        width: 48 + rippleProgress * 110,
                        height: 48 + rippleProgress * 110,
                        borderRadius: 999,
                        border: `3.5px solid ${ACCENT}`,
                        opacity: 1 - rippleProgress,
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Animated Cursor Pointer */}
          {f >= 82 && (
            <div
              style={{
                position: 'absolute',
                left: cursorX,
                top: cursorY,
                transform: `scale(${cursorScale})`,
                transformOrigin: 'top left',
                opacity: ease(f, 82, 88, 'out'),
                filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.28))',
                pointerEvents: 'none',
                zIndex: 30,
              }}
            >
              <svg width="50" height="56" viewBox="0 0 24 28" fill="none">
                <path
                  d="M3 2L20 14.5L11.8 16.2L15.5 24.2L12.1 25.8L8.4 17.8L3 22.5V2Z"
                  fill={INK}
                  stroke={WHITE}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Web App Window */}
      <div
        style={{
          position: 'absolute',
          left: appCenterX - 370,
          top: appCenterY - 210,
          width: 740,
          height: 420,
          transform: `translateY(${(1 - winEnter) * 20}px) scale(${appScale * (0.94 + winEnter * 0.06)}) rotate(${appTilt}deg)`,
          transformOrigin: 'center center',
          opacity: winEnter,
          background: WHITE,
          borderRadius: 26,
          border: '1.8px solid rgba(26,24,22,0.12)',
          boxShadow: packFly > 0.8 ? '0 6px 16px rgba(26,24,22,0.12)' : SHADOW,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10,
        }}
      >
        <div
          style={{
            height: 62,
            padding: '0 24px',
            background: PAPER,
            borderBottom: '1.5px solid rgba(26,24,22,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, background: ACCENT }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: 'rgba(216,118,85,0.55)' }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: 'rgba(26,24,22,0.20)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 12 }}>
              <div style={{ transform: `rotate(${gearRot}deg)`, display: 'flex' }}>
                <FaIcon icon="gear" size={19} color={INK} />
              </div>
              <span style={{ fontSize: 21, fontWeight: 700, color: INK }}>Build App</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: ACCENT_SOFT,
              border: '1.5px solid rgba(216,118,85,0.35)',
              borderRadius: 12,
              padding: '6px 15px',
            }}
          >
            <FaIcon icon="calendar" size={17} color={ACCENT} />
            <span style={{ fontSize: 22, fontWeight: 800, color: ACCENT, fontVariantNumeric: 'tabular-nums' }}>
              {days} NGÀY
            </span>
          </div>
        </div>

        <div style={{ flex: 1, padding: 22, display: 'flex', gap: 18 }}>
          <div
            style={{
              width: 158,
              background: PAPER,
              borderRadius: 18,
              padding: 15,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              opacity: ease(f, 8, 14, 'out'),
              transform: `translateX(${(1 - m1) * -18}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FaIcon icon="sliders" size={17} color={ACCENT} />
              <Line width={80} height={9} opacity={0.45} />
            </div>
            <Line width={104} height={8} opacity={0.22} />
            <Line width={88} height={8} opacity={0.22} />
            <Line width={96} height={8} opacity={0.22} />
            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FaIcon icon="code" size={15} color={INK} />
              <Line width={68} height={8} opacity={0.35} />
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                height: 138,
                background: ACCENT_SOFT,
                border: '1.5px dashed rgba(216,118,85,0.45)',
                borderRadius: 18,
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 14,
                opacity: ease(f, 18, 24, 'out'),
                transform: `translateY(${(1 - m2) * -16}px) scale(${0.92 + m2 * 0.08})`,
              }}
            >
              {[42, 74, 56, 92, 68, 86].map((h, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    borderRadius: '8px 8px 4px 4px',
                    background: i === 3 ? ACCENT : 'rgba(216,118,85,0.45)',
                  }}
                />
              ))}
            </div>

            <div style={{ flex: 1, display: 'flex', gap: 16 }}>
              <div
                style={{
                  flex: 1,
                  background: PAPER,
                  borderRadius: 18,
                  padding: 15,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 10,
                  opacity: ease(f, 28, 34, 'out'),
                  transform: `translateY(${(1 - m3) * 16}px) scale(${0.92 + m3 * 0.08})`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FaIcon icon="server" size={17} color={INK} />
                  <Line width={96} height={9} opacity={0.4} />
                </div>
                <Line width={140} height={8} opacity={0.22} />
              </div>

              <div
                style={{
                  flex: 1,
                  background: PAPER,
                  borderRadius: 18,
                  padding: 15,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: ease(f, 38, 44, 'out'),
                  transform: `translateY(${(1 - m4) * 16}px) scale(${0.92 + m4 * 0.08})`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 17, fontWeight: 700, color: INK }}>Compile</span>
                  <span style={{ fontSize: 17, fontWeight: 800, color: ACCENT }}>{buildPct}%</span>
                </div>
                <div style={{ height: 10, borderRadius: 99, background: 'rgba(26,24,22,0.10)', overflow: 'hidden' }}>
                  <div style={{ width: `${buildPct}%`, height: '100%', background: ACCENT, borderRadius: 99 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const HookGraphic: React.FC<{ kind: string }> = ({ kind }) => {
  if (kind === 'hook-vibe') return <HookVibeCard />;
  return <HookBuildAppCompare />;
};
