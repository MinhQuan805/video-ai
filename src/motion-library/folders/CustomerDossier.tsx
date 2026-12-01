import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface CustomerDossierProps {
  delay?: number;
  customerName?: string;
  customerId?: string;
  width?: number;
  scale?: number;
  fields?: Array<{ label: string; value: string; badge?: string; badgeColor?: string }>;
  stampText?: string;
  showStamp?: boolean;
  style?: React.CSSProperties;
}

/**
 * CustomerDossier: Manila binder / folder dossier card with customer profile,
 * multi-channel metadata rows, and dynamic verified stamp.
 */
export const CustomerDossier: React.FC<CustomerDossierProps> = ({
  delay = 0,
  customerName = 'NGUYỄN VĂN AN',
  customerId = 'DOSSIER #CRM-2026',
  width = 860,
  scale = 1,
  fields,
  stampText = 'ĐÃ ĐỒNG BỘ',
  showStamp = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const stampSpring = spring({
    frame: Math.max(0, frame - delay - 32),
    fps,
    config: { damping: 9, mass: 0.5, stiffness: 220 },
  });

  const defaultFields = [
    { label: 'KÊNH TIẾP CẬN', value: 'Zalo OA & Hotline CSKH', badge: 'Hoạt động', badgeColor: COLORS.green },
    { label: 'LỊCH SỬ GIAO DỊCH', value: '3 Đơn hàng • Tổng giá trị 45.000.000đ', badge: 'VIP', badgeColor: COLORS.terracotta },
    { label: 'TRẠNG THÁI HIỆN TẠI', value: 'Đang tư vấn nâng cấp gói Pro', badge: 'Theo dõi', badgeColor: COLORS.blue },
  ];

  const fieldList = fields || defaultFields;

  return (
    <div
      style={{
        position: 'relative',
        width,
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.94, 1]) * scale})`,
        opacity: entrance,
        ...style,
      }}
    >
      {/* Top Manila Tab */}
      <div
        style={{
          position: 'absolute',
          top: -28,
          left: 40,
          backgroundColor: COLORS.terracotta,
          borderRadius: '12px 12px 0 0',
          padding: '6px 24px',
          fontFamily: FONTS.mono,
          fontSize: 12,
          fontWeight: 800,
          color: '#FFFFFF',
          letterSpacing: 1.5,
          boxShadow: '0 -2px 6px rgba(0,0,0,0.06)',
        }}
      >
        {customerId}
      </div>

      {/* Main Folder Dossier Body */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          border: `2.5px solid ${COLORS.terracotta}`,
          padding: '36px 40px',
          boxSizing: 'border-box',
          boxShadow: '0 20px 48px rgba(200, 82, 40, 0.12), 0 4px 12px rgba(0,0,0,0.04)',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Header with Avatar & Name */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                backgroundColor: COLORS.terracottaLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${COLORS.terracotta}`,
              }}
            >
              <FaIcon icon="user" size={24} color={COLORS.terracotta} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.inter, fontSize: 11, fontWeight: 800, color: COLORS.inkMuted, letterSpacing: 1 }}>
                HỒ SƠ KHÁCH HÀNG HỢP NHẤT
              </div>
              <div style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 900, color: COLORS.inkPrimary }}>
                {customerName}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              backgroundColor: '#F1F5F9',
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 700,
              color: '#475569',
            }}
          >
            ACTIVE
          </div>
        </div>

        <div style={{ width: '100%', height: 1.5, backgroundColor: 'rgba(29, 28, 26, 0.08)' }} />

        {/* Data Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {fieldList.map((f, i) => {
            const rowSpring = spring({
              frame: Math.max(0, frame - delay - 10 - i * 8),
              fps,
              config: SPRING_PRESETS.pop,
            });

            return (
              <div
                key={i}
                style={{
                  backgroundColor: '#FAF9F5',
                  borderRadius: 16,
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid rgba(29, 28, 26, 0.06)',
                  transform: `translateX(${interpolate(rowSpring, [0, 1], [-20, 0])}px)`,
                  opacity: rowSpring,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, color: COLORS.inkMuted, textTransform: 'uppercase' }}>
                    {f.label}
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 15, fontWeight: 700, color: COLORS.inkPrimary, marginTop: 2 }}>
                    {f.value}
                  </div>
                </div>

                {f.badge && (
                  <div
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: `${f.badgeColor || COLORS.terracotta}15`,
                      border: `1.5px solid ${f.badgeColor || COLORS.terracotta}`,
                      fontFamily: FONTS.inter,
                      fontSize: 11,
                      fontWeight: 800,
                      color: f.badgeColor || COLORS.terracotta,
                    }}
                  >
                    {f.badge}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Ink Stamp dập mạnh xuống góc phải */}
        {showStamp && frame >= delay + 32 && (
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              right: 36,
              border: `4px dashed ${COLORS.terracotta}`,
              borderRadius: 14,
              padding: '10px 24px',
              fontFamily: FONTS.mono,
              fontWeight: 900,
              fontSize: 22,
              color: COLORS.terracotta,
              transform: `scale(${interpolate(stampSpring, [0, 1], [2.2, 1])}) rotate(-14deg)`,
              opacity: stampSpring,
              letterSpacing: 2,
              backgroundColor: 'rgba(251, 241, 237, 0.85)',
              boxShadow: '0 4px 12px rgba(200, 82, 40, 0.2)',
            }}
          >
            {stampText}
          </div>
        )}
      </div>
    </div>
  );
};
