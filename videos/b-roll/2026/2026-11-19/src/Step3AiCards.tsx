import React from 'react';
import { Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';

interface Step3AiCardsProps {
  durationInFrames: number;
}

const appleSpring = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step3AiCards: React.FC<Step3AiCardsProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Exit transition for entire card group (last 12 frames)
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const groupOpacity = 1 - exitProgress;
  const groupScale = interpolate(exitProgress, [0, 1], [1, 0.92]);

  // Card 1 (Codex): Smooth fade in + fly in from LEFT when voice says "Ba, tải Codex" (frame 2 -> 20)
  const codexEntrance = interpolate(frame, [2, 20], [0, 1], {
    easing: appleSpring,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const codexTranslateX = interpolate(codexEntrance, [0, 1], [-500, 0]);
  const codexScale = interpolate(codexEntrance, [0, 1], [0.88, 1]);
  const codexOpacity = interpolate(frame, [2, 16], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 2 (Claude): Smooth fade in + fly in from RIGHT when voice says "hoặc Claude Code" (frame 24 -> 42)
  const claudeEntrance = interpolate(frame, [24, 42], [0, 1], {
    easing: appleSpring,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const claudeTranslateX = interpolate(claudeEntrance, [0, 1], [500, 0]);
  const claudeScale = interpolate(claudeEntrance, [0, 1], [0.88, 1]);
  const claudeOpacity = interpolate(frame, [24, 38], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Compact card dimension with minimal padding to make icons fill the card
  const cardSize = 290;
  const codexIconSize = 160; // Slightly smaller to balance visual weight
  const claudeIconSize = 205;

  return (
    <div
      style={{
        position: 'absolute',
        top: 760,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 36,
        opacity: groupOpacity,
        transform: `scale(${groupScale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* ========================================================================= */}
      {/* CARD 1: CODEX (Pure White Card, Transparent Cloud Logo, No Inner Card)   */}
      {/* ========================================================================= */}
      <div
        style={{
          width: cardSize,
          height: cardSize,
          backgroundColor: '#FFFFFF',
          borderRadius: 36,
          border: '1.5px solid rgba(255, 255, 255, 0.95)',
          boxShadow:
            '0 28px 70px rgba(0, 0, 0, 0.32), 0 4px 16px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          boxSizing: 'border-box',
          opacity: codexOpacity,
          transform: `translateX(${codexTranslateX}px) scale(${codexScale})`,
        }}
      >
        <img
          src={staticFile('icon/codex.png')}
          alt="Codex"
          style={{
            width: codexIconSize,
            height: codexIconSize,
            objectFit: 'contain',
          }}
        />
      </div>

      {/* ========================================================================= */}
      {/* CARD 2: CLAUDE (Pure White Card, Warm Terracotta Starburst Logo)          */}
      {/* ========================================================================= */}
      <div
        style={{
          width: cardSize,
          height: cardSize,
          backgroundColor: '#FFFFFF',
          borderRadius: 36,
          border: '1.5px solid rgba(255, 255, 255, 0.95)',
          boxShadow:
            '0 28px 70px rgba(0, 0, 0, 0.32), 0 4px 16px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          boxSizing: 'border-box',
          opacity: claudeOpacity,
          transform: `translateX(${claudeTranslateX}px) scale(${claudeScale})`,
        }}
      >
        <img
          src={staticFile('icon/claude.png')}
          alt="Claude"
          style={{
            width: claudeIconSize,
            height: claudeIconSize,
            objectFit: 'contain',
          }}
        />
      </div>
    </div>
  );
};
