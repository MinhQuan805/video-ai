import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ACCENT_SOFT, clamp, ease, INK, Line, SHADOW, WHITE } from './common';

/**
 * Hook 2 Beat 1 (0ms - 2180ms | 65f):
 * "Khách, bấm quảng cáo rồi vẫn không mua,"
 * Ad card receives cursor click -> orange conduit shoots to Cart -> Cart rejects with 0 / X shake recoil.
 */
export const Hook2AdDropScene: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 10, 'out');
  const clickT = ease(f, 10, 22, 'io');
  const clickPress = f >= 22 && f <= 29 ? 0.91 : 1;
  const flow = ease(f, 24, 42, 'out');
  const rejectPop = ease(f, 40, 52, 'back');
  const shakeX = f >= 44 && f <= 58 ? Math.sin((f - 44) * 2.1) * 7 * (1 - (f - 44) / 14) : 0;

  return (
    <AbsoluteFill>
      {/* Left: Ad Card with cursor click */}
      <div
        style={{
          position: 'absolute',
          left: 135,
          top: 90,
          width: 390,
          height: 330,
          borderRadius: 28,
          background: WHITE,
          boxShadow: SHADOW,
          padding: 26,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: enter,
          transform: `translateX(${(1 - enter) * -28}px) scale(${clickPress})`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FaIcon icon="bullhorn" size={22} color={ACCENT} />
          </div>
          <span style={{ fontSize: 27, fontWeight: 800, color: INK }}>Quảng cáo</span>
        </div>

        <div style={{ height: 120, borderRadius: 20, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FaIcon icon="bag-shopping" size={56} color={ACCENT} />
        </div>

        <div
          style={{
            height: 52,
            borderRadius: 14,
            background: ACCENT,
            color: WHITE,
            fontSize: 22,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Xem ngay
        </div>

        {/* Cursor clicking Ad */}
        <div
          style={{
            position: 'absolute',
            left: 285 - (1 - clickT) * 75,
            top: 260 - (1 - clickT) * 45,
            opacity: ease(f, 8, 16),
            filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))',
            transform: `scale(${clickPress})`,
          }}
        >
          <FaIcon icon="arrow-pointer" size={34} color={INK} />
        </div>
      </div>

      {/* Connecting Conduit */}
      <svg width={1280} height={540} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <line x1={542} y1={255} x2={760} y2={255} stroke="rgba(216,118,85,0.24)" strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
        <line
          x1={542}
          y1={255}
          x2={760}
          y2={255}
          stroke={ACCENT}
          strokeWidth={6}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - clamp(flow)}
        />
        <polygon points="754,242 780,255 754,268" fill={ACCENT} opacity={ease(f, 36, 44)} />
      </svg>

      {/* Right: Cart rejecting / empty checkout ("vẫn không mua") */}
      <div
        style={{
          position: 'absolute',
          left: 800 + shakeX,
          top: 105,
          width: 340,
          height: 300,
          borderRadius: 28,
          background: WHITE,
          boxShadow: SHADOW,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          opacity: enter,
          transform: `translateX(${(1 - enter) * 28}px)`,
        }}
      >
        <div
          style={{
            width: 146,
            height: 146,
            borderRadius: '50%',
            background: ACCENT_SOFT,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <FaIcon icon="cart-shopping" size={62} color={INK} style={{ opacity: 0.35 }} />
          {rejectPop > 0.01 && (
            <div
              style={{
                position: 'absolute',
                right: -6,
                top: -6,
                width: 62,
                height: 62,
                borderRadius: '50%',
                background: INK,
                border: `4px solid ${WHITE}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${rejectPop})`,
              }}
            >
              <FaIcon icon="xmark" size={28} color={ACCENT} />
            </div>
          )}
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: INK }}>Không mua</div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Hook 2 Beat 2 (2180ms - end | 67f):
 * "lỗi có thể nằm ở chính landing page của bạn"
 * Centered Landing Page frame locked with a pulsing #D87655 exclamation warning spotlight.
 */
export const Hook2LandingFaultScene: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 12, 'back');
  const alertPop = ease(f, 12, 26, 'back');
  const ringScale = interpolate((f % 28) / 28, [0, 1], [0.95, 1.38]);
  const ringOp = interpolate((f % 28) / 28, [0, 1], [0.45, 0]);

  return (
    <AbsoluteFill>
      {/* Centered Landing Page Frame flagged with warning */}
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 48,
          width: 780,
          height: 410,
          borderRadius: 28,
          background: WHITE,
          border: `3.5px solid ${ACCENT}`,
          boxShadow: '0 18px 42px rgba(216, 118, 85, 0.28)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          opacity: enter,
          transform: `scale(${0.92 + enter * 0.08})`,
        }}
      >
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <FaIcon icon="globe" size={22} color={ACCENT} />
            <span style={{ fontSize: 22, fontWeight: 800, color: INK }}>Landing page</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Line width={56} height={9} opacity={0.28} color={ACCENT} />
            <Line width={56} height={9} opacity={0.28} color={ACCENT} />
          </div>
        </div>

        {/* Body with pulsing alert emblem */}
        <div style={{ flex: 1, padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 34 }}>
          {/* Pulsing Alert Circle */}
          <div style={{ position: 'relative', width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div
              style={{
                position: 'absolute',
                width: 170,
                height: 170,
                borderRadius: '50%',
                border: `4px solid ${ACCENT}`,
                transform: `scale(${ringScale})`,
                opacity: ringOp * alertPop,
              }}
            />
            <div
              style={{
                width: 158,
                height: 158,
                borderRadius: '50%',
                background: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 14px 32px rgba(216, 118, 85, 0.4)',
                transform: `scale(${alertPop})`,
              }}
            >
              <FaIcon icon="circle-exclamation" size={74} color={WHITE} />
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                alignSelf: 'flex-start',
                padding: '10px 24px',
                borderRadius: 16,
                background: ACCENT_SOFT,
                color: ACCENT,
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              Lỗi tại trang
            </div>
            <Line width="92%" height={12} opacity={0.22} />
            <Line width="75%" height={12} opacity={0.18} />
            <Line width="60%" height={12} opacity={0.14} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Hook2Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'hook2-ad-drop':
      return <Hook2AdDropScene />;
    case 'hook2-landing-fault':
      return <Hook2LandingFaultScene />;
    default:
      return null;
  }
};
