import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ACCENT_SOFT, ease, INK, Line, SHADOW, WHITE } from './common';

/**
 * B1 (0.00s - 5.64s | 169f):
 * "Landing Page thông thường phục vụ một mục tiêu cụ thể như giới thiệu dịch vụ, thu lead hoặc đăng ký tư vấn."
 * Creative interactive Target Hub: central Landing page node shoots an active orange beam sequentially to 3 lively mechanisms
 * (no generic 3-white-card row): Service Lines unfolding, Magnet pulling user dots, Chat bubble popping!
 */
export const BodyGoalsScene: React.FC = () => {
  const f = useCurrentFrame();
  const hubPop = ease(f, 0, 12, 'back');

  const targets = [
    { id: 'service', label: 'Dịch vụ', x: 300, y: 185, focusStart: 88, focusEnd: 114 },
    { id: 'lead', label: 'Thu lead', x: 640, y: 120, focusStart: 114, focusEnd: 136 },
    { id: 'consult', label: 'Tư vấn', x: 980, y: 185, focusStart: 136, focusEnd: 169 },
  ];

  const activeIdx = f < 114 ? 0 : f < 136 ? 1 : 2;
  const activeTarget = targets[activeIdx];
  const beamReveal = ease(f, 16, 36, 'out');
  const magnetPull = ease(f, 114, 134, 'io');
  const chatBounce = ease(f, 136, 152, 'back');

  return (
    <AbsoluteFill>
      {/* Connecting Arcs from Top-Center Target Hub (640, 415) */}
      <svg width={1280} height={520} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {targets.map((t, i) => {
          const isAct = i === activeIdx && f >= 84;
          const d = `M 640 410 Q ${(640 + t.x) / 2} ${t.y + 115}, ${t.x} ${t.y + 52}`;
          return (
            <g key={t.id}>
              <path
                d={d}
                fill="none"
                stroke={WHITE}
                strokeWidth={8}
                opacity={0.75 * beamReveal}
                strokeLinecap="round"
              />
              <path
                d={d}
                fill="none"
                stroke={isAct ? ACCENT : INK}
                strokeWidth={isAct ? 5 : 3}
                strokeDasharray={isAct ? undefined : '8 7'}
                opacity={(isAct ? 1 : 0.35) * beamReveal}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>

      {/* Bottom Center Hub Badge */}
      <div
        style={{
          position: 'absolute',
          left: 515,
          top: 382,
          width: 250,
          height: 62,
          borderRadius: 99,
          background: WHITE,
          boxShadow: SHADOW,
          border: `3px solid ${ACCENT}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          transform: `scale(${hubPop})`,
          opacity: hubPop,
        }}
      >
        <FaIcon icon="globe" size={22} color={ACCENT} />
        <span style={{ fontSize: 23, fontWeight: 800, color: INK }}>Mục tiêu</span>
      </div>

      {/* 3 Lively Floating Mechanisms (No White Square Cards) */}
      {targets.map((t, i) => {
        const pop = ease(f, 8 + i * 7, 20 + i * 7, 'back');
        const isAct = f >= t.focusStart - 4 && (i === 2 || f < t.focusEnd);
        const floatY = Math.sin((f + i * 20) * 0.08) * 5;
        const scale = (0.9 + pop * 0.1) * (isAct ? 1.14 : 1);

        return (
          <div
            key={t.id}
            style={{
              position: 'absolute',
              left: t.x - 100,
              top: t.y - 72 + floatY,
              width: 200,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              transform: `scale(${scale})`,
              opacity: pop,
            }}
          >
            {/* Mechanism Visual */}
            <div
              style={{
                width: 136,
                height: 136,
                borderRadius: '50%',
                background: isAct ? ACCENT : WHITE,
                border: `4px solid ${isAct ? WHITE : ACCENT}`,
                boxShadow: isAct ? '0 18px 38px rgba(216, 118, 85, 0.42)' : SHADOW,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {t.id === 'service' && <FaIcon icon="file-lines" size={56} color={isAct ? WHITE : ACCENT} />}

              {t.id === 'lead' && (
                <>
                  <FaIcon icon="magnet" size={56} color={isAct ? WHITE : ACCENT} />
                  {/* Tiny user dots being pulled toward magnet */}
                  {[-34, 34].map((dx, di) => (
                    <div
                      key={di}
                      style={{
                        position: 'absolute',
                        left: 68 + dx * (1 - magnetPull * 0.55) - 10,
                        top: -16 + magnetPull * 24,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: isAct ? INK : ACCENT,
                        border: `2.5px solid ${WHITE}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: isAct ? 1 : 0.45,
                      }}
                    >
                      <FaIcon icon="user" size={10} color={WHITE} />
                    </div>
                  ))}
                </>
              )}

              {t.id === 'consult' && (
                <div style={{ transform: `scale(${isAct ? 0.92 + chatBounce * 0.14 : 1})` }}>
                  <FaIcon icon="comment-dots" size={58} color={isAct ? WHITE : ACCENT} />
                </div>
              )}
            </div>

            {/* Clean Label Pill */}
            <div
              style={{
                padding: '9px 24px',
                borderRadius: 16,
                background: isAct ? ACCENT : WHITE,
                color: isAct ? WHITE : INK,
                boxShadow: SHADOW,
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: -0.4,
                whiteSpace: 'nowrap',
              }}
            >
              {t.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * B2 (5.64s - 10.85s | 156f):
 * "Nó cắt bỏ toàn bộ điều hướng dư thừa để người mua tập trung vào sản phẩm và hành động thanh toán."
 * Physical scissor slices detach ALL distracting navigation clutter (top nav bar, left sidebar menu, bottom link bar),
 * then Product + "Mua ngay" focus & click cleanly.
 */
export const BodyStripNavScene: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 10, 'out');

  // Scissor 1: Top nav bar (f10 -> f36), drops at f36 -> f52
  const scissor1 = ease(f, 10, 36, 'io');
  const scissor1Op = ease(f, 7, 12) * (1 - ease(f, 36, 44));
  const topDrop = ease(f, 36, 52, 'out');
  const topOp = 1 - ease(f, 38, 52, 'out');

  // Scissor 2: Left sidebar + bottom link strip cut off (f22 -> f48), drop at f46 -> f62
  const scissor2 = ease(f, 22, 48, 'io');
  const scissor2Op = ease(f, 18, 24) * (1 - ease(f, 48, 56));
  const clutterDrop = ease(f, 46, 62, 'out');
  const clutterOp = 1 - ease(f, 48, 62, 'out');

  // Focus zoom on Product & CTA after all clutter is gone (f60 -> f84)
  const focusScale = 1 + ease(f, 60, 84, 'out') * 0.1;
  const clickT = ease(f, 90, 106, 'io');
  const press = f >= 106 && f <= 114 ? 0.92 : 1;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 42,
          width: 950,
          height: 465,
          transform: `translateY(${(1 - enter) * 18}px) scale(${(0.95 + enter * 0.05) * focusScale})`,
          transformOrigin: 'center center',
          opacity: enter,
          background: WHITE,
          borderRadius: 28,
          boxShadow: SHADOW,
          overflow: 'visible',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 1. Top Navigation Clutter */}
        <div
          style={{
            height: 70 * (1 - topDrop * 0.92),
            padding: '0 28px',
            background: ACCENT_SOFT,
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
            <Line width={74} height={11} opacity={0.38} color={ACCENT} />
            <Line width={74} height={11} opacity={0.38} color={ACCENT} />
            <Line width={74} height={11} opacity={0.38} color={ACCENT} />
            <Line width={74} height={11} opacity={0.38} color={ACCENT} />
          </div>
          <div
            style={{
              padding: '6px 18px',
              borderRadius: 10,
              background: INK,
              color: WHITE,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Menu
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: 4,
              width: `${scissor1 * 100}%`,
              background: ACCENT,
            }}
          />
        </div>

        {/* Scissor 1 across top nav */}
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
            <FaIcon icon="scissors" size={38} color={INK} />
          </div>
        )}

        {/* Middle Row: Left Sidebar Clutter + Main Product Focus */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
          {/* 2. Left Sidebar Clutter */}
          {clutterOp > 0.01 && (
            <div
              style={{
                width: 210 * (1 - clutterDrop * 0.9),
                padding: '22px 18px',
                background: ACCENT_SOFT,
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
                <div
                  key={row}
                  style={{
                    height: 36,
                    borderRadius: 10,
                    background: WHITE,
                    padding: '0 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: ACCENT, opacity: 0.6 }} />
                  <Line width={96 - row * 12} height={8} opacity={0.28} color={INK} />
                </div>
              ))}
              {/* Vertical slice line on sidebar seam */}
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  width: 4,
                  height: `${scissor2 * 100}%`,
                  background: ACCENT,
                }}
              />
            </div>
          )}

          {/* Scissor 2 slicing down sidebar */}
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
              <FaIcon icon="scissors" size={38} color={INK} />
            </div>
          )}

          {/* Focused Product & Checkout CTA */}
          <div
            style={{
              flex: 1,
              padding: '26px 34px',
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              position: 'relative',
            }}
          >
            <div
              style={{
                width: 280 + clutterDrop * 40,
                height: '100%',
                maxHeight: 300,
                borderRadius: 24,
                background: ACCENT_SOFT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 146,
                  height: 146,
                  borderRadius: 34,
                  background: WHITE,
                  boxShadow: '0 10px 24px rgba(216, 118, 85, 0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon="bag-shopping" size={72} color={ACCENT} />
              </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 38, fontWeight: 800, color: INK, letterSpacing: -0.5 }}>
                Sản phẩm
              </div>
              <Line width="85%" height={12} opacity={0.22} />
              <div style={{ width: 170, height: 26, borderRadius: 9, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                <div style={{ width: '78%', height: 10, borderRadius: 5, background: ACCENT }} />
              </div>
              <div
                style={{
                  marginTop: 8,
                  height: 72,
                  borderRadius: 18,
                  background: ACCENT,
                  color: WHITE,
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
                <FaIcon icon="cart-shopping" size={24} color={WHITE} />
                Mua ngay
              </div>
            </div>

            {/* Cursor click */}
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
              <FaIcon icon="arrow-pointer" size={38} color={INK} />
            </div>
          </div>
        </div>

        {/* 3. Bottom Footer Link Strip Clutter */}
        {clutterOp > 0.01 && (
          <div
            style={{
              height: 54 * (1 - clutterDrop * 0.92),
              padding: '0 28px',
              background: ACCENT_SOFT,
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
            <Line width={110} height={9} opacity={0.3} color={INK} />
            <Line width={110} height={9} opacity={0.3} color={INK} />
            <Line width={110} height={9} opacity={0.3} color={INK} />
            <Line width={110} height={9} opacity={0.3} color={INK} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * B3 (10.85s - 17.84s | 210f):
 * "Thay vì lướt sang trang khác, hình ảnh và thông điệp trên trang cũng khớp hoàn toàn với quảng cáo để xóa bỏ rào cản tâm lý ngay trong 3 giây đầu tiên."
 * Creative physical sync: Ad visual & message fly out of the Ad frame and snap directly into matching slots on the Landing Page, dissolving the psychological barrier within a 3s radial pulse.
 */
export const BodyMatch3sScene: React.FC = () => {
  const f = useCurrentFrame();
  const enter = ease(f, 0, 12, 'out');

  // Visual + message fly from Ad (left) into Landing Page slots (right) (f24 -> f74)
  const fly = ease(f, 24, 74, 'io');
  const arcY = -Math.sin(fly * Math.PI) * 54;
  const landed = fly >= 0.95;
  const snapPop = ease(f, 72, 84, 'back');

  // Barrier between Ad & Landing Page dissolves as 3s timer completes (f105 -> f185)
  const timerReveal = ease(f, 102, 114, 'back');
  const timerProgress = ease(f, 114, 178, 'out');
  const secsLeft = Math.max(1, Math.ceil(interpolate(timerProgress, [0, 1], [3, 0.1])));
  const barrierCleared = timerProgress >= 0.94;
  const shieldFade = 1 - ease(f, 150, 176, 'out');

  // Pixel-exact source (Quảng cáo: left=165, top=56, pad=20) & target (Trang đích: left=690, top=74, header=50)
  const imgX = interpolate(fly, [0, 1], [185, 714]);
  const imgY = interpolate(fly, [0, 1], [116, 186]) + arcY;
  const imgW = interpolate(fly, [0, 1], [250, 176]);
  const imgH = interpolate(fly, [0, 1], [168, 176]);

  const msgX = interpolate(fly, [0, 1], [185, 912]);
  const msgY = interpolate(fly, [0, 1], [298, 198]) + arcY * 0.75;
  const msgW = interpolate(fly, [0, 1], [250, 204]);

  return (
    <AbsoluteFill>
      {/* Left: Mobile Ad Frame */}
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 56,
          width: 290,
          height: 390,
          borderRadius: 30,
          background: WHITE,
          boxShadow: SHADOW,
          opacity: enter,
          transform: `translateX(${(1 - enter) * -28}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 20,
            right: 20,
            height: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaIcon icon="bullhorn" size={18} color={ACCENT} />
            <span style={{ fontSize: 19, fontWeight: 800, color: INK }}>Quảng cáo</span>
          </div>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: ACCENT }} />
        </div>

        {/* Source Ad Image slot (exact match to fly=0: 185,116 250x168) */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 60,
            width: 250,
            height: 168,
            borderRadius: 20,
            background: ACCENT_SOFT,
            border: `2px dashed rgba(216,118,85,0.4)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FaIcon icon="bag-shopping" size={50} color={ACCENT} style={{ opacity: 0.28 }} />
        </div>

        {/* Source message slot (exact match to fly=0: 185,298 250x22) */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 242,
            width: 250,
            height: 22,
            borderRadius: 8,
            background: ACCENT_SOFT,
            opacity: 0.55,
          }}
        />
        <div style={{ position: 'absolute', left: 20, top: 280 }}>
          <Line width={150} height={10} opacity={0.2} />
        </div>
      </div>

      {/* Center: Psychological Barrier -> Dissolves into 3s Check */}
      <div
        style={{
          position: 'absolute',
          left: 482,
          top: 170,
          width: 176,
          height: 176,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Dashed barrier bar before timer clears */}
        {shieldFade > 0.02 && (
          <div
            style={{
              position: 'absolute',
              width: 6,
              height: 210,
              borderRadius: 4,
              background: `repeating-linear-gradient(to bottom, ${INK} 0 12px, transparent 12px 22px)`,
              opacity: 0.3 * shieldFade * enter,
            }}
          />
        )}

        {/* Solid glowing orange conduit after barrier clears */}
        <div
          style={{
            position: 'absolute',
            width: 140 * timerProgress,
            height: 5,
            borderRadius: 4,
            background: ACCENT,
            opacity: timerReveal,
          }}
        />

        {/* Center icon: Shield before match -> 3s radial timer -> Check */}
        {timerReveal < 0.15 ? (
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              background: WHITE,
              boxShadow: SHADOW,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: enter * (1 - timerReveal * 4),
            }}
          >
            <FaIcon icon="shield" size={34} color={INK} />
          </div>
        ) : (
          <div
            style={{
              width: 126,
              height: 126,
              borderRadius: '50%',
              background: WHITE,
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
              <circle cx={63} cy={63} r={52} fill="none" stroke={ACCENT_SOFT} strokeWidth={9} />
              <circle
                cx={63}
                cy={63}
                r={52}
                fill="none"
                stroke={ACCENT}
                strokeWidth={9}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - timerProgress}
              />
            </svg>
            {barrierCleared ? (
              <FaIcon icon="check" size={44} color={ACCENT} />
            ) : (
              <div style={{ fontSize: 42, fontWeight: 900, color: ACCENT, fontVariantNumeric: 'tabular-nums' }}>
                {secsLeft}s
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Commerce Landing Page Target */}
      <div
        style={{
          position: 'absolute',
          left: 690,
          top: 74,
          width: 455,
          height: 350,
          borderRadius: 28,
          background: WHITE,
          border: landed ? `3px solid ${ACCENT}` : '3px solid transparent',
          boxShadow: landed ? '0 18px 40px rgba(216, 118, 85, 0.28)' : SHADOW,
          opacity: enter,
          transform: `translateX(${(1 - enter) * 28}px) scale(${landed ? 1 + (snapPop - 1) * 0.04 : 1})`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 50,
            padding: '0 22px',
            background: ACCENT,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: WHITE,
          }}
        >
          <span style={{ fontSize: 19, fontWeight: 700 }}>Trang đích</span>
          {landed && <FaIcon icon="circle-check" size={20} color={WHITE} />}
        </div>

        <div style={{ position: 'relative', flex: 1 }}>
          {/* Target Image Slot (exact match to fly=1: 714,186 176x176) */}
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: 62,
              width: 176,
              height: 176,
              borderRadius: 20,
              border: `2.5px dashed rgba(216,118,85,0.4)`,
              background: ACCENT_SOFT,
            }}
          />

          {/* Target Message + CTA (exact match to fly=1: 912,198 204x22) */}
          <div style={{ position: 'absolute', left: 222, top: 112 }}>
            <Line width={160} height={10} opacity={0.2} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 222,
              top: 146,
              width: 204,
              height: 54,
              borderRadius: 14,
              background: ACCENT,
              color: WHITE,
              fontSize: 21,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: landed ? 1 : 0.45,
            }}
          >
            <FaIcon icon="cart-shopping" size={18} color={WHITE} />
            Mua ngay
          </div>
        </div>
      </div>

      {/* Flying / Snapped Product Visual (Ad -> Landing Page) */}
      <div
        style={{
          position: 'absolute',
          left: imgX,
          top: imgY,
          width: imgW,
          height: imgH,
          borderRadius: 20,
          background: ACCENT,
          boxShadow: landed ? 'none' : '0 14px 28px rgba(216, 118, 85, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enter,
          transform: `scale(${fly > 0.08 && fly < 0.92 ? 1.06 : 1})`,
        }}
      >
        <FaIcon icon="bag-shopping" size={58} color={WHITE} />
      </div>

      {/* Flying / Snapped Message Bar (Ad -> Landing Page) */}
      <div
        style={{
          position: 'absolute',
          left: msgX,
          top: msgY,
          width: msgW,
          height: 22,
          borderRadius: 8,
          background: ACCENT,
          boxShadow: landed ? 'none' : '0 6px 14px rgba(216, 118, 85, 0.25)',
          opacity: enter,
        }}
      />
    </AbsoluteFill>
  );
};

export const BodyPhase2Graphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'body-goals':
      return <BodyGoalsScene />;
    case 'body-strip-nav':
      return <BodyStripNavScene />;
    case 'body-match-3s':
      return <BodyMatch3sScene />;
    default:
      return null;
  }
};
