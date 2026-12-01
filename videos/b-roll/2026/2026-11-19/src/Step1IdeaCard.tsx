import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface Step1IdeaCardProps {
  durationInFrames: number;
}

export const Step1IdeaCard: React.FC<Step1IdeaCardProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(entrance, [0, 1], [0.88, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = entrance * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        top: 600,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      <div
        style={{
          width: 780,
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: 32,
          padding: '40px 44px',
          boxShadow:
            '0 20px 45px rgba(0, 0, 0, 0.28), 0 4px 12px rgba(0, 0, 0, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#EFF6FF',
              padding: '8px 18px',
              borderRadius: 20,
              fontSize: 22,
              fontWeight: 800,
              color: '#2563EB',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            <FaIcon icon="lightbulb" size={20} color="#2563EB" />
            Bước 1: Khởi Đầu
          </div>
          <span style={{ fontSize: 22, fontWeight: 600, color: '#64748B' }}>MVP Rule</span>
        </div>

        <div style={{ fontSize: 40, fontWeight: 900, color: '#0F172A', lineHeight: 1.25 }}>
          Chọn Ý Tưởng Đủ Nhỏ
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 16,
              backgroundColor: '#F8FAFC',
              padding: '18px 20px',
              borderRadius: 20,
              border: '1px solid #E2E8F0',
            }}
          >
            <div style={{ marginTop: 2 }}>
              <FaIcon icon="circleCheck" size={24} color="#2563EB" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: '#1E293B' }}>
                Vấn đề thực tế
              </span>
              <span style={{ fontSize: 22, fontWeight: 500, color: '#64748B' }}>
                Chọn việc bạn gặp phải hằng ngày
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 16,
              backgroundColor: '#F8FAFC',
              padding: '18px 20px',
              borderRadius: 20,
              border: '1px solid #E2E8F0',
            }}
          >
            <div style={{ marginTop: 2 }}>
              <FaIcon icon="circleCheck" size={24} color="#2563EB" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: '#1E293B' }}>
                Phạm vi nhỏ gọn
              </span>
              <span style={{ fontSize: 22, fontWeight: 500, color: '#64748B' }}>
                Tập trung làm bản dùng thử trước
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
