import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';

const OUT = getGsapEase('power3.out');
const BACK = getGsapEase('back.out(1.5)');
const IO = getGsapEase('power2.inOut');

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (f: number, a: number, b: number, mode: 'out' | 'back' | 'io' = 'out') =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: mode === 'back' ? BACK : mode === 'io' ? IO : OUT,
  });

export interface CompressionShortcutTrackProps {
  topLabel?: string;
  startLabel?: string;
  endLabel?: string;
  accent?: string;
  ink?: string;
  delay?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable comparison track: winding multi-stop path on top vs physically compressed 1-step shortcut below.
 */
export const CompressionShortcutTrack: React.FC<CompressionShortcutTrackProps> = ({
  topLabel = 'Landing page',
  startLabel = 'Quảng cáo',
  endLabel = 'Mua hàng',
  accent = '#D87655',
  ink = '#1A1816',
  delay = 0,
  scale = 1,
  style,
}) => {
  const f = Math.max(0, useCurrentFrame() - delay);
  const topIn = ease(f, 4, 20, 'out');
  const windingDraw = ease(f, 10, 56, 'out');
  const botIn = ease(f, 74, 90, 'out');
  const compress = ease(f, 104, 148, 'io');
  const shoot = ease(f, 148, 174, 'out');
  const buyPop = ease(f, 170, 184, 'back');

  const runnerX = interpolate(windingDraw, [0, 1], [190, 960]);
  const runnerY = 104 + Math.sin(windingDraw * Math.PI * 3) * 28;

  const adX = interpolate(compress, [0, 1], [190, 325]);
  const buyX = interpolate(compress, [0, 1], [860, 725]);
  const lineStartX = adX + 224;
  const lineEndX = buyX - 20;

  return (
    <div
      style={{
        position: 'relative',
        width: 1280,
        height: 450,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {/* Top Track: Winding multi-branch path */}
      <div style={{ position: 'absolute', left: 110, top: 0, width: 1060, height: 190, opacity: topIn }}>
        <div
          style={{
            position: 'absolute',
            left: 18,
            top: 66,
            padding: '12px 22px',
            borderRadius: 16,
            background: '#FFFFFF',
            boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
            fontSize: 23,
            fontWeight: 800,
            color: ink,
          }}
        >
          {topLabel}
        </div>

        <svg width={1060} height={190} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <path
            d="M 225 96 C 340 42, 430 150, 560 96 C 670 50, 740 135, 845 96"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={9}
            strokeLinecap="round"
            opacity={0.75}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - windingDraw}
          />
          <path
            d="M 225 96 C 340 42, 430 150, 560 96 C 670 50, 740 135, 845 96"
            fill="none"
            stroke={ink}
            strokeWidth={4}
            strokeDasharray="10 8"
            opacity={0.48 * clamp(windingDraw * 1.4)}
          />
          {[32, 96, 160].map((ty, idx) => (
            <path
              key={idx}
              d={`M 845 96 C 905 96, 925 ${ty}, 965 ${ty}`}
              fill="none"
              stroke={ink}
              strokeWidth={3.5}
              strokeDasharray="6 6"
              opacity={0.42 * ease(f, 38 + idx * 6, 54 + idx * 6)}
            />
          ))}
        </svg>

        {windingDraw > 0.05 && windingDraw < 0.96 && (
          <div
            style={{
              position: 'absolute',
              left: runnerX - 9,
              top: runnerY - 9,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: ink,
              border: '3px solid #FFFFFF',
            }}
          />
        )}

        {[
          { icon: 'file-lines', y: 4 },
          { icon: 'magnet', y: 68 },
          { icon: 'comment-dots', y: 132 },
        ].map((node, i) => {
          const p = ease(f, 42 + i * 7, 54 + i * 7, 'back');
          return (
            <div
              key={node.icon}
              style={{
                position: 'absolute',
                left: 968,
                top: node.y,
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#FFFFFF',
                boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <FaIcon icon={node.icon} size={22} color={ink} />
            </div>
          );
        })}
      </div>

      {/* Bottom Track: Compressed Shortcut */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 236,
          width: 1280,
          height: 170,
          opacity: botIn,
          transform: `translateY(${(1 - botIn) * 18}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: adX,
            top: 40,
            padding: '16px 24px',
            borderRadius: 20,
            background: '#FFFFFF',
            boxShadow: '0 10px 26px rgba(26, 24, 22, 0.16)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <FaIcon icon="bullhorn" size={25} color={accent} />
          <span style={{ fontSize: 25, fontWeight: 800, color: ink }}>{startLabel}</span>
        </div>

        <svg width={1280} height={170} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <line x1={lineStartX} y1={76} x2={lineEndX} y2={76} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.85} />
          <line x1={lineStartX} y1={76} x2={lineEndX} y2={76} stroke={accent} strokeWidth={6} strokeLinecap="round" />
          <polygon points={`${lineEndX - 6},63 ${lineEndX + 16},76 ${lineEndX - 6},89`} fill={accent} />
          {shoot > 0.02 && shoot < 0.98 && (
            <circle cx={interpolate(shoot, [0, 1], [lineStartX, lineEndX])} cy={76} r={11} fill={accent} stroke="#FFFFFF" strokeWidth={3} />
          )}
        </svg>

        <div
          style={{
            position: 'absolute',
            left: buyX,
            top: 34,
            padding: '18px 30px',
            borderRadius: 22,
            background: accent,
            boxShadow: '0 14px 32px rgba(216, 118, 85, 0.42)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            transform: `scale(${1 + (buyPop - 1) * 0.14})`,
          }}
        >
          <FaIcon icon={shoot >= 0.9 ? 'check' : 'cart-shopping'} size={26} color="#FFFFFF" />
          <span style={{ fontSize: 27, fontWeight: 800, color: '#FFFFFF' }}>{endLabel}</span>
        </div>
      </div>
    </div>
  );
};
