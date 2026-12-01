import React from 'react';
import { staticFile, OffthreadVideo } from 'remotion';

const VIDEO_WIDTH = 1080;
const CARD_WIDTH = 920;

export interface UserTalkingHeadProps {
  fullScreen?: boolean;
}

/**
 * UserTalkingHead: Video người nói đã tách nền xanh (user_nobg.webm)
 * Khóa cứng 1 element OffthreadVideo duy nhất để đảm bảo không giật frame và đồng bộ môi 100%.
 */
export const UserTalkingHead: React.FC<UserTalkingHeadProps> = ({ fullScreen = false }) => {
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
          backgroundColor: 'rgba(215, 220, 218, 0.45)',
          borderRadius: '56px 56px 0 0',
          border: '1.5px solid rgba(0, 0, 0, 0.08)',
          borderBottom: 'none',
          boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.05)',
          zIndex: 1,
          opacity: fullScreen ? 0 : 1,
        }}
      />

      {/* 2. User Cutout Transparent Video - duy trì 1 instance duy nhất */}
      <div
        style={{
          position: 'absolute',
          bottom: fullScreen ? 0 : -280,
          left: '50%',
          width: VIDEO_WIDTH,
          height: 1920,
          transform: fullScreen ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0.86)',
          transformOrigin: 'center bottom',
          zIndex: 2,
        }}
      >
        <OffthreadVideo
          src={staticFile('tech-explainer/2026-11-6/user_nobg.webm')}
          transparent
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: fullScreen ? 'cover' : 'contain',
          }}
        />
      </div>
    </div>
  );
};
