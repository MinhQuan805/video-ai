import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import captionsData from '../../../../paper/2026/2026-11-28/captions.json';
import { Scene01Hook } from '../../../../paper/2026/2026-11-28/src/scenes/Scene01Hook';
import { Scene02Payoff } from '../../../../paper/2026/2026-11-28/src/scenes/Scene02Payoff';
import { Scene03Project01 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene03Project01';
import { Scene04Project02 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene04Project02';
import { Scene05Project03 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene05Project03';
import { Scene06Project04 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene06Project04';
import { Scene07Project05 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene07Project05';
import { Scene08Outro } from '../../../../paper/2026/2026-11-28/src/scenes/Scene08Outro';
import { easeOut, FONTS, PAPER_ACCENT, PAPER_BG, PAPER_INK, ProgressPillBar } from '../../../../paper/2026/2026-11-28/src/scenes/common';

export const TOTAL_DURATION_LONG_1204 = 1731;

interface CaptionWord { text: string; start_frame: number; end_frame: number; }
interface CaptionPhrase { id: number; start_frame: number; end_frame: number; words: CaptionWord[]; }
const phrases = captionsData as CaptionPhrase[];

const LongCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = phrases.find((p) => frame >= p.start_frame && frame < p.end_frame);
  if (!active) return null;
  const enter = easeOut(frame - active.start_frame, 0, 6);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: 800,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [8, 0])}px)`,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 14px', textAlign: 'center' }}>
        {active.words.map((w, idx) => {
          const next = active.words[idx + 1];
          const isActive = frame >= w.start_frame && frame < (next ? next.start_frame : active.end_frame);
          return (
            <span
              key={`${active.id}-${idx}`}
              style={{
                fontFamily: FONTS.inter,
                fontSize: 44,
                fontWeight: 900,
                color: isActive ? PAPER_ACCENT : PAPER_INK,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Long-Video 2026-12-04 (1920x1080 16:9 YouTube, derived from 2026-11-28)
 */
export const LongVideo1204: React.FC = () => {
  const frame = useCurrentFrame();
  const activeProject: 1 | 2 | 3 | 4 | 5 =
    frame < 472 ? 1 : frame < 794 ? 2 : frame < 1007 ? 3 : frame < 1226 ? 4 : 5;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER_BG }}>
      <Img
        src={staticFile('background/paper background 1.png')}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* Left Column: Speaker Card */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 48,
          width: 680,
          height: 984,
          borderRadius: 32,
          overflow: 'hidden',
          border: '1.5px solid rgba(26,24,22,0.08)',
          boxShadow: '0 16px 40px rgba(26,24,22,0.14)',
        }}
      >
        <OffthreadVideo
          src={staticFile('paper/2026-11-28/raw/Raw.mp4')}
          volume={0.85}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 78%' }}
        />
      </div>

      {/* Right Column: Motion Graphics Stage */}
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 0,
          width: 1160,
          height: 1080,
          overflow: 'hidden',
        }}
      >
        {frame >= 232 && frame < 1610 && (
          <ProgressPillBar activeProject={activeProject} top={48} opacity={1} />
        )}
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: -20,
            width: 1080,
            height: 1920,
            transform: 'scale(0.86)',
            transformOrigin: '540px 560px',
          }}
        >
          <Sequence from={0} durationInFrames={115}><Scene01Hook /></Sequence>
          <Sequence from={115} durationInFrames={117}><Scene02Payoff /></Sequence>
          <Sequence from={232} durationInFrames={240}><Scene03Project01 /></Sequence>
          <Sequence from={472} durationInFrames={322}><Scene04Project02 /></Sequence>
          <Sequence from={794} durationInFrames={213}><Scene05Project03 /></Sequence>
          <Sequence from={1007} durationInFrames={219}><Scene06Project04 /></Sequence>
          <Sequence from={1226} durationInFrames={384}><Scene07Project05 /></Sequence>
          <Sequence from={1610} durationInFrames={121}><Scene08Outro /></Sequence>
        </div>
      </div>

      <LongCaptions />
    </AbsoluteFill>
  );
};
