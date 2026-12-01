import React from 'react';
import { AbsoluteFill } from 'remotion';
import { e, FxCtx, FxDef, opt, str } from '../lib/core';
import { FONT } from '../lib/fonts';
import { px } from '../lib/layout';

// ---------- 1. Huge Strike ----------
export const HugeStrike: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', '8 HOURS').toUpperCase();
  const enter = e('expo.out', t, 0, 0.4);
  const strikeP = e('power3.out', t, opt(c, 'at', 0.5), 0.28);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y - face.w * 0.85;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * enter})`,
          fontFamily: FONT.serif,
          fontSize: px(c, 180),
          fontWeight: 900,
          color: '#f6eee2',
          textShadow: '0 12px 40px rgba(0,0,0,0.5)',
          whiteSpace: 'nowrap',
        }}
      >
        {word}
        {/* Red Strike Line */}
        <div
          style={{
            position: 'absolute',
            left: '-5%',
            top: '52%',
            width: `${strikeP * 110}%`,
            height: px(c, 16),
            background: '#e63946',
            borderRadius: px(c, 8),
            transform: 'rotate(-4deg)',
            boxShadow: '0 4px 16px rgba(230,57,70,0.6)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Cover Star (Magazine Cover) ----------
export const CoverStar: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { H, t, d } = c;
  const title = str(c, 'text', 'CREATOR').toUpperCase();
  const issue = str(c, 'issue', 'THE AI PRODUCTION ISSUE  ·  VOL. 24');
  const enter = e('expo.out', t, 0, 0.45);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Top Issue Date */}
      <div
        style={{
          position: 'absolute',
          top: H * 0.05,
          left: 0,
          width: '100%',
          textAlign: 'center',
          fontFamily: FONT.mono,
          fontSize: px(c, 24),
          fontWeight: 700,
          color: 'rgba(255,255,255,0.85)',
          letterSpacing: px(c, 4),
          transform: `translateY(${(1 - enter) * px(c, -30)}px)`,
        }}
      >
        {issue}
      </div>
      {/* Giant Magazine Masthead */}
      <div
        style={{
          position: 'absolute',
          top: H * 0.08,
          left: 0,
          width: '100%',
          textAlign: 'center',
          fontFamily: FONT.bold,
          fontSize: px(c, 210),
          fontWeight: 900,
          color: '#e82434',
          letterSpacing: px(c, -4),
          transform: `scale(${0.9 + 0.1 * enter})`,
          textShadow: '0 16px 50px rgba(0,0,0,0.6)',
        }}
      >
        {title}
      </div>
      {/* Left Editorial Headlines */}
      <div
        style={{
          position: 'absolute',
          top: H * 0.45,
          left: px(c, 50),
          display: 'flex',
          flexDirection: 'column',
          gap: px(c, 16),
          fontFamily: FONT.ui,
          opacity: enter,
        }}
      >
        <div style={{ fontSize: px(c, 28), fontWeight: 800, color: '#f1c40f', textTransform: 'uppercase' }}>Exclusive Feature</div>
        <div style={{ fontSize: px(c, 44), fontWeight: 900, color: '#fff', width: px(c, 440), lineHeight: 1.15 }}>
          How AI Changed Short-form Video
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3. Split Headline ----------
export const SplitHeadline: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d } = c;
  const raw = str(c, 'text', 'Build 10x faster / with automated motion').split('/');
  const line1 = (raw[0] || '').trim();
  const line2 = (raw[1] || '').trim();
  const enter = e('expo.out', t, 0, 0.38);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const ch = px(c, 360);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: W,
          height: ch,
          background: '#f4f2ec',
          boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
          transform: `translateY(${(1 - enter) * -ch}px)`,
          padding: `${px(c, 60)}px ${px(c, 60)}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          boxSizing: 'border-box',
          fontFamily: FONT.bold,
        }}
      >
        <div style={{ fontSize: px(c, 68), fontWeight: 900, color: '#161618', lineHeight: 1.1 }}>{line1}</div>
        <div style={{ fontSize: px(c, 52), fontWeight: 800, color: '#2a9d8f', marginTop: px(c, 12) }}>{line2}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4. Headline Box ----------
