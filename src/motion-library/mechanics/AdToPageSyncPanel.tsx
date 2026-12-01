import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';
import { SkeletonBlock } from '@/components/remocn/skeleton-block';

const OUT = getGsapEase('power3.out');
const BACK = getGsapEase('back.out(1.5)');
const IO = getGsapEase('power2.inOut');

const ease = (f: number, a: number, b: number, mode: 'out' | 'back' | 'io' = 'out') =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: mode === 'back' ? BACK : mode === 'io' ? IO : OUT,
  });

export interface AdToPageSyncPanelProps {
  adLabel?: string;
  pageLabel?: string;
  ctaLabel?: string;
  countdownSeconds?: number;
  accent?: string;
  accentSoft?: string;
  ink?: string;
  delay?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable pixel-aligned Ad-to-Page synchronization & radial countdown barrier dissolve mechanism.
 */
export const AdToPageSyncPanel: React.FC<AdToPageSyncPanelProps> = ({
  adLabel = 'Quảng cáo',
  pageLabel = 'Trang đích',
  ctaLabel = 'Mua ngay',
  countdownSeconds = 3,
  accent = '#D87655',
  accentSoft = '#FDF2EE',
  ink = '#1A1816',
  delay = 0,
  scale = 1,
  style,
}) => {
  const f = Math.max(0, useCurrentFrame() - delay);
  const enter = ease(f, 0, 12, 'out');
  const fly = ease(f, 24, 74, 'io');
  const arcY = -Math.sin(fly * Math.PI) * 54;
  const landed = fly >= 0.95;
  const snapPop = ease(f, 72, 84, 'back');

  const timerReveal = ease(f, 102, 114, 'back');
  const timerProgress = ease(f, 114, 178, 'out');
  const secsLeft = Math.max(1, Math.ceil(interpolate(timerProgress, [0, 1], [countdownSeconds, 0.1])));
  const barrierCleared = timerProgress >= 0.94;
  const shieldFade = 1 - ease(f, 150, 176, 'out');

  const imgX = interpolate(fly, [0, 1], [20, 549]);
  const imgY = interpolate(fly, [0, 1], [60, 130]) + arcY;
  const imgW = interpolate(fly, [0, 1], [250, 176]);
  const imgH = interpolate(fly, [0, 1], [168, 176]);

  const msgX = interpolate(fly, [0, 1], [20, 747]);
  const msgY = interpolate(fly, [0, 1], [242, 142]) + arcY * 0.75;
  const msgW = interpolate(fly, [0, 1], [250, 204]);

  return (
    <div
      style={{
        position: 'relative',
        width: 980,
        height: 390,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {/* Left: Mobile Ad Frame */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 290,
          height: 390,
          borderRadius: 30,
          background: '#FFFFFF',
          boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
          opacity: enter,
          transform: `translateX(${(1 - enter) * -28}px)`,
        }}
      >
        <div style={{ position: 'absolute', left: 20, top: 20, right: 20, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaIcon icon="bullhorn" size={18} color={accent} />
            <span style={{ fontSize: 19, fontWeight: 800, color: ink }}>{adLabel}</span>
          </div>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent }} />
        </div>

        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 60,
            width: 250,
            height: 168,
            borderRadius: 20,
            background: accentSoft,
            border: '2px dashed rgba(216,118,85,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FaIcon icon="bag-shopping" size={50} color={accent} style={{ opacity: 0.28 }} />
        </div>

        <div style={{ position: 'absolute', left: 20, top: 242, width: 250, height: 22, borderRadius: 8, background: accentSoft, opacity: 0.55 }} />
        <div style={{ position: 'absolute', left: 20, top: 280, opacity: 0.2 }}>
          <SkeletonBlock width={150} height={10} radius={5} baseColor={ink} highlightColor={ink} speed={0} />
        </div>
      </div>

      {/* Center: Psychological Barrier -> Dissolves into Radial Countdown */}
      <div style={{ position: 'absolute', left: 317, top: 114, width: 176, height: 176, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {shieldFade > 0.02 && (
          <div
            style={{
              position: 'absolute',
              width: 6,
              height: 210,
              borderRadius: 4,
              background: `repeating-linear-gradient(to bottom, ${ink} 0 12px, transparent 12px 22px)`,
              opacity: 0.3 * shieldFade * enter,
            }}
          />
        )}

        <div style={{ position: 'absolute', width: 140 * timerProgress, height: 5, borderRadius: 4, background: accent, opacity: timerReveal }} />

        {timerReveal < 0.15 ? (
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: enter * (1 - timerReveal * 4),
            }}
          >
            <FaIcon icon="shield" size={34} color={ink} />
          </div>
        ) : (
          <div
            style={{
              width: 126,
              height: 126,
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: '0 14px 32px rgba(216, 118, 85, 0.36)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${timerReveal})`,
              opacity: timerReveal,
              position: 'relative',
            }}
          >
            <svg width={126} height={126} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx={63} cy={63} r={52} fill="none" stroke={accentSoft} strokeWidth={9} />
              <circle
                cx={63}
                cy={63}
                r={52}
                fill="none"
                stroke={accent}
                strokeWidth={9}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - timerProgress}
              />
            </svg>
            {barrierCleared ? (
              <FaIcon icon="check" size={44} color={accent} />
            ) : (
              <div style={{ fontSize: 42, fontWeight: 900, color: accent, fontVariantNumeric: 'tabular-nums' }}>
                {secsLeft}s
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Landing Page Target */}
      <div
        style={{
          position: 'absolute',
          left: 525,
          top: 18,
          width: 455,
          height: 350,
          borderRadius: 28,
          background: '#FFFFFF',
          border: landed ? `3px solid ${accent}` : '3px solid transparent',
          boxShadow: landed ? '0 18px 40px rgba(216, 118, 85, 0.28)' : '0 10px 26px rgba(26, 24, 22, 0.16)',
          opacity: enter,
          transform: `translateX(${(1 - enter) * 28}px) scale(${landed ? 1 + (snapPop - 1) * 0.04 : 1})`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ height: 50, padding: '0 22px', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#FFFFFF' }}>
          <span style={{ fontSize: 19, fontWeight: 700 }}>{pageLabel}</span>
          {landed && <FaIcon icon="circle-check" size={20} color="#FFFFFF" />}
        </div>

        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ position: 'absolute', left: 24, top: 62, width: 176, height: 176, borderRadius: 20, border: '2.5px dashed rgba(216,118,85,0.4)', background: accentSoft }} />
          <div style={{ position: 'absolute', left: 222, top: 112, opacity: 0.2 }}>
            <SkeletonBlock width={160} height={10} radius={5} baseColor={ink} highlightColor={ink} speed={0} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 222,
              top: 146,
              width: 204,
              height: 54,
              borderRadius: 14,
              background: accent,
              color: '#FFFFFF',
              fontSize: 21,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: landed ? 1 : 0.45,
            }}
          >
            <FaIcon icon="cart-shopping" size={18} color="#FFFFFF" />
            {ctaLabel}
          </div>
        </div>
      </div>

      {/* Flying Product Visual */}
      <div
        style={{
          position: 'absolute',
          left: imgX,
          top: imgY,
          width: imgW,
          height: imgH,
          borderRadius: 20,
          background: accent,
          boxShadow: landed ? 'none' : '0 14px 28px rgba(216, 118, 85, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enter,
          transform: `scale(${fly > 0.08 && fly < 0.92 ? 1.06 : 1})`,
        }}
      >
        <FaIcon icon="bag-shopping" size={58} color="#FFFFFF" />
      </div>

      {/* Flying Message Bar */}
      <div
        style={{
          position: 'absolute',
          left: msgX,
          top: msgY,
          width: msgW,
          height: 22,
          borderRadius: 8,
          background: accent,
          boxShadow: landed ? 'none' : '0 6px 14px rgba(216, 118, 85, 0.25)',
          opacity: enter,
        }}
      />
    </div>
  );
};
