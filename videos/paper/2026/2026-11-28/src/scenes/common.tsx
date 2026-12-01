import React from 'react';
import { Img, interpolate, spring, staticFile } from 'remotion';
import { getGsapEase } from '@/motion/gsap';
import { COLORS, FONTS, SHADOWS, SPRING_PRESETS } from '@/motion-library/core/tokens';
import { FaIcon } from '@/shared/FaIcon';

export { COLORS, FONTS, SHADOWS, SPRING_PRESETS, FaIcon };

export const FPS = 30;
export const msToFrame = (ms: number) => Math.round((ms * FPS) / 1000);

// Sample-matched palette constants (PAPER_INK supports CSS variable override for Talking-Head)
export const PAPER_INK = 'var(--paper-ink, #1E1D1B)';
export const CARD_INK = '#1E1D1B';
export const PAPER_ACCENT = '#C85228';
export const PAPER_BG = '#FAF8F5';
export const PAPER_MUTED = 'rgba(30, 29, 27, 0.45)';

// Silky Apple-grade GSAP easings
const EASE_OUT = getGsapEase('power3.out');
const EASE_EXPO = getGsapEase('expo.out');
const EASE_BACK = getGsapEase('back.out(1.38)');
const EASE_IO = getGsapEase('power2.inOut');

export const easeOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

export const easeExpo = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EXPO,
  });

export const easeBack = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_BACK,
  });

export const easeIO = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IO,
  });

export const springVal = (f: number, delay = 0, config = { damping: 18, mass: 0.9, stiffness: 150 }) =>
  spring({
    frame: Math.max(0, f - delay),
    fps: FPS,
    config,
  });

/**
 * Split vs Fullscreen schedule (100% matched to sample.mp4):
 * - Scene 1 Hook (0..115): SPLIT
 * - Scene 2 Payoff (115..232): FULLSCREEN
 * - Scene 3 Project 01 (232..472): SPLIT
 * - Scene 4 Project 02:
 *   + 4A Title (472..520): SPLIT
 *   + 4B 3D Folder (520..651): FULLSCREEN
 *   + 4C Chat Query (651..794): SPLIT
 * - Scene 5 Project 03:
 *   + 5A Title + 5B 21:00 Cards (794..940): FULLSCREEN
 *   + 5C Weekly Chart (940..1007): SPLIT
 * - Scene 6 Project 04:
 *   + 6A Title + 6B Sample Articles -> Claude (1007..1105): SPLIT
 *   + 6C Brand Kit + Website (1105..1226): FULLSCREEN
 * - Scene 7 Project 05:
 *   + 7A Title + 7B 3D Bookshelf (1226..1424): FULLSCREEN
 *   + 7C Library Query (1424..1610): SPLIT
 * - Scene 8 Outro (1610..1731): FULLSCREEN
 */
const FULLSCREEN_RANGES: Array<[number, number]> = [
  [115, 232],
  [520, 651],
  [794, 940],
  [1105, 1424],
  [1610, 1735],
];

export const isSplitMode = (frame: number): boolean => {
  for (const [start, end] of FULLSCREEN_RANGES) {
    if (frame >= start && frame < end) return false;
  }
  return true;
};

export const getSpeakerOpacity = (frame: number): number => {
  const FADE = 10;
  let opacity = 1;
  for (const [start, end] of FULLSCREEN_RANGES) {
    if (frame >= start - FADE && frame < start) {
      opacity = Math.min(opacity, 1 - easeIO(frame, start - FADE, start));
    } else if (frame >= start && frame < end) {
      opacity = 0;
    } else if (frame >= end && frame < end + FADE) {
      opacity = Math.min(opacity, easeIO(frame, end, end + FADE));
    }
  }
  return opacity;
};

