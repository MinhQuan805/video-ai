import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile } from 'remotion';

export interface TalkingHeadLayoutProps {
  videoSrc: string;
  children?: React.ReactNode;
}

export const TalkingHeadLayout: React.FC<TalkingHeadLayoutProps> = ({
  videoSrc,
  children,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#111513', overflow: 'hidden' }}>
      {/* 1. Base Speaker Video Layer */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <OffthreadVideo
          src={videoSrc.startsWith('http') ? videoSrc : staticFile(videoSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* 2. Soft Gradient Vignette at lower chest to elevate card readability without dimming face */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.18) 75%, rgba(0,0,0,0.45) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3. Curated Lower-Chest Graphics & Captions Layer */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
