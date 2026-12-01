import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step5GrowthGraphCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step5GrowthGraphCard: React.FC<Step5GrowthGraphCardProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Entrance: Apple ease-out (16 frames)
  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [35, 0]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  // Exit: Apple exit
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  // Progressive growth of columns and trend line
  const col1Progress = interpolate(frame, [8, 26], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const col2Progress = interpolate(frame, [22, 40], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const col3Progress = interpolate(frame, [36, 54], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Curve draw progress (0 -> 1 across frames 12 -> 54)
  const lineProgress = interpolate(frame, [12, 54], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Total length of SVG path (approx 520px)
  const pathTotalLength = 520;
  const strokeDashoffset = pathTotalLength * (1 - lineProgress);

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
      <div
        style={{
          width: 760,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          padding: '28px 36px 30px 36px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: montserratFont,
        }}
      >
        {/* Header: Large, clean, non-bold */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: '#1D1D1F',
              letterSpacing: '-0.4px',
            }}
          >
            NÂNG CẤP TỪNG BƯỚC
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#E8F4FD',
              borderRadius: 12,
              padding: '8px 18px',
              fontSize: 18,
              fontWeight: 500,
              color: '#0071E3',
            }}
          >
            <FaIcon icon="arrowTrendUp" size={15} color="#0071E3" />
            <span>Mỗi lần +1 việc</span>
          </div>
        </div>

        {/* Graph Area: 3 Stepped Columns + Upward Trendline */}
        <div
          style={{
            position: 'relative',
            height: 250,
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '0 30px 10px 30px',
            boxSizing: 'border-box',
          }}
        >
          {/* Subtle horizontal grid lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              pointerEvents: 'none',
              opacity: 0.5,
            }}
          >
            <div style={{ height: 1, backgroundColor: '#F2F2F7', width: '100%' }} />
            <div style={{ height: 1, backgroundColor: '#F2F2F7', width: '100%' }} />
            <div style={{ height: 1, backgroundColor: '#F2F2F7', width: '100%' }} />
          </div>

          {/* SVG Curved Trendline overlay */}
          <svg
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: 240,
              pointerEvents: 'none',
              overflow: 'visible',
            }}
            viewBox="0 0 688 240"
          >
            {/* Gradient definition for line */}
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#AEAEB2" />
                <stop offset="50%" stopColor="#0071E3" />
                <stop offset="100%" stopColor="#34C759" />
              </linearGradient>
            </defs>

            {/* Path connecting top of 3 columns */}
            {/* Col 1 top center: (100, 160) */}
            {/* Col 2 top center: (344, 100) */}
            {/* Col 3 top center: (588, 30) */}
            <path
              d="M 100 160 C 220 160, 220 100, 344 100 C 466 100, 466 30, 588 30"
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={pathTotalLength}
              strokeDashoffset={strokeDashoffset}
            />

            {/* Node 1 dot */}
            {col1Progress > 0.8 && (
              <circle
                cx="100"
                cy="160"
                r="7"
                fill="#8E8E93"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
            )}

            {/* Node 2 dot */}
            {col2Progress > 0.8 && (
              <circle
                cx="344"
                cy="100"
                r="8"
                fill="#0071E3"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
            )}

            {/* Node 3 dot (Peak) */}
            {col3Progress > 0.8 && (
              <>
                <circle
                  cx="588"
                  cy="30"
                  r="12"
                  fill="#34C759"
                  opacity="0.2"
                />
                <circle
                  cx="588"
                  cy="30"
                  r="9"
                  fill="#34C759"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              </>
            )}
          </svg>

          {/* Column 1: v1.0 Lõi (Height: 80px) */}
          <div
            style={{
              width: 140,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '100%',
                height: 75 * col1Progress,
                backgroundColor: '#E5E5EA',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 500, color: '#636366' }}>
                v1.0
              </span>
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 500,
                color: '#1D1D1F',
                marginTop: 12,
                whiteSpace: 'nowrap',
              }}
            >
              Bản Lõi
            </div>
          </div>

          {/* Column 2: +1 Tính Năng (Height: 140px) */}
          <div
            style={{
              width: 140,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '100%',
                height: 135 * col2Progress,
                backgroundColor: '#0071E3',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 20px rgba(0, 113, 227, 0.30)',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 500, color: '#FFFFFF' }}>
                +1 Mới
              </span>
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 500,
                color: '#0071E3',
                marginTop: 12,
                whiteSpace: 'nowrap',
              }}
            >
              Thử Ổn Định
            </div>
          </div>

          {/* Column 3: Hoàn Thiện (Height: 205px) */}
          <div
            style={{
              width: 140,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '100%',
                height: 205 * col3Progress,
                backgroundColor: '#34C759',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 20px rgba(52, 199, 89, 0.30)',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 500, color: '#FFFFFF' }}>
                Hoàn Tất
              </span>
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 500,
                color: '#248A3D',
                marginTop: 12,
                whiteSpace: 'nowrap',
              }}
            >
              App Đầy Đủ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
