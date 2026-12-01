import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { UserTalkingHead } from './components/UserTalkingHead';
import { PaperCaptions } from './components/PaperCaptions';

// Scene components
import { Scene1AppCloning } from './components/Scene1AppCloning';
import { Scene2ReplicaRepo } from './components/Scene2ReplicaRepo';
import { Scene3ElevenSkills } from './components/Scene3ElevenSkills';
import { Scene4ClaudeInstall } from './components/Scene4ClaudeInstall';
import { Scene5ScreenMapping } from './components/Scene5ScreenMapping';
import { Scene6ReviewMining } from './components/Scene6ReviewMining';
import { Scene7ScreenRebuild } from './components/Scene7ScreenRebuild';
import { Scene8BackendTesting } from './components/Scene8BackendTesting';
import { Scene9BrandPackaging } from './components/Scene9BrandPackaging';
import { Scene10Outro } from './components/Scene10Outro';

/**
 * TopMotionStage: Vùng hiển thị Motion Graphic nửa trên (y: 45 - 865px)
 * Đã phóng to scale(1.12) to rõ, chiếm 88% chiều ngang màn hình chuẩn Nick Saraev.
 * Khoảng thở thoáng đãng, cách biệt phụ đề PaperCaptions (top: 920) gần 100px.
 */
const TopMotionStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 45,
        left: 0,
        width: 1080,
        height: 820,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 20px',
        zIndex: 10,
        boxSizing: 'border-box',
        transform: 'scale(1.12)',
        transformOrigin: 'center center',
      }}
    >
      {children}
    </div>
  );
};

/**
 * CenterMotionStage: Vùng hiển thị Motion Graphic nằm chính giữa màn hình (Full UI / Hero Stage)
 * Đã phóng to scale(1.14) to rõ, hoành tráng, chiếm 90% chiều ngang màn hình.
 * Cân bằng thị giác hoàn hảo với phụ đề nằm tại vùng an toàn đáy (top: 1540).
 */
const CenterMotionStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 20px',
        zIndex: 10,
        boxSizing: 'border-box',
        transform: 'translateY(-40px) scale(1.14)',
        transformOrigin: 'center center',
      }}
    >
      {children}
    </div>
  );
};

/**
 * TechExplainerReplicaVideo: Video giải thích Replica Skill trên Claude Code
 * Thiết kế motion graphics cao cấp chuẩn Nick Saraev với viền LED cam chạy nhẹ & caption chuẩn video 04-11
 * Thời lượng: 1417 frames (47.25s @ 30fps)
 */
export const TechExplainerReplicaVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Full UI Motion without talking head (centered card on screen):
  // Luân phiên nhịp điệu (Staging Alternation): Cứ 1-2 cảnh split lại có cảnh center!
  // - Scene 1 Subscriptions card: frame 85 to 180 (Nick Image 2 style)
  // - Scene 5 Screen Flow Diagram: frame 590 to 665 (Kiến trúc hệ thống)
  // - Scene 7 Screen Rebuild: frame 865 to 1040 (3 điện thoại quét laser rebuild)
  // - Scene 9 Brand Packaging: frame 1195 to 1320 (Đóng gói thương hiệu mới Slotted)
  const isSubscriptionsPhase = frame >= 85 && frame < 180;
  const isScene5Center = frame >= 590 && frame < 665;
  const isScene7Center = frame >= 865 && frame < 1040;
  const isScene9Center = frame >= 1195 && frame < 1320;

  const isUiFull =
    isSubscriptionsPhase ||
    isScene5Center ||
    isScene7Center ||
    isScene9Center;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* 1. Nền white gradient background chính thức theo yêu cầu */}
      <Img
        src={staticFile('background/white-gradient-background.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* 2. Voiceover Audio */}
      <Audio src={staticFile('tech-explainer/2026-11-5/user_voice.wav')} />

      {/* 3. Motion Graphics Sequences */}
      <Sequence from={0} durationInFrames={180} name="Scene1_AppCloning">
        <Scene1AppCloning />
      </Sequence>

      <Sequence from={180} durationInFrames={125} name="Scene2_ReplicaRepo">
        <TopMotionStage>
          <Scene2ReplicaRepo />
        </TopMotionStage>
      </Sequence>

      <Sequence from={305} durationInFrames={185} name="Scene3_ElevenSkills">
        <TopMotionStage>
          <Scene3ElevenSkills />
        </TopMotionStage>
      </Sequence>

      <Sequence from={490} durationInFrames={100} name="Scene4_ClaudeInstall">
        <TopMotionStage>
          <Scene4ClaudeInstall />
        </TopMotionStage>
      </Sequence>

      <Sequence from={590} durationInFrames={75} name="Scene5_ScreenMapping">
        <CenterMotionStage>
          <Scene5ScreenMapping />
        </CenterMotionStage>
      </Sequence>

      <Sequence from={665} durationInFrames={200} name="Scene6_ReviewMining">
        <TopMotionStage>
          <Scene6ReviewMining />
        </TopMotionStage>
      </Sequence>

      <Sequence from={865} durationInFrames={175} name="Scene7_ScreenRebuild">
        <CenterMotionStage>
          <Scene7ScreenRebuild />
        </CenterMotionStage>
      </Sequence>

      <Sequence from={1040} durationInFrames={155} name="Scene8_BackendTesting">
        <TopMotionStage>
          <Scene8BackendTesting />
        </TopMotionStage>
      </Sequence>

      <Sequence from={1195} durationInFrames={125} name="Scene9_BrandPackaging">
        <CenterMotionStage>
          <Scene9BrandPackaging />
        </CenterMotionStage>
      </Sequence>

      <Sequence from={1320} durationInFrames={97} name="Scene10_Outro">
        <TopMotionStage>
          <Scene10Outro />
        </TopMotionStage>
      </Sequence>

      {/* 4. Bottom Stage: Talking-Head Cutout on Slate-Gray Card (Hidden during UI Full) */}
      {!isUiFull && <UserTalkingHead />}

      {/* 5. Caption: 'ui-full' moves to top: 1540 (bottom safe area), 'split' at top: 920 */}
      <PaperCaptions layoutMode={isUiFull ? 'ui-full' : 'split'} />
    </AbsoluteFill>
  );
};
