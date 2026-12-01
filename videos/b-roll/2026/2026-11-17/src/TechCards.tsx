import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface TechCardsProps {
  durationInFrames: number;
}

export const TechCards: React.FC<TechCardsProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // AWS entrance at start of sequence (frame 0: 844)
  const awsEntrance = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.7 },
  });

  // Docker entrance when "Docker" is spoken (~28 frames in: ~872)
  const dockerEntrance = spring({
    frame: frame - 28,
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.7 },
  });

  // Smooth exit near end of sequence
  const exitStart = durationInFrames - 10;
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;

  // Gentle floating animation
  const awsFloat = Math.sin((frame / 20) * Math.PI) * 4;
  const dockerFloat = Math.cos((frame / 20) * Math.PI) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 36,
        opacity: exitOpacity,
        pointerEvents: 'none',
        zIndex: 80,
        transform: 'translateY(190px)',
      }}
    >
      {/* AWS Icon Card (White squircle card, no text) */}
      <div
        style={{
          width: 88,
          height: 88,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35), 0 4px 12px rgba(0, 0, 0, 0.15)',
          opacity: awsEntrance,
          transform: `translateY(${interpolate(awsEntrance, [0, 1], [30, 0]) + awsFloat}px) scale(${interpolate(awsEntrance, [0, 1], [0.6, 1])}) rotate(-4deg)`,
        }}
      >
        <Img
          src={staticFile('icon/aws.png')}
          style={{ width: 56, height: 56, objectFit: 'contain' }}
        />
      </div>

      {/* Docker Icon Card (White squircle card, no text) */}
      <div
        style={{
          width: 88,
          height: 88,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35), 0 4px 12px rgba(0, 0, 0, 0.15)',
          opacity: dockerEntrance,
          transform: `translateY(${interpolate(dockerEntrance, [0, 1], [30, 0]) + dockerFloat}px) scale(${interpolate(dockerEntrance, [0, 1], [0.6, 1])}) rotate(4deg)`,
        }}
      >
        <Img
          src={staticFile('icon/docker.png')}
          style={{ width: 56, height: 56, objectFit: 'contain' }}
        />
      </div>
    </div>
  );
};
