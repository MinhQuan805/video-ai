import React from 'react';
import { staticFile, OffthreadVideo } from 'remotion';

const VIDEO_WIDTH = 1080;
const CARD_WIDTH = 920;

export interface UserTalkingHeadProps {
  fullScreen?: boolean;
}

/**
 * UserTalkingHead: Cắt nền xanh và chèn vào nửa dưới với thẻ bo góc xám slate
 * Khớp 100% video 2026-11-04.
 */
export const UserTalkingHead: React.FC<UserTalkingHeadProps> = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 20,
          overflow: 'hidden',
          backgroundColor: '#B4BCB3',
        }}
      >
        <OffthreadVideo
          src={staticFile('tech-explainer/2026-11-5/user_nobg.webm')}
          transparent
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    );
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
      {/* 1. Slate-Gray Floating Card */}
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
          boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.08)',
          zIndex: 1,
        }}
      />

      {/* 2. User Cutout Transparent Video */}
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
          src={staticFile('tech-explainer/2026-11-5/user_nobg.webm')}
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
