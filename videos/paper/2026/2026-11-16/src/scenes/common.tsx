import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { motion } from 'motion/react';
import { COLORS, FONTS, SHADOWS, SPRING_PRESETS } from '../../../../../../src/paper-engine/tokens';
import { FaIcon } from '../../../../../../src/shared/FaIcon';

export { COLORS, FONTS, SHADOWS, SPRING_PRESETS, FaIcon, motion, interpolate, spring, staticFile, Img };

/**
 * Global timeline helper: determines when the user's face is shown
 * Luân phiên nhịp điệu chuẩn Paper Editorial:
 * - Scene 4 (520 - 705f): Biểu đồ 77% vs 52% full-canvas centered (speaker hidden)
 * - Scene 8 (1285 - 1620f): Bẫy máy dò VẪN LÀ AI full-canvas centered (speaker hidden)
 * - Scene 11 (1870 - 2000f): Cây sơ đồ Mindmap full-canvas centered (speaker hidden)
 * - Scene 12 (frame >= 2000): Outro bio card & CTA (speaker hidden)
 */
export const isSpeakerVisible = (frame: number): boolean => {
  if (frame >= 520 && frame < 705) return false;
  if (frame >= 1285 && frame < 1620) return false;
  if (frame >= 1870) return false;
  return true;
};

/**
 * High-end Paper Canvas Background with organic texture and subtle editorial guide brackets
 */
export const PaperCanvasBackground: React.FC<{
  children: React.ReactNode;
  isSplit?: boolean;
}> = ({ children, isSplit = true }) => {
  const childrenArray = React.Children.toArray(children);
  const header = childrenArray[0];
  const content = childrenArray.slice(1);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: '#F4EFE6',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Real Paper Texture Background */}
      <Img
        src={staticFile('background/paper_bg_1080.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
        }}
      />

      {/* Hairline Editorial Guide Brackets */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          width: 28,
          height: 28,
          borderTop: `1.5px solid ${COLORS.inkFaint}`,
          borderLeft: `1.5px solid ${COLORS.inkFaint}`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 210,
          right: 60,
          width: 28,
          height: 28,
          borderTop: `1.5px solid ${COLORS.inkFaint}`,
          borderRight: `1.5px solid ${COLORS.inkFaint}`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 60,
          width: 28,
          height: 28,
          borderBottom: `1.5px solid ${COLORS.inkFaint}`,
          borderLeft: `1.5px solid ${COLORS.inkFaint}`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          right: 60,
          width: 28,
          height: 28,
          borderBottom: `1.5px solid ${COLORS.inkFaint}`,
          borderRight: `1.5px solid ${COLORS.inkFaint}`,
          pointerEvents: 'none',
        }}
      />

      {/* Main Content Area: Header at top, Motion Graphic centered in the upper stage */}
      <div
        style={{
          width: '1080px',
          height: isSplit ? 920 : 1480,
          display: 'flex',
          flexDirection: 'column',
          padding: isSplit ? '230px 60px 20px 60px' : '240px 60px 40px 60px',
          boxSizing: 'border-box',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {header}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            width: '100%',
          }}
        >
          {content}
        </div>
      </div>
    </div>
  );
};

/**
 * Editorial Header: Short Punchy Fraunces Headline
 */
export const SceneHeader: React.FC<{
  step?: string;
  category?: string;
  mainText: string;
  accentText?: string;
  delay?: number;
}> = ({ mainText, accentText, delay = 0 }) => {
  const frame = useCurrentFrame();
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps: 30,
    config: SPRING_PRESETS.snappy,
  });

  const translateY = interpolate(progress, [0, 1], [24, 0]);
  const opacity = interpolate(progress, [0, 0.7, 1], [0, 1, 1]);

  return (
    <div
      style={{
        transform: `translateY(${translateY}px)`,
        opacity,
        marginBottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        width: '100%',
        willChange: 'transform, opacity',
      }}
    >
      <h2
        style={{
          margin: 0,
          fontFamily: FONTS.frauncesNormal,
          fontSize: 54,
          lineHeight: 1.15,
          color: COLORS.inkPrimary,
          letterSpacing: -0.5,
          textAlign: 'center',
        }}
      >
        {mainText}{' '}
        {accentText && (
          <span
            style={{
              fontFamily: FONTS.frauncesItalic,
              color: COLORS.terracotta,
              fontWeight: 700,
            }}
          >
            {accentText}
          </span>
        )}
      </h2>
    </div>
  );
};
