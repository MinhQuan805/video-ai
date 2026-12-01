import React from 'react';
import { AbsoluteFill, Audio, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Scene1_RadarMap } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene1_RadarMap';
import { Scene2_GithubDarkUi } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene2_GithubDarkUi';
import { Scene3_ClaudeTerminal } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene3_ClaudeTerminal';
import { Scene4_LeadsTableCenter } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene4_LeadsTableCenter';
import { Scene5_SocialHub } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene5_SocialHub';
import { Scene6_CallToAction } from '../../../../explainer/2026/2026-11-06/src/scenes/Scene6_CallToAction';
import captionsData from '../../../../explainer/2026/2026-11-06/src/captions.json';

export const TOTAL_DURATION_BROLL_1106 = 1056;

interface WordItem {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface SegmentItem {
  id: string;
  startFrame: number;
  endFrame: number;
  words: WordItem[];
}

const chunks: { startFrame: number; endFrame: number; text: string }[] = [];
for (const seg of captionsData as SegmentItem[]) {
  for (let i = 0; i < seg.words.length; i += 3) {
    const group = seg.words.slice(i, i + 3);
    if (group.length > 0) {
      chunks.push({
        startFrame: group[0].startFrame,
        endFrame: group[group.length - 1].endFrame + 4,
        text: group.map((w) => w.word).join(' '),
      });
    }
  }
}

const WhiteBRollCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const active = chunks.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1280,
        left: 70,
        width: 940,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
          fontSize: 66,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.18,
          letterSpacing: '-0.8px',
          textShadow: '0 4px 16px rgba(0, 0, 0, 0.55), 0 2px 6px rgba(0, 0, 0, 0.40)',
        }}
      >
        {active.text}
      </span>
    </div>
  );
};

export const BRollVideo1106: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#151515', overflow: 'hidden' }}>
      {/* Static Calm Looping B-Roll: Working 2 */}
      <Loop durationInFrames={164}>
        <OffthreadVideo
          src={staticFile('b-roll/source/Working/Working 2.mp4')}
          muted
          style={{ width: 1080, height: 1920, objectFit: 'cover' }}
        />
      </Loop>

      {/* Master Audio Track */}
      <Audio src={staticFile('tech-explainer/2026-11-6/user_voice.wav')} />

      {/* 6 Explainer Motion Graphic Scenes (Centered vertically on 1080x1920) */}
      <style>{`
        .broll-1106-scenes * {
          background-image: none !important;
        }
        .broll-1106-scenes svg:has(#streetGrid),
        .broll-1106-scenes svg:has(pattern) {
          display: none !important;
        }
        .broll-1106-scenes h1:not([style*="border-radius"][style*="background-color"] *),
        .broll-1106-scenes h2:not([style*="border-radius"][style*="background-color"] *),
        .broll-1106-scenes div[style*="text-align: center"]:not([style*="background-color"]):not([style*="border-radius"][style*="background-color"] *),
        .broll-1106-scenes div[style*="text-align: center"]:not([style*="background-color"]):not([style*="border-radius"][style*="background-color"] *) span,
        .broll-1106-scenes div[style*="text-transform: uppercase"]:not([style*="background-color"]):not([style*="border-radius"][style*="background-color"] *),
        .broll-1106-scenes div[style*="letter-spacing: -2px"]:not([style*="background-color"]):not([style*="border-radius"][style*="background-color"] *),
        .broll-1106-scenes div[style*="letter-spacing: -2px"]:not([style*="background-color"]):not([style*="border-radius"][style*="background-color"] *) span {
          color: #FFFFFF !important;
          text-shadow: 0 4px 16px rgba(0, 0, 0, 0.65), 0 2px 6px rgba(0, 0, 0, 0.45) !important;
        }
      `}</style>
      <AbsoluteFill
        className="broll-1106-scenes"
        style={{
          filter: 'drop-shadow(0 14px 34px rgba(0, 0, 0, 0.32))',
          pointerEvents: 'none',
        }}
      >
        <Sequence from={0} durationInFrames={200} name="Scene1_RadarMap">
          <AbsoluteFill style={{ transform: 'translateY(340px)' }}>
            <Scene1_RadarMap />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={200} durationInFrames={190} name="Scene2_GithubDarkUi">
          <Scene2_GithubDarkUi />
        </Sequence>
        <Sequence from={390} durationInFrames={198} name="Scene3_ClaudeTerminal">
          <AbsoluteFill style={{ transform: 'translateY(340px)' }}>
            <Scene3_ClaudeTerminal />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={588} durationInFrames={169} name="Scene4_LeadsTableCenter">
          <Scene4_LeadsTableCenter />
        </Sequence>
        <Sequence from={757} durationInFrames={153} name="Scene5_SocialHub">
          <AbsoluteFill style={{ transform: 'translateY(340px)' }}>
            <Scene5_SocialHub />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={910} durationInFrames={146} name="Scene6_CallToAction">
          <AbsoluteFill style={{ transform: 'translateY(340px)' }}>
            <Scene6_CallToAction />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>

      {/* White Captions with Soft Gray Shadow */}
      <WhiteBRollCaptions />
    </AbsoluteFill>
  );
};
