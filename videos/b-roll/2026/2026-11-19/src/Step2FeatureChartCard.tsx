import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step2FeatureChartCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step2FeatureChartCard: React.FC<Step2FeatureChartCardProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Entrance: Apple ease-out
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

  // Bar growth interpolations
  const bar1Before = interpolate(frame, [4, 26], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bar1After = interpolate(frame, [14, 36], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bar2Before = interpolate(frame, [10, 32], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bar2After = interpolate(frame, [20, 42], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badge1Opacity = interpolate(bar1After, [0.7, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badge2Opacity = interpolate(bar2After, [0.7, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const maxBarWidth = 470; // px reserved for bars

  return (
    <div
      style={{
        position: 'absolute',
        top: 350,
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
          width: 740,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          padding: '28px 32px 28px 32px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: montserratFont,
        }}
      >
        {/* Header: Clean title + Legend */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: 6,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: '#1D1D1F',
                letterSpacing: '-0.3px',
              }}
            >
              Phạm Vi Tính Năng MVP
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#86868B',
                marginTop: 4,
              }}
            >
              Chọn lọc phần thiết yếu nhất để đưa vào app
            </div>
          </div>

          {/* Clean Legend */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              paddingTop: 4,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  backgroundColor: '#AEAEB2',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#86868B' }}>
                Thị trường
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  backgroundColor: '#0071E3',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#0071E3' }}>
                App của bạn
              </span>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div
          style={{
            height: 1,
            backgroundColor: '#F2F2F7',
            margin: '18px 0 20px 0',
          }}
        />

        {/* Row 1: Số lượng tính năng */}
        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: '#1D1D1F',
              marginBottom: 10,
            }}
          >
            Số lượng tính năng
          </div>

          {/* Bar A: Thị trường (12 tính năng) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 8,
              height: 32,
            }}
          >
            <div
              style={{
                width: maxBarWidth * bar1Before,
                height: 30,
                backgroundColor: '#E5E5EA',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 14px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: '#636366' }}>
                Notion & ứng dụng mẫu
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1D1D1F' }}>
                12 tính năng
              </span>
            </div>
          </div>

          {/* Bar B: App của bạn (2 tính năng cốt lõi) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 34,
            }}
          >
            <div
              style={{
                width: Math.max(160, (maxBarWidth * (2 / 12)) * bar1After),
                height: 34,
                backgroundColor: '#0071E3',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 14px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 14px rgba(0, 113, 227, 0.28)',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>
                2 cốt lõi
              </span>
            </div>

            {/* Delta pill */}
            <div
              style={{
                opacity: badge1Opacity,
                transform: `translateX(${(1 - badge1Opacity) * -8}px)`,
                backgroundColor: '#E8F4FD',
                borderRadius: 6,
                padding: '4px 10px',
                fontSize: 12,
                fontWeight: 700,
                color: '#0071E3',
                whiteSpace: 'nowrap',
              }}
            >
              −83% Phức tạp
            </div>
          </div>
        </div>

        {/* Row 2: Phạm vi màn hình */}
        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: '#1D1D1F',
              marginBottom: 10,
            }}
          >
            Phạm vi màn hình & luồng
          </div>

          {/* Bar A: Thị trường (Nhiều màn hình) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 8,
              height: 32,
            }}
          >
            <div
              style={{
                width: maxBarWidth * (9 / 12) * bar2Before,
                height: 30,
                backgroundColor: '#E5E5EA',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 14px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: '#636366' }}>
                Đa luồng & cài đặt
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1D1D1F' }}>
                8 màn hình
              </span>
            </div>
          </div>

          {/* Bar B: App của bạn (1 màn hình duy nhất) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 34,
            }}
          >
            <div
              style={{
                width: Math.max(160, (maxBarWidth * (1.5 / 12)) * bar2After),
                height: 34,
                backgroundColor: '#34C759',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 14px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 14px rgba(52, 199, 89, 0.24)',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>
                1 màn hình
              </span>
            </div>

            {/* Delta pill */}
            <div
              style={{
                opacity: badge2Opacity,
                transform: `translateX(${(1 - badge2Opacity) * -8}px)`,
                backgroundColor: '#EBF9EE',
                borderRadius: 6,
                padding: '4px 10px',
                fontSize: 12,
                fontWeight: 700,
                color: '#248A3D',
                whiteSpace: 'nowrap',
              }}
            >
              Làm xong dùng thử ngay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
