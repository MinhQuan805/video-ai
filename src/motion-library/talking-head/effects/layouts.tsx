import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { e, FxCtx, FxDef, lerp, str } from '../lib/core';
import { FONT } from '../lib/fonts';
import { px } from '../lib/layout';

// ---------- 1. Reel Frame ----------
export const ReelFrame: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d } = c;
  const enter = e('expo.out', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Blurred background border */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          border: `${px(c, 24)}px solid rgba(255,255,255,${enter * 0.9})`,
          borderRadius: px(c, 64),
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)',
          opacity: enter * out,
          transition: 'all 0.2s',
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- 2. Phone Fan ----------
export const PhoneFan: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face, cards } = c;
  const enter = e('back.out(1.5)', t, 0, 0.42);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const pw = px(c, 260);
  const ph = px(c, 520);
  const cy = face.y + face.w * 1.5;

  const angles = [-18, 0, 18];
  const xOffsets = [-px(c, 240), 0, px(c, 240)];

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {angles.map((ang, i) => {
        const thumb = cards[i % Math.max(1, cards.length)];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: W / 2 + xOffsets[i] * enter,
              top: cy,
              width: pw,
              height: ph,
              borderRadius: px(c, 36),
              border: '4px solid #fff',
              background: '#1a1a20',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              transform: `translate(-50%, -50%) rotate(${ang * enter}deg) scale(${0.7 + 0.3 * enter})`,
              transformOrigin: '50% 90%',
            }}
          >
            {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 3. Fan Build (Radial Cards Behind Head) ----------
export const FanBuild: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d, face, cards } = c;
  const count = 7;
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const cw = px(c, 180);
  const ch = px(c, 320);
  const R = face.w * 1.6;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const delay = i * 0.04;
        const p = e('back.out(1.4)', t, delay, 0.35);
        const ang = lerp(-60, 60, i / (count - 1));
        const rad = (ang * Math.PI) / 180;
        const x = face.x + Math.sin(rad) * R * p;
        const y = face.y - Math.cos(rad) * R * p * 0.7;
        const thumb = cards[i % Math.max(1, cards.length)];

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: cw,
              height: ch,
              borderRadius: px(c, 24),
              border: '2px solid rgba(255,255,255,0.4)',
              background: '#222',
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
              transform: `translate(-50%, -50%) rotate(${ang}deg) scale(${p})`,
            }}
          >
            {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 4. Lineup (Arc Numbered Tiles) ----------
export const Lineup: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d, face } = c;
  const items = str(c, 'text', 'Idea|Script|Cut|Audio|Polish').split('|');
  const enter = e('back.out(1.6)', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const tw = px(c, 160);
  const th = px(c, 210);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: Math.max(px(c, 100), face.y - face.w * 1.25),
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: px(c, 24),
          transform: `scale(${enter})`,
        }}
      >
        {items.map((it, i) => (
          <div
            key={i}
            style={{
              width: tw,
              height: th,
              borderRadius: px(c, 24),
              background: '#18181e',
              border: '1.5px solid rgba(255,255,255,0.2)',
              boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT.ui,
            }}
          >
            <div style={{ fontSize: px(c, 48), fontWeight: 900, color: '#f59e0b', fontFamily: FONT.serif }}>0{i + 1}</div>
            <div style={{ fontSize: px(c, 24), fontWeight: 700, color: '#fff', marginTop: px(c, 8) }}>{it}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. Profile Wall Grid ----------
export const ProfileWall: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d, cards } = c;
  const enter = e('expo.out', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const pw = W * 0.92;
  const ph = H * 0.38;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: H * 0.05,
          left: (W - pw) / 2,
          width: pw,
          height: ph,
          borderRadius: px(c, 36),
          background: 'rgba(16,16,20,0.92)',
          border: '1.5px solid rgba(255,255,255,0.12)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(20px)',
          padding: px(c, 24),
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
          gap: px(c, 16),
          transform: `scale(${0.9 + 0.1 * enter})`,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {Array.from({ length: 8 }, (_, i) => {
          const thumb = cards[i % Math.max(1, cards.length)];
          return (
            <div key={i} style={{ borderRadius: px(c, 16), overflow: 'hidden', background: '#222' }}>
              {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6. Place in Grid (3x3 Center Shrink) ----------
export const PlaceInGrid: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d, cards } = c;
  const enter = e('expo.out', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: px(c, 40),
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: px(c, 20),
          transform: `scale(${0.92 + 0.08 * enter})`,
        }}
      >
        {Array.from({ length: 9 }, (_, i) => {
          if (i === 4) {
            // Center is the talking head
            return <div key={i} style={{ borderRadius: px(c, 28), border: '3px solid #ffaa44' }} />;
          }
          const thumb = cards[i % Math.max(1, cards.length)];
          return (
            <div
              key={i}
              style={{
                borderRadius: px(c, 28),
                overflow: 'hidden',
                background: '#1a1a22',
                boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
              }}
            >
              {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. Headline Wall ----------
export const HeadlineWall: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const headlines = [
    'How to create viral shorts with Remotion::450K',
    'Automate editing pipelines in minutes::190K',
    'Scale production 10x with programmatic motion::680K',
  ];
  const enter = e('expo.out', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: Math.max(px(c, 80), face.y - face.w * 1.3),
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: px(c, 20),
          transform: `scale(${enter})`,
        }}
      >
        {headlines.map((hl, i) => {
          const [title, views] = hl.split('::');
          return (
            <div
              key={i}
              style={{
                width: W * 0.86,
                background: '#fff',
                color: '#111',
                padding: `${px(c, 18)}px ${px(c, 28)}px`,
                borderRadius: px(c, 20),
                boxShadow: '0 16px 40px rgba(0,0,0,0.3)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: FONT.ui,
              }}
            >
              <span style={{ fontSize: px(c, 28), fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: px(c, 22), fontWeight: 800, color: '#e63946' }}>{views} views</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8. Noise (Cards Piling Up) ----------
export const NoiseCascade: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, cards } = c;
  const count = 5;
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const offsets = [
    { x: -px(c, 180), y: -px(c, 80), r: -12 },
    { x: px(c, 180), y: -px(c, 60), r: 14 },
    { x: -px(c, 120), y: px(c, 100), r: -6 },
    { x: px(c, 140), y: px(c, 120), r: 8 },
    { x: 0, y: 0, r: 0 },
  ];

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {offsets.slice(0, count).map((pos, i) => {
        const delay = i * 0.12;
        const p = e('back.out(1.5)', t, delay, 0.25);
        const thumb = cards[i % Math.max(1, cards.length)];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: W / 2 + pos.x * p,
              top: px(c, 500) + pos.y * p,
              width: px(c, 320),
              height: px(c, 560),
              borderRadius: px(c, 32),
              border: '3px solid #fff',
              background: '#222',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
              transform: `translate(-50%, -50%) rotate(${pos.r * p}deg) scale(${p})`,
            }}
          >
            {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 9. B-Roll Split ----------
export const BrollSplit: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d, cards } = c;
  const enter = e('expo.out', t, 0, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const thumb = cards[0];

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Top 50% B-roll showcase */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: W,
          height: (H / 2) * enter,
          background: '#000',
          overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
        }}
      >
        {thumb && <Img src={staticFile(thumb)} style={{ width: '100%', height: H / 2, objectFit: 'cover' }} />}
        <div
          style={{
            position: 'absolute',
            bottom: px(c, 30),
            left: px(c, 30),
            background: '#ffbe0b',
            color: '#111',
            padding: `${px(c, 8)}px ${px(c, 24)}px`,
            borderRadius: px(c, 14),
            fontFamily: FONT.bold,
            fontSize: px(c, 28),
            fontWeight: 800,
          }}
        >
          {str(c, 'tag', 'B-ROLL ARCHIVE')}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 10. Match Cut Headlines ----------
export const MatchCut: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const headlines = ['TECH LEADERSHIP', 'PROGRAMMATIC VIDEO', 'AI MOTION GRAPHICS'];
  const idx = Math.floor(t * 3) % headlines.length;
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: face.y - face.w * 0.9,
          transform: 'translate(-50%, -50%)',
          background: '#fff',
          color: '#000',
          padding: `${px(c, 16)}px ${px(c, 48)}px`,
          fontFamily: FONT.bold,
          fontSize: px(c, 64),
          fontWeight: 900,
          letterSpacing: px(c, -1),
          boxShadow: '0 16px 40px rgba(0,0,0,0.3)',
        }}
      >
        {headlines[idx]}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 11. Check Pills ----------
export const CheckPills: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d, face } = c;
  const pills = ['Zero Lag', 'Auto-Align', 'Custom Bezier', '60 FPS'];
  const enter = e('back.out(1.5)', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: Math.max(px(c, 120), face.y - face.w * 1.1),
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: px(c, 16),
          padding: `0 ${px(c, 60)}px`,
          transform: `scale(${enter})`,
        }}
      >
        {pills.map((pill, i) => (
          <div
            key={i}
            style={{
              background: '#007aff',
              color: '#fff',
              padding: `${px(c, 14)}px ${px(c, 32)}px`,
              borderRadius: px(c, 24),
              fontFamily: FONT.ui,
              fontSize: px(c, 28),
              fontWeight: 700,
              boxShadow: '0 10px 24px rgba(0,122,255,0.4)',
            }}
          >
            ✓ {pill}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Registry Exports
export const REEL_FRAME: FxDef = {
  desc: 'Your video shrinks into an Instagram reel card border',
  Screen: ReelFrame,
};

export const PHONE_FAN: FxDef = {
  desc: 'Your reels fan out like a hand of phones in front of you',
  Front: PhoneFan,
};

export const FAN_BUILD: FxDef = {
  desc: 'Your reel covers deal into a fan behind your head',
  Behind: FanBuild,
};

export const LINEUP: FxDef = {
  desc: 'Numbered tiles fan out in an arc above your head',
  Behind: Lineup,
};

export const PROFILE_WALL: FxDef = {
  desc: 'Your profile grid fills the wall behind you while counter ticks up',
  Behind: ProfileWall,
};

export const PLACE_IN_GRID: FxDef = {
  desc: 'You shrink into center tile of a 3x3 grid as other reels pop in',
  Front: PlaceInGrid,
};

export const HEADLINE_WALL: FxDef = {
  desc: 'Wall of reel headlines piles up behind your head',
  Behind: HeadlineWall,
};

export const NOISE: FxDef = {
  desc: 'Reels pile up behind your head one after another',
  Behind: NoiseCascade,
};

export const BROLL_SPLIT: FxDef = {
  desc: 'Split screen: B-roll on top with tag sticker, you on bottom',
  Screen: BrollSplit,
};

export const MATCH_CUT: FxDef = {
  desc: 'Headlines flash locked in place behind your head',
  Behind: MatchCut,
};

export const CHECK_PILLS: FxDef = {
  desc: 'Grid paper room and clickable pill buttons',
  Behind: CheckPills,
};
