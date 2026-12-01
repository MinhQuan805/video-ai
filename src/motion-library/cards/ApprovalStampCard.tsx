import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface ApprovalStampCardProps {
  delay?: number;
  stampDelay?: number;
  title?: string;
  subtitle?: string;
  stampText?: string;
  stampColor?: string;
  width?: number;
  scale?: number;
  items?: string[];
  style?: React.CSSProperties;
}

/**
 * ApprovalStampCard: A physical document card where a mechanical rubber ink stamp
 * slams down with high-impact recoil, settling into the paper.
 */
export const ApprovalStampCard: React.FC<ApprovalStampCardProps> = ({
  delay = 0,
  stampDelay = 22,
  title = 'BẢN THẢO QUY TRÌNH TỰ ĐỘNG',
  subtitle = 'Dự án AI Workflow v1.0',
  stampText = 'PHÊ DUYỆT',
  stampColor = COLORS.terracotta,
  width = 640,
  scale = 1,
  items = [
    'Tự động quét và phân loại email khách hàng',
    'Trích xuất thông tin hợp đồng vào CRM',
    'Tạo thông báo khẩn qua Zalo khi có deal mới',
  ],
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Stamp impact spring (slams down from scale 2.8 with overshoot)
  const stampProgress = spring({
    frame: Math.max(0, frame - stampDelay),
    fps,
    config: { damping: 9, mass: 0.45, stiffness: 220 },
  });

  // Screen shake on stamp contact
  const isImpact = frame >= stampDelay && frame <= stampDelay + 8;
  const shakeY = isImpact ? Math.sin((frame - stampDelay) * 3) * 3.5 : 0;

  return (
    <div
      style={{
        position: 'relative',
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: '36px 40px',
        border: '2px solid rgba(29, 28, 26, 0.12)',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.08)',
        boxSizing: 'border-box',
        transform: `translateY(${interpolate(cardEntrance, [0, 1], [50, 0]) + shakeY}px) scale(${interpolate(cardEntrance, [0, 1], [0.92, 1]) * scale})`,
        opacity: cardEntrance,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        ...style,
      }}
    >
      {/* Document Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, fontWeight: 700, color: COLORS.inkMuted }}>
            {title}
          </div>
          <div style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 900, color: COLORS.inkPrimary, marginTop: 4 }}>
            {subtitle}
          </div>
        </div>
        <FaIcon icon="file-lines" size={24} color={COLORS.inkMuted} />
      </div>

      <div style={{ width: '100%', height: 1.5, backgroundColor: 'rgba(29, 28, 26, 0.08)' }} />

      {/* Checklist items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                backgroundColor: '#ECFDF5',
                border: '1.5px solid #10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FaIcon icon="check" size={12} color="#10B981" />
            </div>
            <span style={{ fontFamily: FONTS.inter, fontSize: 15, fontWeight: 600, color: COLORS.inkPrimary }}>
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Rubber Stamp slam */}
      {frame >= stampDelay && (
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            right: 40,
            border: `4px dashed ${stampColor}`,
            borderRadius: 14,
            padding: '12px 28px',
            fontFamily: FONTS.mono,
            fontWeight: 900,
            fontSize: 26,
            color: stampColor,
            transform: `scale(${interpolate(stampProgress, [0, 1], [2.8, 1])}) rotate(-12deg)`,
            opacity: stampProgress,
            letterSpacing: 3,
            backgroundColor: 'rgba(251, 241, 237, 0.9)',
            boxShadow: '0 6px 18px rgba(200, 82, 40, 0.25)',
            pointerEvents: 'none',
          }}
        >
          {stampText}
        </div>
      )}
    </div>
  );
};
