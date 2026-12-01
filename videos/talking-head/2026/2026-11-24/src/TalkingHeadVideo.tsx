import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import timeline from '../edit/timeline.json';
import { Hook1Graphic } from './scenes/Hook1Scenes';
import { Hook2Graphic } from './scenes/Hook2Scenes';
import { BodyPhase2Graphic } from './scenes/BodyPhase2Scenes';
import { BodyPhase3Graphic } from './scenes/BodyPhase3Scenes';
import { ease, INK, Stage } from './scenes/common';

export const TOTAL_DURATION_HOOK1 = timeline.variants.hook1.durationInFrames;
export const TOTAL_DURATION_HOOK2 = timeline.variants.hook2.durationInFrames;
type SourceId = keyof typeof timeline.sources;
type HookId = 'hook1' | 'hook2';
type SceneItem = { id: string; kind: string; startMs: number; endMs: number; label: string };
const FPS = timeline.fps;
const frames = (ms: number) => Math.round((ms * FPS) / 1000);

let fontReady: Promise<void> | undefined;
const useLocalFont = () => {
  const [handle] = useState(() => delayRender('Local Vietnamese Montserrat font'));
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

const Captions: React.FC<{ source: SourceId; top?: number; dark?: boolean }> = ({ source, top = 1430, dark = false }) => {
  const f = useCurrentFrame();
  const now = (f * 1000) / FPS;
  const phrase = timeline.sources[source].captions.find((p) => now >= p.startMs && now < p.endMs);
  if (!phrase) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        top,
        width: 940,
        minHeight: 90,
        display: 'flex',
        flexWrap: 'wrap',
        alignContent: 'center',
        justifyContent: 'center',
        columnGap: 15,
        rowGap: 2,
        color: dark ? INK : '#FFFFFF',
        fontFamily: 'VideoInter',
        fontSize: 62,
        fontWeight: 800,
        lineHeight: 1.15,
        textShadow: dark ? 'none' : '0 3px 8px rgba(0,0,0,0.45)',
        WebkitTextStroke: dark ? '0px' : '0.7px rgba(0,0,0,0.35)',
        paintOrder: 'stroke fill',
      }}
    >
      {phrase.words.map((word) => {
        const progress = ease(f, (word.startMs * FPS) / 1000, (word.startMs * FPS) / 1000 + 4);
        return (
          <span
            key={word.id}
            style={{
              display: 'inline-block',
              opacity: progress,
              transform: `translateY(${(1 - progress) * 5}px)`,
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};

const renderSceneGraphic = (source: SourceId, kind: string) => {
  if (source === 'hook1') return <Hook1Graphic kind={kind} />;
  if (source === 'hook2') return <Hook2Graphic kind={kind} />;
  if (kind === 'body-goals' || kind === 'body-strip-nav' || kind === 'body-match-3s') {
    return <BodyPhase2Graphic kind={kind} />;
  }
  return <BodyPhase3Graphic kind={kind} />;
};

const HookClip: React.FC<{ hook: HookId }> = ({ hook }) => (
  <AbsoluteFill>
    <OffthreadVideo
      src={staticFile(`talking-head/2026-11-24/raw/${timeline.sources[hook].file}`)}
      volume={timeline.audioGain}
      style={{ width: 1080, height: 1920, objectFit: 'cover', objectPosition: 'center top' }}
    />
    {timeline.hooks[hook].map((scene: SceneItem) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration}>{renderSceneGraphic(hook, scene.kind)}</Stage>
        </Sequence>
      );
    })}
    <Captions source={hook} />
  </AbsoluteFill>
);

const BodyVideoTrack: React.FC<{ muted?: boolean }> = ({ muted = false }) => {
  const { file, part1Frames, part2StartFrame, part2Frames } = timeline.sources.body;
  const src = staticFile(`talking-head/2026-11-24/raw/${file}`);
  const vol = muted ? 0 : timeline.audioGain;
  return (
    <>
      <Sequence durationInFrames={part1Frames} premountFor={0}>
        <OffthreadVideo
          src={src}
          endAt={part1Frames}
          volume={vol}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 42%' }}
        />
      </Sequence>
      <Sequence from={part1Frames} durationInFrames={part2Frames} premountFor={0}>
        <OffthreadVideo
          src={src}
          startFrom={part2StartFrame}
          volume={vol}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 42%' }}
        />
      </Sequence>
    </>
  );
};

const BodyClip: React.FC = () => (
  <AbsoluteFill>
    <BodyVideoTrack />
    {timeline.bodyScenes.map((scene: SceneItem) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration}>{renderSceneGraphic('body', scene.kind)}</Stage>
        </Sequence>
      );
    })}
    <Captions source="body" />
  </AbsoluteFill>
);

