import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02Payoff } from './scenes/Scene02Payoff';
import { Scene03Project01 } from './scenes/Scene03Project01';
import { Scene04Project02 } from './scenes/Scene04Project02';
import { Scene05Project03 } from './scenes/Scene05Project03';
import { Scene06Project04 } from './scenes/Scene06Project04';
import { Scene07Project05 } from './scenes/Scene07Project05';
import { Scene08Outro } from './scenes/Scene08Outro';
import { PaperCaptions } from './PaperCaptions';
import { easeIO, getSpeakerOpacity, isSplitMode, PAPER_BG, ProgressPillBar } from './scenes/common';

export const TOTAL_DURATION_PAPER_1128 = 1731;

/**
 * Paper-Editorial 2026-11-28 (Complete 8-Scene Build: Hook + Projects 01–05 + Outro)
 * - Uses user's Paper Split-Screen framing (rounded lower card on paper background 1.jpg)
 * - Automatically toggles Split vs Fullscreen matching sample.mp4 1:1
 */
export const PaperVideo1128: React.FC = () => {
  const frame = useCurrentFrame();
  const speakerOpacity = getSpeakerOpacity(frame);
  const split = isSplitMode(frame);

  // Persistent Top 01..05 Progress Bar (Projects 01..05: f232 -> f1610)
  const pillBarOpacity =
    frame >= 232 && frame < 1610
      ? easeIO(frame, 232, 244) * (1 - easeIO(frame, 1600, 1610))
      : 0;
  const activeProject: 1 | 2 | 3 | 4 | 5 =
    frame < 472 ? 1 : frame < 794 ? 2 : frame < 1007 ? 3 : frame < 1226 ? 4 : 5;
  const pillTop = 215;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER_BG }}>
      {/* User Selected Paper Texture Background */}
      <Img
        src={staticFile('background/paper background 1.png')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
        }}
      />

      {/* Persistent Top 01..05 Progress Bar */}
      {pillBarOpacity > 0.01 && (
        <ProgressPillBar activeProject={activeProject} top={pillTop} opacity={pillBarOpacity} />
      )}

      {/* Bottom Rounded Talking-Head Card (Compact Lower Frame — extra upper stage room for motion graphics) */}
      <div
        style={{
          position: 'absolute',
          left: 130,
          top: 1120,
          width: 820,
          height: 800,
          borderRadius: '40px 40px 0 0',
          overflow: 'hidden',
          border: '1.5px solid rgba(26, 24, 22, 0.06)',
          boxShadow: '0 10px 36px rgba(26, 24, 22, 0.16)',
          opacity: speakerOpacity,
          transform: `translateY(${interpolate(speakerOpacity, [0, 1], [14, 0])}px)`,
          zIndex: 10,
        }}
      >
        <OffthreadVideo
          src={staticFile('paper/2026-11-28/raw/Raw.mp4')}
          volume={0.85}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 85%',
          }}
        />
      </div>

      {/* Motion Graphic Stage (Positioned safely below TikTok/Instagram top search bar y>=215) */}
      <AbsoluteFill
        style={{
          transform: split
            ? 'translateY(82px) scale(1.06)'
            : 'translateY(82px) scale(1.08)',
          transformOrigin: split ? '540px 535px' : '540px 625px',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        {/* Phase 1: Hook (0..232) */}
        <Sequence from={0} durationInFrames={115} name="Scene 01: Hook (Split)">
          <Scene01Hook />
        </Sequence>
        <Sequence from={115} durationInFrames={117} name="Scene 02: Payoff 95% (Fullscreen)">
          <Scene02Payoff />
        </Sequence>

        {/* Phase 2: Projects 01–03 (232..1007) */}
        <Sequence from={232} durationInFrames={240} name="Scene 03: Project 01 Dashboard (Split)">
          <Scene03Project01 />
        </Sequence>
        <Sequence from={472} durationInFrames={322} name="Scene 04: Project 02 Second Brain (Split-Full-Split)">
          <Scene04Project02 />
        </Sequence>
        <Sequence from={794} durationInFrames={213} name="Scene 05: Project 03 Review (Full-Split)">
          <Scene05Project03 />
        </Sequence>

        {/* Phase 3: Projects 04–05 & Outro (1007..1731) */}
        <Sequence from={1007} durationInFrames={219} name="Scene 06: Project 04 Brand Kit (Split-Full)">
          <Scene06Project04 />
        </Sequence>
        <Sequence from={1226} durationInFrames={384} name="Scene 07: Project 05 Library (Full-Split)">
          <Scene07Project05 />
        </Sequence>
        <Sequence from={1610} durationInFrames={121} name="Scene 08: Outro Bio CTA (Fullscreen)">
          <Scene08Outro />
        </Sequence>
      </AbsoluteFill>

      {/* Synchronized Kinetic Captions */}
      <PaperCaptions />
    </AbsoluteFill>
  );
};
