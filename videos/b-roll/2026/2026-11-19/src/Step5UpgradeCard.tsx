import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

interface Step5UpgradeCardProps {
  durationInFrames: number;
}

export const Step5UpgradeCard: React.FC<Step5UpgradeCardProps> = ({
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
          gap: 22,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#F3E8FF',
              padding: '8px 18px',
              borderRadius: 20,
              fontSize: 22,
              fontWeight: 800,
              color: '#7C3AED',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            <FaIcon icon="bolt" size={20} color="#7C3AED" />
            Bước 5: Lặp & Nâng Cấp
          </div>
          <span style={{ fontSize: 22, fontWeight: 600, color: '#64748B' }}>1 tính năng / lần</span>
        </div>

        <div style={{ fontSize: 40, fontWeight: 900, color: '#0F172A', lineHeight: 1.25 }}>
          Nâng Cấp App Cùng AI
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Item 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#F8FAFC',
              padding: '16px 20px',
              borderRadius: 18,
              border: '1px solid #E2E8F0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#DCFCE7',
                  color: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                1
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#1E293B' }}>
                  Ổn định tính năng hiện tại
                </span>
                <span style={{ fontSize: 20, fontWeight: 500, color: '#64748B' }}>
                  Test kỹ rồi mới tiếp tục
                </span>
              </div>
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: '#16A34A',
                backgroundColor: '#DCFCE7',
                padding: '4px 12px',
                borderRadius: 12,
              }}
            >
              Hoàn thành
            </span>
          </div>

          {/* Item 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#EFF6FF',
              padding: '16px 20px',
              borderRadius: 18,
              border: '1px solid #BFDBFE',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#DBEAFE',
                  color: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                2
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#1E293B' }}>
                  Thêm tính năng tiếp theo
                </span>
                <span style={{ fontSize: 20, fontWeight: 500, color: '#2563EB' }}>
                  Mỗi lần chỉ yêu cầu một phần
                </span>
              </div>
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: '#2563EB',
                backgroundColor: '#DBEAFE',
                padding: '4px 12px',
                borderRadius: 12,
              }}
            >
              Đang thêm
            </span>
          </div>

          {/* Item 3 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#F8FAFC',
              padding: '16px 20px',
              borderRadius: 18,
              border: '1px solid #E2E8F0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#F1F5F9',
                  color: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                3
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#1E293B' }}>
                  Hoàn thiện app đầu tiên
                </span>
                <span style={{ fontSize: 20, fontWeight: 500, color: '#64748B' }}>
                  Quen dần cách chia nhỏ ý tưởng
                </span>
              </div>
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: '#64748B',
                backgroundColor: '#F1F5F9',
                padding: '4px 12px',
                borderRadius: 12,
              }}
            >
              Mục tiêu
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
