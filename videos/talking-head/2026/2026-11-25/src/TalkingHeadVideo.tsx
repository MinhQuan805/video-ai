import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import timeline from '../edit/timeline.json';
import { HookGraphic } from './scenes/HookScenes';
import { Phase2Graphic } from './scenes/Phase2Scenes';
import { Phase3Graphic } from './scenes/Phase3Scenes';
import { ease, INK, Stage } from './scenes/common';

export const TOTAL_DURATION_1125 = timeline.durationInFrames;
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

let fontReady: Promise<void> | undefined;
export const useLocalFont = () => {
  const [handle] = useState(() => delayRender('Local Vietnamese Montserrat font'));
  useEffect(() => {
    fontReady ??= (async () => {
      const face = new FontFace(
        'VideoInter',
        `url("${staticFile('talking-head/2026-11-25/fonts/Montserrat.ttf')}")`,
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

export const Captions: React.FC<{ top?: number; dark?: boolean }> = ({ top = 1280, dark = false }) => {
  const f = useCurrentFrame();
  const now = (f * 1000) / FPS;
  const phrase = timeline.captions.find((p) => now >= p.startMs && now < p.endMs);
  if (!phrase) return null;

  const lineText = phrase.words.map((w) => w.text).join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        top,
        width: 920,
        minHeight: 96,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: dark ? INK : '#FFFFFF',
        fontFamily: 'VideoInter',
        fontSize: 70,
        fontWeight: 900,
        lineHeight: 1.15,
        letterSpacing: '-0.8px',
        textShadow: dark ? 'none' : '0 4px 16px rgba(0,0,0,0.65), 0 2px 5px rgba(0,0,0,0.45)',
        WebkitTextStroke: dark ? '0px' : '0.8px rgba(0,0,0,0.35)',
        paintOrder: 'stroke fill',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {lineText}
    </div>
  );
};

export const TalkingHeadVideo1125: React.FC = () => {
  useLocalFont();
  const activeScenes = (timeline.scenes as SceneItem[]).filter(
    (s) => s.phase === 1 || s.phase === 2 || s.phase === 3
  );

  return (
    <AbsoluteFill style={{ background: '#151515', fontFamily: 'VideoInter' }}>
      <OffthreadVideo
        src={staticFile(`talking-head/2026-11-25/raw/${timeline.source.file}`)}
        volume={timeline.audioGain}
        style={{ width: 1080, height: 1920, objectFit: 'cover', objectPosition: 'center top' }}
      />

      {activeScenes.map((scene) => {
        const from = frames(scene.startMs);
        const duration = frames(scene.endMs) - from;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration} name={scene.label} premountFor={0}>
            <Stage duration={duration}>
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

      <Captions />
    </AbsoluteFill>
  );
};
