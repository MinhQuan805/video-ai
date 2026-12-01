import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface PencilDraftingSheetProps {
  delay?: number;
  fileName?: string;
  fileVersion?: string;
  width?: number;
  height?: number;
  scale?: number;
  drawSpeed?: number;
  style?: React.CSSProperties;
}

/**
 * PencilDraftingSheet: Tactile paper document with top binder clip,
 * notebook guidelines, and an animated physical pencil drawing real-time ink lines.
 */
export const PencilDraftingSheet: React.FC<PencilDraftingSheetProps> = ({
  delay = 0,
  fileName = 'prompt.txt',
  fileVersion = 'v12 • 4KB',
  width = 540,
  height = 420,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Line 1 Drawing: Frame delay + 10 to delay + 30
  const line1Progress = interpolate(frame, [delay + 10, delay + 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 2 Drawing: Frame delay + 32 to delay + 50
  const line2Progress = interpolate(frame, [delay + 32, delay + 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active pencil position
  const isLine1Active = frame >= delay + 10 && frame < delay + 32;
  const isLine2Active = frame >= delay + 32 && frame <= delay + 56;

  const activePencilX = isLine1Active
    ? interpolate(line1Progress, [0, 1], [0, 380])
    : isLine2Active
      ? interpolate(line2Progress, [0, 1], [0, 260])
      : 260;

  const activePencilY = isLine1Active ? 0 : 56;
  const showPencil = frame >= delay + 10 && frame <= delay + 65;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        border: '2px solid rgba(26,24,22,0.12)',
        boxShadow: '0 24px 56px rgba(26,24,22,0.12)',
        padding: '28px 32px',
        boxSizing: 'border-box',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.94, 1]) * scale})`,
        opacity: entrance,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Top Black Binder Clip */}
      <div
        style={{
          position: 'absolute',
          top: -16,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 88,
          height: 28,
          backgroundColor: '#1E1D1B',
          borderRadius: 14,
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          zIndex: 30,
        }}
      />

      {/* Document Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1.5px dashed rgba(26,24,22,0.12)',
          paddingBottom: 16,
          marginTop: 6,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <FaIcon icon="file" size={18} color={COLORS.terracotta} />
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: COLORS.inkPrimary }}>
            {fileName}
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.inkMuted, fontWeight: 700 }}>
          {fileVersion}
        </span>
      </div>

      {/* Progressive Notebook Drawing Lines */}
      <div style={{ position: 'relative', marginTop: 32, display: 'flex', flexDirection: 'column', gap: 42 }}>
        {/* Line 1 */}
        <div style={{ position: 'relative', height: 14 }}>
          {/* Notebook guideline */}
          <div style={{ position: 'absolute', top: 6, left: 0, right: 0, height: 1.5, backgroundColor: '#EFEAE2', borderRadius: 1 }} />
          {/* Ink Stroke */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${line1Progress * 82}%`,
              height: 14,
              backgroundColor: '#1E1D1B',
              borderRadius: 7,
            }}
          />
        </div>

        {/* Line 2 */}
        <div style={{ position: 'relative', height: 14 }}>
          <div style={{ position: 'absolute', top: 6, left: 0, right: 0, height: 1.5, backgroundColor: '#EFEAE2', borderRadius: 1 }} />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${line2Progress * 56}%`,
              height: 14,
              backgroundColor: '#1E1D1B',
              borderRadius: 7,
            }}
          />
        </div>

        {/* Line 3 (Guideline placeholder) */}
        <div style={{ position: 'relative', height: 14 }}>
          <div style={{ position: 'absolute', top: 6, left: 0, right: 0, height: 1.5, backgroundColor: '#EFEAE2', borderRadius: 1 }} />
        </div>

        {/* Line 4 (Guideline placeholder) */}
        <div style={{ position: 'relative', height: 14 }}>
          <div style={{ position: 'absolute', top: 6, left: 0, right: 0, height: 1.5, backgroundColor: '#EFEAE2', borderRadius: 1 }} />
        </div>

        {/* Physical Writing Pencil drawing at tip of ink */}
        {showPencil && (
          <div
            style={{
              position: 'absolute',
              left: activePencilX - 6,
              top: activePencilY - 32,
              pointerEvents: 'none',
              transform: 'rotate(-40deg)',
              transformOrigin: 'bottom left',
              zIndex: 25,
              filter: 'drop-shadow(2px 6px 8px rgba(0,0,0,0.22))',
            }}
          >
            {/* Pencil Body */}
            <div
              style={{
                width: 14,
                height: 52,
                backgroundColor: COLORS.terracotta,
                borderRadius: '4px 4px 0 0',
                position: 'relative',
              }}
            >
              {/* Eraser */}
              <div
                style={{
                  position: 'absolute',
                  top: -8,
                  left: 0,
                  right: 0,
                  height: 8,
                  backgroundColor: '#E2E8F0',
                  borderRadius: '3px 3px 0 0',
                }}
              />
              {/* Lead Tip */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -12,
                  left: 0,
                  width: 0,
                  height: 0,
                  borderLeft: '7px solid transparent',
                  borderRight: '7px solid transparent',
                  borderTop: '12px solid #D97706',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    left: -3,
                    width: 0,
                    height: 0,
                    borderLeft: '3px solid transparent',
                    borderRight: '3px solid transparent',
                    borderTop: '5px solid #1E1D1B',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