export const HeadlineBox: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const raw = str(c, 'text', 'Step-by-step guide / To viral clips').split('/');
  const topText = (raw[0] || '').trim();
  const boxText = (raw[1] || '').trim();
  const enter = e('expo.out', t, 0, 0.3);
  const boxReveal = e('expo.out', t, 0.2, 0.3);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const cy = face.y - face.w * 0.95;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: cy,
          transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * enter})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: px(c, 16),
          fontFamily: FONT.bold,
        }}
      >
        <div style={{ fontSize: px(c, 52), fontWeight: 900, color: '#fff', textShadow: '0 6px 20px rgba(0,0,0,0.6)' }}>
          {topText}
        </div>
        <div
          style={{
            background: '#fff',
            color: '#111',
            fontSize: px(c, 56),
            fontWeight: 900,
            padding: `${px(c, 12)}px ${px(c, 36)}px`,
            borderRadius: px(c, 18),
            transform: `scale(${boxReveal})`,
            boxShadow: '0 16px 40px rgba(0,0,0,0.3)',
          }}
        >
          {boxText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. Red Collage Poster ----------
export const RedCollage: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'DIRECTOR').toUpperCase();
  const enter = e('back.out(1.5)', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y - face.w * 0.8;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * enter})`,
          fontFamily: FONT.bold,
          fontSize: px(c, 240),
          fontWeight: 900,
          color: '#d62828',
          letterSpacing: px(c, -4),
          textShadow: '0 0 50px rgba(214,40,40,0.7)',
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6. Pastel Word ----------
export const PastelWord: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'STUDIO').toUpperCase();
  const enter = e('back.out(1.4)', t, 0, 0.42);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y - face.w * 0.85;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * enter})`,
          fontFamily: FONT.bold,
          fontSize: px(c, 220),
          fontWeight: 900,
          color: '#fff',
          letterSpacing: px(c, -3),
          textShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. Crayon Write & Underline ----------
