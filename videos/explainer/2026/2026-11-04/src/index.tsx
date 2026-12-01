import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { PaperCanvasBackground } from './scenes/common';
import { PaperCaptions } from './PaperCaptions';
import { UserTalkingHead } from './UserTalkingHead';

// Motion graphic components
import { SpiderMascot } from './components/SpiderMascot';
import { BrandRevealScreen } from './components/BrandRevealScreen';
import { FeaturesDualCardScreen } from './components/FeaturesDualCardScreen';
import { GithubStarsCard } from './components/GithubStarsCard';
import { WebDemoScreen } from './components/WebDemoScreen';
import { CodeDocScreen } from './components/CodeDocScreen';
import { LinkedInAndAdsCard } from './components/LinkedInAndAdsCard';
import { CompetitorScrapeDemo } from './components/CompetitorScrapeDemo';
import { GithubReadmeTableScreen } from './components/GithubReadmeTableScreen';
import { AiCodingIcons } from './components/AiCodingIcons';

/**
 * 1. Top Stage (Cho chế độ Split 50/50: Nằm gọn gàng ở nửa trên 0 - 920px)
 */
const TopMotionStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 920,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
};

/**
 * 2. Center Full Stage (Cho chế độ UI Full: Chiếm toàn màn hình, nằm chính giữa)
 */
const CenterFullMotionStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        padding: '0 40px',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </div>
  );
};

export const ScrapeGraphAiVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Nền giấy mỹ thuật Paper đồng bộ */}
      <PaperCanvasBackground>
        {/* Giọng nói người nói từ source.mp4 */}
        <Audio src={staticFile('tech-explainer/2026-11-04/user_voice.wav')} />

        {/* ========================================================
            MOTION GRAPHICS (Split 50/50 & UI Full)
           ======================================================== */}

        {/* Cảnh 1 (0 - 146f | 0.0s - 4.9s): [Split] Mascot nhện đu tơ thẳng từ viền trên */}
        <Sequence from={0} durationInFrames={146} name="Scene1_SpiderMascot">
          <TopMotionStage>
            <SpiderMascot />
          </TopMotionStage>
        </Sequence>

        {/* Cảnh 2 (146 - 240f | 4.9s - 8.0s): [UI-Full] Squircle Brand Logo FULL MÀN HÌNH CHÍNH GIỮA */}
        <Sequence from={146} durationInFrames={94} name="Scene2_BrandRevealFull">
          <CenterFullMotionStage>
            <BrandRevealScreen />
          </CenterFullMotionStage>
        </Sequence>

        {/* Cảnh 3 (240 - 295f | 8.0s - 9.8s): [Split] 2 Thẻ tính năng thật Scrape & Extract */}
        <Sequence from={240} durationInFrames={55} name="Scene3_FeaturesCards">
          <TopMotionStage>
            <FeaturesDualCardScreen />
          </TopMotionStage>
        </Sequence>

        {/* Cảnh 4 (295 - 348f | 9.8s - 11.6s): [Split] 3 Thẻ chỉ số GitHub Stars */}
        <Sequence from={295} durationInFrames={53} name="Scene4_GithubStars">
          <TopMotionStage>
            <GithubStarsCard />
          </TopMotionStage>
        </Sequence>

        {/* Cảnh 5 (348 - 460f | 11.6s - 15.3s): [UI-Full] Mockup điện thoại Demo app FULL MÀN HÌNH CHÍNH GIỮA */}
        <Sequence from={348} durationInFrames={112} name="Scene5_WebDemoFull">
          <CenterFullMotionStage>
            <WebDemoScreen />
          </CenterFullMotionStage>
        </Sequence>

        {/* Cảnh 6 (460 - 595f | 15.3s - 19.8s): [UI-Full] Cửa sổ code Python + JSON Hubspot FULL MÀN HÌNH CHÍNH GIỮA */}
        <Sequence from={460} durationInFrames={135} name="Scene6_CodeDocFull">
          <CenterFullMotionStage>
            <CodeDocScreen />
          </CenterFullMotionStage>
        </Sequence>

        {/* Cảnh 7 (595 - 679f | 19.8s - 22.6s): [Split] Thẻ LinkedIn Leads Scraper */}
        <Sequence from={595} durationInFrames={84} name="Scene7_LinkedInLeads">
          <TopMotionStage>
            <LinkedInAndAdsCard />
          </TopMotionStage>
        </Sequence>

        {/* Cảnh 8 (679 - 770f | 22.6s - 25.7s): [Split] Thẻ Competitor Ads Scrape */}
        <Sequence from={679} durationInFrames={91} name="Scene8_CompetitorAds">
          <TopMotionStage>
            <CompetitorScrapeDemo />
          </TopMotionStage>
        </Sequence>

        {/* Cảnh 9 (770 - 840f | 25.7s - 28.0s): [UI-Full] Bảng so sánh GitHub Readme Table FULL MÀN HÌNH CHÍNH GIỮA */}
        <Sequence from={770} durationInFrames={70} name="Scene9_ReadmeTableFull">
          <CenterFullMotionStage>
            <GithubReadmeTableScreen />
          </CenterFullMotionStage>
        </Sequence>

        {/* Cảnh 10 (840 - 971f | 28.0s - 32.4s): [Split] 3 Icon AI Coding trong Card trắng */}
        <Sequence from={840} durationInFrames={131} name="Scene10_AiCoding">
          <TopMotionStage>
            <AiCodingIcons />
          </TopMotionStage>
        </Sequence>

        {/* ========================================================
            NGƯỜI NÓI (Split: Nằm trên card xám Kallaway | UI-Full: Ẩn)
           ======================================================== */}
        <UserTalkingHead />

        {/* ========================================================
            PHỤ ĐỀ KINETIC PAPERCAPTIONS (Split: 920 | UI-Full: 1540)
           ======================================================== */}
        <PaperCaptions />
      </PaperCanvasBackground>
    </AbsoluteFill>
  );
};

export const PaperVideo0411 = ScrapeGraphAiVideo;
