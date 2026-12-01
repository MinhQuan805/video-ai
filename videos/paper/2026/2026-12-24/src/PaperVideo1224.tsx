import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from 'remotion';
import timeline from '../../../../talking-head/2026/2026-11-25/edit/timeline.json';
import {
  Captions,
  HookGraphic,
  Phase2Graphic,
  Phase3Graphic,
  Stage,
  useLocalFont,
} from '../../../../talking-head/2026/2026-11-25/src';

export const TOTAL_DURATION_PAPER_1224 = timeline.durationInFrames;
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

export const PaperVideo1224: React.FC = () => {
  useLocalFont();
  const scenes = timeline.scenes as SceneItem[];

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF', fontFamily: 'VideoInter' }}>
      {/* Tactile White Paper Gradient Backdrop */}
      <Img
        src={staticFile('background/white-gradient-background.jpg')}
        style={{ width: 1080, height: 1920, objectFit: 'cover' }}
      />

      {/* Top Paper Stage: Enlarged safely within top buffer (y>=180) and above captions (top 810) */}
      <AbsoluteFill
        style={{
          transform: 'scale(1.06)',
          transformOrigin: '540px 440px',
          pointerEvents: 'none',
        }}
      >
        {scenes.map((scene) => {
          const from = frames(scene.startMs);
          const duration = frames(scene.endMs) - from;
          return (
            <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
              <Stage duration={duration} y={205}>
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

      {/* Bottom Rounded Talking-Head Card with Side Margins */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 965,
          width: 904,
          height: 955,
          borderRadius: '44px 44px 0 0',
          overflow: 'hidden',
          border: '1.5px solid rgba(26, 24, 22, 0.06)',
          boxShadow: '0 10px 36px rgba(26, 24, 22, 0.16)',
        }}
      >
        <OffthreadVideo
          src={staticFile(`talking-head/2026-11-25/raw/${timeline.source.file}`)}
          volume={timeline.audioGain}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 42%' }}
        />
      </div>

      {/* Dark Ink Whole-Line Captions Centered in Paper Split Seam */}
      <Captions top={810} dark />
    </AbsoluteFill>
  );
};
