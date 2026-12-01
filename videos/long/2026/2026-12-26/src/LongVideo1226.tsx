import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import timeline from '../../../../talking-head/2026/2026-11-25/edit/timeline.json';
import {
  HookGraphic,
  Phase2Graphic,
  Phase3Graphic,
  Stage,
  useLocalFont,
} from '../../../../talking-head/2026/2026-11-25/src';

export const TOTAL_DURATION_LONG_1226 = timeline.durationInFrames;
const FPS = timeline.fps;
const frames = (ms: number) => Math.round((ms * FPS) / 1000);
const INK = '#1A1816';

type SceneItem = {
  id: string;
  phase: number;
  kind: string;
  startMs: number;
  endMs: number;
  label: string;
};

// Alternate between Split (Motion Left + Speaker Right) and Full-Motion (1920x1080 centerpiece)
const FULL_MOTION_KINDS = new Set([
  'body-crm-complex',
  'body-github-folders',
  'body-odoo-flow',
]);

const LongCaptions: React.FC<{
  frameOffset: number;
  left: number;
  width: number;
  top: number;
}> = ({ frameOffset, left, width, top }) => {
  const localFrame = useCurrentFrame();
  const now = ((localFrame + frameOffset) * 1000) / FPS;
  const phrase = timeline.captions.find((p) => now >= p.startMs && now < p.endMs);
  if (!phrase) return null;

  const lineText = phrase.words.map((w) => w.text).join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        minHeight: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#FFFFFF',
        fontFamily: 'VideoInter',
        fontSize: 54,
        fontWeight: 900,
        lineHeight: 1.15,
        letterSpacing: '-0.6px',
        WebkitTextStroke: '4.5px #1A1816',
        paintOrder: 'stroke fill',
        textShadow: '0 4px 14px rgba(26, 24, 22, 0.38)',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {lineText}
    </div>
  );
};

export const LongVideo1226: React.FC = () => {
  useLocalFont();
  const scenes = timeline.scenes as SceneItem[];

  return (
    <AbsoluteFill style={{ backgroundColor: '#FAF8F5', fontFamily: 'VideoInter', overflow: 'hidden' }}>
      {/* Tactile White Paper Backdrop */}
      <Img
        src={staticFile('background/white-gradient-background.jpg')}
        style={{ width: 1920, height: 1080, objectFit: 'cover', position: 'absolute', inset: 0 }}
      />

      {/* Continuous Audio Track (hidden 1x1 when in full-motion, visible on right in split) */}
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

      {/* Scenes with 16:9 Staging Alternation */}
      {scenes.map((scene) => {
        const from = frames(scene.startMs);
        const duration = frames(scene.endMs) - from;
        const isFullMotion = FULL_MOTION_KINDS.has(scene.kind);

        const graphic =
          scene.phase === 1 ? (
            <HookGraphic kind={scene.kind} />
          ) : scene.phase === 2 ? (
            <Phase2Graphic kind={scene.kind} />
          ) : (
            <Phase3Graphic kind={scene.kind} />
          );

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
            {isFullMotion ? (
              <AbsoluteFill>
                {/* Full-Screen 16:9 Centered Paper Stage (Enlarged) */}
                <div
                  style={{
                    position: 'absolute',
                    left: 460,
                    top: 165,
                    width: 1000,
                    height: 465,
                    transform: 'scale(1.42)',
                    transformOrigin: 'center center',
                  }}
                >
                  <Stage duration={duration} y={0}>
                    {graphic}
                  </Stage>
                </div>
                <LongCaptions frameOffset={from} left={260} width={1400} top={885} />
              </AbsoluteFill>
            ) : (
              <AbsoluteFill>
                {/* Left Column: Paper Motion Graphic (Enlarged) */}
                <div
                  style={{
                    position: 'absolute',
                    left: 36,
                    top: 180,
                    width: 1000,
                    height: 465,
                    transform: 'scale(1.12)',
                    transformOrigin: 'top left',
                  }}
                >
                  <Stage duration={duration} y={0}>
                    {graphic}
                  </Stage>
                </div>

                {/* Right Column: Talking-Head Speaker Card */}
                <div
                  style={{
                    position: 'absolute',
                    left: 1200,
                    top: 56,
                    width: 660,
                    height: 968,
                    borderRadius: 36,
                    overflow: 'hidden',
                    border: '2px solid rgba(26, 24, 22, 0.08)',
                    boxShadow: '0 18px 44px rgba(26, 24, 22, 0.16)',
                  }}
                >
                  <OffthreadVideo
                    src={staticFile(`talking-head/2026-11-25/raw/${timeline.source.file}`)}
                    startFrom={from}
                    muted
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 38%',
                    }}
                  />
                </div>

                <LongCaptions frameOffset={from} left={60} width={1080} top={855} />
              </AbsoluteFill>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
