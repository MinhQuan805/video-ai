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
  PAPER,
  SHADOW,
  WHITE,
} from './common';

const EXPO_OUT = getGsapEase('expo.out');
const POWER3_IO = getGsapEase('power3.inOut');

/**
 * Phase 3A (25.30s - 32.40s | 213f):
 * "Ví dụ, mình sẽ lấy một CRM open source, thử chạy quy trình bán hàng của mình trên đó,
 * rồi chỉ code thêm chỗ nào còn thiếu."
 * Odoo CRM badge + 4-stage Sales Pipeline where an empty dashed gap is filled by a "+ Code" puzzle block.
 */
const Phase3OdooFlow: React.FC = () => {
  const f = useCurrentFrame();

  const headerEnter = ease(f, 0, 12, 'back');
  const railDraw = interpolate(f, [14, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });

  // "+ Code" piece flies into the missing gap around f108..134
  const codeFly = interpolate(f, [108, 134], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: POWER3_IO,
  });
  const isLocked = f >= 133;
  const lockLand = interpolate(f, [132, 144], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const railRecoil = Math.sin(lockLand * Math.PI) * 6;
  const lockRing = ease(f, 133, 154, 'out');

  // Signal dot travels Lead -> Tư vấn, pauses at gap, then races across + Code -> Chốt đơn once locked!
  const signalX = !isLocked
    ? interpolate(f, [38, 95], [160, 445], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(f, [138, 185], [445, 1110], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const nodes = [
    { label: 'Lead', icon: 'users', x: 75, delay: 16 },
    { label: 'Tư vấn', icon: 'comment-dots', x: 355, delay: 28 },
    // Missing slot at x = 635
    { label: 'Chốt đơn', icon: 'circle-check', x: 920, delay: 40 },
  ];

  return (
    <AbsoluteFill>
      {/* Top Odoo CRM Badge */}
      <div
        style={{
          position: 'absolute',
          left: 465,
          top: 26,
          width: 350,
          height: 76,
          transform: `translateY(${(1 - headerEnter) * -18}px) scale(${0.9 + headerEnter * 0.1})`,
          opacity: ease(f, 0, 8, 'out'),
          background: WHITE,
          borderRadius: 999,
          border: `2px solid ${ACCENT}`,
          boxShadow: '0 10px 26px rgba(26,24,22,0.14)',
          padding: '0 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          zIndex: 15,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 14,
            background: PAPER,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img src={staticFile('icon/odoo.png')} style={{ width: 32, height: 32, objectFit: 'contain' }} />
        </div>
        <span style={{ fontSize: 26, fontWeight: 900, color: INK }}>Odoo CRM</span>
      </div>

      {/* Main Pipeline Stage Container */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 145 + railRecoil,
          width: 1200,
          height: 310,
          background: WHITE,
          borderRadius: 30,
          border: `2px solid ${isLocked ? ACCENT : 'rgba(26,24,22,0.10)'}`,
          boxShadow: SHADOW,
          overflow: 'visible',
        }}
      >
        {/* Pipeline Connecting Rail & Signal Dot */}
        <svg width={1200} height={310} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <line
            x1={150}
            y1={155}
            x2={1050}
            y2={155}
            stroke="rgba(26,24,22,0.14)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={900}
            strokeDashoffset={900 * (1 - railDraw)}
          />
          {isLocked && (
            <line
              x1={150}
              y1={155}
              x2={1050}
              y2={155}
              stroke={ACCENT}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={900}
              strokeDashoffset={900 * (1 - ease(f, 134, 175, 'out'))}
            />
          )}

          {/* Live Orange Signal Pulse */}
          {f >= 38 && (
            <circle
              cx={signalX - 40}
              cy={155}
              r={11}
              fill={ACCENT}
              stroke={WHITE}
              strokeWidth={3.5}
            />
          )}
        </svg>

        {/* 3 Core Odoo Sales Nodes */}
        {nodes.map((node, idx) => {
          const p = ease(f, node.delay, node.delay + 12, 'back');
          const reachedEnd = isLocked && idx === 2 && f >= 180;
          return (
            <div
              key={node.label}
              style={{
                position: 'absolute',
                left: node.x - 40,
                top: 72,
                width: 230,
                height: 166,
                transform: `scale(${0.82 + p * 0.18})`,
                opacity: ease(f, node.delay, node.delay + 7, 'out'),
                background: reachedEnd ? ACCENT : PAPER,
                borderRadius: 24,
                border: `2px solid ${reachedEnd ? ACCENT : 'rgba(26,24,22,0.09)'}`,
                boxShadow: '0 8px 20px rgba(26,24,22,0.10)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  background: WHITE,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={node.icon} size={28} color={ACCENT} />
              </div>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: reachedEnd ? WHITE : INK,
                }}
              >
                {node.label}
              </span>
            </div>
          );
        })}

        {/* Missing Dashed Gap Slot (x = 635 -> local left = 595) */}
        <div
          style={{
            position: 'absolute',
            left: 595,
            top: 72,
            width: 230,
            height: 166,
            borderRadius: 24,
            background: isLocked ? ACCENT_SOFT : '#FFF7F4',
            border: `2.5px ${isLocked ? 'solid' : 'dashed'} ${ACCENT}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            opacity: ease(f, 44, 56, 'out'),
          }}
        >
          {!isLocked && (
            <>
              <FaIcon icon="puzzle-piece" size={32} color="rgba(216,118,85,0.55)" />
              <span style={{ fontSize: 20, fontWeight: 700, color: ACCENT }}>Còn thiếu</span>
            </>
          )}

          {/* Snap Shockwave Ring when "+ Code" locks in */}
          {isLocked && lockRing < 1 && (
            <div
              style={{
                position: 'absolute',
                width: 210 + lockRing * 90,
                height: 150 + lockRing * 80,
                borderRadius: 28,
                border: `3.5px solid ${ACCENT}`,
                opacity: 1 - lockRing,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>
      </div>

      {/* Flying "+ Code" Puzzle Block landing into Missing Slot (target: left=635, top=217) */}
      {f >= 102 && (
        <div
          style={{
            position: 'absolute',
            left: interpolate(codeFly, [0, 1], [635, 635]),
            top: interpolate(codeFly, [0, 1], [10, 217 + railRecoil]),
            width: 230,
            height: 166,
            transform: `scale(${interpolate(codeFly, [0, 1], [1.12, 1])}) rotate(${Math.sin(codeFly * Math.PI) * -5}deg)`,
            opacity: ease(f, 102, 110, 'out'),
            background: ACCENT,
            borderRadius: 24,
            border: `3px solid ${WHITE}`,
            boxShadow: '0 14px 32px rgba(216,118,85,0.40)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 18,
              background: WHITE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaIcon icon="code" size={28} color={ACCENT} />
          </div>
          <span style={{ fontSize: 26, fontWeight: 900, color: WHITE }}>+ Code</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * Phase 3B (32.40s - 36.06s | 110f):
 * "Sau đó mình sẽ thử chạy nó trên VPS xem có đỡ tốn chi phí hơn không."
 * Left: Docker + DigitalOcean stream into VPS Server Card.
 * Right: 2-Bar Cost Comparison (SaaS high vs VPS low ↓) in unified Orange & Ink palette.
 */
const Phase3VpsCost: React.FC = () => {
  const f = useCurrentFrame();

  const leftEnter = ease(f, 0, 12, 'back');
  const rightEnter = ease(f, 16, 28, 'back');
  const saasBarH = interpolate(f, [26, 48], [0, 175], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });
  const vpsBarH = interpolate(f, [38, 60], [0, 44], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EXPO_OUT,
  });
  const badgePop = ease(f, 54, 68, 'back');
  const pulse = 0.65 + Math.sin(f * 0.2) * 0.35;

  return (
    <AbsoluteFill>
      {/* Left Card: Deploy on VPS */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 56,
          width: 500,
          height: 380,
          transform: `translateY(${(1 - leftEnter) * 24}px) scale(${0.92 + leftEnter * 0.08})`,
          opacity: ease(f, 0, 8, 'out'),
          background: WHITE,
          borderRadius: 28,
          border: `2px solid ${ACCENT}`,
          boxShadow: SHADOW,
          padding: 30,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <FaIcon icon="server" size={26} color={ACCENT} />
            <span style={{ fontSize: 32, fontWeight: 900, color: INK }}>VPS</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: ACCENT_SOFT,
              padding: '6px 16px',
              borderRadius: 999,
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: 99,
                background: ACCENT,
                opacity: pulse,
              }}
            />
            <span style={{ fontSize: 18, fontWeight: 800, color: ACCENT }}>Online</span>
          </div>
        </div>

        {/* Container + Cloud Icons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 26,
              background: PAPER,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(26,24,22,0.08)',
            }}
          >
            <Img src={staticFile('icon/docker.png')} style={{ width: 68, height: 68, objectFit: 'contain' }} />
          </div>
          <FaIcon icon="arrow-right" size={26} color={ACCENT} />
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 26,
              background: ACCENT_SOFT,
              border: '1.5px solid rgba(216,118,85,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(216,118,85,0.14)',
            }}
          >
            <Img src={staticFile('icon/digitalocean.png')} style={{ width: 68, height: 68, objectFit: 'contain' }} />
          </div>
        </div>

        <div
          style={{
            background: PAPER,
            borderRadius: 16,
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: INK }}>Odoo Self-Host</span>
          <FaIcon icon="circle-check" size={22} color={ACCENT} />
        </div>
      </div>

      {/* Right Card: Cost Comparison */}
      <div
        style={{
          position: 'absolute',
          left: 660,
          top: 56,
          width: 510,
          height: 380,
          transform: `translateY(${(1 - rightEnter) * 24}px) scale(${0.92 + rightEnter * 0.08})`,
          opacity: ease(f, 16, 24, 'out'),
          background: WHITE,
          borderRadius: 28,
          border: '2px solid rgba(26,24,22,0.10)',
          boxShadow: SHADOW,
          padding: 30,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 26, fontWeight: 800, color: INK }}>Chi phí</span>
          {f >= 52 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: ACCENT,
                color: WHITE,
                padding: '6px 16px',
                borderRadius: 999,
                transform: `scale(${0.7 + badgePop * 0.3})`,
                opacity: ease(f, 54, 60, 'out'),
              }}
            >
              <FaIcon icon="arrow-down" size={16} color={WHITE} />
              <span style={{ fontSize: 18, fontWeight: 900 }}>Tiết kiệm</span>
            </div>
          )}
        </div>

        {/* 2 Bars */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 68,
            paddingBottom: 8,
          }}
        >
          {/* SaaS Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: 'rgba(26,24,22,0.55)' }}>$599</span>
            <div
              style={{
                width: 96,
                height: saasBarH,
                borderRadius: '16px 16px 8px 8px',
                background: 'rgba(26,24,22,0.22)',
              }}
            />
            <span style={{ fontSize: 20, fontWeight: 700, color: INK }}>SaaS</span>
          </div>

          {/* VPS Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: ACCENT }}>$12</span>
            <div
              style={{
                width: 96,
                height: vpsBarH,
                borderRadius: '16px 16px 8px 8px',
                background: ACCENT,
                boxShadow: '0 8px 20px rgba(216,118,85,0.32)',
              }}
            />
            <span style={{ fontSize: 22, fontWeight: 900, color: ACCENT }}>VPS</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Phase 3C (36.06s - 40.70s | 139f):
 * "Nếu bạn muốn thử mấy công cụ open source mình dùng, mình có tổng hợp trên web rồi, link ở bio nha."
 * Clean Paper Web Directory Card + Tool Icons + Cursor clicks "Link ở Bio".
 */
const Phase3BioCta: React.FC = () => {
  const f = useCurrentFrame();

  const cardEnter = ease(f, 0, 12, 'back');
  const fullUrl = 'opensource.tools';
  const typedLen = Math.round(
    interpolate(f, [10, 40], [0, fullUrl.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  const tools = [
    { src: 'icon/odoo.png', label: 'Odoo', delay: 26 },
    { src: 'icon/n8n.png', label: 'n8n', delay: 34 },
    { src: 'icon/supabase.png', label: 'Supabase', delay: 42 },
    { src: 'icon/docker.png', label: 'Docker', delay: 50 },
  ];

  // Cursor glides & clicks "Link ở Bio" button
  const cursorMove = interpolate(f, [66, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: POWER3_IO,
  });
  const clickDown = ease(f, 86, 91, 'out') * (1 - ease(f, 91, 97, 'out'));
  const ripple = ease(f, 88, 108, 'out');
  const isClicked = f >= 89;

  const cursorX = interpolate(cursorMove, [0, 1], [710, 440]);
  const cursorY = interpolate(cursorMove, [0, 1], [390, 326]) - Math.sin(cursorMove * Math.PI) * 20;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          position: 'relative',
          width: 820,
          height: 410,
          transform: `translateY(${(1 - cardEnter) * 24}px) scale(${0.92 + cardEnter * 0.08})`,
          opacity: ease(f, 0, 8, 'out'),
          background: WHITE,
          borderRadius: 30,
          border: `2px solid ${ACCENT}`,
          boxShadow: '0 18px 44px rgba(26,24,22,0.18)',
          overflow: 'visible',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Browser URL Bar */}
        <div
          style={{
            height: 74,
            background: PAPER,
            borderBottom: '1.5px solid rgba(26,24,22,0.08)',
            borderRadius: '28px 28px 0 0',
            padding: '0 26px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 99, background: ACCENT }} />
            <span style={{ width: 12, height: 12, borderRadius: 99, background: 'rgba(216,118,85,0.55)' }} />
            <span style={{ width: 12, height: 12, borderRadius: 99, background: 'rgba(26,24,22,0.20)' }} />
          </div>

          <div
            style={{
              flex: 1,
              height: 46,
              background: WHITE,
              borderRadius: 999,
              border: '1.5px solid rgba(26,24,22,0.10)',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <FaIcon icon="globe" size={18} color={ACCENT} />
            <span style={{ fontSize: 21, fontWeight: 700, color: INK }}>
              {fullUrl.slice(0, typedLen)}
              {f < 46 && <span style={{ color: ACCENT }}>|</span>}
            </span>
          </div>
        </div>

        {/* Curated Open Source Icons + CTA Button */}
        <div
          style={{
            flex: 1,
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            {tools.map((t) => {
              const p = ease(f, t.delay, t.delay + 11, 'back');
              return (
                <div
                  key={t.label}
                  style={{
                    width: 142,
                    height: 126,
                    borderRadius: 22,
                    background: PAPER,
                    border: '1.5px solid rgba(26,24,22,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    transform: `translateY(${(1 - p) * 16}px) scale(${0.84 + p * 0.16})`,
                    opacity: ease(f, t.delay, t.delay + 6, 'out'),
                  }}
                >
                  <Img src={staticFile(t.src)} style={{ width: 52, height: 52, objectFit: 'contain' }} />
                  <span style={{ fontSize: 18, fontWeight: 800, color: INK }}>{t.label}</span>
                </div>
              );
            })}
          </div>

          {/* CTA Pill: Link ở Bio */}
          <div
            style={{
              position: 'relative',
              width: 340,
              height: 72,
              borderRadius: 999,
              background: isClicked ? ACCENT_DARK : ACCENT,
              boxShadow: '0 12px 26px rgba(216,118,85,0.36)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              transform: `scale(${1 - clickDown * 0.08})`,
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 900, color: WHITE }}>
              {isClicked ? 'Xem ở Bio ✓' : 'Link ở Bio'}
            </span>
            {!isClicked && <FaIcon icon="arrow-right" size={24} color={WHITE} />}

            {f >= 87 && ripple < 1 && (
              <div
                style={{
                  position: 'absolute',
                  width: 80 + ripple * 160,
                  height: 60 + ripple * 60,
                  borderRadius: 999,
                  border: `3.5px solid ${ACCENT}`,
                  opacity: 1 - ripple,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>

        {/* Cursor Pointer */}
        {f >= 64 && (
          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY,
              transform: `scale(${1 - clickDown * 0.2})`,
              transformOrigin: 'top left',
              opacity: ease(f, 64, 70, 'out'),
              filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.28))',
              pointerEvents: 'none',
              zIndex: 25,
            }}
          >
            <svg width="48" height="54" viewBox="0 0 24 28" fill="none">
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
    </AbsoluteFill>
  );
};

export const Phase3Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  if (kind === 'body-odoo-flow') return <Phase3OdooFlow />;
  if (kind === 'body-vps-cost') return <Phase3VpsCost />;
  return <Phase3BioCta />;
};
