import React from 'react';
import { staticFile, OffthreadVideo } from 'remotion';

const VIDEO_WIDTH = 1080;
const CARD_WIDTH = 920;

export interface UserTalkingHeadProps {
  zoom: number;
}

/**
 * UserTalkingHead: Video người nói đã tách nền xanh (user_nobg.webm)
 * Duy trì 1 instance OffthreadVideo duy nhất xuyên suốt 1497 frames để chống giật và lệch khẩu hình.
 */
export const UserTalkingHead: React.FC<UserTalkingHeadProps> = ({ zoom }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        pointerEvents: 'none',
        zIndex: 25,
        overflow: 'hidden',
      }}
    >
      {/* 1. Subtle Floating Card Background for Facecam (ẩn khi fullScreen) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          width: CARD_WIDTH,
          height: 640,
          transform: 'translateX(-50%)',
          backgroundColor: '#E5E7EB',
          borderRadius: '56px 56px 0 0',
          border: '1.5px solid #D1D5DB',
          borderBottom: 'none',
          boxShadow: 'none',
          zIndex: 1,
          opacity: 1 - zoom,
        }}
      />

      {/* 2. User Cutout Transparent Video */}
      <div
        style={{
          position: 'absolute',
          bottom: -280 * (1 - zoom),
          left: '50%',
          width: VIDEO_WIDTH,
          height: 1920,
          transform: `translateX(-50%) scale(${0.86 + zoom * 0.14})`,
          transformOrigin: 'center bottom',
          zIndex: 2,
        }}
      >
        <OffthreadVideo
          src={staticFile('tech-explainer/2026-11-9/user_nobg.webm')}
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