/** Format 1: Talking-Head (Hook 1 + Edited Body) */
export const Hook1Video: React.FC = () => {
  useLocalFont();
  return (
    <AbsoluteFill style={{ background: '#151515', fontFamily: 'VideoInter' }}>
      <Sequence durationInFrames={timeline.sources.hook1.frames} name="Hook 1" premountFor={0}>
        <HookClip hook="hook1" />
      </Sequence>
      <Sequence from={timeline.sources.hook1.frames} durationInFrames={timeline.sources.body.frames} name="Body (Edited)" premountFor={0}>
        <BodyClip />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Format 2: Paper Split (Hook 2 + Edited Body) */
const PaperSplitClip: React.FC<{ source: SourceId; scenes: SceneItem[] }> = ({ source, scenes }) => (
  <AbsoluteFill>
    <Img src={staticFile('background/white-gradient-background.jpg')} style={{ width: 1080, height: 1920, objectFit: 'cover' }} />
    {scenes.map((scene) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration} y={220}>
            {renderSceneGraphic(source, scene.kind)}
          </Stage>
        </Sequence>
      );
    })}
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 960,
        width: 1080,
        height: 960,
        borderRadius: '44px 44px 0 0',
        overflow: 'hidden',
        boxShadow: '0 -10px 36px rgba(26,24,22,0.16)',
      }}
    >
      {source === 'body' ? (
        <BodyVideoTrack />
      ) : (
        <OffthreadVideo
          src={staticFile(`talking-head/2026-11-24/raw/${timeline.sources[source].file}`)}
          volume={timeline.audioGain}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 42%' }}
        />
      )}
    </div>
    <Captions source={source} top={840} dark />
  </AbsoluteFill>
);

export const Hook2PaperSplitVideo: React.FC = () => {
  useLocalFont();
  return (
    <AbsoluteFill style={{ background: '#FFFFFF', fontFamily: 'VideoInter' }}>
      <Sequence durationInFrames={timeline.sources.hook2.frames} name="Hook 2 · Paper Split" premountFor={0}>
        <PaperSplitClip source="hook2" scenes={timeline.hooks.hook2} />
      </Sequence>
      <Sequence from={timeline.sources.hook2.frames} durationInFrames={timeline.sources.body.frames} name="Body · Paper Split" premountFor={0}>
        <PaperSplitClip source="body" scenes={timeline.bodyScenes} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Format 3: B-Roll Static 1-Scene Loop (working-2.mp4 + Hook 1 + Edited Body) */
const BRollClip: React.FC<{ source: SourceId; scenes: SceneItem[] }> = ({ source, scenes }) => (
  <AbsoluteFill>
    <div style={{ width: 1, height: 1, opacity: 0, position: 'absolute', pointerEvents: 'none', overflow: 'hidden' }}>
      {source === 'body' ? (
        <BodyVideoTrack />
      ) : (
        <OffthreadVideo src={staticFile(`talking-head/2026-11-24/raw/${timeline.sources[source].file}`)} volume={timeline.audioGain} />
      )}
    </div>
    {scenes.map((scene) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration} y={630}>
            {renderSceneGraphic(source, scene.kind)}
          </Stage>
        </Sequence>
      );
    })}
    <Captions source={source} top={1420} />
  </AbsoluteFill>
);

export const Hook1BRollVideo: React.FC = () => {
  useLocalFont();
  return (
    <AbsoluteFill style={{ background: '#151515', fontFamily: 'VideoInter' }}>
      <Loop durationInFrames={164}>
        <OffthreadVideo
          src={staticFile('videos/b-roll/2026-11-19/working-2.mp4')}
          muted
          style={{ width: 1080, height: 1920, objectFit: 'cover' }}
        />
      </Loop>
      <Sequence durationInFrames={timeline.sources.hook1.frames} name="Hook 1 · B-Roll" premountFor={0}>
        <BRollClip source="hook1" scenes={timeline.hooks.hook1} />
      </Sequence>
      <Sequence from={timeline.sources.hook1.frames} durationInFrames={timeline.sources.body.frames} name="Body · B-Roll" premountFor={0}>
        <BRollClip source="body" scenes={timeline.bodyScenes} />
      </Sequence>
    </AbsoluteFill>
  );
};
