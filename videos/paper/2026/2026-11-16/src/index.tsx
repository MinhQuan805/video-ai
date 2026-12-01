import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from 'remotion';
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
import { UserTalkingHead } from './UserTalkingHead';
import { PaperCaptions } from './PaperCaptions';

export const PaperVideo1116: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6' }}>
      {/* Real Paper Texture Background */}
      <Img
        src={staticFile('background/paper_bg_1080.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
        }}
      />

      {/* Voice Audio from user */}
      <Audio src={staticFile('videos/paper/2026-11-16/user_voice.wav')} />

      {/* 12 Scenes Sequenced Strictly per scenes.json */}
      <Sequence from={0} durationInFrames={115} name="Scene 1: Hook & So sánh">
        <Scene01Hook />
      </Sequence>

      <Sequence from={115} durationInFrames={220} name="Scene 2: Nghiên cứu DeepMind 93%">
        <Scene02DeepMindPaper />
      </Sequence>

      <Sequence from={335} durationInFrames={185} name="Scene 3: 61.000 tác phẩm">
        <Scene03ScaleOutline />
      </Sequence>

      <Sequence from={520} durationInFrames={185} name="Scene 4: Giải thích quá đà">
        <Scene04OverExplanationChart />
      </Sequence>

      <Sequence from={705} durationInFrames={195} name="Scene 5: Nhịp điệu câu văn">
        <Scene05SentenceRhythm />
      </Sequence>

      <Sequence from={900} durationInFrames={180} name="Scene 6: Dấu vân tay & Cao trào">
        <Scene06AIFingerprints />
      </Sequence>

      <Sequence from={1080} durationInFrames={205} name="Scene 7: ChatGPT & Gemini">
        <Scene07DreamBookAndCharacter />
      </Sequence>

      <Sequence from={1285} durationInFrames={335} name="Scene 8: Bẫy máy dò AI">
        <Scene08AIDetectorTrap />
      </Sequence>

      <Sequence from={1620} durationInFrames={100} name="Scene 9: Skill /human">
        <Scene09SkillFolder />
      </Sequence>

      <Sequence from={1720} durationInFrames={150} name="Scene 10: Kiến trúc dàn bài">
        <Scene10ArchitectureMap />
      </Sequence>

      <Sequence from={1870} durationInFrames={130} name="Scene 11: Chỉnh tận gốc">
        <Scene11RootBlueprint />
      </Sequence>

      <Sequence from={2000} durationInFrames={91} name="Scene 12: Bio link & CTA">
        <Scene12BioOutro />
      </Sequence>

      {/* Talking-Head Cutout over Slate-Gray Card for Split Scenes */}
      <UserTalkingHead />

      {/* Synchronized Kinetic Captions */}
      <PaperCaptions />
    </AbsoluteFill>
  );
};