/** Top 01..05 Progress Pill Bar (visible during Projects 01..05) */
export const ProgressPillBar: React.FC<{
  activeProject: 1 | 2 | 3 | 4 | 5;
  top?: number;
  opacity?: number;
}> = ({ activeProject, top = 108, opacity = 1 }) => {
  const f = useCurrentFrameShim();
  void f;
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        gap: 14,
        zIndex: 80,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {[1, 2, 3, 4, 5].map((num) => {
        const isActive = num === activeProject;
        const label = `0${num}`;
        return (
          <div
            key={num}
            style={{
              width: 64,
              height: 54,
              borderRadius: 15,
              backgroundColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.72)',
              border: isActive
                ? `2.5px solid ${PAPER_ACCENT}`
                : '1.5px solid rgba(30, 29, 27, 0.12)',
              boxShadow: isActive
                ? '0 6px 18px rgba(200, 82, 40, 0.20)'
                : '0 2px 8px rgba(30, 29, 27, 0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.inter,
              fontSize: 24,
              fontWeight: isActive ? 800 : 700,
              color: isActive ? CARD_INK : 'rgba(30, 29, 27, 0.42)',
              transform: isActive ? 'scale(1.06)' : 'scale(1)',
            }}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
};

function useCurrentFrameShim() {
  return 0;
}

/** Official Claude Logo Tile from public/icon/claude.png */
export const AiHubTile: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 94,
  style,
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        backgroundColor: '#FFFFFF',
        border: '1.5px solid rgba(30, 29, 27, 0.08)',
        boxShadow: '0 10px 26px rgba(30, 29, 27, 0.10), 0 2px 6px rgba(30, 29, 27, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <Img
        src={staticFile('icon/claude.png')}
        style={{
          width: size * 0.66,
          height: size * 0.66,
          objectFit: 'contain',
        }}
      />
    </div>
  );
};

export type ProjectTileKind = 'dashboard' | 'folder' | 'checklist' | 'brand' | 'books';

/** Five iconic rounded-square tiles matching sample.mp4 */
export const ProjectTile: React.FC<{
  kind: ProjectTileKind;
  size?: number;
  checked?: boolean;
  checkProgress?: number;
  style?: React.CSSProperties;
}> = ({ kind, size = 94, checked = false, checkProgress = 1, style }) => {
  const radius = Math.round(size * 0.24);
  const inner = size * 0.68;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: '#FFFFFF',
        border: '1.5px solid rgba(30, 29, 27, 0.09)',
        boxShadow: '0 10px 24px rgba(30, 29, 27, 0.10), 0 2px 5px rgba(30, 29, 27, 0.04)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {kind === 'dashboard' && (
        <svg width={inner} height={inner} viewBox="0 0 60 60">
          <rect x={4} y={8} width={52} height={44} rx={8} fill="#FFFFFF" stroke={CARD_INK} strokeWidth={3} />
          <line x1={4} y1={19} x2={56} y2={19} stroke={CARD_INK} strokeWidth={2.5} />
          <circle cx={12} cy={13.5} r={2} fill={PAPER_ACCENT} />
          <circle cx={19} cy={13.5} r={2} fill="#D97706" />
          <circle cx={26} cy={13.5} r={2} fill="#2E7D74" />
          <rect x={12} y={32} width={8} height={14} rx={2} fill="#2E7D74" />
          <rect x={25} y={25} width={8} height={21} rx={2} fill="#EAB308" />
          <rect x={38} y={29} width={8} height={17} rx={2} fill={PAPER_ACCENT} />
        </svg>
      )}

      {kind === 'folder' && (
        <svg width={inner} height={inner} viewBox="0 0 60 60">
          <path d="M6 15 C6 12 8 10 11 10 L23 10 L28 15 L50 15 C53 15 54 17 54 20 L54 46 C54 49 52 51 49 51 L11 51 C8 51 6 49 6 46 Z" fill="#4A7FB5" />
          <rect x={14} y={18} width={16} height={12} rx={2} fill="#FCD34D" transform="rotate(-6 22 24)" />
          <rect x={28} y={19} width={18} height={12} rx={2} fill="#FFFFFF" transform="rotate(4 37 25)" />
          <rect x={6} y={22} width={48} height={29} rx={5} fill="#7AA7D2" />
        </svg>
      )}

      {kind === 'checklist' && (
        <svg width={inner} height={inner} viewBox="0 0 60 60">
          <rect x={11} y={10} width={38} height={44} rx={6} fill="#FFFFFF" stroke={PAPER_INK} strokeWidth={3} />
          <rect x={21} y={6} width={18} height={8} rx={3} fill={PAPER_INK} />
          <circle cx={20} cy={24} r={3} fill="#10B981" />
          <line x1={27} y1={24} x2={41} y2={24} stroke={PAPER_INK} strokeWidth={3} strokeLinecap="round" />
          <circle cx={20} cy={34} r={3} fill={PAPER_ACCENT} />
          <line x1={27} y1={34} x2={39} y2={34} stroke={PAPER_INK} strokeWidth={3} strokeLinecap="round" />
          <circle cx={20} cy={44} r={3} fill="#9CA3AF" />
          <line x1={27} y1={44} x2={37} y2={44} stroke="#9CA3AF" strokeWidth={3} strokeLinecap="round" />
        </svg>
      )}

      {kind === 'brand' && (
        <svg width={inner} height={inner} viewBox="0 0 60 60">
          <rect x={7} y={7} width={21} height={21} rx={6} fill="#22304A" />
          <rect x={32} y={7} width={21} height={21} rx={6} fill="#E2603F" />
          <rect x={7} y={32} width={21} height={21} rx={6} fill="#EAD9B8" />
          <rect x={32} y={32} width={21} height={21} rx={6} fill="#A7C4A0" />
        </svg>
      )}

      {kind === 'books' && (
        <svg width={inner} height={inner} viewBox="0 0 60 60">
          <rect x={9} y={15} width={8} height={33} rx={2} fill="#2E7D74" />
          <rect x={19} y={11} width={8} height={37} rx={2} fill={PAPER_ACCENT} />
          <rect x={29} y={17} width={8} height={31} rx={2} fill="#22304A" />
          <rect x={39} y={13} width={9} height={35} rx={2} fill="#D97706" transform="rotate(6 43 30)" />
          <line x1={6} y1={49} x2={54} y2={49} stroke={CARD_INK} strokeWidth={3} strokeLinecap="round" />
        </svg>
      )}

      {checked && checkProgress > 0 && (
        <div
          style={{
            position: 'absolute',
            top: -10,
            right: -10,
            width: Math.round(size * 0.34),
            height: Math.round(size * 0.34),
            borderRadius: '50%',
            backgroundColor: PAPER_ACCENT,
            border: '2.5px solid #FFFFFF',
            boxShadow: '0 4px 10px rgba(200, 82, 40, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${checkProgress})`,
          }}
        >
          <FaIcon icon="check" size={Math.round(size * 0.17)} color="#FFFFFF" />
        </div>
      )}
    </div>
  );
};
