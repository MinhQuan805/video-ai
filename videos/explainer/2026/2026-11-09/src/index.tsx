import React from 'react';
import { Audio, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Scene1_SalesHook } from './scenes/Scene1_SalesHook';
import { Scene2_FreeValueProp } from './scenes/Scene2_FreeValueProp';
import { Scene3_IcpBuilder } from './scenes/Scene3_IcpBuilder';
import { Scene4_MapsListings } from './scenes/Scene4_MapsListings';
import { Scene5_CohortQualification } from './scenes/Scene5_CohortQualification';
import { Scene6_VerifiedContacts } from './scenes/Scene6_VerifiedContacts';
import { Scene7_PersonalizedEmail } from './scenes/Scene7_PersonalizedEmail';
import { Scene8_ConversationBooking } from './scenes/Scene8_ConversationBooking';
import { Scene9_AutoFollowUp } from './scenes/Scene9_AutoFollowUp';
import { Scene10_OpenSourceOutro } from './scenes/Scene10_OpenSourceOutro';
import { UserTalkingHead } from './components/UserTalkingHead';
import { PaperCaptions } from './components/PaperCaptions';

export const TechExplainerClaudeSalesVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // UI Full scenes where speaker is hidden matching Nick 4
  const isUiFull =
    (frame >= 218 && frame < 405) || // Scene 3: IcpBuilder
    (frame >= 525 && frame < 805) || // Scene 5: CohortQualification
    (frame >= 805 && frame < 910) || // Scene 6: VerifiedContacts
    (frame >= 910 && frame < 1035) || // Scene 7: PersonalizedEmail
    (frame >= 1345 && frame <= 1497); // Scene 10: 100% Free, GitHub Repo & Claude/Codex

  const speakerZoom = 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* 1. Gradient Background requested by user (clean white background for all motion graphic scenes) */}
      <Img
        src={staticFile('background/white-gradient-background.jpg')}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* 2. Master Audio Track */}
      <Audio src={staticFile('tech-explainer/2026-11-9/user_voice.wav')} />

      {/* 3. Speaker Talking Head Layer: zIndex 10 so UI and chest captions sit ON TOP */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isUiFull ? 0 : 1,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        <UserTalkingHead zoom={speakerZoom} />
      </div>

      {/* 4. Visual Scenes Sequences: zIndex 30 */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none' }}>
        <Sequence from={0} durationInFrames={100} name="Scene1_SalesHook">
          <Scene1_SalesHook />
        </Sequence>

        <Sequence from={100} durationInFrames={118} name="Scene2_FreeValueProp">
          <Scene2_FreeValueProp />
        </Sequence>

        <Sequence from={218} durationInFrames={187} name="Scene3_IcpBuilder">
          <Scene3_IcpBuilder />
        </Sequence>

        <Sequence from={405} durationInFrames={120} name="Scene4_MapsListings">
          <Scene4_MapsListings />
        </Sequence>

        <Sequence from={525} durationInFrames={280} name="Scene5_CohortQualification">
          <Scene5_CohortQualification />
        </Sequence>

        <Sequence from={805} durationInFrames={105} name="Scene6_VerifiedContacts">
          <Scene6_VerifiedContacts />
        </Sequence>

        <Sequence from={910} durationInFrames={125} name="Scene7_PersonalizedEmail">
          <Scene7_PersonalizedEmail />
        </Sequence>

        <Sequence from={1035} durationInFrames={135} name="Scene8_ConversationBooking">
          <Scene8_ConversationBooking />
        </Sequence>

        <Sequence from={1170} durationInFrames={175} name="Scene9_AutoFollowUp">
          <Scene9_AutoFollowUp />
        </Sequence>

        <Sequence from={1345} durationInFrames={152} name="Scene10_OpenSourceOutro">
          <Scene10_OpenSourceOutro />
        </Sequence>
      </div>

      {/* 5. High-Legibility Floating Captions */}
      <PaperCaptions layoutMode={isUiFull ? 'ui-full' : 'split'} />
    </div>
  );
};
