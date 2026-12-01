import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { BROLL_THEME } from './theme';

export interface CenterFloatCardProps {
  startFrame: number;
  durationInFrames: number;
  imageSrc?: string;
  title?: string;
  caption?: string;
  children?: React.ReactNode;
  width?: number;
  maxHeight?: number;
  topOffset?: number;
}

export const CenterFloatCard: React.FC<CenterFloatCardProps> = ({
  startFrame,
  durationInFrames,
  imageSrc,
  title,
  caption,
  children,
  width = BROLL_THEME.layout.centerCardWidth,
  maxHeight = BROLL_THEME.layout.centerCardMaxHeight,
  topOffset = BROLL_THEME.layout.centerCardTop,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > startFrame + durationInFrames) {
    return null;
  }

  const relFrame = frame - startFrame;
  const exitFrames = 10;
  const exitStart = durationInFrames - exitFrames;

  // Apple spring entrance
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 15, stiffness: 120, mass: 0.8 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);
  const scale = interpolate(enterSpring, [0, 1], [0.93, 1.0]);

  // Smooth exit fade
  const exitProgress = relFrame > exitStart
    ? interpolate(relFrame, [exitStart, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const exitY = exitProgress * 15;

  return (
    <div
      style={{
        position: 'absolute',
        top: topOffset + translateY + exitY,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width,
          maxHeight,
          borderRadius: BROLL_THEME.layout.centerCardRadius,
          backgroundColor: BROLL_THEME.colors.cardBgDark,
          border: `1.5px solid ${BROLL_THEME.colors.cardBorder}`,
          boxShadow: BROLL_THEME.colors.cardShadow,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        {/* Render Image / Screenshot */}
        {imageSrc && (
          <div
            style={{
              width: '100%',
              maxHeight: maxHeight - (title ? 100 : 0),
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#0A0C0E',
            }}
          >
            <Img
              src={imageSrc.startsWith('http') ? imageSrc : staticFile(imageSrc)}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          </div>
        )}

        {/* Custom Children (e.g. diagrams, charts, SVG) */}
        {children}

        {/* Optional Title or Footer Bar */}
        {(title || caption) && (
          <div
            style={{
              padding: '16px 24px',
              backgroundColor: 'rgba(18, 20, 23, 0.95)',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {title && (
              <span
                style={{
                  fontFamily: BROLL_THEME.fonts.sansBold,
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {title}
              </span>
            )}
            {caption && (
              <span
                style={{
                  fontFamily: BROLL_THEME.fonts.sansBold,
                  fontSize: 22,
                  fontWeight: 400,
                  color: '#9CA3AF',
                }}
              >
                {caption}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
