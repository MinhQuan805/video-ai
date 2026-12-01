import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { MicroScaleFade } from '@/components/remocn/micro-scale-fade';
import { ScaleDownFade } from '@/components/remocn/scale-down-fade';
import { easeIO } from './common';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface HookTitleOverlayProps {
  durationInFrames: number;
}

/**
 * Phase 1 — Scene 01 Hook Typography (0 -> 178f)
 * - Larger, airy Montserrat with positive letter-spacing so every character & Vietnamese diacritic breathes.
 * - Top: "3 Sai Lầm" (white, MicroScaleFade) + "Lập trình với AI" (yellow #FFE600, ScaleDownFade)
 * - Bottom: "khiến trình độ vẫn" (white, MicroScaleFade) + "giậm chân tại chỗ" (white, ScaleDownFade)
 */
export const HookTitleOverlay: React.FC<HookTitleOverlayProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const exitFade = 1 - easeIO(frame, Math.max(30, durationInFrames - 10), durationInFrames);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 90, opacity: exitFade }}>
      <style>{`
        .hook-montserrat-top {
          font-family: ${montserratFont}, sans-serif !important;
          letter-spacing: 2px !important;
          line-height: 1.12 !important;
          white-space: nowrap !important;
          text-shadow:
            0 4px 12px rgba(0, 0, 0, 0.90),
            0 10px 30px rgba(0, 0, 0, 0.72),
            0 0 20px rgba(0, 0, 0, 0.55) !important;
        }
        .hook-montserrat-bottom {
          font-family: ${montserratFont}, sans-serif !important;
          letter-spacing: 1.4px !important;
          line-height: 1.15 !important;
          white-space: nowrap !important;
          text-shadow:
            0 4px 12px rgba(0, 0, 0, 0.90),
            0 10px 28px rgba(0, 0, 0, 0.72),
            0 0 18px rgba(0, 0, 0, 0.55) !important;
        }
      `}</style>

      {/* TOP REGION */}
      <div
        style={{
          position: 'absolute',
          top: 435,
          left: 60,
          width: 960,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', width: 960, height: 108 }}>
          <MicroScaleFade
            text="3 Sai Lầm"
            scaleFrom={0.96}
            fontSize={96}
            fontWeight={900}
            color="#FFFFFF"
            className="hook-montserrat-top"
          />
        </div>

        <div style={{ position: 'relative', width: 960, height: 102, marginTop: 6 }}>
          <Sequence from={6} durationInFrames={Math.max(24, durationInFrames - 6)} layout="none">
            <ScaleDownFade
              text="Lập trình với AI"
              fontSize={86}
              fontWeight={900}
              color="#FFE600"
              className="hook-montserrat-top"
            />
          </Sequence>
        </div>
      </div>

      {/* BOTTOM REGION */}
      <div
        style={{
          position: 'absolute',
          top: 1300,
          left: 60,
          width: 960,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', width: 960, height: 78 }}>
          <Sequence from={18} durationInFrames={Math.max(24, durationInFrames - 18)} layout="none">
            <MicroScaleFade
              text="khiến trình độ vẫn"
              scaleFrom={0.96}
              fontSize={64}
              fontWeight={800}
              color="#FFFFFF"
              className="hook-montserrat-bottom"
            />
          </Sequence>
        </div>

        <div style={{ position: 'relative', width: 960, height: 78, marginTop: 6 }}>
          <Sequence from={24} durationInFrames={Math.max(24, durationInFrames - 24)} layout="none">
            <ScaleDownFade
              text="giậm chân tại chỗ"
              fontSize={64}
              fontWeight={800}
              color="#FFFFFF"
              className="hook-montserrat-bottom"
            />
          </Sequence>
        </div>
      </div>
    </AbsoluteFill>
  );
};
