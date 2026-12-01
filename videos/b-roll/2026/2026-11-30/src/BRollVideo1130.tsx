import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import {
  FONT_UI,
  PaperStage,
  TOTAL_DURATION_BROLL_1130,
  useMontserratFont,
} from './common';
import { BRollCaptions } from './BRollCaptions';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02Mistake1 } from './scenes/Scene02Mistake1';
import { Scene03Mistake2 } from './scenes/Scene03Mistake2';
import { Scene04Mistake3 } from './scenes/Scene04Mistake3';
import { Scene05Outro } from './scenes/Scene05Outro';

export { TOTAL_DURATION_BROLL_1130 };

/**
 * 12 distinct, randomized non-repeating Working B-Roll clips across 0 -> 1107f (36.91s @ 30fps).
 * Zero black gaps, zero blur, hard cuts, every clip strictly shorter than its source duration.
 */
export const BROLL_CLIPS_1130 = [
  { name: 'Hook 1A · Park Bench Laptop', file: 'Working/Working 2.mp4', from: 0, duration: 96 },
  { name: 'Hook 1B · Thinking Pause', file: 'Working/Normal Working 2.1.mp4', from: 96, duration: 82 },
  { name: 'Mistake 1A · Macro Typing', file: 'Working/Typing 1.mp4', from: 178, duration: 107 },
  { name: 'Mistake 1B · Reading Code', file: 'Working/Working 4.2.mp4', from: 285, duration: 110 },
  { name: 'Mistake 2A · Water Break', file: 'Working/Drink 1.mp4', from: 395, duration: 65 },
  { name: 'Mistake 2B · Office Desk', file: 'Working/Working 3.2.mp4', from: 460, duration: 60 },
  { name: 'Mistake 2C · Coding Lab', file: 'Working/Working 1.mp4', from: 520, duration: 120 },
  { name: 'Mistake 3A · Outdoor Trees', file: 'Working/Working 5.1.mp4', from: 640, duration: 115 },
  { name: 'Mistake 3B · Lab Monitor', file: 'Working/Working 4.1.mp4', from: 755, duration: 120 },
  { name: 'Outro A · Screen Focus', file: 'Working/Normal Working 2.2.mp4', from: 875, duration: 58 },
  { name: 'Outro B · Trees Focus', file: 'Working/Working 5.2.mp4', from: 933, duration: 57 },
  { name: 'Outro C · Balcony Horizon', file: 'Working/Chill 2.mp4', from: 990, duration: 117 },
];

/**
 * B-Roll 2026-11-30 (1080x1920 @ 30fps)
 * - Follows b-roll-short-form breathing rhythm: 4 custom motion graphic beats
 *   separated by clean pure sharp B-Roll + captions.
 * - Hook (0..178f): pure B-roll + Montserrat Hook text only (no motion graphic, no captions).
 * - No top 01/02/03 progress pills.
 */
export const BRollVideo1130: React.FC = () => {
  useMontserratFont();

  return (
    <AbsoluteFill style={{ backgroundColor: '#151515', overflow: 'hidden', fontFamily: FONT_UI }}>
      {/* Master Voiceover Audio */}
      <Audio src={staticFile('videos/b-roll/2026-11-30/Audio.MP3')} volume={1.0} />

      {/* Dynamic Multi-Clip B-Roll Layer (Sharp, Zero Blur, Hard Cuts) */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        {BROLL_CLIPS_1130.map((clip) => (
          <Sequence
            key={`${clip.file}-${clip.from}`}
            from={clip.from}
            durationInFrames={clip.duration}
            name={clip.name}
            premountFor={0}
          >
            <OffthreadVideo
              src={staticFile(`b-roll/source/${clip.file}`)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Sequence>
        ))}
      </AbsoluteFill>

      {/* Hook Typography Overlay (0..178f — no motion graphic, no captions) */}
      <Sequence from={0} durationInFrames={178} name="Scene 01 · Hook Text" premountFor={0}>
        <Scene01Hook />
      </Sequence>

      {/* Custom Motion Graphics Layer */}
      <AbsoluteFill
        style={{
          filter: 'drop-shadow(0 16px 36px rgba(26, 24, 22, 0.28))',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <Sequence from={190} durationInFrames={234} name="Beat 1 · Blind Copy-Paste & AI Rescue Loop" premountFor={0}>
          <PaperStage duration={234} top={780} height={350}>
            <Scene02Mistake1 />
          </PaperStage>
        </Sequence>

        <Sequence from={520} durationInFrames={120} name="Beat 2 · Paper Blueprint Assembly" premountFor={0}>
          <PaperStage duration={120} top={710}>
            <Scene03Mistake2 />
          </PaperStage>
        </Sequence>

        <Sequence from={688} durationInFrames={226} name="Beat 3 · Skip Tests & Fragile Collapse" premountFor={0}>
          <PaperStage duration={226} top={740} height={410}>
            <Scene04Mistake3 />
          </PaperStage>
        </Sequence>

        <Sequence from={932} durationInFrames={175} name="Beat 4 · Architect System Control" premountFor={0}>
          <PaperStage duration={175} top={730} height={410}>
            <Scene05Outro />
          </PaperStage>
        </Sequence>
      </AbsoluteFill>

      {/* Plain White Bold Montserrat Captions at top: 1280 (hidden during Hook 0..178f) */}
      <BRollCaptions top={1280} />
    </AbsoluteFill>
  );
};
