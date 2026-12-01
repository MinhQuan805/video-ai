import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, staticFile } from 'remotion';
import { TALKING_HEAD_THEME } from './theme';
import { FaIcon } from '../../shared/FaIcon';

export interface LowerChestCardProps {
  startFrame: number;
  durationInFrames: number;
  imageSrc?: string;
  badgeIcon?: string; // FontAwesome icon e.g. "star", "check", "heart"
  primaryText: string;
  secondaryText?: string;
  mode?: 'dual-tag' | 'single-pill' | 'media-card';
  variant?: 'dark-glass' | 'light-glass';
  topOffset?: number;
}

export const LowerChestCard: React.FC<LowerChestCardProps> = ({
  startFrame,
  durationInFrames,
  imageSrc,
  badgeIcon = 'star',
  primaryText,
  secondaryText,
  mode = 'dual-tag',
  variant = 'dark-glass',
  topOffset = TALKING_HEAD_THEME.layout.graphicZoneTop,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Active check
  if (frame < startFrame || frame > startFrame + durationInFrames) {
    return null;
  }

  const relFrame = frame - startFrame;
  const exitFrames = 12;
  const exitStart = durationInFrames - exitFrames;

  // Spring entrance: Apple damped spring (smooth, no overshoot wobble)
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [36, 0]);
  const scale = interpolate(enterSpring, [0, 1], [0.94, 1.0]);

  // Smooth exit fade & drop
  const exitProgress = relFrame > exitStart
    ? interpolate(relFrame, [exitStart, durationInFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const exitY = exitProgress * 24;

  const isDark = variant === 'dark-glass';
  const cardBg = isDark ? TALKING_HEAD_THEME.colors.cardBgDark : TALKING_HEAD_THEME.colors.cardBgLight;
  const borderColor = isDark ? TALKING_HEAD_THEME.colors.cardBorderDark : TALKING_HEAD_THEME.colors.cardBorderLight;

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
        opacity,
        transform: `scale(${scale})`,
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {/* Mode A: Single Pill Tag (like frame v2_70s: checkmark + pill badge) */}
      {mode === 'single-pill' ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            padding: '16px 36px',
            borderRadius: TALKING_HEAD_THEME.layout.pillRadius,
            backgroundColor: cardBg,
            backdropFilter: 'blur(20px)',
            border: `1.5px solid ${borderColor}`,
            boxShadow: TALKING_HEAD_THEME.shadows.pillTag,
          }}
        >
          {badgeIcon && (
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: TALKING_HEAD_THEME.colors.tagBadgeCheck,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#FFFFFF',
                fontSize: 18,
              }}
            >
              <FaIcon icon={badgeIcon} />
            </div>
          )}
          <span
            style={{
              fontFamily: TALKING_HEAD_THEME.fonts.serif,
              fontSize: 38,
              fontWeight: 500,
              color: isDark ? TALKING_HEAD_THEME.colors.textPrimaryLight : TALKING_HEAD_THEME.colors.textPrimaryDark,
              letterSpacing: '0.01em',
            }}
          >
            {primaryText}
          </span>
        </div>
      ) : (
        /* Mode B: Full Lower Card with Media Thumbnail and Dual Tag Badges (like frame v2_03s) */
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '24px 32px',
            borderRadius: TALKING_HEAD_THEME.layout.borderRadius,
            backgroundColor: cardBg,
            backdropFilter: 'blur(24px)',
            border: `1.5px solid ${borderColor}`,
            boxShadow: TALKING_HEAD_THEME.shadows.frostedCard,
            maxWidth: TALKING_HEAD_THEME.layout.cardWidth,
            boxSizing: 'border-box',
          }}
        >
          {/* Left Media Thumbnail with floating badge */}
          {imageSrc && (
            <div
              style={{
                position: 'relative',
                width: 170,
                height: 170,
                borderRadius: 20,
                overflow: 'visible',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 20,
                  overflow: 'hidden',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
                }}
              >
                <Img
                  src={imageSrc.startsWith('http') ? imageSrc : staticFile(imageSrc)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>

              {/* Floating Star or Icon Badge */}
              {badgeIcon && (
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: -10,
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    backgroundColor: TALKING_HEAD_THEME.colors.tagBadgeGold,
                    color: '#222222',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: 18,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.28)',
                  }}
                >
                  <FaIcon icon={badgeIcon} />
                </div>
              )}
            </div>
          )}

          {/* Right Tags Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              flexGrow: 1,
            }}
          >
            {/* Primary Tag */}
            <div
              style={{
                padding: '12px 28px',
                borderRadius: TALKING_HEAD_THEME.layout.pillRadius,
                backgroundColor: TALKING_HEAD_THEME.colors.tagBgDark,
                backdropFilter: 'blur(10px)',
                display: 'inline-flex',
                alignItems: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            >
              <span
                style={{
                  fontFamily: TALKING_HEAD_THEME.fonts.serif,
                  fontSize: 34,
                  fontWeight: 500,
                  color: TALKING_HEAD_THEME.colors.textSecondaryLight,
                  letterSpacing: '0.01em',
                }}
              >
                {primaryText}
              </span>
            </div>

            {/* Secondary Tag (Light pill contrast) */}
            {secondaryText && (
              <div
                style={{
                  padding: '12px 28px',
                  borderRadius: TALKING_HEAD_THEME.layout.pillRadius,
                  backgroundColor: TALKING_HEAD_THEME.colors.tagBgLight,
                  display: 'inline-flex',
                  alignItems: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  alignSelf: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontFamily: TALKING_HEAD_THEME.fonts.serif,
                    fontSize: 34,
                    fontWeight: 600,
                    color: TALKING_HEAD_THEME.colors.textPrimaryDark,
                    letterSpacing: '0.01em',
                  }}
                >
                  {secondaryText}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
