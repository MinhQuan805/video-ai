import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ease, INK, PAPER } from './common';

// Two editorial paper diagrams, timed to the spoken contrast in hook 1.
// Coordinates belong to the existing 1280 × 720 transparent graphic viewport.
const EDGE = 'rgba(198,83,42,0.12)';
const SHADOW = '0 4px 8px rgba(26,24,22,0.06), 0 14px 25px rgba(26,24,22,0.13)';
const sheet: React.CSSProperties = {
  position: 'absolute', background: PAPER, border: 'none',
  borderRadius: 9, boxShadow: SHADOW, color: INK, boxSizing: 'border-box',
};
const pose = (f: number, start: number, rotate = 0): React.CSSProperties => {
  const p = ease(f, start, start + 16);
  return { opacity: p, transform: `translateY(${(1 - p) * 24}px) rotate(${rotate * p}deg) scale(${0.96 + 0.04 * p})` };
};

const Rule: React.FC<{ width: number; orange?: boolean; height?: number }> = ({ width, orange = false, height = 7 }) =>
  <div style={{ width, height, borderRadius: 2, background: orange ? ACCENT : INK, opacity: orange ? 1 : 0.23 }} />;

const Arrow: React.FC<{ x: number; y?: number; width: number; progress: number }> = ({ x, y = 330, width, progress }) =>
  <svg width={width} height={28} style={{ position: 'absolute', left: x, top: y - 14, opacity: progress }}>
    <path d={`M 2 14 H ${width - 12}`} stroke={PAPER} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />
    <path d={`M ${width - 18} 7 L ${width - 9} 14 L ${width - 18} 21`} fill="none" stroke={PAPER} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={3 + (width - 19) * progress} cy={14} r={4} fill={ACCENT} />
  </svg>;

const SearchLens: React.FC<{ frame: number }> = ({ frame }) => <div style={{
  ...sheet, left: 32, top: 260, width: 140, height: 140, borderRadius: '50%',
  display: 'flex', alignItems: 'center', justifyContent: 'center', ...pose(frame, 0, -7),
}}><FaIcon icon="magnifying-glass" size={76} color={INK} /></div>;

const BrowserChrome: React.FC = () => <div style={{ height: 34, borderBottom: `1.5px solid ${EDGE}`, display: 'flex', gap: 7, alignItems: 'center', paddingLeft: 15 }}>
  {[0, 1, 2].map((i) => <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: INK, opacity: 0.38 }} />)}
</div>;

