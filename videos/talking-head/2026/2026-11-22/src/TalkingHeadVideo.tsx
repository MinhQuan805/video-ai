import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import timeline from '../edit/timeline.json';
import { PaperGraphic } from './scenes/PaperProductScenes';
import { ease, INK, Stage } from './scenes/common';

export const TOTAL_DURATION_HOOK1 = timeline.variants.hook1.durationInFrames;
export const TOTAL_DURATION_HOOK2 = timeline.variants.hook2.durationInFrames;
type SourceId = keyof typeof timeline.sources;
type Scene = typeof timeline.bodyScenes[number];
const FPS = timeline.fps;
const frames = (ms: number) => Math.round(ms * FPS / 1000);

let fontReady: Promise<void> | undefined;
const useLocalFont = () => {
  const [handle] = useState(() => delayRender('Local Vietnamese Inter font'));
  useEffect(() => {
    fontReady ??= (async () => {
      const faces = [
        new FontFace('VideoInter', `url("${staticFile('talking-head/2026-11-22/fonts/Montserrat.ttf')}")`, { weight: '100 900' }),
        new FontFace('VideoPaperSerif', `url("${staticFile('talking-head/2026-11-22/fonts/Montserrat.ttf')}")`, { weight: '100 900' }),
      ];
      faces.forEach((face) => document.fonts.add(face));
      await Promise.all(faces.map((face) => face.load()));
      await document.fonts.ready;
    })();
    fontReady.then(() => continueRender(handle)).catch((error) => {
      // Propagate a missing local font rather than silently changing metrics.
      continueRender(handle);
      throw error;
    });
  }, [handle]);
};

const Captions: React.FC<{ source: SourceId; top?: number; dark?: boolean; blackStroke?: boolean }> = ({ source, top = 1430, dark = false, blackStroke = false }) => {
  const f = useCurrentFrame();
  const now = f * 1000 / FPS;
  const phrase = timeline.sources[source].captions.find((p) => now >= p.startMs && now < p.endMs);
  if (!phrase) return null;
  return <div style={{ position: 'absolute', left: 90, top, width: 900, minHeight: 90, display: 'flex', flexWrap: 'wrap', alignContent: 'center', justifyContent: 'center', columnGap: 16, rowGap: 2, color: dark ? INK : '#FFFFFF', fontFamily: 'VideoInter', fontSize: 68, fontWeight: 800, lineHeight: 1.15, textShadow: dark ? 'none' : '0 3px 8px rgba(0,0,0,0.45)', WebkitTextStroke: blackStroke ? '6px #1A1816' : (dark ? '0px' : '0.7px rgba(0,0,0,0.35)'), paintOrder: 'stroke fill' }}>
    {phrase.words.map((word) => {
      const progress = ease(f, word.startMs * FPS / 1000, word.startMs * FPS / 1000 + 4);
      return <span key={word.id} style={{ display: 'inline-block', opacity: progress, transform: `translateY(${(1 - progress) * 5}px)` }}>{word.text}</span>;
    })}
  </div>;
};

export const Graphic: React.FC<{ scene: Scene }> = ({ scene }) => {
  return <PaperGraphic kind={scene.kind} />;
};

const SourceClip: React.FC<{ source: SourceId; scenes: Scene[] }> = ({ source, scenes }) => <AbsoluteFill>
  <OffthreadVideo src={staticFile(`talking-head/2026-11-22/raw/${timeline.sources[source].file}`)} volume={timeline.audioGain} style={{ width: 1080, height: 1920, objectFit: 'cover', objectPosition: 'center top' }} />
  {scenes.map((scene) => {
    const from = frames(scene.startMs);
    const duration = frames(scene.endMs) - from;
    return <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
      <Stage duration={duration} smooth={source === 'body'}><Graphic scene={scene} /></Stage>
    </Sequence>;
  })}
  <Captions source={source} />
</AbsoluteFill>;

