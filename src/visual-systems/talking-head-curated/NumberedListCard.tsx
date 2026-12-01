import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { TALKING_HEAD_THEME } from './theme';

export interface NumberedListItem {
  number: number | string;
  title: string;
  imageSrc?: string;
}

export interface NumberedListCardProps {
  startFrame: number;
  durationInFrames: number;
  items: NumberedListItem[];
  topOffset?: number;
}

export const NumberedListCard: React.FC<NumberedListCardProps> = ({
  startFrame,
  durationInFrames,
  items,
  topOffset = 280, // High center position when full cutaway list appears
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > startFrame + durationInFrames) {
    return null;
  }

  const relFrame = frame - startFrame;
  const exitFrames = 12;
  const exitStart = durationInFrames - exitFrames;

  const exitProgress = relFrame > exitStart
    ? interpolate(relFrame, [exitStart, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: topOffset,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      {items.map((item, index) => {
        // Stagger each item by 8 frames
        const itemDelay = index * 8;
        const itemRel = Math.max(0, relFrame - itemDelay);
        const itemSpring = spring({
          frame: itemRel,
          fps,
          config: { damping: 16, stiffness: 120, mass: 0.8 },
        });

        const translateY = interpolate(itemSpring, [0, 1], [40, 0]) + exitProgress * 20;
        const itemOpacity = interpolate(itemSpring, [0, 1], [0, 1]) * (1 - exitProgress);
        const scale = interpolate(itemSpring, [0, 1], [0.92, 1.0]);

        return (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '18px 36px',
              borderRadius: TALKING_HEAD_THEME.layout.borderRadius,
              backgroundColor: TALKING_HEAD_THEME.colors.cardBgLight,
              backdropFilter: 'blur(20px)',
              border: `1.5px solid ${TALKING_HEAD_THEME.colors.cardBorderLight}`,
              boxShadow: TALKING_HEAD_THEME.shadows.frostedCard,
              width: TALKING_HEAD_THEME.layout.cardWidth - 80,
              boxSizing: 'border-box',
              opacity: itemOpacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
            }}
          >
            {/* Number Pill / Circle */}
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                backgroundColor: '#F3EFE0',
                border: '1.5px solid #E2D9C2',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: TALKING_HEAD_THEME.fonts.serif,
                fontSize: 32,
                fontWeight: 700,
                color: '#4A4031',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.8), 0 3px 8px rgba(0,0,0,0.06)',
                flexShrink: 0,
              }}
            >
              {item.number}
            </div>

            {/* Thumbnail Image */}
            {item.imageSrc && (
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 16,
                  overflow: 'hidden',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                }}
              >
                <Img
                  src={item.imageSrc.startsWith('http') ? item.imageSrc : staticFile(item.imageSrc)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            )}

            {/* Text Title */}
            <span
              style={{
                fontFamily: TALKING_HEAD_THEME.fonts.serif,
                fontSize: 42,
                fontWeight: 600,
                color: TALKING_HEAD_THEME.colors.textPrimaryDark,
                letterSpacing: '0.01em',
              }}
            >
              {item.title}
            </span>
          </div>
        );
      })}
    </div>
  );
};
