import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp, e, FxCtx, FxDef, str } from '../lib/core';
import { FONT } from '../lib/fonts';
import { px } from '../lib/layout';

// ---------- 1. Pause Point (Freeze & Arrow) ----------
export const PausePoint: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const draw = e('expo.out', t, 0.15, 0.35);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const arrowTargetX = face.x + face.w * 0.45;
  const arrowTargetY = face.y;
  const arrowStartX = arrowTargetX + px(c, 240);
  const arrowStartY = arrowTargetY - px(c, 180);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Top Left PAUSE Badge */}
      <div
        style={{
          position: 'absolute',
          top: px(c, 80),
          left: px(c, 60),
          background: 'rgba(0,0,0,0.75)',
          padding: `${px(c, 12)}px ${px(c, 28)}px`,
          borderRadius: px(c, 16),
          display: 'flex',
          alignItems: 'center',
          gap: px(c, 14),
          fontFamily: FONT.mono,
          color: '#fff',
          fontSize: px(c, 26),
          fontWeight: 800,
        }}
      >
        <div style={{ display: 'flex', gap: px(c, 6) }}>
          <div style={{ width: px(c, 6), height: px(c, 20), background: '#fff' }} />
          <div style={{ width: px(c, 6), height: px(c, 20), background: '#fff' }} />
        </div>
        <span>PAUSE</span>
      </div>

      {/* SVG Hand-drawn arrow */}
      <svg width={W} height="100%" style={{ position: 'absolute', inset: 0 }}>
        <path
          d={`M ${arrowStartX} ${arrowStartY} Q ${arrowStartX - px(c, 60)} ${arrowStartY + px(c, 120)} ${arrowTargetX} ${arrowTargetY}`}
          fill="none"
          stroke="#ffbe0b"
          strokeWidth={px(c, 10)}
          strokeLinecap="round"
          strokeDasharray="600"
          strokeDashoffset={(1 - draw) * 600}
        />
        {draw >= 0.9 && (
          <polygon
            points={`${arrowTargetX},${arrowTargetY} ${arrowTargetX + px(c, 30)},${arrowTargetY - px(c, 24)} ${arrowTargetX + px(c, 12)},${arrowTargetY - px(c, 36)}`}
            fill="#ffbe0b"
          />
        )}
      </svg>
      {/* Label */}
      <div
        style={{
          position: 'absolute',
          left: arrowStartX + px(c, 20),
          top: arrowStartY - px(c, 20),
          background: '#ffbe0b',
          color: '#111',
          padding: `${px(c, 8)}px ${px(c, 24)}px`,
          borderRadius: px(c, 14),
          fontFamily: FONT.bold,
          fontSize: px(c, 30),
          fontWeight: 900,
          opacity: draw,
        }}
      >
        {str(c, 'label', 'KEY MOMENT')}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Uninstall (Glitch Breakdown) ----------
