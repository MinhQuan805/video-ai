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

const partAnim = (f: number, animateParts: boolean, start: number, dur = 10): React.CSSProperties => {
  if (!animateParts) return {};
  const p = ease(f, start, start + dur, 'back');
  const op = ease(f, start, start + Math.max(6, dur - 2), 'out');
  return {
    opacity: op,
    transform: `translateY(${(1 - p) * 10}px) scale(${0.92 + p * 0.08})`,
  };
};

export interface StandardLandingCardProps {
  title?: string;
  sectionTitle?: string;
  formTitle?: string;
  ctaLabel?: string;
  menuLabel?: string;
  secondaryLabels?: [string, string];
  accent?: string;
  accentSoft?: string;
  ink?: string;
  width?: number;
  height?: number;
  scale?: number;
  delay?: number;
  animateParts?: boolean;
  style?: React.CSSProperties;
}

/**
 * Reusable minimalist Standard Landing Page wireframe (multi-link header + editorial service column + lead form).
 */
export const StandardLandingCard: React.FC<StandardLandingCardProps> = ({
  title = 'Landing page',
  sectionTitle = 'Dịch vụ',
  formTitle = 'Đăng ký',
  ctaLabel = 'Tư vấn',
  menuLabel = 'Menu',
  secondaryLabels = ['Chi tiết', 'Bảng giá'],
  accent = '#D87655',
  accentSoft = '#FDF2EE',
  ink = '#1A1816',
  width = 820,
  height = 410,
  scale = 1,
  delay = 0,
  animateParts = true,
  style,
}) => {
  const f = Math.max(0, useCurrentFrame() - delay);
  const enter = ease(f, 0, 10, 'out');

  return (
    <div
      style={{
        width,
        height,
        transform: `translateY(${(1 - enter) * 18}px) scale(${scale * (0.95 + enter * 0.05)})`,
        transformOrigin: 'center center',
        opacity: enter,
        background: '#FFFFFF',
        borderRadius: 26,
        boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Top Browser Chrome with multi-link navigation bar */}
      <div
        style={{
          height: 58,
          padding: '0 26px',
          background: accentSoft,
          borderBottom: '1.5px solid rgba(216,118,85,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: 11, alignItems: 'center', ...partAnim(f, animateParts, 3) }}>
          <FaIcon icon="globe" size={22} color={accent} />
          <span style={{ fontSize: 22, fontWeight: 700, color: ink }}>{title}</span>
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'center', ...partAnim(f, animateParts, 6) }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ opacity: 0.35 }}>
              <SkeletonBlock width={60} height={9} radius={4.5} baseColor={accent} highlightColor={accent} speed={0} />
            </div>
          ))}
          <div
            style={{
              padding: '5px 15px',
              borderRadius: 9,
              background: ink,
              color: '#FFFFFF',
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            {menuLabel}
          </div>
        </div>
      </div>

      {/* Content Split: Service Overview (left) + Lead Form (right) */}
      <div style={{ flex: 1, padding: '26px 30px', display: 'flex', gap: 26, alignItems: 'stretch' }}>
        <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '6px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...partAnim(f, animateParts, 9) }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: accentSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaIcon icon="file-lines" size={22} color={accent} />
              </div>
              <span style={{ fontSize: 28, fontWeight: 800, color: ink }}>{sectionTitle}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, ...partAnim(f, animateParts, 13) }}>
              <div style={{ opacity: 0.25 }}><SkeletonBlock width="92%" height={11} radius={5.5} baseColor={ink} highlightColor={ink} speed={0} /></div>
              <div style={{ opacity: 0.24 }}><SkeletonBlock width="78%" height={11} radius={5.5} baseColor={accent} highlightColor={accent} speed={0} /></div>
              <div style={{ opacity: 0.18 }}><SkeletonBlock width="85%" height={11} radius={5.5} baseColor={ink} highlightColor={ink} speed={0} /></div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, ...partAnim(f, animateParts, 17) }}>
            {secondaryLabels.map((lbl) => (
              <div key={lbl} style={{ padding: '9px 18px', borderRadius: 11, background: accentSoft, color: accent, fontSize: 18, fontWeight: 700 }}>
                {lbl}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: 0.95,
            background: accentSoft,
            borderRadius: 20,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            ...partAnim(f, animateParts, 14),
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 700, color: accent }}>{formTitle}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, ...partAnim(f, animateParts, 19) }}>
            <div style={{ height: 38, borderRadius: 10, background: '#FFFFFF', padding: '0 14px', display: 'flex', alignItems: 'center' }}>
              <div style={{ opacity: 0.22, width: '65%' }}><SkeletonBlock width="100%" height={8} radius={4} baseColor={ink} highlightColor={ink} speed={0} /></div>
            </div>
            <div style={{ height: 38, borderRadius: 10, background: '#FFFFFF', padding: '0 14px', display: 'flex', alignItems: 'center' }}>
              <div style={{ opacity: 0.22, width: '50%' }}><SkeletonBlock width="100%" height={8} radius={4} baseColor={ink} highlightColor={ink} speed={0} /></div>
            </div>
          </div>
          <div
            style={{
              height: 46,
              borderRadius: 12,
              background: '#FFFFFF',
              border: `2.5px solid ${accent}`,
              color: accent,
              fontSize: 20,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
              ...partAnim(f, animateParts, 23),
            }}
          >
            <FaIcon icon="comment-dots" size={18} color={accent} />
            {ctaLabel}
          </div>
        </div>
      </div>
    </div>
  );
};

