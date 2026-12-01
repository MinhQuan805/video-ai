import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step1PaperDraftProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step1PaperDraft: React.FC<Step1PaperDraftProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Entrance: Apple ease-out (14 frames)
  const entrance = interpolate(frame, [0, 14], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [35, 0]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  // Exit: Apple exit (last 12 frames)
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  // Line 1 Drawing: Frame 10 to 28
  const line1Progress = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 2 Drawing: Frame 30 to 48
  const line2Progress = interpolate(frame, [30, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 3 Drawing: Frame 50 to 68
  const line3Progress = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active pencil tracking & realistic handwriting wiggle
  const isLine1Active = frame >= 10 && frame < 30;
  const isLine2Active = frame >= 30 && frame < 50;
  const isLine3Active = frame >= 50 && frame <= 72;
  const isWriting = isLine1Active || isLine2Active || isLine3Active;

  // Real-time gentle oscillation (smooth, deliberate handwriting motion)
  const writeWiggle = isWriting ? Math.sin(frame * 0.65) * 6.5 : 0;
  const writeJitterY = isWriting ? Math.sin(frame * 0.9) * 1.2 : 0;
  const writeJitterX = isWriting ? Math.cos(frame * 0.65) * 1.0 : 0;

  const line1MaxX = 460;
  const line2MaxX = 360;
  const line3MaxX = 420;

  let activePencilX = 0;
  let activePencilY = 0;

  if (isLine1Active) {
    activePencilX = line1Progress * line1MaxX;
    activePencilY = 0;
  } else if (isLine2Active) {
    activePencilX = line2Progress * line2MaxX;
    activePencilY = 52;
  } else if (isLine3Active) {
    activePencilX = line3Progress * line3MaxX;
    activePencilY = 104;
  } else {
    activePencilX = line3MaxX;
    activePencilY = 104;
  }

  const showPencil = frame >= 10 && frame <= 72;

  return (
    <div
      style={{
        position: 'absolute',
        top: 340,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Tactile Pencil Drafting Sheet (Matches Image 1 from motion-library) */}
      <div
        style={{
          position: 'relative',
          width: 640,
          height: 400,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          border: '2px solid rgba(26,24,22,0.12)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          padding: '28px 36px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: montserratFont,
        }}
      >
        {/* Top Black Binder Clip (Exact replica of Image 1) */}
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
            boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
            zIndex: 30,
          }}
        />

        {/* Document Header: File Icon + "Ý tưởng" only */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1.5px dashed rgba(26,24,22,0.14)',
            paddingBottom: 16,
            marginTop: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <FaIcon icon="file" size={24} color="#C85A32" />
            <span
              style={{
                fontFamily: montserratFont,
                fontSize: 32,
                fontWeight: 500,
                color: '#1E1D1B',
                letterSpacing: '-0.3px',
              }}
            >
              Ý tưởng
            </span>
          </div>
        </div>

        {/* Progressive Notebook Drawing Lines with Guidelines */}
        <div
          style={{
            position: 'relative',
            marginTop: 34,
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
          }}
        >
          {/* Line 1 */}
          <div style={{ position: 'relative', height: 16 }}>
            {/* Notebook guideline */}
            <div
              style={{
                position: 'absolute',
                top: 7,
                left: 0,
                right: 0,
                height: 2,
                backgroundColor: '#EFEAE2',
                borderRadius: 1,
              }}
            />
            {/* Real-time Ink Stroke */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: line1MaxX * line1Progress,
                height: 16,
                backgroundColor: '#1E1D1B',
                borderRadius: 8,
              }}
            />
          </div>

          {/* Line 2 */}
          <div style={{ position: 'relative', height: 16 }}>
            <div
              style={{
                position: 'absolute',
                top: 7,
                left: 0,
                right: 0,
                height: 2,
                backgroundColor: '#EFEAE2',
                borderRadius: 1,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: line2MaxX * line2Progress,
                height: 16,
                backgroundColor: '#1E1D1B',
                borderRadius: 8,
              }}
            />
          </div>

          {/* Line 3 */}
          <div style={{ position: 'relative', height: 16 }}>
            <div
              style={{
                position: 'absolute',
                top: 7,
                left: 0,
                right: 0,
                height: 2,
                backgroundColor: '#EFEAE2',
                borderRadius: 1,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: line3MaxX * line3Progress,
                height: 16,
                backgroundColor: '#1E1D1B',
                borderRadius: 8,
              }}
            />
          </div>

          {/* Line 4 (Guideline placeholder) */}
          <div style={{ position: 'relative', height: 16 }}>
            <div
              style={{
                position: 'absolute',
                top: 7,
                left: 0,
                right: 0,
                height: 2,
                backgroundColor: '#EFEAE2',
                borderRadius: 1,
              }}
            />
          </div>

          {/* Physical Writing Pencil drawing at tip of ink with active handwriting wiggle */}
          {showPencil && (
            <div
              style={{
                position: 'absolute',
                left: activePencilX - 6 + writeJitterX,
                top: activePencilY - 32 + writeJitterY,
                pointerEvents: 'none',
                transform: `rotate(${-40 + writeWiggle}deg)`,
                transformOrigin: '7px 64px',
                zIndex: 25,
                filter: 'drop-shadow(2px 6px 8px rgba(0,0,0,0.25))',
              }}
            >
              {/* Pencil Body */}
              <div
                style={{
                  width: 14,
                  height: 52,
                  backgroundColor: '#C85A32',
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
                {/* Lead Tip Cone */}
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
                  {/* Graphite Tip */}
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
    </div>
  );
};
