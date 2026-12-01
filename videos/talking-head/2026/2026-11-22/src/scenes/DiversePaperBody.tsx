import React from 'react';
import { useCurrentFrame } from 'remotion';
import { GoogleSearchPillBar } from '@/motion-library/inputs/GoogleSearchPillBar';
import { LineChartDraw } from '@/remotion/primitives/line-chart-draw';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, INK } from './common';
import { smoothMotion as e } from './paperMotion';

const PAPER = '#FFFFFF';

const SHADOW = '0 8px 24px rgba(26, 24, 22, 0.22)';
const TEXT_SHADOW = '0 2px 10px rgba(0, 0, 0, 0.45)';

const pillStyle: React.CSSProperties = {
  fontFamily: 'VideoInter',
  filter: 'drop-shadow(0 10px 20px rgba(26, 24, 22, 0.18))',
};

const icon = (name: string, size = 32, color = PAPER) => (
  <FaIcon icon={name} size={size} color={color} />
);

const pop = (f: number, at: number, duration = 14) => {
  const p = e(f, at, at + duration);
  const bump = Math.sin(Math.PI * p) * (1 - p) * 0.08;
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * 16}px) scale(${0.92 + 0.08 * p + bump})`,
  };
};

const slideLeft = (f: number, at: number, duration = 14) => {
  const p = e(f, at, at + duration);
  return { opacity: p, transform: `translateX(${(1 - p) * 36}px)` };
};

const slideRight = (f: number, at: number, duration = 14) => {
  const p = e(f, at, at + duration);
  return { opacity: p, transform: `translateX(${(1 - p) * -36}px)` };
};

const flipIn = (f: number, at: number, duration = 16) => {
  const p = e(f, at, at + duration);
  return { opacity: p, transform: `perspective(900px) rotateX(${(1 - p) * 28}deg) scale(${0.94 + 0.06 * p})` };
};

/** Clean skeleton rule bar */
const Rule: React.FC<{ width: number | string; height?: number; color?: string; opacity?: number }> = ({
  width,
  height = 9,
  color = PAPER,
  opacity = 0.5,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: height / 2,
      background: color,
      opacity,
      flexShrink: 0,
    }}
  />
);

/** Clean animated SVG conduit */
const Conduit: React.FC<{ d: string; progress: number; endDot?: [number, number] }> = ({
  d,
  progress,
  endDot,
}) => (
  <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <path d={d} fill="none" stroke="rgba(216,118,85,0.22)" strokeWidth={5} strokeDasharray="6 8" strokeLinecap="round" />
    <path
      d={d}
      fill="none"
      stroke={ACCENT}
      strokeWidth={6}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - progress}
    />
    {endDot && progress > 0.85 && (
      <circle cx={endDot[0]} cy={endDot[1]} r={9} fill={ACCENT} opacity={(progress - 0.85) / 0.15} />
    )}
  </svg>
);

// ==========================================
// SCENE 1: SearchPillRank (0 - 132 frames)
// "Trước đây, làm SEO tập trung đưa website lên vị trí cao trên bảng tìm kiếm,"
// ==========================================
export const SearchPillRank: React.FC = () => {
  const f = useCurrentFrame();
  const lift = e(f, 28, 62);
  const heroIsTop = lift > 0.82;

  return (
    <>
      <div style={{ position: 'absolute', left: 250, top: 25, ...slideRight(f, 0, 12) }}>
        <GoogleSearchPillBar
          searchText="dịch vụ của tôi"
          width={780}
          height={74}
          delay={0}
          typeSpeed={2}
          style={pillStyle}
        />
      </div>

      {/* White Rounded Pill SERP Rows (Same style as Hook 2, with #1 climb animation) */}
      <div style={{ position: 'absolute', left: 210, top: 265, width: 860, height: 320 }}>
        {[0, 1, 2].map((i) => {
          const isHero = i === 2;
          const slot = isHero ? 2 - 2 * lift : i + lift;
          const y = slot * 94;
          const enter = e(f, 6 + i * 3, 16 + i * 3);

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: y,
                width: 860,
                height: 78,
                borderRadius: 20,
                background: PAPER,
                boxShadow: '0 6px 18px rgba(26,24,22,0.12)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
                gap: 20,
                boxSizing: 'border-box',
                opacity: enter,
                transform: `scale(${isHero ? 1 + 0.03 * Math.sin(Math.PI * lift) : 1})`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  width: 34,
                  fontFamily: 'VideoPaperSerif',
                  fontSize: 30,
                  fontWeight: 800,
                  color: isHero && heroIsTop ? ACCENT : INK,
                }}
              >
                {isHero ? (lift > 0.5 ? '1' : '3') : i === 0 ? (lift > 0.5 ? '2' : '1') : '3'}
              </span>

              {icon(isHero ? 'globe' : 'file-lines', 26, isHero ? ACCENT : INK)}

              {isHero ? (
                <span style={{ fontSize: 28, fontWeight: 800, color: heroIsTop ? ACCENT : INK }}>
                  Website
                </span>
              ) : (
                <Rule width={380 - i * 70} height={10} color={INK} opacity={0.22} />
              )}

              {isHero && heroIsTop && (
                <div
                  style={{
                    marginLeft: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: ACCENT,
                    fontSize: 22,
                    fontWeight: 800,
                    background: '#FBEFEA',
                    padding: '4px 14px',
                    borderRadius: 12,
                    ...pop(f, 52, 14),
                  }}
                >
                  {icon('arrow-up', 18, ACCENT)}
                  <span>#1</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

// ==========================================
// SCENE 2: SearchPillRead (0 - 164 frames)
// "người dùng gõ từ khóa, nhìn danh sách kết quả, rồi bấm vào trang web để tự tìm câu trả lời."
// ==========================================
export const SearchPillRead: React.FC = () => {
  const f = useCurrentFrame();
  const click = e(f, 20, 26) * (1 - e(f, 28, 35));
  const open = e(f, 26, 48);
  const cursorTravel = e(f, 4, 22);
  const readScan = e(f, 52, 105);

  return (
    <>
      <div style={{ position: 'absolute', left: 75, top: 120, ...pop(f, 0, 18) }}>
        <GoogleSearchPillBar
          searchText="dịch vụ của tôi"
          width={500}
          height={74}
          delay={0}
          style={pillStyle}
        />
      </div>

      {/* Open Clickable Result Row */}
      <div
        style={{
          position: 'absolute',
          left: 75,
          top: 285,
          width: 500,
          height: 88,
          borderRadius: 22,
          background: PAPER,
          boxShadow: SHADOW,
          border: `2.5px solid ${ACCENT}`,
          padding: '0 24px',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          opacity: e(f, 10, 24),
          transform: `scale(${1 - 0.05 * click})`,
          transformOrigin: 'left center',
        }}
      >
        {icon('globe', 32, ACCENT)}
        <span style={{ fontSize: 32, fontWeight: 800, color: INK }}>
          Website
        </span>
        <div style={{ marginLeft: 'auto' }}>{icon('arrow-right', 24, ACCENT)}</div>
      </div>

      <div style={{ position: 'absolute', left: 85, top: 415, opacity: 0.45 * e(f, 14, 28) }}>
        <Rule width={340} height={8} opacity={0.5} />
      </div>

      {/* Connecting Conduit */}
      <Conduit d="M 585 339 C 625 339 635 339 685 339" progress={open} endDot={[685, 339]} />

      {/* Unfolded Paper Webpage Document (A real physical document/page) */}
      <div
        style={{
          position: 'absolute',
          left: 700,
          top: 90,
          width: 480,
          height: 520,
          background: PAPER,
          borderRadius: 12,
          boxShadow: SHADOW,
          overflow: 'hidden',
          opacity: open,
          transformOrigin: 'left center',
          transform: `perspective(1200px) rotateY(${-68 * (1 - open)}deg) scale(${0.92 + 0.08 * open})`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 40,
            padding: '0 18px',
            borderBottom: '1px solid rgba(26,24,22,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: INK, opacity: 0.3 }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: INK, opacity: 0.3 }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: INK, opacity: 0.3 }} />
        </div>

        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
          <div style={{ height: 110, borderRadius: 8, background: '#EADCCB', display: 'grid', placeItems: 'center' }}>
            {icon('globe', 48, ACCENT)}
          </div>

          <div style={{ fontFamily: 'VideoPaperSerif', fontSize: 38, fontWeight: 700, color: INK }}>
            Nội dung
          </div>

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14, padding: '6px 0' }}>
            <div
              style={{
                position: 'absolute',
                left: -8,
                right: -8,
                top: `${readScan * 85}%`,
                height: 24,
                background: 'linear-gradient(180deg, rgba(198,83,42,0.22) 0%, rgba(198,83,42,0) 100%)',
                borderTop: `2.5px solid ${ACCENT}`,
                pointerEvents: 'none',
              }}
            />
            <Rule width="95%" height={8} color={INK} opacity={0.25} />
            <Rule width="86%" height={8} color={INK} opacity={0.2} />
            <Rule width="90%" height={8} color={INK} opacity={0.2} />
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10, ...pop(f, 105, 18) }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: ACCENT, display: 'grid', placeItems: 'center' }}>
              {icon('check', 18, PAPER)}
            </div>
            <Rule width={160} height={8} color={ACCENT} opacity={0.85} />
          </div>
        </div>
      </div>

      {/* Vector Cursor */}
      <div
        style={{
          position: 'absolute',
          left: 600 - 270 * cursorTravel,
          top: 520 - 190 * cursorTravel,
          opacity: e(f, 4, 14) * (1 - e(f, 44, 54)),
          transform: `scale(${1 - 0.18 * click})`,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.35))',
        }}
      >
        {icon('arrow-pointer', 44, PAPER)}
      </div>
    </>
  );
};

// ==========================================
// SCENE 3: SearchToAnswer (0 - 70 frames)
// "Nhưng, hành vi tra cứu đang dịch chuyển,"
// ==========================================
export const SearchToAnswer: React.FC = () => {
  const f = useCurrentFrame();
  const shift = e(f, 5, 34);
  const aiPop = e(f, 16, 40);

  return (
    <>
      {/* Left: 3 Tactile Paper Search Strips condensing right */}
      <div style={{ position: 'absolute', left: 80, top: 165, width: 420, height: 360 }}>
        {[0, 1, 2].map((i) => {
          const move = e(f, 6 + i * 3, 32 + i * 3);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: move * 150,
                top: i * 115 + move * (115 - i * 115),
                width: 420 - move * 140,
                height: 78,
                borderRadius: 22,
                background: PAPER,
                border: 'none',
                boxShadow: '0 6px 18px rgba(26,24,22,0.12)',
                padding: '0 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxSizing: 'border-box',
                opacity: 1 - 0.65 * move,
                transform: `scale(${1 - 0.14 * move})`,
              }}
            >
              {icon('file-lines', 20, INK)}
              <Rule width={`${80 - i * 14}%`} height={8} color={INK} opacity={0.25} />
            </div>
          );
        })}
      </div>

      {/* Shift Conduit */}
      <Conduit d="M 515 345 L 665 345" progress={shift} endDot={[665, 345]} />

      {/* Right: Tactile Paper AI Prompt Pill + 3 AppTile Badges */}
      <div
        style={{
          position: 'absolute',
          left: 690,
          top: 195,
          width: 500,
          opacity: aiPop,
          transform: `translateX(${(1 - aiPop) * 18}px)`,
        }}
      >
        <div
          style={{
            background: PAPER,
            border: `2px solid ${ACCENT}`,
            borderRadius: 44,
            height: 88,
            padding: '0 26px',
            boxShadow: '0 10px 28px rgba(26,24,22,0.16)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginBottom: 28,
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: ACCENT, display: 'grid', placeItems: 'center' }}>
            {icon('comment-dots', 22, PAPER)}
          </div>
          <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 36, fontWeight: 700, color: INK }}>
            Hỏi AI
          </span>
          <div style={{ marginLeft: 'auto', width: 38, height: 38, borderRadius: '50%', background: '#FBEFEA', display: 'grid', placeItems: 'center' }}>
            {icon('arrow-right', 16, ACCENT)}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { name: 'ChatGPT', iconName: 'comment-dots' },
            { name: 'Gemini', iconName: 'star' },
            { name: 'Google AI', iconName: 'google' },
          ].map((ai, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                background: PAPER,
                border: '1px solid rgba(26,24,22,0.10)',
                borderRadius: 14,
                padding: '14px 12px',
                boxShadow: '0 6px 16px rgba(26,24,22,0.10)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                ...pop(f, 20 + idx * 6, 18),
              }}
            >
              {icon(ai.iconName, 22, ACCENT)}
              <span style={{ fontSize: 16, fontWeight: 800, color: INK }}>{ai.name}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// ==========================================
// SCENE 4: PaperSynthesis (0 - 181 frames)
// "người dùng hỏi thẳng ChatGPT, Gemini, Google AI Overview và nhận ngay câu trả lời tổng hợp."
// ==========================================
export const PaperSynthesis: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <>
      {/* Top 3 Tactile AI Model Pills */}
      <div style={{ position: 'absolute', left: 110, top: 55, width: 1060, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
        {[
          { name: 'ChatGPT', iconName: 'comment-dots' },
          { name: 'Gemini', iconName: 'star' },
          { name: 'AI Overview', iconName: 'google' },
        ].map((ai, idx) => (
          <div
            key={idx}
            style={{
              background: PAPER,
              border: '1px solid rgba(26,24,22,0.10)',
              borderRadius: 14,
              padding: '14px 20px',
              boxShadow: '0 6px 18px rgba(26,24,22,0.12)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              ...pop(f, idx * 6, 18),
            }}
          >
            <div style={{ width: 42, height: 42, borderRadius: 10, background: '#FBEFEA', display: 'grid', placeItems: 'center' }}>
              {icon(ai.iconName, 22, ACCENT)}
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: INK }}>{ai.name}</span>
          </div>
        ))}
      </div>

      {/* Converging Conduits */}
      <Conduit d="M 275 132 L 275 180 Q 275 198 320 198 L 640 198 L 640 230" progress={e(f, 20, 46)} />
      <Conduit d="M 640 132 L 640 230" progress={e(f, 24, 50)} />
      <Conduit d="M 1005 132 L 1005 180 Q 1005 198 960 198 L 640 198 L 640 230" progress={e(f, 28, 54)} />

      {/* Tactile Paper AI Answer Card */}
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 235,
          width: 900,
          background: PAPER,
          border: 'none',
          borderRadius: 26,
          padding: '22px 26px',
          boxShadow: '0 10px 30px rgba(26,24,22,0.16)',
          boxSizing: 'border-box',
          ...flipIn(f, 36, 16),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#FBEFEA', display: 'grid', placeItems: 'center' }}>
            {icon('wand-magic-sparkles', 20, ACCENT)}
          </div>
          <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 34, fontWeight: 700, color: INK }}>
            Tổng hợp
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: e(f, 52, 72) }}>
            <Rule width={620} height={11} color={INK} opacity={0.25} />
            <span style={{ background: '#FBEFEA', color: ACCENT, padding: '3px 10px', borderRadius: 8, fontSize: 16, fontWeight: 800 }}>[1]</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: e(f, 68, 88) }}>
            <Rule width={520} height={11} color={INK} opacity={0.2} />
            <span style={{ background: '#FBEFEA', color: ACCENT, padding: '3px 10px', borderRadius: 8, fontSize: 16, fontWeight: 800 }}>[2]</span>
          </div>
          <div style={{ opacity: e(f, 84, 104) }}>
            <Rule width={420} height={11} color={INK} opacity={0.16} />
          </div>
        </div>

        {/* 2 Compact Source Pills */}
        <div style={{ display: 'flex', gap: 18 }}>
          {[
            { num: '1', label: 'Website' },
            { num: '2', label: 'Nguồn' },
          ].map((s, idx) => (
            <div
              key={idx}
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(26,24,22,0.10)',
                borderRadius: 10,
                padding: '8px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                ...pop(f, 92 + idx * 12, 18),
              }}
            >
              <span style={{ width: 26, height: 26, borderRadius: 6, background: ACCENT, color: PAPER, fontSize: 14, fontWeight: 800, display: 'grid', placeItems: 'center' }}>
                {s.num}
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: INK }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// ==========================================
// SCENE 5: BrandSourceMap (0 - 190 frames)
// "Lúc này, doanh nghiệp không chỉ cạnh tranh lượt hiển thị trên danh sách tìm kiếm mà cần được AI nhắc đến, trích dẫn và gợi ý."
// ==========================================
export const BrandSourceMap: React.FC = () => {
  const f = useCurrentFrame();
  const named = e(f, 6, 22);
  const cited = e(f, 48, 68);
  const chosen = e(f, 92, 112);

  const colCard: React.CSSProperties = {
    background: PAPER,
    border: 'none',
    borderRadius: 24,
    boxShadow: '0 6px 20px rgba(26,24,22,0.14)',
    padding: '10px 12px',
    boxSizing: 'border-box',
  };

  return (
    <>
      {/* Column 1: Nhắc đến */}
      <div style={{ ...colCard, position: 'absolute', left: 45, top: 145, width: 375, height: 350, ...pop(f, 6, 14), display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ borderLeft: `4px solid ${ACCENT}`, padding: '6px 0 6px 20px', marginTop: 8 }}>
          {icon('quote-left', 36, ACCENT)}
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Rule width={270} height={10} color={INK} opacity={0.22} />
            <div style={{ display: 'inline-flex', flexDirection: 'column', width: 'fit-content' }}>
              <span style={{ fontSize: 38, fontWeight: 800, color: INK }}>
                Thương hiệu
              </span>
              <div style={{ height: 4.5, background: ACCENT, marginTop: 4, transformOrigin: 'left', transform: `scaleX(${named})` }} />
            </div>
            <Rule width={210} height={10} color={INK} opacity={0.16} />
          </div>
        </div>
        <div style={{ textAlign: 'center', fontFamily: 'VideoPaperSerif', fontSize: 44, fontWeight: 700, color: INK }}>
          Nhắc đến
        </div>
      </div>

      {/* Column 2: Trích dẫn */}
      <div style={{ ...colCard, position: 'absolute', left: 452, top: 145, width: 375, height: 350, ...pop(f, 48, 14) }}>
        <div style={{ position: 'absolute', left: 28, top: 48, color: ACCENT, fontSize: 88, fontWeight: 800, fontFamily: 'VideoPaperSerif' }}>
          [1]
        </div>
        <svg width={375} height={290} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <path
            d="M 125 160 C 145 235 245 235 255 175"
            fill="none"
            stroke={ACCENT}
            strokeWidth={4.5}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - cited}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: 205,
            top: 26,
            width: 140,
            height: 155,
            background: '#FFFFFF',
            border: '1.5px solid rgba(26,24,22,0.12)',
            borderRadius: 12,
            padding: 18,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transform: `translateY(${(1 - cited) * 14}px)`,
          }}
        >
          {icon('globe', 32, ACCENT)}
          <Rule width="90%" height={6} color={INK} opacity={0.28} />
          <Rule width="70%" height={6} color={INK} opacity={0.2} />
          <Rule width="80%" height={6} color={ACCENT} opacity={0.9} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: 'VideoPaperSerif', fontSize: 44, fontWeight: 700, color: INK }}>
          Trích dẫn
        </div>
      </div>

      {/* Column 3: Gợi ý */}
      <div style={{ ...colCard, position: 'absolute', left: 860, top: 145, width: 375, height: 350, ...pop(f, 92, 14), display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ padding: '10px 8px', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, transform: `translateY(${(1 - chosen) * 18}px)` }}>
            {icon('star', 36, ACCENT)}
            <span style={{ fontSize: 36, fontWeight: 800, color: ACCENT }}>Thương hiệu</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: 0.55 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: INK }}>2</span>
            <Rule width={220} height={10} color={INK} opacity={0.25} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: 0.4 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: INK }}>3</span>
            <Rule width={170} height={10} color={INK} opacity={0.2} />
          </div>
        </div>
        <div style={{ textAlign: 'center', fontFamily: 'VideoPaperSerif', fontSize: 44, fontWeight: 700, color: ACCENT }}>
          Gợi ý
        </div>
      </div>
    </>
  );
};

// ==========================================
// SCENE 6: RankAndPresence (0 - 104 frames)
// "Vì vậy, làm SEO hiện nay không chỉ đo thứ hạng từ khóa,"
// ==========================================
export const RankAndPresence: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = (f % 45) / 45;

  return (
    <>
      {/* Left: RemotionUI LineChartDraw inside clean borderless Paper Card */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 95,
          width: 520,
          height: 500,
          background: PAPER,
          border: 'none',
          borderRadius: 28,
          boxShadow: '0 8px 24px rgba(26,24,22,0.14)',
          padding: '12px 14px',
          boxSizing: 'border-box',
          ...slideRight(f, 0, 14),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          {icon('google', 28, INK)}
          <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 38, fontWeight: 700, color: INK }}>
            Thứ hạng
          </span>
          <span style={{ fontSize: 26, fontWeight: 800, color: ACCENT, marginLeft: 'auto', background: '#FBEFEA', padding: '4px 14px', borderRadius: 12 }}>#1</span>
        </div>

        <LineChartDraw
          points={[
            { x: 0, y: 1, label: 'Top 3' },
            { x: 1, y: 2, label: 'Top 2' },
            { x: 2, y: 3, label: 'Top 1' },
          ]}
          width={480}
          height={350}
          color={ACCENT}
          showAxis
          showXLabels
          showArea
          showDots
          showHead
          showEndLabel
          includeZero={false}
          durationInFrames={52}
          delayInFrames={8}
          surfaceColor={PAPER}
        />
      </div>

      {/* Right: Creative AI Chat Mention Motion Graphic (no eye icon) */}
      <div
        style={{
          position: 'absolute',
          left: 700,
          top: 95,
          width: 520,
          height: 500,
          background: PAPER,
          border: 'none',
          borderRadius: 28,
          boxShadow: '0 8px 24px rgba(26,24,22,0.14)',
          padding: '24px 28px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          ...slideLeft(f, 20, 14),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {icon('comment-dots', 28, ACCENT)}
          <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 38, fontWeight: 700, color: INK }}>
            AI nhắc tên?
          </span>
        </div>

        {/* Mini AI Prompt -> Response Mention Flow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1, justifyContent: 'center' }}>
          <div style={{ alignSelf: 'flex-end', background: 'rgba(26,24,22,0.06)', borderRadius: '18px 18px 4px 18px', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
            {icon('user', 16, INK)}
            <Rule width={160} height={8} color={INK} opacity={0.35} />
          </div>

          <div style={{ alignSelf: 'flex-start', width: '92%', background: '#FBEFEA', borderRadius: '18px 18px 18px 4px', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Rule width="88%" height={9} color={INK} opacity={0.22} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ background: ACCENT, color: PAPER, padding: '6px 14px', borderRadius: 10, fontSize: 22, fontWeight: 800, transform: `scale(${1 + 0.06 * Math.sin(pulse * Math.PI * 2)})` }}>
                @Thương hiệu ?
              </div>
              <Rule width={110} height={9} color={INK} opacity={0.2} />
            </div>
            <Rule width="65%" height={9} color={INK} opacity={0.16} />
          </div>
        </div>
      </div>
    </>
  );
};

// ==========================================
// SCENE 7: AnswerLens (0 - 162 frames)
// "mà phải kiểm tra xem khi khách hỏi AI về lĩnh vực của bạn, thương hiệu và nội dung của bạn có xuất hiện không."
// ==========================================
export const AnswerLens: React.FC = () => {
  const f = useCurrentFrame();
  const scan = e(f, 16, 60);
  const found = e(f, 62, 80);

  return (
    <>
      {/* Tactile Paper Query Pill */}
      <div
        style={{
          position: 'absolute',
          left: 240,
          top: 75,
          width: 800,
          height: 76,
          background: PAPER,
          borderRadius: 38,
          border: '1px solid rgba(26,24,22,0.10)',
          boxShadow: '0 6px 18px rgba(26,24,22,0.12)',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          boxSizing: 'border-box',
          ...pop(f, 0, 18),
        }}
      >
        <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#FBEFEA', display: 'grid', placeItems: 'center' }}>
          {icon('user', 20, ACCENT)}
        </div>
        <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 30, fontWeight: 700, color: INK }}>
          Khách hỏi AI
        </span>
        <Rule width={380} height={10} color={INK} opacity={0.18} />
      </div>

      {/* Tactile Paper AI Response Card */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 190,
          width: 900,
          height: 310,
          background: PAPER,
          borderRadius: 26,
          border: 'none',
          boxShadow: '0 10px 30px rgba(26,24,22,0.15)',
          padding: '22px 26px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
          ...pop(f, 10, 20),
        }}
      >
        <Rule width="88%" height={12} color={INK} opacity={0.22} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Rule width={200} height={12} color={INK} opacity={0.22} />
          <div
            style={{
              background: found > 0.5 ? ACCENT : '#FBEFEA',
              color: found > 0.5 ? PAPER : ACCENT,
              border: `2px solid ${ACCENT}`,
              borderRadius: 12,
              padding: '10px 24px',
              fontSize: 28,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              transform: `scale(${1 + 0.06 * found})`,
            }}
          >
            {icon('star', 20, found > 0.5 ? PAPER : ACCENT)}
            <span>Thương hiệu</span>
          </div>
          <Rule width={260} height={12} color={INK} opacity={0.22} />
        </div>

        <Rule width="92%" height={12} color={INK} opacity={0.22} />
        <Rule width="68%" height={12} color={INK} opacity={0.16} />
      </div>

      {/* Framing Spotlight Lens (Sweeps and locks cleanly around ★ Thương hiệu without cutting letters) */}
      <div
        style={{
          position: 'absolute',
          left: 145 + 240 * scan,
          top: 274 + 14 * Math.sin(scan * Math.PI),
          width: 288,
          height: 92,
          borderRadius: 22,
          border: `6px solid ${ACCENT}`,
          background: 'rgba(216, 118, 85, 0.06)',
          boxShadow: '0 10px 26px rgba(216, 118, 85, 0.25)',
          opacity: e(f, 14, 24),
          transform: `scale(${1 + 0.08 * found})`,
          pointerEvents: 'none',
        }}
      />

      {/* Verified Check Seal */}
      <div
        style={{
          position: 'absolute',
          left: 1030,
          top: 495,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: ACCENT,
          border: `4px solid ${PAPER}`,
          boxShadow: SHADOW,
          display: 'grid',
          placeItems: 'center',
          ...pop(f, 96, 18),
        }}
      >
        {icon('check', 48, PAPER)}
      </div>
    </>
  );
};

// ==========================================
// SCENE 8: SearchAndAI (0 - 158 frames)
// "SEO lên top vẫn quan trọng, nhưng thời đại này được AI hiểu và đề xuất mới là yếu tố quyết định."
// ==========================================
export const SearchAndAI: React.FC = () => {
  const f = useCurrentFrame();
  const join = e(f, 32, 62);

  return (
    <>
      {/* Left Tactile Paper Card: Lên top */}
      <div
        style={{
          position: 'absolute',
          left: 195 + join * 45,
          top: 225,
          width: 240,
          height: 220,
          borderRadius: 26,
          background: PAPER,
          border: 'none',
          boxShadow: '0 10px 28px rgba(26,24,22,0.15)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          ...pop(f, 4, 22),
        }}
      >
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'rgba(26,24,22,0.06)', display: 'grid', placeItems: 'center' }}>
          {icon('google', 50, INK)}
        </div>
        <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 42, fontWeight: 700, color: INK }}>
          Lên top
        </span>
      </div>

      <Conduit d="M 505 340 H 775" progress={e(f, 65, 95)} />

      {/* Center Plus */}
      <div
        style={{
          position: 'absolute',
          left: 605,
          top: 305,
          width: 70,
          height: 70,
          borderRadius: '50%',
          background: ACCENT,
          border: `3px solid ${PAPER}`,
          boxShadow: SHADOW,
          display: 'grid',
          placeItems: 'center',
          color: PAPER,
          fontSize: 40,
          fontWeight: 800,
          ...pop(f, 72, 18),
        }}
      >
        +
      </div>

      {/* Right Tactile Paper Card: AI đề xuất */}
      <div
        style={{
          position: 'absolute',
          left: 845 - join * 45,
          top: 225,
          width: 240,
          height: 220,
          borderRadius: 26,
          background: PAPER,
          border: 'none',
          boxShadow: '0 10px 28px rgba(198,83,42,0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          ...pop(f, 34, 22),
        }}
      >
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: ACCENT, display: 'grid', placeItems: 'center' }}>
          {icon('star', 48, PAPER)}
        </div>
        <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 42, fontWeight: 700, color: ACCENT }}>
          AI đề xuất
        </span>
      </div>
    </>
  );
};
