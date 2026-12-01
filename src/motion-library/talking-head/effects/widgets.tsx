import React from 'react';
import { AbsoluteFill } from 'remotion';
import { e, FxCtx, FxDef, lerp, opt, str } from '../lib/core';
import { FONT } from '../lib/fonts';
import { px, smoked } from '../lib/layout';

// ---------- 1. The Bill (Receipt) ----------
export const Bill: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d } = c;
  const rawText = str(c, 'text', 'ORDER #1024|1x locked-on|1x spotlight|1x lean-in|cut the dead air|TOTAL: 1 PROMPT');
  const lines = rawText.split('|');
  const pw = px(c, 520);
  const pad = px(c, 40);
  const lh = px(c, 46);
  const totalH = pad * 2 + lh * (lines.length + 1);

  // Progressive reveal as receipt rolls out
  const rollP = e('power2.out', t, 0, d * 0.7);
  const visibleH = totalH * rollP;
  const out = 1 - e('power2.in', t, d - 0.25, 0.25);
  const cx = W / 2;
  const slotY = H * 0.08;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Wall slot dispenser */}
      <div
        style={{
          position: 'absolute',
          left: cx - pw * 0.58,
          top: slotY - px(c, 16),
          width: pw * 1.16,
          height: px(c, 32),
          borderRadius: px(c, 16),
          background: '#18181c',
          border: '2px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
          zIndex: 2,
        }}
      />
      {/* Paper Receipt */}
      {visibleH > 10 && (
        <div
          style={{
            position: 'absolute',
            left: cx - pw / 2,
            top: slotY,
            width: pw,
            height: visibleH,
            background: '#faf6ee',
            color: '#1a1918',
            fontFamily: FONT.mono,
            padding: `${pad}px ${pad}px`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
          }}
        >
          {lines.map((ln, i) => {
            const isTotal = i === lines.length - 1;
            return (
              <div
                key={i}
                style={{
                  fontSize: isTotal ? px(c, 26) : px(c, 24),
                  fontWeight: isTotal ? 700 : 500,
                  borderTop: isTotal ? '2px dashed #999' : undefined,
                  paddingTop: isTotal ? px(c, 12) : px(c, 4),
                  paddingBottom: px(c, 4),
                  letterSpacing: isTotal ? -0.5 : 0,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{ln}</span>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 2. Messages (iMessage Stack) ----------
export const Messages: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d } = c;
  const raw = str(c, 'text', 'how did you edit this??|wait, which app is this?|can you send me the template?|AI Motion Studio');
  const msgs = raw.split('|');
  const n = msgs.length;
  const gap = Math.min(0.35, (d * 0.65) / Math.max(1, n));
  const pops = msgs.map((_, i) => 0.15 + i * gap);
  const bottom = H * opt(c, 'y', 0.62);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const bw = px(c, 680);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {msgs.map((msg, i) => {
        if (t < pops[i]) return null;
        const p = e('back.out(1.8)', t, pops[i], 0.28);
        const stackOffset = msgs.slice(i + 1).reduce((acc, _, j) => {
          const idx = i + 1 + j;
          return acc + (t >= pops[idx] ? e('expo.out', t, pops[idx], 0.25) * px(c, 105) : 0);
        }, 0);
        const y = bottom - stackOffset;
        const isSelf = i === msgs.length - 1;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: isSelf ? W - bw - px(c, 60) : px(c, 60),
              top: y,
              maxWidth: bw,
              padding: `${px(c, 20)}px ${px(c, 32)}px`,
              borderRadius: px(c, 36),
              borderBottomLeftRadius: !isSelf ? px(c, 8) : px(c, 36),
              borderBottomRightRadius: isSelf ? px(c, 8) : px(c, 36),
              background: isSelf ? '#007aff' : 'rgba(240, 240, 245, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              color: isSelf ? '#fff' : '#000',
              fontFamily: FONT.ui,
              fontSize: px(c, 30),
              fontWeight: 500,
              boxShadow: '0 12px 36px rgba(0,0,0,0.22)',
              transform: `scale(${p}) translateY(${(1 - p) * px(c, 40)}px)`,
              transformOrigin: isSelf ? '100% 100%' : '0% 100%',
            }}
          >
            {msg}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 3. Apple Toggles ----------
export const AppleToggles: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const rows = str(c, 'text', 'Clean cutout|Audio auto-sync|Zero manual editing').split('|');
  const ticks = rows.map((_, i) => 0.45 + 0.38 * i);
  const cw = px(c, 760);
  const rh = px(c, 110);
  const ch = rh * rows.length;
  const pop = e('back.out(1.5)', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const cy = face.y - face.w * 0.95 - ch / 2;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: (W - cw) / 2,
          top: Math.max(px(c, 140), cy),
          width: cw,
          borderRadius: px(c, 38),
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: '0 28px 70px rgba(0,0,0,0.32)',
          transform: `scale(${0.75 + 0.25 * pop})`,
          overflow: 'hidden',
          fontFamily: FONT.ui,
        }}
      >
        {rows.map((row, i) => {
          const isOn = t >= ticks[i];
          const toggleProgress = isOn ? e('expo.out', t, ticks[i], 0.25) : 0;
          return (
            <div
              key={i}
              style={{
                height: rh,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: `0 ${px(c, 36)}px`,
                borderBottom: i < rows.length - 1 ? '1px solid rgba(0,0,0,0.08)' : undefined,
              }}
            >
              <span style={{ fontSize: px(c, 32), fontWeight: 600, color: '#1c1c1e' }}>{row}</span>
              {/* Apple Toggle Switch */}
              <div
                style={{
                  width: px(c, 96),
                  height: px(c, 56),
                  borderRadius: px(c, 28),
                  background: isOn ? `rgb(${lerp(230, 52, toggleProgress)}, ${lerp(230, 199, toggleProgress)}, ${lerp(235, 89, toggleProgress)})` : '#e6e6eb',
                  position: 'relative',
                  transition: 'background 0.2s',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: px(c, 4),
                    left: px(c, 4) + toggleProgress * px(c, 40),
                    width: px(c, 48),
                    height: px(c, 48),
                    borderRadius: '50%',
                    background: '#fff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4. Reject Stamp ----------
export const RejectStamp: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'REJECTED').toUpperCase();
  const color = str(c, 'color', '#d62828');
  const impact = e('power4.in', t, 0, 0.16);
  const hold = 1 - e('power2.in', t, d - 0.2, 0.2);
  const scale = lerp(2.8, 1.0, impact);
  const y = face.y + face.w * 0.8;

  return (
    <AbsoluteFill style={{ opacity: hold, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) rotate(-12deg) scale(${scale})`,
          border: `${px(c, 12)}px solid ${color}`,
          borderRadius: px(c, 24),
          padding: `${px(c, 16)}px ${px(c, 48)}px`,
          color,
          fontFamily: FONT.bold,
          fontSize: px(c, 96),
          fontWeight: 900,
          letterSpacing: px(c, 6),
          textTransform: 'uppercase',
          boxShadow: impact >= 0.95 ? `0 0 ${px(c, 40)}px rgba(214,40,40,0.5)` : undefined,
          opacity: Math.min(1, t / 0.05),
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. Countdown Flip ----------
export const CountdownFlip: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const fromNum = opt(c, 'from', 3);
  const seg = d / fromNum;
  const idx = Math.min(fromNum - 1, Math.floor(t / seg));
  const currentNum = fromNum - idx;
  const flipProgress = e('power2.inOut', t - idx * seg, 0, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const tw = px(c, 280);
  const th = px(c, 360);
  const cy = face.y - face.w * 1.15;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: (W - tw) / 2,
          top: Math.max(px(c, 100), cy),
          width: tw,
          height: th,
          borderRadius: px(c, 32),
          background: '#1c1c20',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
          perspective: 1000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Top Half */}
        <div
          style={{
            height: th / 2,
            background: '#24242a',
            borderBottom: '2px solid #111',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span style={{ fontSize: px(c, 240), fontWeight: 900, color: '#f5f0e6', fontFamily: FONT.bold, transform: `translateY(${px(c, 60)}px)` }}>
            {currentNum}
          </span>
        </div>
        {/* Bottom Half with 3D Flip */}
        <div
          style={{
            height: th / 2,
            background: '#1e1e24',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            overflow: 'hidden',
            transformOrigin: '50% 0%',
            transform: `rotateX(${(1 - flipProgress) * 90}deg)`,
          }}
        >
          <span style={{ fontSize: px(c, 240), fontWeight: 900, color: '#f5f0e6', fontFamily: FONT.bold, transform: `translateY(-${px(c, 120)}px)` }}>
            {currentNum}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6. Tape Label ----------
export const TapeLabel: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const text = str(c, 'text', 'AUTOMATED MOTION').toUpperCase();
  const pop = e('back.out(2.0)', t, 0, 0.25);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const y = face.y + face.w * 1.5;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: y,
          transform: `translate(-50%, -50%) rotate(-3deg) scale(${pop})`,
          background: '#f8d12d',
          color: '#1a1917',
          padding: `${px(c, 14)}px ${px(c, 48)}px`,
          fontFamily: FONT.bold,
          fontSize: px(c, 48),
          fontWeight: 900,
          letterSpacing: px(c, 2),
          boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
          borderLeft: '4px dashed rgba(0,0,0,0.3)',
          borderRight: '4px dashed rgba(0,0,0,0.3)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. Tap (Follow Button) ----------
export const TapButton: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const at = opt(c, 'at', d * 0.45);
  const isFollowing = t >= at;
  const pop = e('back.out(1.6)', t, 0, 0.3);
  const tapBounce = isFollowing ? 1 - 0.14 * Math.sin(Math.min(1, (t - at) / 0.25) * Math.PI) : 1;
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const bw = px(c, 340);
  const bh = px(c, 90);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: face.y + face.w * 1.6,
          transform: `translate(-50%, -50%) scale(${pop * tapBounce})`,
          width: bw,
          height: bh,
          borderRadius: bh / 2,
          background: isFollowing ? '#7c5cff' : '#0095f6',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT.ui,
          fontSize: px(c, 32),
          fontWeight: 700,
          boxShadow: '0 16px 40px rgba(0,0,0,0.28)',
        }}
      >
        {isFollowing ? '✓ Following' : '+ Follow'}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8. Checklist / Todo ----------
export const ChecklistCard: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const items = str(c, 'text', 'Face tracked smoothly|AI person cutout|Cinematic lighting|Rendered 4K 60fps').split('|');
  const n = items.length;
  const ticks = items.map((_, i) => 0.35 + ((d - 0.6) * (i + 1)) / n);
  const pop = e('back.out(1.5)', t, 0, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const cw = px(c, 780);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: (W - cw) / 2,
          top: face.y + face.w * 1.35,
          width: cw,
          ...smoked(c, 36),
          padding: `${px(c, 32)}px ${px(c, 40)}px`,
          transform: `scale(${pop})`,
        }}
      >
        <div style={{ fontSize: px(c, 24), color: '#d97757', fontWeight: 800, letterSpacing: 1.5, marginBottom: px(c, 16), textTransform: 'uppercase' }}>
          {str(c, 'title', 'Production Checklist')}
        </div>
        {items.map((it, i) => {
          const isDone = t >= ticks[i];
          const checkP = isDone ? e('back.out(2)', t, ticks[i], 0.2) : 0;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: px(c, 20), padding: `${px(c, 12)}px 0` }}>
              <div
                style={{
                  width: px(c, 42),
                  height: px(c, 42),
                  borderRadius: px(c, 12),
                  border: isDone ? 'none' : '2px solid rgba(255,255,255,0.3)',
                  background: isDone ? '#34c759' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: px(c, 24),
                  fontWeight: 900,
                  transform: `scale(${isDone ? checkP : 1})`,
                }}
              >
                {isDone ? '✓' : ''}
              </div>
              <span style={{ fontSize: px(c, 30), fontWeight: 600, color: isDone ? '#fff' : 'rgba(255,255,255,0.6)' }}>
                {it}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 9. Social Comment Box ----------
export const CommentBox: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const word = str(c, 'text', 'motion').toLowerCase();
  const pop = e('back.out(1.4)', t, 0, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const cw = px(c, 740);
  const ch = px(c, 200);
  const cy = face.y - face.w * 1.05 - ch / 2;
  const hasHeart = t >= 0.7;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: (W - cw) / 2,
          top: Math.max(px(c, 120), cy),
          width: cw,
          height: ch,
          borderRadius: px(c, 36),
          background: 'rgba(28,28,34,0.92)',
          backdropFilter: 'blur(24px)',
          border: '1.5px solid rgba(255,255,255,0.15)',
          padding: `${px(c, 24)}px ${px(c, 32)}px`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
          transform: `scale(${pop})`,
          fontFamily: FONT.ui,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: px(c, 16) }}>
            <div style={{ width: px(c, 52), height: px(c, 52), borderRadius: '50%', background: '#444' }} />
            <div>
              <div style={{ fontSize: px(c, 26), fontWeight: 700, color: '#fff' }}>@viewer</div>
              <div style={{ fontSize: px(c, 22), color: 'rgba(255,255,255,0.5)' }}>1m ago</div>
            </div>
          </div>
          <div style={{ fontSize: px(c, 36), color: hasHeart ? '#ff2d55' : 'rgba(255,255,255,0.3)', transform: hasHeart ? 'scale(1.2)' : 'scale(1)' }}>
            ♥
          </div>
        </div>
        <div style={{ fontSize: px(c, 32), fontWeight: 600, color: '#fff' }}>
          Commented: <span style={{ color: '#d97757' }}>&ldquo;{word}&rdquo;</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Exports for Registry
export const THE_BILL: FxDef = {
  desc: 'Prints every instruction like a receipt ticket from the ceiling',
  options: 'text (ORDER #1021|...)',
  Behind: Bill,
};

export const MESSAGES: FxDef = {
  desc: 'iMessage bubbles popping in and stacking up above chest',
  options: 'text (bubble1|bubble2|...)',
  Front: Messages,
};

export const APPLE_TOGGLES: FxDef = {
  desc: 'iPhone settings toggles card flipping green above or below head',
  options: 'text (row1|row2|...)',
  Behind: AppleToggles,
};

export const REJECT_STAMP: FxDef = {
  desc: 'A big red stamp slams onto the screen with camera impact',
  options: 'text (REJECTED), color (#d62828)',
  Screen: RejectStamp,
};

export const COUNTDOWN_FLIP: FxDef = {
  desc: 'A 3, 2, 1 3D flip clock above your head',
  options: 'from (3)',
  Behind: CountdownFlip,
};

export const TAPE_LABEL: FxDef = {
  desc: 'A strip of yellow caution/label tape stuck across your chest',
  options: 'text (AUTOMATED MOTION)',
  Front: TapeLabel,
};

export const TAP: FxDef = {
  desc: 'A Follow button pops up, clicks, and flips to Following',
  options: 'at (seconds)',
  Front: TapButton,
};

export const CHECKLIST: FxDef = {
  desc: 'A motion task list builds under your chin: each step spins then ticks green',
  options: 'text (step1|step2|...)',
  Front: ChecklistCard,
};

export const COMMENT_BOX: FxDef = {
  desc: 'An Instagram comments card above your head with hearts and keywords',
  options: 'text (keyword)',
  Behind: CommentBox,
};
