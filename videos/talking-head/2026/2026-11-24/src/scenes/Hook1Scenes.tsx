import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ACCENT_SOFT, clamp, ease, INK, Line, SHADOW, WHITE } from './common';

interface WireframeProps {
  x?: number;
  y?: number;
  scale?: number;
  compact?: boolean;
  /** Stagger component pop-up fade-in for Scenes 1 & 2; disabled in Scene 3 compare. */
  animateParts?: boolean;
}

const partAnim = (f: number, animateParts: boolean, start: number, dur = 10): React.CSSProperties => {
  if (!animateParts) return {};
  const p = ease(f, start, start + dur, 'back');
  const op = ease(f, start, start + Math.max(6, dur - 2), 'out');
  return {
    opacity: op,
    transform: `translateY(${(1 - p) * 10}px) scale(${0.92 + p * 0.08})`,
  };
};

/**
 * 1. Landing Page thông thường:
 *    - Primary soft orange #D87655 + White, with subtle #1A1816 black accents.
 *    - Multi-item top navigation bar + 2-column service overview & lead form.
 */
const StandardLandingCard: React.FC<WireframeProps> = ({
  x = 230,
  y = 10,
  scale = 1,
  animateParts = true,
}) => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 10, 'out');

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 820,
        height: 410,
        transform: `translateY(${(1 - enter) * 18}px) scale(${scale * (0.95 + enter * 0.05)})`,
        transformOrigin: 'top center',
        opacity: enter,
        background: WHITE,
        borderRadius: 26,
        boxShadow: SHADOW,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Browser Chrome with multi-link navigation bar */}
      <div
        style={{
          height: 58,
          padding: '0 26px',
          background: ACCENT_SOFT,
          borderBottom: '1.5px solid rgba(216,118,85,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: 11, alignItems: 'center', ...partAnim(f, animateParts, 3) }}>
          <FaIcon icon="globe" size={22} color={ACCENT} />
          <span style={{ fontSize: 22, fontWeight: 700, color: INK }}>Landing page</span>
        </div>

        {/* Multi-item navigation menu */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', ...partAnim(f, animateParts, 6) }}>
          <Line width={60} height={9} opacity={0.35} color={ACCENT} />
          <Line width={60} height={9} opacity={0.35} color={ACCENT} />
          <Line width={60} height={9} opacity={0.35} color={ACCENT} />
          <div
            style={{
              padding: '5px 15px',
              borderRadius: 9,
              background: INK,
              color: WHITE,
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            Menu
          </div>
        </div>
      </div>

      {/* Content Split: Service Overview (left) + Lead Form (right) */}
      <div style={{ flex: 1, padding: '26px 30px', display: 'flex', gap: 26, alignItems: 'stretch' }}>
        {/* Left: Editorial service info */}
        <div
          style={{
            flex: 1.05,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '6px 0',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...partAnim(f, animateParts, 9) }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: ACCENT_SOFT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon="file-lines" size={22} color={ACCENT} />
              </div>
              <span style={{ fontSize: 28, fontWeight: 800, color: INK }}>Dịch vụ</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, ...partAnim(f, animateParts, 13) }}>
              <Line width="92%" height={11} opacity={0.25} color={INK} />
              <Line width="78%" height={11} opacity={0.24} color={ACCENT} />
              <Line width="85%" height={11} opacity={0.18} color={INK} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, ...partAnim(f, animateParts, 17) }}>
            <div
              style={{
                padding: '9px 18px',
                borderRadius: 11,
                background: ACCENT_SOFT,
                color: ACCENT,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Chi tiết
            </div>
            <div
              style={{
                padding: '9px 18px',
                borderRadius: 11,
                background: ACCENT_SOFT,
                color: ACCENT,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Bảng giá
            </div>
          </div>
        </div>

        {/* Right: Multi-field Form Box */}
        <div
          style={{
            flex: 0.95,
            background: ACCENT_SOFT,
            borderRadius: 20,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            ...partAnim(f, animateParts, 14),
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 700, color: ACCENT }}>Đăng ký</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, ...partAnim(f, animateParts, 19) }}>
            <div style={{ height: 38, borderRadius: 10, background: WHITE, padding: '0 14px', display: 'flex', alignItems: 'center' }}>
              <Line width="65%" height={8} opacity={0.22} color={INK} />
            </div>
            <div style={{ height: 38, borderRadius: 10, background: WHITE, padding: '0 14px', display: 'flex', alignItems: 'center' }}>
              <Line width="50%" height={8} opacity={0.22} color={INK} />
            </div>
          </div>
          <div
            style={{
              height: 46,
              borderRadius: 12,
              background: WHITE,
              border: `2.5px solid ${ACCENT}`,
              color: ACCENT,
              fontSize: 20,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 9,
              ...partAnim(f, animateParts, 23),
            }}
          >
            <FaIcon icon="comment-dots" size={18} color={ACCENT} />
            Tư vấn
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Landing Page Commerce:
 *    - Primary soft orange #D87655 + Crisp White #FFFFFF + subtle black cursor accent.
 *    - Zero top nav clutter; product showcase + direct "Mua ngay" CTA.
 */
const CommerceLandingCard: React.FC<WireframeProps> = ({
  x = 230,
  y = 10,
  scale = 1,
  compact = false,
  animateParts = true,
}) => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 10, 'out');
  const clickT = ease(f, 22, 34, 'io');
  const press = !compact && f >= 34 && f <= 42 ? 0.92 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 820,
        height: 410,
        transform: `translateY(${(1 - enter) * 18}px) scale(${scale * (0.95 + enter * 0.05)})`,
        transformOrigin: 'top center',
        opacity: enter,
        background: WHITE,
        borderRadius: 26,
        boxShadow: '0 14px 34px rgba(216, 118, 85, 0.25), 0 6px 14px rgba(26, 24, 22, 0.12)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Clean Orange Header Bar (No navigation links) */}
      <div
        style={{
          height: 58,
          padding: '0 26px',
          background: ACCENT,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: WHITE,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, ...partAnim(f, animateParts, 3) }}>
          <FaIcon icon="bag-shopping" size={22} color={WHITE} />
          <span style={{ fontSize: 22, fontWeight: 700 }}>Commerce</span>
        </div>
        <div style={{ display: 'flex', gap: 7, alignItems: 'center', ...partAnim(f, animateParts, 6) }}>
          {[0, 1, 2].map((s) => (
            <FaIcon key={s} icon="star" size={16} color={WHITE} />
          ))}
        </div>
      </div>

      {/* Product-first Showcase + Direct Checkout CTA */}
      <div style={{ flex: 1, padding: '24px 30px', display: 'flex', gap: 30, alignItems: 'center', position: 'relative' }}>
        {/* Left: Product Stage */}
        <div
          style={{
            width: 305,
            height: 290,
            borderRadius: 22,
            background: ACCENT_SOFT,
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
              background: WHITE,
              boxShadow: '0 8px 20px rgba(216, 118, 85, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaIcon icon="bag-shopping" size={68} color={ACCENT} />
          </div>
          <div style={{ display: 'flex', gap: 9 }}>
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: ACCENT }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: INK, opacity: 0.72 }} />
            <div style={{ width: 15, height: 15, borderRadius: '50%', background: WHITE, border: `2.5px solid ${ACCENT}` }} />
          </div>
        </div>

        {/* Right: Focused Offer & Single Orange CTA */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: INK, letterSpacing: -0.5, ...partAnim(f, animateParts, 11) }}>
            Sản phẩm
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...partAnim(f, animateParts, 15) }}>
            <div style={{ width: 145, height: 25, borderRadius: 8, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
              <div style={{ width: '80%', height: 9, borderRadius: 5, background: ACCENT }} />
            </div>
            <Line width={85} height={10} opacity={0.22} />
          </div>
          <div style={partAnim(f, animateParts, 17)}>
            <Line width="85%" height={11} opacity={0.18} />
          </div>

          {/* Prominent Orange CTA */}
          <div style={partAnim(f, animateParts, 19)}>
            <div
              style={{
                marginTop: 8,
                height: 66,
                borderRadius: 16,
                background: ACCENT,
                color: WHITE,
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
              <FaIcon icon="cart-shopping" size={24} color={WHITE} />
              Mua ngay
            </div>
          </div>
        </div>

        {/* Animated Cursor clicking Mua ngay */}
        {!compact && (
          <div
            style={{
              position: 'absolute',
              left: 650 - (1 - clickT) * 85,
              top: 280 - (1 - clickT) * 55,
              opacity: ease(f, 18, 26),
              color: INK,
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

interface JourneyProps {
  variant: 'standard' | 'commerce';
  x?: number;
  y?: number;
  width?: number;
  scale?: number;
}

/** Visual customer journey arrow bar underneath the browser card (clean arrow line only). */
const CustomerJourney: React.FC<JourneyProps> = ({
  variant,
  x = 230,
  y = 450,
  width = 820,
  scale = 1,
}) => {
  const f = useCurrentFrame();
  const isCommerce = variant === 'commerce';
  const color = ACCENT;
  const lineProgress = ease(f, 6, 26, 'out');
  const arrowPop = ease(f, 20, 28, 'out');

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height: 68,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <svg
        width={width}
        height={68}
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}
      >
        {/* Subtle white halo behind arrow so it pops cleanly against the background */}
        <line
          x1={24}
          y1={34}
          x2={width - 42}
          y2={34}
          stroke={WHITE}
          strokeWidth={11}
          strokeLinecap="round"
          opacity={0.85}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - clamp(lineProgress)}
        />
        <line
          x1={24}
          y1={34}
          x2={width - 42}
          y2={34}
          stroke={color}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeDasharray={isCommerce ? undefined : '12 10'}
          pathLength={isCommerce ? 1 : undefined}
          strokeDashoffset={isCommerce ? 1 - clamp(lineProgress) : undefined}
          opacity={isCommerce ? 1 : clamp(lineProgress * 1.4)}
        />
        <polygon
          points={`${width - 48},21 ${width - 18},34 ${width - 48},47`}
          fill={color}
          stroke={WHITE}
          strokeWidth={2}
          strokeLinejoin="round"
          opacity={arrowPop}
        />
      </svg>
    </div>
  );
};

/** Scene 1: "Đây là Landing Page thông thường," */
export const Hook1StandardScene: React.FC = () => (
  <AbsoluteFill>
    <StandardLandingCard x={230} y={24} scale={1.24} animateParts />
  </AbsoluteFill>
);

/** Scene 2: "còn đây là Landing Page Commerce." */
export const Hook1CommerceScene: React.FC = () => (
  <AbsoluteFill>
    <CommerceLandingCard x={230} y={24} scale={1.24} animateParts />
  </AbsoluteFill>
);

/** Scene 3: "Vậy, 2 loại trang này khác nhau ở đâu?" (no per-component stagger here) */
export const Hook1CompareScene: React.FC = () => {
  const f = useCurrentFrame();
  const qPop = ease(f, 6, 18, 'back');

  return (
    <AbsoluteFill>
      {/* Left: Standard Landing page (pre-assembled, 0.62 scale with safe margin) */}
      <StandardLandingCard x={-130} y={76} scale={0.62} compact animateParts={false} />

      {/* Right: Commerce Landing page (pre-assembled) */}
      <CommerceLandingCard x={590} y={76} scale={0.62} compact animateParts={false} />

      {/* Center: Soft orange "?" icon */}
      <div
        style={{
          position: 'absolute',
          left: 584,
          top: 152,
          width: 112,
          height: 112,
          borderRadius: '50%',
          background: ACCENT,
          color: WHITE,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 66,
          fontWeight: 900,
          boxShadow: '0 14px 32px rgba(216, 118, 85, 0.42)',
          transform: `scale(${qPop})`,
          opacity: qPop,
        }}
      >
        ?
      </div>
    </AbsoluteFill>
  );
};

export const Hook1Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'hook1-standard':
      return <Hook1StandardScene />;
    case 'hook1-commerce':
      return <Hook1CommerceScene />;
    case 'hook1-compare':
      return <Hook1CompareScene />;
    default:
      return null;
  }
};
