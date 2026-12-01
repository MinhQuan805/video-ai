import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';
import { SkeletonBlock } from '@/components/remocn/skeleton-block';

const OUT = getGsapEase('power3.out');
const IO = getGsapEase('power2.inOut');

const ease = (f: number, a: number, b: number, io = false) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: io ? IO : OUT,
  });

export interface DistractionClutterCutoutProps {
  productTitle?: string;
  ctaLabel?: string;
  menuLabel?: string;
  accent?: string;
  accentSoft?: string;
  ink?: string;
  delay?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable physical scissor cut-off mechanism: slices away top menu, left sidebar & bottom links to isolate Product & CTA.
 */
export const DistractionClutterCutout: React.FC<DistractionClutterCutoutProps> = ({
  productTitle = 'Sản phẩm',
  ctaLabel = 'Mua ngay',
  menuLabel = 'Menu',
  accent = '#D87655',
  accentSoft = '#FDF2EE',
  ink = '#1A1816',
  delay = 0,
  scale = 1,
  style,
}) => {
  const f = Math.max(0, useCurrentFrame() - delay);
  const enter = ease(f, 0, 10);

  const scissor1 = ease(f, 10, 36, true);
  const scissor1Op = ease(f, 7, 12) * (1 - ease(f, 36, 44));
  const topDrop = ease(f, 36, 52);
  const topOp = 1 - ease(f, 38, 52);

  const scissor2 = ease(f, 22, 48, true);
  const scissor2Op = ease(f, 18, 24) * (1 - ease(f, 48, 56));
  const clutterDrop = ease(f, 46, 62);
  const clutterOp = 1 - ease(f, 48, 62);

  const focusScale = 1 + ease(f, 60, 84) * 0.1;
  const clickT = ease(f, 90, 106, true);
  const press = f >= 106 && f <= 114 ? 0.92 : 1;

  return (
    <div
      style={{
        position: 'relative',
        width: 950,
        height: 465,
        transform: `translateY(${(1 - enter) * 18}px) scale(${scale * (0.95 + enter * 0.05) * focusScale})`,
        transformOrigin: 'center center',
        opacity: enter,
        background: '#FFFFFF',
        borderRadius: 28,
        boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Top Navigation Clutter */}
      <div
        style={{
          height: 70 * (1 - topDrop * 0.92),
          padding: '0 28px',
          background: accentSoft,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderBottom: topOp > 0.1 ? '2px dashed rgba(216,118,85,0.4)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: topOp,
          transform: `translateY(${-topDrop * 34}px) rotate(${-topDrop * 2.5}deg)`,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ opacity: 0.38 }}>
              <SkeletonBlock width={74} height={11} radius={5.5} baseColor={accent} highlightColor={accent} speed={0} />
            </div>
          ))}
        </div>
        <div style={{ padding: '6px 18px', borderRadius: 10, background: ink, color: '#FFFFFF', fontSize: 18, fontWeight: 700 }}>
          {menuLabel}
        </div>
        <div style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: `${scissor1 * 100}%`, background: accent }} />
      </div>

      {scissor1Op > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 28 + scissor1 * 870,
            top: 48,
            opacity: scissor1Op,
            zIndex: 12,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.2))',
            transform: `rotate(${Math.sin(f * 0.9) * 8}deg)`,
          }}
        >
          <FaIcon icon="scissors" size={38} color={ink} />
        </div>
      )}

      {/* Middle Row: Left Sidebar + Focused Product */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        {clutterOp > 0.01 && (
          <div
            style={{
              width: 210 * (1 - clutterDrop * 0.9),
              padding: '22px 18px',
              background: accentSoft,
              borderRight: '2px dashed rgba(216,118,85,0.4)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              opacity: clutterOp,
              transform: `translateX(${-clutterDrop * 44}px) rotate(${clutterDrop * -3}deg)`,
              overflow: 'hidden',
              flexShrink: 0,
              position: 'relative',
            }}
          >
            {[0, 1, 2, 3].map((row) => (
              <div key={row} style={{ height: 36, borderRadius: 10, background: '#FFFFFF', padding: '0 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent, opacity: 0.6 }} />
                <div style={{ opacity: 0.28 }}>
                  <SkeletonBlock width={96 - row * 12} height={8} radius={4} baseColor={ink} highlightColor={ink} speed={0} />
                </div>
              </div>
            ))}
            <div style={{ position: 'absolute', right: 0, top: 0, width: 4, height: `${scissor2 * 100}%`, background: accent }} />
          </div>
        )}

        {scissor2Op > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 192,
              top: 10 + scissor2 * 280,
              opacity: scissor2Op,
              zIndex: 12,
              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.2))',
              transform: `rotate(90deg) rotate(${Math.sin(f * 0.9) * 8}deg)`,
            }}
          >
            <FaIcon icon="scissors" size={38} color={ink} />
          </div>
        )}

        <div style={{ flex: 1, padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 32, position: 'relative' }}>
          <div style={{ width: 280 + clutterDrop * 40, height: '100%', maxHeight: 300, borderRadius: 24, background: accentSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 146, height: 146, borderRadius: 34, background: '#FFFFFF', boxShadow: '0 10px 24px rgba(216, 118, 85, 0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FaIcon icon="bag-shopping" size={72} color={accent} />
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ fontSize: 38, fontWeight: 800, color: ink, letterSpacing: -0.5 }}>{productTitle}</div>
            <div style={{ opacity: 0.22 }}>
              <SkeletonBlock width="85%" height={12} radius={6} baseColor={ink} highlightColor={ink} speed={0} />
            </div>
            <div style={{ width: 170, height: 26, borderRadius: 9, background: accentSoft, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
              <div style={{ width: '78%', height: 10, borderRadius: 5, background: accent }} />
            </div>
            <div
              style={{
                marginTop: 8,
                height: 72,
                borderRadius: 18,
                background: accent,
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                transform: `scale(${press})`,
                boxShadow: '0 12px 26px rgba(216, 118, 85, 0.36)',
              }}
            >
              <FaIcon icon="cart-shopping" size={24} color="#FFFFFF" />
              {ctaLabel}
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 690 - (1 - clickT) * 90,
              top: 270 - (1 - clickT) * 60,
              opacity: ease(f, 84, 94),
              transform: `scale(${press})`,
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))',
            }}
          >
            <FaIcon icon="arrow-pointer" size={38} color={ink} />
          </div>
        </div>
      </div>

      {/* Bottom Footer Clutter */}
      {clutterOp > 0.01 && (
        <div
          style={{
            height: 54 * (1 - clutterDrop * 0.92),
            padding: '0 28px',
            background: accentSoft,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
            borderTop: '2px dashed rgba(216,118,85,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: clutterOp,
            transform: `translateY(${clutterDrop * 30}px)`,
            overflow: 'hidden',
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ opacity: 0.3 }}>
              <SkeletonBlock width={110} height={9} radius={4.5} baseColor={ink} highlightColor={ink} speed={0} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