const TalkingHeadVideo: React.FC<{ hook: 'hook1' | 'hook2' }> = ({ hook }) => {
  useLocalFont();
  const hookSource = timeline.sources[hook];
  return <AbsoluteFill style={{ background: '#151515', fontFamily: 'VideoInter', ['--font-geist-sans' as string]: 'VideoInter' }}>
    <Sequence durationInFrames={hookSource.frames} name={hook === 'hook1' ? 'Hook 1 · comparison' : 'Hook 2 · question'} premountFor={0}><SourceClip source={hook} scenes={timeline.hooks[hook]} /></Sequence>
    <Sequence from={hookSource.frames} durationInFrames={timeline.sources.body.frames} name="Shared body · identical in both versions" premountFor={0}><SourceClip source="body" scenes={timeline.bodyScenes} /></Sequence>
  </AbsoluteFill>;
};

export const Hook1Video: React.FC = () => <TalkingHeadVideo hook="hook1" />;
export const Hook2Video: React.FC = () => <TalkingHeadVideo hook="hook2" />;

/** Variant 3: Paper Split Layout (Hook 1) — Background top half + large motion graphic, full-width bottom half speaker video with rounded top corners, crisp dark caption. */
const PaperSplitClip: React.FC<{ source: SourceId; scenes: Scene[] }> = ({ source, scenes }) => (
  <AbsoluteFill>
    <Img src={staticFile('background/white-gradient-background.jpg')} style={{ width: 1080, height: 1920, objectFit: 'cover' }} />
    {scenes.map((scene) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration} smooth={source === 'body'} y={175}>
            <Graphic scene={scene} />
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
      <OffthreadVideo
        src={staticFile(`talking-head/2026-11-22/raw/${timeline.sources[source].file}`)}
        volume={timeline.audioGain}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 52%' }}
      />
    </div>
    <Captions source={source} top={820} dark />
  </AbsoluteFill>
);

export const Hook1PaperSplitVideo: React.FC = () => {
  useLocalFont();
  const hookSource = timeline.sources.hook1;
  return (
    <AbsoluteFill style={{ background: '#FFFFFF', fontFamily: 'VideoInter', ['--font-geist-sans' as string]: 'VideoInter' }}>
      <Sequence durationInFrames={hookSource.frames} name="Hook 1 Paper Split" premountFor={0}>
        <PaperSplitClip source="hook1" scenes={timeline.hooks.hook1} />
      </Sequence>
      <Sequence from={hookSource.frames} durationInFrames={timeline.sources.body.frames} name="Body Paper Split" premountFor={0}>
        <PaperSplitClip source="body" scenes={timeline.bodyScenes} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Variant 4: B-Roll Layout (Hook 2) — Loops working-2.mp4 full-screen, places crisp motion graphic in open upper canopy above person's head (y=145). */
const BRollClipAudioAndGraphics: React.FC<{ source: SourceId; scenes: Scene[] }> = ({ source, scenes }) => (
  <AbsoluteFill>
    <OffthreadVideo
      src={staticFile(`talking-head/2026-11-22/raw/${timeline.sources[source].file}`)}
      volume={timeline.audioGain}
      style={{ width: 1, height: 1, opacity: 0, position: 'absolute', pointerEvents: 'none' }}
    />
    {scenes.map((scene) => {
      const from = frames(scene.startMs);
      const duration = frames(scene.endMs) - from;
      return (
        <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
          <Stage duration={duration} smooth={source === 'body'} y={145}>
            <Graphic scene={scene} />
          </Stage>
        </Sequence>
      );
    })}
    <Captions source={source} top={1420} />
  </AbsoluteFill>
);

export const Hook2BRollVideo: React.FC = () => {
  useLocalFont();
  const hookSource = timeline.sources.hook2;

  return (
    <AbsoluteFill style={{ background: '#151515', fontFamily: 'VideoInter', ['--font-geist-sans' as string]: 'VideoInter' }}>
      <Loop durationInFrames={164}>
        <OffthreadVideo
          src={staticFile('videos/b-roll/2026-11-19/working-2.mp4')}
          muted
          style={{ width: 1080, height: 1920, objectFit: 'cover' }}
        />
      </Loop>
      <Sequence durationInFrames={hookSource.frames} name="Hook 2 B-Roll" premountFor={0}>
        <BRollClipAudioAndGraphics source="hook2" scenes={timeline.hooks.hook2} />
      </Sequence>
      <Sequence from={hookSource.frames} durationInFrames={timeline.sources.body.frames} name="Body B-Roll" premountFor={0}>
        <BRollClipAudioAndGraphics source="body" scenes={timeline.bodyScenes} />
      </Sequence>
    </AbsoluteFill>
  );
};
