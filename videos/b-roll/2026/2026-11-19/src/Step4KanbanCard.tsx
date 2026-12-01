import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step4KanbanCardProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step4KanbanCard: React.FC<Step4KanbanCardProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Entrance: Apple ease-out (14 frames)
  const entrance = interpolate(frame, [0, 14], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  // Exit: Apple exit (last 12 frames)
  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  // Kanban Card Move: From Column 1 (Đang sửa) to Column 2 (Đã xong)
  // Starts moving at frame 26, lands at frame 54 (28 frames = ~0.9s)
  const moveProgress = interpolate(frame, [26, 54], [0, 1], {
    easing: Easing.bezier(0.25, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Parabolic lift arc
  const liftArc = Math.sin(moveProgress * Math.PI);
  const liftY = liftArc * 20;
  const liftScale = 1 + liftArc * 0.04;

  // Horizontal travel distance between Column 1 and Column 2 centers
  const travelX = moveProgress * 350;

  // Has card landed in "Đã xong"?
  const hasLanded = moveProgress >= 0.98;

  return (
    <div
      style={{
        position: 'absolute',
        top: 750, // Placed on dark shirt canopy to NEVER cover the speaker's face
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
          borderRadius: 28,
          boxShadow:
            '0 28px 70px rgba(0, 0, 0, 0.35), 0 4px 16px rgba(0, 0, 0, 0.08)',
          border: '1.5px solid rgba(255, 255, 255, 0.9)',
          padding: '24px 28px 26px 28px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: montserratFont,
        }}
      >
        {/* Header: Title + Status Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: '#1D1D1F',
              letterSpacing: '-0.3px',
            }}
          >
            SỬA LỖI CÙNG AI
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#E8F4FD',
              borderRadius: 14,
              padding: '6px 16px',
              fontSize: 18,
              fontWeight: 500,
              color: '#0071E3',
            }}
          >
            <FaIcon icon="sliders" size={14} color="#0071E3" />
            <span>Từng lỗi một</span>
          </div>
        </div>

        {/* 2-Column Kanban Board */}
        <div
          style={{
            display: 'flex',
            gap: 20,
            height: 200,
            position: 'relative',
          }}
        >
          {/* Column 1: Đang Sửa */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#F8F9FA',
              borderRadius: 20,
              border: '1px solid #E5E5EA',
              padding: '14px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {/* Column Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
                padding: '0 4px',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 500, color: '#86868B' }}>
                Đang sửa
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  backgroundColor: '#E5E5EA',
                  color: '#636366',
                  borderRadius: 10,
                  padding: '2px 9px',
                }}
              >
                {moveProgress > 0.5 ? 0 : 1}
              </span>
            </div>

            {/* Clean empty state when item has moved away */}
            {hasLanded ? (
              <div
                style={{
                  height: 64,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  color: '#86868B',
                  fontSize: 16,
                  fontWeight: 500,
                  backgroundColor: 'rgba(0, 0, 0, 0.02)',
                  border: '1px solid rgba(0, 0, 0, 0.04)',
                }}
              >
                <FaIcon icon="check" size={12} color="#34C759" />
                <span>Không còn lỗi</span>
              </div>
            ) : (
              <div
                style={{
                  height: 64,
                  borderRadius: 14,
                  border: '1.5px dashed #D1D1D6',
                  backgroundColor: 'rgba(242, 242, 247, 0.4)',
                }}
              />
            )}
          </div>

          {/* Column 2: Đã Xong */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#F8F9FA',
              borderRadius: 20,
              border: '1px solid #E5E5EA',
              padding: '14px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              position: 'relative',
            }}
          >
            {/* Column Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 2,
                padding: '0 4px',
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 500, color: '#34C759' }}>
                Đã xong
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  backgroundColor: '#EBF9EE',
                  color: '#248A3D',
                  borderRadius: 10,
                  padding: '2px 9px',
                }}
              >
                {moveProgress > 0.5 ? 2 : 1}
              </span>
            </div>

            {/* Static Card 1: Lỗi hiển thị */}
            <div
              style={{
                height: 60,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid #E5E5EA',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 500, color: '#1D1D1F' }}>
                Lỗi hiển thị
              </span>
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  backgroundColor: '#34C759',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon="check" size={13} color="#FFFFFF" />
              </div>
            </div>

            {/* Target slot placeholder for landing card */}
            <div
              style={{
                height: 60,
                borderRadius: 14,
                border: hasLanded ? 'none' : '1.5px dashed #D1D1D6',
                backgroundColor: hasLanded
                  ? 'transparent'
                  : 'rgba(242, 242, 247, 0.4)',
              }}
            />
          </div>

          {/* The Flying / Moving Card: "Lỗi nút bấm" */}
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 14 + travelX,
              transform: `translate3d(0, ${-liftY + moveProgress * 70}px, 0) scale(${liftScale})`,
              width: 326,
              height: 60,
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #E5E5EA',
              boxShadow:
                liftArc > 0.05
                  ? `0 ${10 + liftArc * 16}px ${20 + liftArc * 20}px rgba(0, 113, 227, 0.2)`
                  : '0 2px 6px rgba(0, 0, 0, 0.04)',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
              zIndex: 30,
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 500, color: '#1D1D1F' }}>
              Lỗi nút bấm
            </span>

            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                backgroundColor: hasLanded ? '#34C759' : '#0071E3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: hasLanded
                  ? '0 2px 8px rgba(52, 199, 89, 0.3)'
                  : 'none',
                transition: 'background-color 0.2s ease',
              }}
            >
              <FaIcon icon="check" size={13} color="#FFFFFF" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
