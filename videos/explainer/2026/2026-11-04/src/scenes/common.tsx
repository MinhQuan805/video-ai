import React from 'react';
import { Img, interpolate, spring, staticFile } from 'remotion';
import { COLORS, FONTS, SHADOWS, SPRING_PRESETS } from '../../../../../../src/paper-engine/tokens';
import { FaIcon } from '../../../../../../src/shared/FaIcon';

export { COLORS, FONTS, SHADOWS, SPRING_PRESETS, FaIcon, interpolate, spring, staticFile, Img };

export type SceneLayoutMode = 'split' | 'ui-full';

/**
 * 2-Layout State Dispatcher:
 * - 'split': Nửa trên motion graphic, nửa dưới người nói (card xám)
 * - 'ui-full': Toàn màn hình motion graphic nằm chính giữa (người nói ẩn)
 */
export const getSceneLayoutMode = (frame: number): SceneLayoutMode => {
  if (frame >= 146 && frame < 240) return 'ui-full'; // Brand Reveal Squircle Logo FULL MÀN HÌNH CHÍNH GIỮA
  if (frame >= 348 && frame < 460) return 'ui-full'; // Web Demo Phone Mockup nằm giữa
  if (frame >= 460 && frame < 595) return 'ui-full'; // Code & JSON Hubspot Doc nằm giữa
  if (frame >= 770 && frame < 840) return 'ui-full'; // Github Readme Comparison Table nằm giữa
  return 'split';
};

/**
 * Nền giấy mỹ thuật ấm cao cấp với thớ dệt hữu cơ và đường guide rule biên tập (Khớp 100% video 3-11)
 */
export const PaperCanvasBackground: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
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
      {/* Real Paper Texture Background (Pre-scaled, ấm áp, chống chói) */}
      <Img
        src={staticFile('background/paper_bg_1080.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
          opacity: 0.9,
        }}
      />

      {/* Guide Rule Markers - Tinh tế 4 góc chuẩn editorial */}
      <div
        style={{
          position: 'absolute',
          top: 80,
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
          top: 80,
          right: 60,
          width: 28,
          height: 28,
          borderTop: `1.5px solid ${COLORS.inkFaint}`,
          borderRight: `1.5px solid ${COLORS.inkFaint}`,
          pointerEvents: 'none',
        }}
      />

      {/* Children content */}
      {children}
    </div>
  );
};

