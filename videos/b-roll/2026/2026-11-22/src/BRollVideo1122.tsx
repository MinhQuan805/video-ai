import React from 'react';
import { AbsoluteFill, Audio, Loop, OffthreadVideo, Sequence, staticFile, useVideoConfig } from 'remotion';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02DeepMindPaper } from './scenes/Scene02DeepMindPaper';
import { Scene03ScaleOutline } from './scenes/Scene03ScaleOutline';
import { Scene04OverExplanationChart } from './scenes/Scene04OverExplanationChart';
import { Scene05SentenceRhythm } from './scenes/Scene05SentenceRhythm';
import { Scene06AIFingerprints } from './scenes/Scene06AIFingerprints';
import { Scene07DreamBookAndCharacter } from './scenes/Scene07DreamBookAndCharacter';
import { Scene08AIDetectorTrap } from './scenes/Scene08AIDetectorTrap';
import { Scene09SkillFolder } from './scenes/Scene09SkillFolder';
import { Scene10ArchitectureMap } from './scenes/Scene10ArchitectureMap';
import { Scene11RootBlueprint } from './scenes/Scene11RootBlueprint';
import { Scene12BioOutro } from './scenes/Scene12BioOutro';
import { BRollCaptions } from './BRollCaptions';

export const BRollVideo1122: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      {/* 1. Bright Original Looping B-Roll Background: Working 2.mp4 */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Loop durationInFrames={165}>
          <OffthreadVideo
            src={staticFile('videos/b-roll/2026-11-22/b-roll.mp4')}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </Loop>
      </AbsoluteFill>

      {/* 2. Original Voice Audio */}
      <Audio src={staticFile('videos/b-roll/2026-11-22/user_voice.wav')} />

      {/* 3. Motion Graphics Layer centered in frame with subtle drop-shadow */}
      <AbsoluteFill
        style={{
          filter: 'drop-shadow(0 14px 34px rgba(0, 0, 0, 0.35))',
          pointerEvents: 'none',
        }}
      >
        <Sequence from={0} durationInFrames={115} premountFor={fps} name="Scene 1: Hook & So sánh">
          <Scene01Hook />
        </Sequence>

        <Sequence from={115} durationInFrames={220} premountFor={fps} name="Scene 2: Nghiên cứu DeepMind 93%">
          <Scene02DeepMindPaper />
        </Sequence>

        <Sequence from={335} durationInFrames={185} premountFor={fps} name="Scene 3: 61.000 tác phẩm">
          <Scene03ScaleOutline />
        </Sequence>

        <Sequence from={520} durationInFrames={185} premountFor={fps} name="Scene 4: Giải thích quá đà">
          <Scene04OverExplanationChart />
        </Sequence>

        <Sequence from={705} durationInFrames={195} premountFor={fps} name="Scene 5: Nhịp điệu câu văn">
          <Scene05SentenceRhythm />
        </Sequence>

        <Sequence from={900} durationInFrames={180} premountFor={fps} name="Scene 6: Dấu vân tay & Cao trào">
          <Scene06AIFingerprints />
        </Sequence>

        <Sequence from={1080} durationInFrames={205} premountFor={fps} name="Scene 7: ChatGPT & Gemini">
          <Scene07DreamBookAndCharacter />
        </Sequence>

        <Sequence from={1285} durationInFrames={335} premountFor={fps} name="Scene 8: Bẫy máy dò AI">
          <Scene08AIDetectorTrap />
        </Sequence>

        <Sequence from={1620} durationInFrames={100} premountFor={fps} name="Scene 9: Skill /emotion">
          <Scene09SkillFolder />
        </Sequence>

        <Sequence from={1720} durationInFrames={150} premountFor={fps} name="Scene 10: Kiến trúc dàn bài">
          <Scene10ArchitectureMap />
        </Sequence>

        <Sequence from={1870} durationInFrames={130} premountFor={fps} name="Scene 11: Chỉnh tận gốc">
          <Scene11RootBlueprint />
        </Sequence>

        <Sequence from={2000} durationInFrames={91} premountFor={fps} name="Scene 12: Bio link & CTA">
          <Scene12BioOutro />
        </Sequence>
      </AbsoluteFill>

      {/* 5. Synchronized Kinetic Captions in Social Safe Zone */}
      <BRollCaptions />
    </AbsoluteFill>
  );
};