export const CrayonWrite: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'IMPACT').toUpperCase();
  const writeP = e('power2.out', t, 0, 0.5);
  const lineP = e('power2.out', t, 0.55, 0.3);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y - face.w * 0.85;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: 'translate(-50%, -50%) rotate(-4deg)',
          fontFamily: FONT.bold,
          fontSize: px(c, 160),
          fontWeight: 900,
          color: '#e63946',
          clipPath: `inset(0 ${(1 - writeP) * 100}% 0 0)`,
          textShadow: '0 6px 24px rgba(230,57,70,0.4)',
        }}
      >
        {word}
        {/* Underline path */}
        <div
          style={{
            position: 'absolute',
            bottom: px(c, -14),
            left: 0,
            width: `${lineP * 100}%`,
            height: px(c, 12),
            background: '#e63946',
            borderRadius: px(c, 6),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8. Scribble (Marker Doodles) ----------
export const Scribble: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d, face } = c;
  const draw = e('power2.out', t, 0, 0.5);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const color = str(c, 'color', '#f1c40f');
  const rx = face.w * 0.8;
  const ry = face.w * 1.1;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        {/* Marker oval loop around head */}
        <ellipse
          cx={face.x}
          cy={face.y}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={color}
          strokeWidth={px(c, 10)}
          strokeDasharray="2000"
          strokeDashoffset={(1 - draw) * 2000}
          strokeLinecap="round"
          transform={`rotate(-6 ${face.x} ${face.y})`}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- 9. Timeline (NLE Interface) ----------
export const Timeline: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d } = c;
  const enter = e('expo.out', t, 0, 0.4);
  const playheadX = (t / d) * W;
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Top REC Indicator */}
      <div
        style={{
          position: 'absolute',
          top: H * 0.06,
          left: px(c, 60),
          display: 'flex',
          alignItems: 'center',
          gap: px(c, 16),
          fontFamily: FONT.mono,
          fontSize: px(c, 28),
          color: '#fff',
        }}
      >
        <div
          style={{
            width: px(c, 20),
            height: px(c, 20),
            borderRadius: '50%',
            background: Math.floor(t * 2) % 2 === 0 ? '#ff2a2a' : 'transparent',
          }}
        />
        <span>REC [00:0{Math.floor(t)}:{(Math.floor(t * 30) % 30).toString().padStart(2, '0')}]</span>
      </div>

      {/* Bottom Timeline Tracks */}
      <div
        style={{
          position: 'absolute',
          bottom: px(c, 80),
          left: px(c, 40),
          right: px(c, 40),
          height: px(c, 220),
          background: 'rgba(18,18,22,0.92)',
          borderRadius: px(c, 28),
          backdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255,255,255,0.14)',
          overflow: 'hidden',
          padding: px(c, 24),
          transform: `translateY(${(1 - enter) * px(c, 100)}px)`,
        }}
      >
        <div style={{ display: 'flex', gap: px(c, 12), height: '100%' }}>
          <div style={{ flex: 1, background: '#3a86ff', borderRadius: px(c, 12) }} />
          <div style={{ flex: 1.5, background: '#8338ec', borderRadius: px(c, 12) }} />
          <div style={{ flex: 1, background: '#ff006e', borderRadius: px(c, 12) }} />
          <div style={{ flex: 0.8, background: '#fb5607', borderRadius: px(c, 12) }} />
        </div>
        {/* Playhead */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: playheadX * 0.8,
            width: px(c, 4),
            background: '#ffbe0b',
            boxShadow: '0 0 10px #ffbe0b',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 10. LED Matrix Sign ----------
export const LedSign: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'MOTION').toUpperCase();
  const enter = e('expo.out', t, 0, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y - face.w * 0.95;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) scale(${enter})`,
          background: '#0a0a0c',
          padding: `${px(c, 24)}px ${px(c, 56)}px`,
          borderRadius: px(c, 24),
          border: '3px solid #222',
          boxShadow: '0 0 50px rgba(255,146,48,0.3)',
          fontFamily: FONT.mono,
          fontSize: px(c, 96),
          fontWeight: 900,
          color: '#ff9230',
          letterSpacing: px(c, 10),
          textShadow: '0 0 20px #ff9230, 0 0 40px #ff6600',
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 11. Shortcut Rain ----------
export const ShortcutRain: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d } = c;
  const keys = str(c, 'text', '⌘|⌥|⇧|↵|ESC|TAB|SPACE|DEL|A|V').split('|');
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {keys.map((k, i) => {
        const speed = 600 + (i % 5) * 180;
        const startX = px(c, 80) + ((i * px(c, 95)) % (W - px(c, 160)));
        const y = -px(c, 100) + ((t * speed + i * 220) % (H + px(c, 200)));
        const rot = (i * 27 + t * 45) % 360;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: startX,
              top: y,
              transform: `rotate(${rot}deg)`,
              width: px(c, 90),
              height: px(c, 86),
              background: '#f0f0f4',
              borderRadius: px(c, 20),
              boxShadow: '0 12px 24px rgba(0,0,0,0.35), inset 0 -4px 0 #b0b0bc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT.mono,
              fontSize: px(c, 36),
              fontWeight: 800,
              color: '#222',
            }}
          >
            {k}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Registry Exports
export const HUGE_STRIKE: FxDef = {
  desc: 'A giant serif word fills the wall behind you then gets crossed out',
  options: 'text (8 HOURS)',
  Behind: HugeStrike,
};

export const COVER_STAR: FxDef = {
  desc: 'You become a magazine cover star with bold masthead behind head',
  options: 'text (VOGUE / TIME)',
  Behind: CoverStar,
};

export const SPLIT_HEADLINE: FxDef = {
  desc: 'A clean headline card slides down and pushes you down',
  options: 'text (Line 1 / Line 2)',
  Screen: SplitHeadline,
};

export const HEADLINE_BOX: FxDef = {
  desc: 'Two-line headline with the second line in a white highlighted box',
  options: 'text (Top Line / Highlighted Box)',
  Front: HeadlineBox,
};

export const RED_COLLAGE: FxDef = {
  desc: 'B&W person with a giant red poster word and typography',
  options: 'text (EDIT)',
  person: () => 'grayscale(100%) contrast(120%)',
  Behind: RedCollage,
};

export const PASTEL_WORD: FxDef = {
  desc: 'Pastel background with giant white word behind head',
  options: 'text (REELS)',
  Behind: PastelWord,
};

export const CRAYON_WRITE: FxDef = {
  desc: 'Red crayon writes your word behind your head and underlines it',
  options: 'text (NOBODY)',
  Behind: CrayonWrite,
};

export const SCRIBBLE: FxDef = {
  desc: 'Hand-drawn marker doodle loops around head',
  options: 'color (#f1c40f)',
  Front: Scribble,
};

export const TIMELINE: FxDef = {
  desc: 'Video editing timeline interface with REC counter and playhead',
  Behind: Timeline,
};

export const LED_SIGN: FxDef = {
  desc: 'Glowing LED matrix sign typing out letters in the dark',
  options: 'text (MOTION)',
  Behind: LedSign,
};

export const SHORTCUT_RAIN: FxDef = {
  desc: 'Keyboard keycaps rain down behind you',
  Behind: ShortcutRain,
};
