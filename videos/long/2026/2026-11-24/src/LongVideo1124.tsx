import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import timeline from '../../../../talking-head/2026/2026-11-24/edit/timeline.json';
import { Hook1Graphic } from '../../../../talking-head/2026/2026-11-24/src/scenes/Hook1Scenes';
import { BodyPhase2Graphic } from '../../../../talking-head/2026/2026-11-24/src/scenes/BodyPhase2Scenes';
import { BodyPhase3Graphic } from '../../../../talking-head/2026/2026-11-24/src/scenes/BodyPhase3Scenes';
import { Stage } from '../../../../talking-head/2026/2026-11-24/src/scenes/common';

export const TOTAL_DURATION_LONG_1124 = timeline.variants.hook1.durationInFrames;
const FPS = timeline.fps;
const frames = (ms: number) => Math.round((ms * FPS) / 1000);

type SourceId = keyof typeof timeline.sources;
type SceneItem = { id: string; kind: string; startMs: number; endMs: number; label: string };

const FULL_MOTION_KINDS = new Set(['body-match-3s', 'body-crm-form']);

let fontReady: Promise<void> | undefined;
const useLocalFont = () => {
  const [handle] = useState(() => delayRender('Long 11-24 Montserrat font'));
  useEffect(() => {
    fontReady ??= (async () => {
      const face = new FontFace(
        'VideoInter',
        `url("${staticFile('talking-head/2026-11-24/fonts/Montserrat.ttf')}")`,
        { weight: '100 900' }
      );
      document.fonts.add(face);
      await face.load();
      await document.fonts.ready;
    })();
    fontReady
      .then(() => continueRender(handle))
      .catch((error) => {
        continueRender(handle);
        throw error;
      });
  }, [handle]);
};

const LongCaptions1124: React.FC<{
  source: SourceId;
  frameOffset: number;
  left: number;
  width: number;
  top: number;
}> = ({ source, frameOffset, left, width, top }) => {
  const localFrame = useCurrentFrame();
  const now = ((localFrame + frameOffset) * 1000) / FPS;
  const phrase = timeline.sources[source].captions.find((p) => now >= p.startMs && now < p.endMs);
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

const renderGraphic = (source: SourceId, kind: string) => {
  if (source === 'hook1') return <Hook1Graphic kind={kind} />;
  if (kind === 'body-goals' || kind === 'body-strip-nav' || kind === 'body-match-3s') {
    return <BodyPhase2Graphic kind={kind} />;
  }
  return <BodyPhase3Graphic kind={kind} />;
};

const ClipTrack: React.FC<{
  source: SourceId;
  scenes: SceneItem[];
}> = ({ source, scenes }) => {
  const isBody = source === 'body';
  const { part1Frames, part2StartFrame, part2Frames } = timeline.sources.body;
  const rawFile = timeline.sources[source].file;

  return (
    <AbsoluteFill>
      {/* Hidden audio track */}
      <div style={{ width: 1, height: 1, opacity: 0, position: 'absolute', pointerEvents: 'none', overflow: 'hidden' }}>
        {isBody ? (
          <>
            <Sequence durationInFrames={part1Frames} premountFor={0}>
              <OffthreadVideo src={staticFile(`talking-head/2026-11-24/raw/${rawFile}`)} endAt={part1Frames} volume={timeline.audioGain} />
            </Sequence>
            <Sequence from={part1Frames} durationInFrames={part2Frames} premountFor={0}>
              <OffthreadVideo src={staticFile(`talking-head/2026-11-24/raw/${rawFile}`)} startFrom={part2StartFrame} volume={timeline.audioGain} />
            </Sequence>
          </>
        ) : (
          <OffthreadVideo src={staticFile(`talking-head/2026-11-24/raw/${rawFile}`)} volume={timeline.audioGain} />
        )}
      </div>

      {scenes.map((scene) => {
        const from = frames(scene.startMs);
        const duration = frames(scene.endMs) - from;
        const isFullMotion = FULL_MOTION_KINDS.has(scene.kind);

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
            {isFullMotion ? (
              <AbsoluteFill>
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
                    {renderGraphic(source, scene.kind)}
                  </Stage>
                </div>
                <LongCaptions1124 source={source} frameOffset={from} left={260} width={1400} top={885} />
              </AbsoluteFill>
            ) : (
              <AbsoluteFill>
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
                    {renderGraphic(source, scene.kind)}
                  </Stage>
                </div>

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
                    src={staticFile(`talking-head/2026-11-24/raw/${rawFile}`)}
                    startFrom={isBody && from >= part1Frames ? part2StartFrame + (from - part1Frames) : from}
                    muted
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 38%' }}
                  />
                </div>

                <LongCaptions1124 source={source} frameOffset={from} left={60} width={1080} top={855} />
              </AbsoluteFill>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const LongVideo1124: React.FC = () => {
  useLocalFont();
  return (
    <AbsoluteFill style={{ backgroundColor: '#FAF8F5', fontFamily: 'VideoInter', overflow: 'hidden' }}>
      <Img
        src={staticFile('background/white-gradient-background.jpg')}
        style={{ width: 1920, height: 1080, objectFit: 'cover', position: 'absolute', inset: 0 }}
      />
      <Sequence durationInFrames={timeline.sources.hook1.frames} name="Hook 1 · Long" premountFor={0}>
        <ClipTrack source="hook1" scenes={timeline.hooks.hook1} />
      </Sequence>
      <Sequence from={timeline.sources.hook1.frames} durationInFrames={timeline.sources.body.frames} name="Body · Long" premountFor={0}>
        <ClipTrack source="body" scenes={timeline.bodyScenes} />
      </Sequence>
    </AbsoluteFill>
  );
};
