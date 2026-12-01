import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ACCENT_SOFT, clamp, ease, INK, SHADOW, WHITE } from './common';

/**
 * B4 (17.84s - 25.64s | 234f):
 * "Các nghiên cứu chỉ ra mô hình này giúp tăng 10% tỷ lệ chuyển đổi, giảm 72% tỷ lệ thoát và tăng 10% doanh thu trên mỗi khách truy cập."
 * Clean visual stat pillars without heavy boxed white card grid.
 */
export const BodyMetricsScene: React.FC = () => {
  const f = useCurrentFrame();

  const stats = [
    { prefix: '+', target: 10, label: 'Chuyển đổi', icon: 'arrow-up', color: ACCENT, start: 18, barH: 135 },
    { prefix: '-', target: 72, label: 'Tỷ lệ thoát', icon: 'arrow-down', color: INK, start: 105, barH: 195 },
    { prefix: '+', target: 10, label: 'Doanh thu', icon: 'arrow-up', color: ACCENT, start: 162, barH: 135 },
  ];

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 72,
          width: 1120,
          height: 390,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 56,
        }}
      >
        {stats.map((s) => {
          const pop = ease(f, s.start, s.start + 14, 'back');
          const op = ease(f, s.start, s.start + 10, 'out');
          const count = Math.round(interpolate(ease(f, s.start, s.start + 26, 'out'), [0, 1], [0, s.target]));
          const barFill = ease(f, s.start + 4, s.start + 26, 'out');

          return (
            <div
              key={s.label}
              style={{
                width: 300,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                opacity: op,
                transform: `translateY(${(1 - pop) * 26}px) scale(${0.92 + pop * 0.08})`,
              }}
            >
              {/* Floating directional arrow + big metric */}
              <div
                style={{
                  padding: '16px 28px',
                  borderRadius: 26,
                  background: WHITE,
                  boxShadow: SHADOW,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: s.color === ACCENT ? ACCENT : INK,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FaIcon icon={s.icon} size={26} color={WHITE} />
                </div>
                <div
                  style={{
                    fontSize: 58,
                    fontWeight: 900,
                    color: s.color,
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: -1.5,
                  }}
                >
                  {s.prefix}{count}%
                </div>
              </div>

              {/* Clean animated pillar bar */}
              <div
                style={{
                  width: 48,
                  height: s.barH * barFill,
                  borderRadius: 16,
                  background: s.color === ACCENT ? ACCENT : INK,
                  boxShadow: SHADOW,
                }}
              />

              {/* Concise 2-word badge */}
              <div
                style={{
                  padding: '10px 26px',
                  borderRadius: 18,
                  background: WHITE,
                  boxShadow: SHADOW,
                  fontSize: 32,
                  fontWeight: 800,
                  letterSpacing: -0.5,
                  color: s.color,
                  whiteSpace: 'nowrap',
                }}
              >
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * B5 (25.64s - 31.75s | 183f):
 * "Nó rất hợp với hàng tiêu dùng mua thường xuyên như sức khỏe, làm đẹp hoặc sản phẩm trực quan như thời trang, phụ kiện."
 * Left: Orbiting repeat-purchase ring around Health/Beauty tile ("mua thường xuyên").
 * Right: 3-card fanning lookbook gallery with visual eye focus ("sản phẩm trực quan").
 */
export const BodyFitProductsScene: React.FC = () => {
  const f = useCurrentFrame();

  // Left side enters first (f8 -> f24), spinning orbit represents repeat buying
  const leftPop = ease(f, 8, 22, 'back');
  const leftOp = ease(f, 8, 18, 'out');
  const orbitDeg = f * 2.4;

  // Right side fans out as speaker mentions "sản phẩm trực quan như thời trang, phụ kiện" (f84 -> f116)
  const rightPop = ease(f, 82, 98, 'back');
  const rightOp = ease(f, 82, 92, 'out');
  const fan = ease(f, 92, 120, 'out');

  const lookbookCards = [
    { icon: 'gem', angle: -18, tx: -78, ty: 14, bg: ACCENT_SOFT, fg: ACCENT },
    { icon: 'star', angle: 18, tx: 78, ty: 14, bg: ACCENT_SOFT, fg: ACCENT },
    { icon: 'bag-shopping', angle: 0, tx: 0, ty: -8, bg: ACCENT, fg: WHITE },
  ];

  return (
    <AbsoluteFill>
      {/* Left: Repeat-Purchase Orbiting Emblem ("Mua thường xuyên · Sức khỏe · Làm đẹp") */}
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 74,
          width: 440,
          height: 375,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          opacity: leftOp,
          transform: `scale(${0.88 + leftPop * 0.12})`,
        }}
      >
        <div style={{ position: 'relative', width: 250, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Rotating dashed repeat ring */}
          <svg
            width={246}
            height={246}
            style={{ position: 'absolute', inset: 2, transform: `rotate(${orbitDeg}deg)` }}
          >
            <circle
              cx={123}
              cy={123}
              r={108}
              fill="none"
              stroke={ACCENT}
              strokeWidth={4}
              strokeDasharray="24 14"
              strokeLinecap="round"
              opacity={0.75}
            />
            {/* Orbiting repeat dot */}
            <circle cx={123} cy={15} r={9} fill={ACCENT} />
            <circle cx={123} cy={231} r={7} fill={INK} />
          </svg>

          {/* Center Health & Beauty Tile */}
          <div
            style={{
              width: 158,
              height: 158,
              borderRadius: 38,
              background: WHITE,
              boxShadow: SHADOW,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <FaIcon icon="heart" size={68} color={ACCENT} />
            <div
              style={{
                position: 'absolute',
                right: -10,
                top: -10,
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: ACCENT,
                border: `4px solid ${WHITE}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon="rotate" size={22} color={WHITE} />
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '10px 26px',
            borderRadius: 18,
            background: WHITE,
            boxShadow: SHADOW,
            fontSize: 31,
            fontWeight: 800,
            letterSpacing: -0.5,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          Sức khỏe · Làm đẹp
        </div>
      </div>

      {/* Right: Fanning Visual Lookbook ("Sản phẩm trực quan · Thời trang · Phụ kiện") */}
      <div
        style={{
          position: 'absolute',
          left: 690,
          top: 74,
          width: 460,
          height: 375,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          opacity: rightOp,
          transform: `scale(${0.88 + rightPop * 0.12})`,
        }}
      >
        <div style={{ position: 'relative', width: 320, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {lookbookCards.map((card, i) => (
            <div
              key={card.icon}
              style={{
                position: 'absolute',
                width: 148,
                height: 184,
                borderRadius: 24,
                background: card.bg,
                border: card.bg === ACCENT ? 'none' : `3px solid ${WHITE}`,
                boxShadow: SHADOW,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translate(${card.tx * fan}px, ${card.ty * fan}px) rotate(${card.angle * fan}deg)`,
                zIndex: i + 1,
              }}
            >
              <FaIcon icon={card.icon} size={56} color={card.fg} />
            </div>
          ))}

          {/* Visual eye badge */}
          <div
            style={{
              position: 'absolute',
              right: 26,
              bottom: 12,
              zIndex: 6,
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: INK,
              border: `4px solid ${WHITE}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: SHADOW,
              transform: `scale(${ease(f, 108, 122, 'back')})`,
            }}
          >
            <FaIcon icon="eye" size={22} color={WHITE} />
          </div>
        </div>

        <div
          style={{
            padding: '10px 26px',
            borderRadius: 18,
            background: WHITE,
            boxShadow: SHADOW,
            fontSize: 31,
            fontWeight: 800,
            letterSpacing: -0.5,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          Thời trang · Phụ kiện
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * B6 (31.75s - 35.53s | 113f):
 * "Còn với dịch vụ giá trị cao cần nhiều bối cảnh trước khi quyết định thì không nên áp dụng."
 * High-value service emblem gets cleanly stamped with an X / strike-through on "không nên áp dụng".
 */
export const BodyNotHighTicketScene: React.FC = () => {
  const f = useCurrentFrame();
  const pop = ease(f, 0, 12, 'back');
  const strike = ease(f, 64, 80, 'back');
  const shakeX = f >= 74 && f <= 86 ? Math.sin((f - 74) * 2.2) * 5 * (1 - (f - 74) / 12) : 0;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 410 + shakeX,
          top: 90,
          width: 460,
          height: 360,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
          transform: `scale(${0.92 + pop * 0.08})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            width: 210,
            height: 210,
            borderRadius: '50%',
            background: WHITE,
            boxShadow: SHADOW,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <div style={{ opacity: 1 - strike * 0.65, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FaIcon icon="gem" size={82} color={ACCENT} />
          </div>

          {/* Crisp X stamp overlay */}
          {strike > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: 'rgba(26, 24, 22, 0.84)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${0.6 + strike * 0.4})`,
                opacity: strike,
              }}
            >
              <FaIcon icon="xmark" size={96} color={ACCENT} />
            </div>
          )}
        </div>

        <div
          style={{
            padding: '10px 28px',
            borderRadius: 18,
            background: WHITE,
            boxShadow: SHADOW,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: -0.5,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          Giá trị cao
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * B7 (35.53s - 42.48s | 209f):
 * "Nói gọn lại, trang thông thường phục vụ nhiều kiểu chuyển đổi. Còn Landing Page Commerce rút ngắn tối đa hành trình từ lúc thấy quảng cáo đến lúc mua hàng."
 * Top: Long winding multi-branch path (1 -> 3 conversion stops).
 * Bottom: Physical compression — "Mua hàng" slides inward toward "Quảng cáo", shrinking the track to an instant 1-step jump!
 */
export const BodySummaryCompareScene: React.FC = () => {
  const f = useCurrentFrame();
  const topIn = ease(f, 4, 20, 'out');
  const windingDraw = ease(f, 10, 56, 'out');

  // Bottom track enters (f74 -> f92), then "Mua hàng" physically compresses inward (f104 -> f148)
  const botIn = ease(f, 74, 90, 'out');
  const compress = ease(f, 104, 148, 'io');
  const shoot = ease(f, 148, 174, 'out');
  const buyPop = ease(f, 170, 184, 'back');

  // Top winding runner travels along path
  const runnerX = interpolate(windingDraw, [0, 1], [190, 960]);
  const runnerY = 104 + Math.sin(windingDraw * Math.PI * 3) * 28;

  // Bottom track positions: starts wide, compresses cleanly with 10px clearance on both pills
  const adX = interpolate(compress, [0, 1], [190, 325]);
  const buyX = interpolate(compress, [0, 1], [860, 725]);
  const lineStartX = adX + 224;
  const lineEndX = buyX - 20;

  return (
    <AbsoluteFill>
      {/* Top Track: Winding multi-conversion path ("Trang thông thường") */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 42,
          width: 1060,
          height: 190,
          opacity: topIn,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 18,
            top: 66,
            padding: '12px 22px',
            borderRadius: 16,
            background: WHITE,
            boxShadow: SHADOW,
            fontSize: 23,
            fontWeight: 800,
            color: INK,
          }}
        >
          Landing page
        </div>

        {/* Winding dashed path + 3 branching endpoints */}
        <svg width={1060} height={190} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <path
            d="M 225 96 C 340 42, 430 150, 560 96 C 670 50, 740 135, 845 96"
            fill="none"
            stroke={WHITE}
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
            stroke={INK}
            strokeWidth={4}
            strokeDasharray="10 8"
            opacity={0.48 * clamp(windingDraw * 1.4)}
          />
          {[32, 96, 160].map((ty, idx) => (
            <path
              key={idx}
              d={`M 845 96 C 905 96, 925 ${ty}, 965 ${ty}`}
              fill="none"
              stroke={INK}
              strokeWidth={3.5}
              strokeDasharray="6 6"
              opacity={0.42 * ease(f, 38 + idx * 6, 54 + idx * 6)}
            />
          ))}
        </svg>

        {/* Moving neutral runner dot */}
        {windingDraw > 0.05 && windingDraw < 0.96 && (
          <div
            style={{
              position: 'absolute',
              left: runnerX - 9,
              top: runnerY - 9,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: INK,
              border: `3px solid ${WHITE}`,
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
                background: WHITE,
                boxShadow: SHADOW,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <FaIcon icon={node.icon} size={22} color={INK} />
            </div>
          );
        })}
      </div>

      {/* Bottom Track: Physical Compression Shortcut ("Quảng cáo -> Mua hàng") */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 278,
          width: 1280,
          height: 170,
          opacity: botIn,
          transform: `translateY(${(1 - botIn) * 18}px)`,
        }}
      >
        {/* Ad Node */}
        <div
          style={{
            position: 'absolute',
            left: adX,
            top: 40,
            padding: '16px 24px',
            borderRadius: 20,
            background: WHITE,
            boxShadow: SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <FaIcon icon="bullhorn" size={25} color={ACCENT} />
          <span style={{ fontSize: 25, fontWeight: 800, color: INK }}>Quảng cáo</span>
        </div>

        {/* Compressed Orange Direct Arrow */}
        <svg width={1280} height={170} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <line
            x1={lineStartX}
            y1={76}
            x2={lineEndX}
            y2={76}
            stroke={WHITE}
            strokeWidth={12}
            strokeLinecap="round"
            opacity={0.85}
          />
          <line
            x1={lineStartX}
            y1={76}
            x2={lineEndX}
            y2={76}
            stroke={ACCENT}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <polygon
            points={`${lineEndX - 6},63 ${lineEndX + 16},76 ${lineEndX - 6},89`}
            fill={ACCENT}
          />
          {/* Fast energy pulse shooting across */}
          {shoot > 0.02 && shoot < 0.98 && (
            <circle
              cx={interpolate(shoot, [0, 1], [lineStartX, lineEndX])}
              cy={76}
              r={11}
              fill={ACCENT}
              stroke={WHITE}
              strokeWidth={3}
            />
          )}
        </svg>

        {/* Buy Node (physically slides in to shorten journey!) */}
        <div
          style={{
            position: 'absolute',
            left: buyX,
            top: 34,
            padding: '18px 30px',
            borderRadius: 22,
            background: ACCENT,
            boxShadow: '0 14px 32px rgba(216, 118, 85, 0.42)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            transform: `scale(${1 + (buyPop - 1) * 0.14})`,
          }}
        >
          <FaIcon icon={shoot >= 0.9 ? 'check' : 'cart-shopping'} size={26} color={WHITE} />
          <span style={{ fontSize: 27, fontWeight: 800, color: WHITE }}>Mua hàng</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BodyPhase3Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'body-metrics':
      return <BodyMetricsScene />;
    case 'body-fit-products':
      return <BodyFitProductsScene />;
    case 'body-not-high-ticket':
      return <BodyNotHighTicketScene />;
    case 'body-summary-compare':
      return <BodySummaryCompareScene />;
    default:
      return null;
  }
};
