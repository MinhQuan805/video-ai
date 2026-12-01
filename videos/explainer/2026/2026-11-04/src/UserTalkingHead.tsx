import React from 'react';
import { staticFile, useCurrentFrame, OffthreadVideo } from 'remotion';
import { getSceneLayoutMode } from './scenes/common';

const VIDEO_WIDTH = 1080;
const CARD_WIDTH = 920;

/**
 * Talking-Head Cutout over Kallaway Slate-Gray Card (Khớp 100% video 3-11)
 * - 'split': Nửa dưới với thẻ xám slate bo tròn (44px), scale 0.85
 * - 'ui-full': Ẩn hoàn toàn để nhường trọn vẹn màn hình cho motion graphic
 */
export const UserTalkingHead: React.FC = () => {
  const frame = useCurrentFrame();
  const mode = getSceneLayoutMode(frame);

  if (mode === 'ui-full') {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 1920,
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {/* 1. Kallaway Slate-Gray Card */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          width: CARD_WIDTH,
          height: 600,
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(152, 159, 164, 0.45)',
          borderRadius: '44px 44px 0 0',
          border: '1.5px solid rgba(26, 24, 22, 0.1)',
          borderBottom: 'none',
          zIndex: 1,
        }}
      />

      {/* 2. User Cutout Video */}
      <div
        style={{
          position: 'absolute',
          bottom: -300,
          left: '50%',
          width: VIDEO_WIDTH,
          height: 1920,
          transform: 'translateX(-50%) scale(0.85)',
          transformOrigin: 'center bottom',
          zIndex: 2,
        }}
      >
        <OffthreadVideo
          src={staticFile('tech-explainer/2026-11-04/user_nobg.webm')}
          transparent
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>
    </div>
  );
};
