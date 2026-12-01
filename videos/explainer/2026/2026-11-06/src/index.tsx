import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Scene1_RadarMap } from './scenes/Scene1_RadarMap';
import { Scene2_GithubDarkUi } from './scenes/Scene2_GithubDarkUi';
import { Scene3_ClaudeTerminal } from './scenes/Scene3_ClaudeTerminal';
import { Scene4_LeadsTableCenter } from './scenes/Scene4_LeadsTableCenter';
import { Scene5_SocialHub } from './scenes/Scene5_SocialHub';
import { Scene6_CallToAction } from './scenes/Scene6_CallToAction';
import { UserTalkingHead } from './components/UserTalkingHead';
import { PaperCaptions } from './components/PaperCaptions';

export const TechExplainerGoogleMapsVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Layout mode based on scene timing
  const isUiFull = (frame >= 200 && frame < 390) || (frame >= 588 && frame < 757);

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#F5F3EF',
        overflow: 'hidden',
      }}
    >

      {/* 1. Master Audio Track */}
      <Audio src={staticFile('tech-explainer/2026-11-6/user_voice.wav')} />

      {/* 2. Visual Scenes Sequences */}
      <Sequence from={0} durationInFrames={200} name="Scene1_RadarMap">
        <Scene1_RadarMap />
      </Sequence>

      <Sequence from={200} durationInFrames={190} name="Scene2_GithubDarkUi">
        <Scene2_GithubDarkUi />
      </Sequence>

      <Sequence from={390} durationInFrames={198} name="Scene3_ClaudeTerminal">
        <Scene3_ClaudeTerminal />
      </Sequence>

      <Sequence from={588} durationInFrames={169} name="Scene4_LeadsTableCenter">
        <Scene4_LeadsTableCenter />
      </Sequence>

      <Sequence from={757} durationInFrames={153} name="Scene5_SocialHub">
        <Scene5_SocialHub />
      </Sequence>

      <Sequence from={910} durationInFrames={146} name="Scene6_CallToAction">
        <Scene6_CallToAction />
      </Sequence>

      {/* 3. Speaker Talking Head Layer: 1 stream duy nhất chạy liên tục không bị reset frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isUiFull ? 0 : 1,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <UserTalkingHead fullScreen={frame >= 910} />
      </div>

      {/* 4. High-Legibility Floating Captions */}
      <PaperCaptions layoutMode={isUiFull ? 'ui-full' : 'split'} />
    </div>
  );
};