export interface CommerceLandingCardProps {
  title?: string;
  productTitle?: string;
  ctaLabel?: string;
  productIcon?: string;
  accent?: string;
  accentSoft?: string;
  ink?: string;
  width?: number;
  height?: number;
  scale?: number;
  delay?: number;
  animateParts?: boolean;
  showCursor?: boolean;
  style?: React.CSSProperties;
}

/**
 * Reusable Commerce Landing Page wireframe (distraction-free orange header + hero product showcase + direct purchase CTA + cursor click).
 */
export const CommerceLandingCard: React.FC<CommerceLandingCardProps> = ({
  title = 'Commerce',
  productTitle = 'Sản phẩm',
  ctaLabel = 'Mua ngay',
  productIcon = 'bag-shopping',
  accent = '#D87655',
  accentSoft = '#FDF2EE',
  ink = '#1A1816',
  width = 820,
  height = 410,
  scale = 1,
  delay = 0,
  animateParts = true,
  showCursor = true,
  style,
}) => {
  const f = Math.max(0, useCurrentFrame() - delay);
  const enter = ease(f, 0, 10, 'out');
  const clickT = ease(f, 22, 34, 'io');
  const press = showCursor && f >= 34 && f <= 42 ? 0.92 : 1;

  return (
    <div
      style={{
        width,
        height,
        transform: `translateY(${(1 - enter) * 18}px) scale(${scale * (0.95 + enter * 0.05)})`,
        transformOrigin: 'center center',
        opacity: enter,
        background: '#FFFFFF',
        borderRadius: 26,
        boxShadow: '0 14px 34px rgba(216, 118, 85, 0.25), 0 6px 14px rgba(26, 24, 22, 0.12)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        ...style,
      }}
    >
      {/* Clean Orange Header Bar */}
      <div
        style={{
          height: 58,
          padding: '0 26px',
          background: accent,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, ...partAnim(f, animateParts, 3) }}>
          <FaIcon icon={productIcon} size={22} color="#FFFFFF" />
          <span style={{ fontSize: 22, fontWeight: 700 }}>{title}</span>
        </div>
        <div style={{ display: 'flex', gap: 7, alignItems: 'center', ...partAnim(f, animateParts, 6) }}>
          {[0, 1, 2].map((s) => (
            <FaIcon key={s} icon="star" size={16} color="#FFFFFF" />
          ))}
        </div>
      </div>

      {/* Product-first Showcase + Direct Checkout CTA */}
      <div style={{ flex: 1, padding: '24px 30px', display: 'flex', gap: 30, alignItems: 'center', position: 'relative' }}>
        <div
          style={{
            width: 305,
            height: 290,
            borderRadius: 22,
            background: accentSoft,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            position: 'relative',
            ...partAnim(f, animateParts, 7),
          }}
        >
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: 32,
              background: '#FFFFFF',
              boxShadow: '0 8px 20px rgba(216, 118, 85, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaIcon icon={productIcon} size={68} color={accent} />
          </div>
          <div style={{ display: 'flex', gap: 9 }}>
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: accent }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: ink, opacity: 0.72 }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: '#FFFFFF', border: `2.5px solid ${accent}` }} />
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: ink, letterSpacing: -0.5, ...partAnim(f, animateParts, 11) }}>
            {productTitle}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...partAnim(f, animateParts, 15) }}>
            <div style={{ width: 145, height: 25, borderRadius: 8, background: accentSoft, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
              <div style={{ width: '80%', height: 9, borderRadius: 5, background: accent }} />
            </div>
            <div style={{ opacity: 0.22 }}><SkeletonBlock width={85} height={10} radius={5} baseColor={ink} highlightColor={ink} speed={0} /></div>
          </div>
          <div style={{ ...partAnim(f, animateParts, 17), opacity: 0.18 }}>
            <SkeletonBlock width="85%" height={11} radius={5.5} baseColor={ink} highlightColor={ink} speed={0} />
          </div>

          <div style={partAnim(f, animateParts, 19)}>
            <div
              style={{
                marginTop: 8,
                height: 66,
                borderRadius: 16,
                background: accent,
                color: '#FFFFFF',
                fontSize: 27,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 13,
                transform: `scale(${press})`,
                boxShadow: '0 10px 22px rgba(216, 118, 85, 0.36)',
              }}
            >
              <FaIcon icon="cart-shopping" size={24} color="#FFFFFF" />
              {ctaLabel}
            </div>
          </div>
        </div>

        {showCursor && (
          <div
            style={{
              position: 'absolute',
              left: 650 - (1 - clickT) * 85,
              top: 280 - (1 - clickT) * 55,
              opacity: ease(f, 18, 26),
              color: ink,
              filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.28))',
              transform: `scale(${press})`,
            }}
          >
            <FaIcon icon="arrow-pointer" size={36} />
          </div>
        )}
      </div>
    </div>
  );
};
