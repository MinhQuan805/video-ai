import React from 'react';
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import captionsData from '../../../../paper/2026/2026-11-28/captions.json';
import { Scene01Hook } from '../../../../paper/2026/2026-11-28/src/scenes/Scene01Hook';
import { Scene02Payoff } from '../../../../paper/2026/2026-11-28/src/scenes/Scene02Payoff';
import { Scene03Project01 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene03Project01';
import { Scene04Project02 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene04Project02';
import { Scene05Project03 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene05Project03';
import { Scene06Project04 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene06Project04';
import { Scene07Project05 } from '../../../../paper/2026/2026-11-28/src/scenes/Scene07Project05';
import { Scene08Outro } from '../../../../paper/2026/2026-11-28/src/scenes/Scene08Outro';
import { easeOut, FONTS } from '../../../../paper/2026/2026-11-28/src/scenes/common';

export const TOTAL_DURATION_TH_1201 = 1731;

interface CaptionWord {
  text: string;
  start_frame: number;
  end_frame: number;
}
interface CaptionPhrase {
  id: number;
  start_frame: number;
  end_frame: number;
  words: CaptionWord[];
}
const phrases = captionsData as CaptionPhrase[];

/**
 * Talking-Head Captions matching 2026-11-25 standard:
 * - top: 1280, pure white #FFFFFF, fontSize: 70, fontWeight: 900, dark stroke + drop shadow
 */
const TalkingHeadCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = phrases.find((p) => frame >= p.start_frame && frame < p.end_frame);
  if (!active) return null;

  const enter = easeOut(frame - active.start_frame, 0, 5);
  const enterY = interpolate(enter, [0, 1], [8, 0]);
  const lineText = active.words.map((w) => w.text).join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        top: 1460,
        left: 70,
        width: 940,
        minHeight: 96,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#FFFFFF',
        fontFamily: FONTS.inter,
        fontSize: 66,
        fontWeight: 900,
        lineHeight: 1.15,
        letterSpacing: '-0.8px',
        textShadow: '0 4px 16px rgba(0,0,0,0.65), 0 2px 5px rgba(0,0,0,0.45)',
        WebkitTextStroke: '0.8px rgba(0,0,0,0.35)',
        paintOrder: 'stroke fill',
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: enter,
        transform: `translateY(${enterY}px)`,
      }}
    >
      {lineText}
    </div>
  );
};

/**
 * Talking-Head 2026-12-01 (Derived from 2026-11-28 Raw.mp4)
 * - Full motion graphics (all 8 scenes) positioned higher above speaker's head
 * - Talking-Head standard white captions (top: 1280) & crisp contrast titles
 */
export const TalkingHeadVideo1201: React.FC = () => {
  const frame = useCurrentFrame();
  const activeProject: 1 | 2 | 3 | 4 | 5 =
    frame < 472 ? 1 : frame < 794 ? 2 : frame < 1007 ? 3 : frame < 1226 ? 4 : 5;

  return (
    <AbsoluteFill style={{ backgroundColor: '#151515' }}>
      <OffthreadVideo
        src={staticFile('paper/2026-11-28/raw/Raw.mp4')}
        volume={0.85}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 82%' }}
      />

      <AbsoluteFill
        style={{
          ['--paper-ink' as string]: '#FFFFFF',
          transform: 'translateY(-115px) scale(0.78)',
          transformOrigin: '540px 260px',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.65))',
        }}
      >
        <Sequence from={0} durationInFrames={115} name="TH: Scene 01 Hook">
          <Scene01Hook />
        </Sequence>
        <Sequence from={115} durationInFrames={117} name="TH: Scene 02 Payoff">
          <Scene02Payoff />
        </Sequence>
        <Sequence from={232} durationInFrames={240} name="TH: Scene 03 Project 01">
          <Scene03Project01 />
        </Sequence>
        <Sequence from={472} durationInFrames={322} name="TH: Scene 04 Project 02">
          <Scene04Project02 />
        </Sequence>
        <Sequence from={794} durationInFrames={213} name="TH: Scene 05 Project 03">
          <Scene05Project03 />
        </Sequence>
        <Sequence from={1007} durationInFrames={219} name="TH: Scene 06 Project 04">
          <Scene06Project04 />
        </Sequence>
        <Sequence from={1226} durationInFrames={384} name="TH: Scene 07 Project 05">
          <Scene07Project05 />
        </Sequence>
        <Sequence from={1610} durationInFrames={121} name="TH: Scene 08 Outro">
          <Scene08Outro />
        </Sequence>
      </AbsoluteFill>

      <TalkingHeadCaptions />
    </AbsoluteFill>
  );
};