export const UninstallGlitch: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, H, t, d } = c;
  const p = clamp(t / d);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const jitter = Math.sin(t * 80) * px(c, 12) * p;

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      {/* Glitch Overlay Scanlines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 4px)',
          mixBlendMode: 'overlay',
        }}
      />
      {/* Glitch RGB shift pill bar */}
      <div
        style={{
          position: 'absolute',
          left: W / 2 + jitter,
          top: H * 0.75,
          transform: 'translate(-50%, -50%)',
          width: px(c, 640),
          height: px(c, 80),
          background: '#111',
          border: '2px solid #ff2a2a',
          borderRadius: px(c, 20),
          padding: px(c, 12),
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 0 40px rgba(255,42,42,0.5)',
        }}
      >
        <div style={{ height: '100%', width: `${p * 100}%`, background: '#ff2a2a', borderRadius: px(c, 12) }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3. Rabbit Hole (Tunnel Spin) ----------
export const RabbitHole: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d } = c;
  const enter = e('expo.out', t, 0, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const count = 5;

  return (
    <AbsoluteFill style={{ opacity: enter * out, pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const s = Math.pow(0.68, i) * (1 + (t * 0.4) % 0.4);
        const rot = i * 12 + t * 45;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              border: `${px(c, 8)}px solid rgba(255,255,255,${0.8 - i * 0.15})`,
              transform: `scale(${s}) rotate(${rot}deg)`,
              boxShadow: '0 0 30px rgba(255,255,255,0.2)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 4. Dot Reveal (Matrix Grid) ----------
export const DotReveal: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { t, d } = c;
  const p = clamp(t / (d * 0.5));
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);

  return (
    <AbsoluteFill style={{ opacity: (1 - p) * out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, #fff 1.5px, transparent 1.5px)',
          backgroundSize: `${px(c, 24)}px ${px(c, 24)}px`,
          opacity: 0.8,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- 5. Select Resize (Bounding Box Drag) ----------
export const SelectResize: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d, face } = c;
  const enter = e('expo.out', t, 0, 0.25);
  const scaleP = e('power2.inOut', t, 0.35, 0.45);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const curScale = 1.0 + 0.6 * scaleP;
  const text = str(c, 'text', '2X').toUpperCase();

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          top: face.y - face.w * 0.9,
          transform: `translate(-50%, -50%) scale(${enter * curScale})`,
          padding: `${px(c, 20)}px ${px(c, 48)}px`,
          border: '3px dashed #0095f6',
          background: 'rgba(0,149,246,0.15)',
          fontFamily: FONT.bold,
          fontSize: px(c, 90),
          fontWeight: 900,
          color: '#fff',
          textShadow: '0 8px 30px rgba(0,0,0,0.5)',
        }}
      >
        {text}
        {/* Handles */}
        <div style={{ position: 'absolute', top: -6, left: -6, width: 12, height: 12, background: '#0095f6' }} />
        <div style={{ position: 'absolute', top: -6, right: -6, width: 12, height: 12, background: '#0095f6' }} />
        <div style={{ position: 'absolute', bottom: -6, left: -6, width: 12, height: 12, background: '#0095f6' }} />
        <div style={{ position: 'absolute', bottom: -6, right: -6, width: 12, height: 12, background: '#0095f6' }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6. Wave Trim (Audio Waveform Collapse) ----------
export const WaveTrim: React.FC<{ c: FxCtx }> = ({ c }) => {
  const { W, t, d } = c;
  const enter = e('back.out(1.5)', t, 0, 0.35);
  const collapse = e('power3.inOut', t, 0.4, 0.4);
  const out = 1 - e('power2.in', t, d - 0.2, 0.2);
  const bars = 24;
  const trimWidth = px(c, 640) * (1 - 0.35 * collapse);

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: W / 2,
          bottom: px(c, 160),
          transform: `translateX(-50%) scale(${enter})`,
          width: trimWidth,
          height: px(c, 140),
          background: '#141418',
          borderRadius: px(c, 28),
          border: '1.5px solid rgba(255,255,255,0.2)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: px(c, 10),
          padding: `0 ${px(c, 30)}px`,
        }}
      >
        {Array.from({ length: bars }, (_, i) => {
          const isSilent = i >= 8 && i <= 14;
          const h = isSilent ? (1 - collapse) * px(c, 60) + px(c, 4) : Math.sin((i + t * 10) * 0.8) * px(c, 40) + px(c, 50);
          return (
            <div
              key={i}
              style={{
                width: px(c, 8),
                height: h,
                background: isSilent ? '#ff3b30' : '#34c759',
                borderRadius: px(c, 4),
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Registry Exports
export const PAUSE_POINT: FxDef = {
  desc: 'Freeze the frame and point at a key element with an arrow',
  Screen: PausePoint,
};

export const UNINSTALL: FxDef = {
  desc: 'Glitch horizontal scanline and pixelation breakdown',
  Screen: UninstallGlitch,
};

export const RABBIT_HOLE: FxDef = {
  desc: 'Infinite recursive spinning video frame tunnel',
  Screen: RabbitHole,
};

export const DOT_REVEAL: FxDef = {
  desc: 'Halftone dot matrix reveals into full picture',
  Screen: DotReveal,
};

export const SELECT_RESIZE: FxDef = {
  desc: 'Bounding box with handles drags a number larger',
  options: 'text (2X)',
  Front: SelectResize,
};

export const WAVE_TRIM: FxDef = {
  desc: 'Audio waveform trimming dead air on screen',
  Front: WaveTrim,
};
