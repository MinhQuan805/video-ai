import React from 'react';
import { interpolateColors, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, INK, PAPER } from './common';
import { smoothMotion as ease } from './paperMotion';

// Native 1280 × 720. Paper silhouettes have no dark outline.
const SOFT = '#EADCCB';
const SHADOW = '0 5px 9px rgba(26,24,22,.06), 0 18px 30px rgba(26,24,22,.14)';
const paper: React.CSSProperties = { position: 'absolute', background: PAPER, borderRadius: 10, boxShadow: SHADOW, color: INK, boxSizing: 'border-box' };
const enter = (f: number, at = 0, tilt = 0): React.CSSProperties => {
  const p = ease(f, at, at + 24);
  return { opacity: p, transform: `translateY(${22 * (1 - p)}px) rotate(${tilt * p}deg)` };
};
const Rules: React.FC<{ width?: number; reveal?: number }> = ({ width = 260, reveal = 1 }) => <div style={{ display: 'grid', gap: 15, clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)` }}>
  {[1, .83, .93].map((n, i) => <div key={i} style={{ width: width * n, height: 7, borderRadius: 3, background: INK, opacity: .18 }} />)}
</div>;
const Title: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = INK, size = 43 }) => <span style={{ fontFamily: 'VideoPaperSerif', fontSize: size, lineHeight: 1.2, color }}>{children}</span>;
const Icon: React.FC<{ name: string; size?: number; color?: string }> = ({ name, size = 46, color = ACCENT }) => <FaIcon icon={name} size={size} color={color} />;
const Stroke: React.FC<{ d: string; progress: number; color?: string }> = ({ d, progress, color = ACCENT }) => <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}><path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} /></svg>;
const Chrome: React.FC = () => <div style={{ height: 40, display: 'flex', gap: 8, alignItems: 'center', paddingLeft: 20, background: 'rgba(198,83,42,.045)', borderRadius: '10px 10px 0 0' }}>{[0, 1, 2].map(i => <i key={i} style={{ width: 6, height: 6, background: ACCENT, opacity: .35, borderRadius: '50%' }} />)}</div>;

/** A SERP scrolls under a fixed first-place slot; the selected website lands there. */
export const PaperSearchRank: React.FC = () => {
  const f = useCurrentFrame();
  const move = ease(f, 55, 95);
  return <>
    <div style={{ ...paper, left: 155, top: 110, width: 720, height: 465, ...enter(f, 0, -1) }}>
      <Chrome />
      <div style={{ padding: '22px 34px', display: 'flex', gap: 18, alignItems: 'center' }}><Icon name="google" size={35} color={INK} /><Title size={36}>Tìm kiếm</Title></div>
      <div style={{ position: 'relative', height: 300, margin: '0 30px', overflow: 'hidden' }}>
        {[0, 1, 2].map(i => {
          const hero = i === 2;
          const row = hero ? 2 - move * 2 : i + move;
          return <div key={i} style={{ position: 'absolute', left: 0, top: row * 92, width: 660, height: 82, display: 'flex', alignItems: 'center', gap: 23, padding: '0 24px', boxSizing: 'border-box', background: hero ? SOFT : 'transparent', borderRadius: 6, opacity: ease(f, 8 + i * 5, 24 + i * 5) }}>
            <Icon name="globe" size={35} color={hero ? ACCENT : '#AFA79C'} />
            {hero ? <span style={{ fontSize: 38, fontWeight: 650 }}>Website</span> : <Rules width={360 - i * 60} />}
          </div>;
        })}
      </div>
    </div>
    <div style={{ ...paper, left: 935, top: 245, width: 170, height: 195, display: 'grid', placeContent: 'center', gap: 10, textAlign: 'center', ...enter(f, 71, 3) }}><Icon name="arrow-up" size={38} /><Title size={59}>#1</Title></div>
    <Stroke d="M 891 337 H 915" progress={ease(f, 72, 91)} />
  </>;
};

/** Query → selected result → paper page unfolds at the spoken click. */
export const PaperSearchRead: React.FC = () => {
  const f = useCurrentFrame();
  const open = ease(f, 90, 121);
  const click = ease(f, 84, 90) * (1 - ease(f, 90, 104));
  const travel = ease(f, 53, 82);
  const typed = Math.floor(ease(f, 0, 33) * 7);
  return <>
    <div style={{ ...paper, left: 105, top: 178, width: 500, height: 320, ...enter(f, 0, -2) }}>
      <div style={{ padding: 30, display: 'flex', alignItems: 'center', gap: 20 }}><Icon name="magnifying-glass" size={32} /><span style={{ fontSize: 39, minHeight: 47 }}>{'Từ khóa'.slice(0, typed)}</span></div>
      <div style={{ position: 'absolute', left: 27, top: 105, right: 27, height: 94, borderRadius: 6, background: SOFT, transform: `scale(${1 - click * .025})`, opacity: ease(f, 36, 52), display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px' }}><Icon name="globe" size={36} /><Title size={38}>Website</Title></div>
      <div style={{ position: 'absolute', left: 50, top: 236, opacity: ease(f, 41, 59) }}><Rules width={343} /></div>
    </div>
    <div style={{ ...paper, left: 755, top: 105, width: 405, height: 475, transformOrigin: 'left center', transform: `perspective(1400px) rotateY(${-78 * (1 - open)}deg) rotate(2deg)`, opacity: open }}>
      <Chrome /><div style={{ padding: 33 }}><div style={{ height: 125, background: SOFT, borderRadius: 5, display: 'grid', placeContent: 'center', marginBottom: 26 }}><Icon name="globe" size={62} /></div><Title size={43}>Câu trả lời</Title><div style={{ marginTop: 29 }}><Rules width={328} reveal={ease(f, 118, 146)} /></div></div>
    </div>
    <Stroke d="M 628 338 C 680 338 678 338 728 338" progress={ease(f, 90, 116)} />
    <div style={{ position: 'absolute', left: 1120 - 700 * travel, top: 510 - 275 * travel + 98 * travel * travel, opacity: ease(f, 52, 61) * (1 - ease(f, 93, 105)), transform: `scale(${1 - click * .18})` }}><Icon name="arrow-pointer" size={53} color={ACCENT} /></div>
  </>;
};

/** Search strips become an answer, rather than a typographic reflow. */
export const PaperBehaviorShift: React.FC = () => {
  const f = useCurrentFrame();
  const shift = ease(f, 12, 48);
  return <>
    <div style={{ position: 'absolute', left: 180, top: 200, width: 920, height: 310 }}>
      {[0, 1, 2].map(i => <div key={i} style={{ ...paper, left: 35 + ease(f, 10 + i * 3, 46 + i * 3) * (180 + i * 17), top: i * 104 * (1 - ease(f, 10 + i * 3, 46 + i * 3)) + ease(f, 10 + i * 3, 46 + i * 3) * (28 + i * 17), width: 580 + ease(f, 10 + i * 3, 46 + i * 3) * 80, height: 84 + ease(f, 10 + i * 3, 46 + i * 3) * 104, transform: `rotate(${ease(f, 10 + i * 3, 46 + i * 3) * (i - 1) * 4}deg)`, opacity: 1 - ease(f, 10 + i * 3, 46 + i * 3) * .72 }}><div style={{ margin: '23px 30px' }}><Rules width={380} /></div></div>)}
      <div style={{ ...paper, left: 290, top: 0, width: 610, height: 280, opacity: ease(f, 30, 51), transform: `translateY(${(1 - shift) * 22}px)` }}><div style={{ padding: 32, display: 'flex', gap: 20, alignItems: 'center' }}><Icon name="comment" size={44} /><Title>Hỏi AI</Title></div><div style={{ padding: '6px 32px' }}><Rules width={490} reveal={ease(f, 42, 55)} /></div></div>
    </div>
    <div style={{ position: 'absolute', left: 96, top: 274, opacity: 1 - shift }}><Icon name="google" size={60} color={PAPER} /></div>
  </>;
};

/** A citation is attached to the mention; recommendation follows as a visible selection. */
export const PaperBrandCitation: React.FC = () => {
  const f = useCurrentFrame();
  const mention = ease(f, 105, 123);
  const cite = ease(f, 150, 167);
  const suggest = ease(f, 160, 173);
  return <>
    <div style={{ ...paper, left: 105, top: 146, width: 710, height: 417, ...enter(f, 0, -1) }}>
      <div style={{ padding: '32px 37px', display: 'flex', alignItems: 'center', gap: 20 }}><Icon name="comment" /><Title>Câu trả lời AI</Title></div>
      <div style={{ position: 'absolute', left: 38, top: 140 }}><Rules width={582} /></div>
      <div style={{ position: 'absolute', left: 38, top: 237, display: 'flex', alignItems: 'center', gap: 18 }}><span style={{ fontSize: 43, fontWeight: 650, color: interpolateColors(mention, [0, 1], [INK, ACCENT]) }}>Thương hiệu<span style={{ position: 'absolute', left: 0, bottom: -10, height: 4, width: 280 * mention, background: ACCENT }} /></span><span style={{ alignSelf: 'flex-start', fontSize: 28, color: ACCENT, opacity: cite }}>[1]</span></div>
      <div style={{ position: 'absolute', left: 38, top: 335 }}><Rules width={490} /></div>
    </div>
    <Stroke d="M 458 399 C 595 594 915 605 965 397" progress={cite} />
    <div style={{ ...paper, left: 921, top: 201, width: 230, height: 235, padding: 28, ...enter(f, 151, 4) }}><Icon name="file" size={53} /><div style={{ margin: '24px 0' }}><Rules width={174} /></div><Title size={32}>Nguồn [1]</Title></div>
    <div style={{ ...paper, left: 876, top: 479, width: 300, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: suggest, transform: `translateY(${(1 - suggest) * 16}px) rotate(-2deg)` }}><Icon name="star" size={34} /><Title size={35}>Gợi ý</Title></div>
  </>;
};

/** Measuring a rank is only one side: the second paper leaf opens to AI visibility. */
export const PaperVisibilityMeasure: React.FC = () => {
  const f = useCurrentFrame();
  const leaf = ease(f, 52, 84);
  return <>
    <div style={{ ...paper, left: 130, top: 172, width: 470, height: 350, padding: 35, ...enter(f, 0, -2) }}>
      <Title>Thứ hạng</Title>
      <div style={{ position: 'relative', marginTop: 50, height: 140 }}>{[1, 2, 3].map((n, i) => <div key={n} style={{ position: 'absolute', left: i * 143, top: 0, display: 'grid', justifyItems: 'center', gap: 24, fontSize: 45, color: n === 1 ? ACCENT : '#AFA79C' }}><span>{n}</span><div style={{ height: n === 1 ? 50 : 29, width: 3, background: n === 1 ? ACCENT : SOFT }} /></div>)}<div style={{ position: 'absolute', top: 72, width: 345 * ease(f, 10, 43), height: 3, background: ACCENT }} /></div>
    </div>
    <div style={{ ...paper, left: 651, top: 172, width: 480, height: 350, padding: 35, opacity: leaf, transformOrigin: 'left center', transform: `perspective(1200px) rotateY(${-85 * (1 - leaf)}deg) rotate(2deg)` }}>
      <Title>Hiện diện AI</Title><div style={{ display: 'flex', gap: 20, alignItems: 'center', marginTop: 44 }}><Icon name="eye" size={61} /><span style={{ fontSize: 39, color: ACCENT }}>Thương hiệu</span></div><div style={{ marginTop: 33 }}><Rules width={360} /></div>
    </div>
    <div style={{ position: 'absolute', left: 604, top: 321, color: PAPER, fontSize: 43, opacity: leaf }}>+</div>
  </>;
};

/** An inspection loupe finds an actual brand token in a conceptual answer. */
export const PaperAnswerAudit: React.FC = () => {
  const f = useCurrentFrame();
  const scan = ease(f, 36, 105);
  const found = ease(f, 111, 130);
  const lx = 170 + scan * 572;
  return <>
    <div style={{ ...paper, left: 140, top: 109, width: 990, height: 467, ...enter(f, 0, -1) }}>
      <div style={{ margin: '28px 34px', padding: '19px 24px', background: SOFT, borderRadius: 7, display: 'flex', alignItems: 'center', gap: 22 }}><Icon name="comment" size={35} /><Title size={38}>Hỏi về lĩnh vực</Title></div>
      <div style={{ position: 'absolute', top: 163, left: 40 }}><Rules width={834} reveal={ease(f, 13, 33)} /></div>
      <div style={{ position: 'absolute', left: 610, top: 251, fontSize: 41, fontWeight: 650, color: ACCENT }}>Thương hiệu</div>
      <div style={{ position: 'absolute', top: 340, left: 40 }}><Rules width={824} /></div>
      <div style={{ position: 'absolute', left: 600, top: 242, width: 300, height: 69, background: ACCENT, opacity: found * .12, borderRadius: 5 }} />
    </div>
    <div style={{ position: 'absolute', left: lx, top: 315, width: 190, height: 126, opacity: ease(f, 31, 43) * (1 - ease(f, 113, 132)), transform: 'rotate(-18deg)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `9px solid ${PAPER}`, background: 'rgba(244,239,230,.05)', boxShadow: SHADOW }} /><div style={{ position: 'absolute', width: 78, height: 16, left: 156, top: 113, background: PAPER, borderRadius: 8, transform: 'rotate(43deg)', boxShadow: SHADOW }} />
    </div>
    <div style={{ ...paper, left: 867, top: 529, width: 285, height: 83, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 17, opacity: found, transform: `translateY(${(1 - found) * 15}px) rotate(2deg)` }}><Icon name="check" size={32} /><Title size={34}>Có xuất hiện</Title></div>
  </>;
};

/** The final two goals share a base; neither is discarded. */
export const PaperConnectedGoals: React.FC = () => {
  const f = useCurrentFrame();
  const join = ease(f, 65, 95);
  return <>
    <div style={{ ...paper, left: 130 + join * 35, top: 170, width: 430, height: 338, padding: 37, ...enter(f, 0, -3 + join * 2) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Icon name="google" size={43} color={INK} /><Title>Lên top</Title></div>
      <div style={{ marginTop: 46, display: 'flex', alignItems: 'flex-end', gap: 19, height: 125 }}>{[.4, 1, .65].map((n, i) => <div key={i} style={{ width: 102, height: 125 * n * ease(f, 10 + i * 7, 34 + i * 7), background: i === 1 ? ACCENT : SOFT, borderRadius: '4px 4px 0 0' }} />)}</div>
    </div>
    <div style={{ ...paper, left: 725 - join * 35, top: 170, width: 430, height: 338, padding: 37, ...enter(f, 52, 3 - join * 2) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 19 }}><Icon name="comment" size={43} /><Title>AI đề xuất</Title></div>
      <div style={{ marginTop: 40, padding: '24px 0', display: 'flex', alignItems: 'center', gap: 18, color: ACCENT, fontSize: 35 }}><Icon name="star" size={34} />Thương hiệu</div><Rules width={326} reveal={ease(f, 81, 106)} />
    </div>
    <div style={{ position: 'absolute', left: 619, top: 300, fontSize: 58, color: PAPER, opacity: ease(f, 57, 73) }}>+</div>
    <Stroke d="M 360 548 Q 360 586 420 586 H 861 Q 920 586 920 548" progress={ease(f, 103, 128)} color={PAPER} />
  </>;
};