const ResultList: React.FC<{ frame: number }> = ({ frame: f }) => {
  const lift = ease(f, 34, 56, true);
  return <div style={{ ...sheet, left: 320, top: 147, width: 310, height: 354, ...pose(f, 9, -2) }}>
    <BrowserChrome />
    <div style={{ margin: '16px 18px 0', height: 34, border: `1.5px solid ${EDGE}`, borderRadius: 18, display: 'flex', alignItems: 'center', padding: '0 12px', gap: 12 }}>
      <FaIcon icon="magnifying-glass" size={15} color={ACCENT} /><Rule width={147} height={5} />
    </div>
    <div style={{ position: 'relative', margin: '18px 15px', height: 235 }}>
      {[0, 1, 2].map((i) => {
        const hero = i === 2;
        const row = hero ? 2 - 2 * lift : i + lift;
        return <div key={i} style={{ position: 'absolute', left: 0, top: row * 75, width: 276, height: 65, boxSizing: 'border-box', borderRadius: 4, border: `1.5px solid ${hero ? ACCENT : 'transparent'}`, background: hero ? '#EAD9C8' : 'transparent', display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px' }}>
          <div style={{ width: 32, height: 35, background: hero ? ACCENT : 'rgba(26,24,22,0.12)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {hero && <FaIcon icon="globe" size={19} color={PAPER} />}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {hero ? <span style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>Website</span> : <Rule width={145 - i * 20} height={7} />}
            <Rule width={hero ? 154 : 170 - i * 24} height={5} />
          </div>
        </div>;
      })}
    </div>
  </div>;
};

const Podium: React.FC<{ frame: number }> = ({ frame: f }) => {
  const win = ease(f, 43, 63, true);
  return <div style={{ position: 'absolute', left: 855, top: 205, width: 350, height: 305, ...pose(f, 24, 1) }}>
    {[{ n: 2, x: 0, h: 113 }, { n: 1, x: 116, h: 165 }, { n: 3, x: 232, h: 83 }].map(({ n, x, h }) =>
      <div key={n} style={{ ...sheet, left: x, bottom: 0, width: 110, height: h * (0.65 + 0.35 * win), borderRadius: '4px 4px 0 0', background: n === 1 ? ACCENT : PAPER, color: n === 1 ? PAPER : INK, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'VideoPaperSerif', fontSize: 62 }}>{n}</div>)}
    <div style={{ ...sheet, left: 20, top: 48 - win * 35, width: 301, height: 75, borderRadius: 5, opacity: win, transform: `translateY(${(1 - win) * 16}px) rotate(-3deg)`, display: 'flex', alignItems: 'center', padding: '0 19px', gap: 16 }}>
      <FaIcon icon="star" size={32} color={ACCENT} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}><Rule width={174} orange /><Rule width={134} height={5} /></div>
    </div>
    <svg width={150} height={55} style={{ position: 'absolute', left: 100, top: -31, opacity: win }}>
      <path d="M 75 21 V 3 M 39 29 L 27 15 M 110 29 L 122 15" fill="none" stroke={ACCENT} strokeWidth={5} strokeLinecap="round" />
    </svg>
  </div>;
};

const Article: React.FC<{ frame: number }> = ({ frame: f }) => <div style={{ ...sheet, left: 285, top: 164, width: 245, height: 335, ...pose(f, 80, -3) }}>
  <BrowserChrome />
  <div style={{ padding: 21, display: 'flex', flexDirection: 'column', gap: 15 }}>
    <div style={{ height: 90, border: `1px solid ${EDGE}`, background: '#EAD9C8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <FaIcon icon="globe" size={47} color={ACCENT} />
    </div>
    <span style={{ fontFamily: 'VideoPaperSerif', fontSize: 31 }}>Nội dung</span>
    <Rule width={192} /><Rule width={171} height={5} /><Rule width={185} height={5} />
  </div>
</div>;

const AiProcessor: React.FC<{ frame: number }> = ({ frame: f }) => {
  const process = ease(f, 107, 119) * (1 - ease(f, 122, 136));
  return <div style={{ position: 'absolute', left: 644, top: 244, width: 176, height: 176, ...pose(f, 91, 3) }}>
    <div style={{ ...sheet, inset: 0, borderRadius: '50%', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + process * 0.045})` }}>
      <FaIcon icon="microchip" size={96} color={ACCENT} />
      <span style={{ position: 'absolute', top: 65, left: 62, fontSize: 32, fontWeight: 700, lineHeight: '42px', width: 52, background: PAPER, textAlign: 'center' }}>AI</span>
    </div>
    <svg width={210} height={210} style={{ position: 'absolute', left: -17, top: -17, transform: `rotate(${-40 + process * 75}deg)`, opacity: process }}>
      <circle cx={105} cy={105} r={101} fill="none" stroke={ACCENT} strokeWidth={3} strokeDasharray="70 565" />
    </svg>
  </div>;
};

const Recommendation: React.FC<{ frame: number }> = ({ frame: f }) => {
  const reveal = ease(f, 119, 137);
  return <div style={{ position: 'absolute', left: 948, top: 231, width: 285, height: 213, ...pose(f, 119, -2) }}>
    <svg width={285} height={213} style={{ overflow: 'visible', filter: 'drop-shadow(0 10px 10px rgba(26,24,22,0.13))' }}>
      <path d="M 10 2 H 273 Q 283 2 283 12 V 158 Q 283 168 273 168 H 65 L 31 202 L 36 168 H 10 Q 2 168 2 158 V 12 Q 2 2 10 2 Z" fill={PAPER} stroke="none" />
    </svg>
    <div style={{ position: 'absolute', left: 20, right: 20, top: 24, display: 'flex', alignItems: 'center', gap: 14 }}>
      <FaIcon icon="star" size={35} color={ACCENT} />
      <span style={{ fontSize: 25, fontWeight: 700, whiteSpace: 'nowrap' }}>Thương hiệu</span>
    </div>
    <div style={{ position: 'absolute', left: 26, top: 82, display: 'flex', flexDirection: 'column', gap: 15, opacity: reveal }}><Rule width={223} orange height={6} /><Rule width={188} height={6} /><Rule width={145} height={6} /></div>
  </div>;
};

const Caption: React.FC<{ children: React.ReactNode; opacity: number }> = ({ children, opacity }) =>
  <div style={{ position: 'absolute', top: 565, left: 250, width: 950, textAlign: 'center', fontFamily: 'VideoPaperSerif', fontSize: 55, color: PAPER, textShadow: '0 2px 6px rgba(0,0,0,0.30)', opacity }}>{children}</div>;

export const PaperSeoHook: React.FC = () => {
  const f = useCurrentFrame();
  const first = 1 - ease(f, 75, 83);
  const second = ease(f, 78, 86);
  return <>
    <SearchLens frame={f} />
    <div style={{ position: 'absolute', inset: 0, opacity: first }}>
      <Arrow x={191} width={110} progress={ease(f, 7, 20)} />
      <ResultList frame={f} />
      <Arrow x={661} width={161} progress={ease(f, 27, 44)} />
      <Podium frame={f} />
      <Caption opacity={ease(f, 43, 56)}>Lên top</Caption>
    </div>
    <div style={{ position: 'absolute', inset: 0, opacity: second }}>
      <Arrow x={191} width={75} progress={ease(f, 79, 91)} />
      <Article frame={f} />
      <Arrow x={550} width={74} progress={ease(f, 94, 108)} />
      <AiProcessor frame={f} />
      <Arrow x={842} width={84} progress={ease(f, 112, 126)} />
      <Recommendation frame={f} />
      <Caption opacity={ease(f, 123, 137)}>AI đề xuất</Caption>
    </div>
  </>;
};
