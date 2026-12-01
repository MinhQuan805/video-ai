import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from 'remotion';
import timeline from '../../../../talking-head/2026/2026-11-25/edit/timeline.json';
import {
  Captions,
  HookGraphic,
  Phase2Graphic,
  Phase3Graphic,
  Stage,
  useLocalFont,
} from '../../../../talking-head/2026/2026-11-25/src';

export const TOTAL_DURATION_BROLL_1218 = timeline.durationInFrames;
const FPS = timeline.fps;
const frames = (ms: number) => Math.round((ms * FPS) / 1000);

type SceneItem = {
  id: string;
  phase: number;
  kind: string;
  startMs: number;
  endMs: number;
  label: string;
};

/**
 * 11 distinct, non-duplicated Working B-Roll clips mapped cleanly across 0 -> 1228f (zero black gaps, no blur).
 */
export const BROLL_CLIPS_1218 = [
  { name: 'Hook 1A · Desk Start', file: 'Working/Drink 1.mp4', from: 0, duration: 80 },
  { name: 'Hook 1B · Typing Code', file: 'Working/Typing 1.mp4', from: 80, duration: 128 },
  { name: '2A · Office Flow', file: 'Working/Working 3.2.mp4', from: 208, duration: 129 },
  { name: '2B · Coding Lab CRM', file: 'Working/Working 1.mp4', from: 337, duration: 158 },
  { name: '2C · Screen Focus', file: 'Working/Working 4.1.mp4', from: 495, duration: 133 },
  { name: '2D · Outdoor Open Source', file: 'Working/Working 2.mp4', from: 628, duration: 131 },
  { name: '3A · Odoo Sales Flow', file: 'Working/Normal Working 2.2.mp4', from: 759, duration: 107 },
  { name: '3A · Code Missing Piece', file: 'Working/Working 4.2.mp4', from: 866, duration: 106 },
  { name: '3B · Deploy VPS', file: 'Working/Working 5.1.mp4', from: 972, duration: 110 },
  { name: '3C · Balcony Chill', file: 'Working/Chill 2.mp4', from: 1082, duration: 74 },
  { name: '3C · Outro Sip', file: 'Working/Drink 2.mp4', from: 1156, duration: 72 },
];

export const BRollVideo1218: React.FC = () => {
  useLocalFont();
  const scenes = timeline.scenes as SceneItem[];

  return (
    <AbsoluteFill style={{ backgroundColor: '#151515', overflow: 'hidden', fontFamily: 'VideoInter' }}>
      {/* Hidden source video for synchronized voiceover track */}
      <div
        style={{
          width: 1,
          height: 1,
          opacity: 0,
          position: 'absolute',
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <OffthreadVideo
          src={staticFile(`talking-head/2026-11-25/raw/${timeline.source.file}`)}
          volume={timeline.audioGain}
        />
      </div>

      {/* Dynamic Multi-Scene B-Roll Clips (100% sharp, zero blur, hard cuts, zero gaps) */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        {BROLL_CLIPS_1218.map((clip) => (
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

      {/* Paper Motion Graphics Layer (Centered on 1080x1920) */}
      <AbsoluteFill
        style={{
          transform: 'scale(1.06)',
          transformOrigin: '540px 960px',
          filter: 'drop-shadow(0 14px 32px rgba(26, 24, 22, 0.30))',
          pointerEvents: 'none',
        }}
      >
        {scenes.map((scene) => {
          const from = frames(scene.startMs);
          const duration = frames(scene.endMs) - from;
          return (
            <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
              <Stage duration={duration} y={728}>
                {scene.phase === 1 ? (
                  <HookGraphic kind={scene.kind} />
                ) : scene.phase === 2 ? (
                  <Phase2Graphic kind={scene.kind} />
                ) : (
                  <Phase3Graphic kind={scene.kind} />
                )}
              </Stage>
            </Sequence>
          );
        })}
      </AbsoluteFill>

      {/* Whole-Line Bold Captions at Higher Safe Lower Third */}
      <Captions top={1280} />
    </AbsoluteFill>
  );
};
