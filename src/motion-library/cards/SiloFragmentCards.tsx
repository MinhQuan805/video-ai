import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface SiloItem {
  id?: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  badge: string;
  color?: string;
}

export interface SiloFragmentCardsProps {
  delay?: number;
  width?: number;
  silos?: SiloItem[];
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * SiloFragmentCards: Shows fragmented data islands (e.g. Chat vs Sheets vs CRM)
 * separated by red caution lines, demonstrating disconnection pain points.
 */
export const SiloFragmentCards: React.FC<SiloFragmentCardsProps> = ({
  delay = 0,
  width = 920,
  silos,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const defaultSilos: SiloItem[] = [
    {
      id: '1',
      name: 'Zalo / Chat',
      category: 'KÊNH TIN NHẮN',
      description: 'Lưu rời rạc trong từng khung chat cá nhân',
      icon: 'comments',
      badge: 'MẤT FILE',
      color: '#0068FF',
    },
    {
      id: '2',
      name: 'Excel / Sheets',
      category: 'BẢNG TÍNH RỜI',
      description: 'Hàng chục phiên bản v1, v2_final không khớp',
      icon: 'table',
      badge: 'LỆCH DATA',
      color: '#16A34A',
    },
    {
      id: '3',
      name: 'CRM / Trello',
      category: 'PHẦN MỀM QUẢN LÝ',
      description: 'Không ai vào cập nhật trạng thái mới nhất',
      icon: 'layer-group',
      badge: 'BỎ QUÊN',
      color: COLORS.terracotta,
    },
  ];

  const siloList = silos || defaultSilos;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        width,
        position: 'relative',
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {siloList.map((item, index) => {
        const itemSpring = spring({
          frame: Math.max(0, frame - delay - index * 12),
          fps,
          config: SPRING_PRESETS.pop,
        });

        // Slight drift outwards to represent disconnection
        const driftX = (index - 1) * 8;

        return (
          <React.Fragment key={item.id || index}>
            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '24px 20px',
                border: '2px solid rgba(29, 28, 26, 0.1)',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                transform: `translateY(${interpolate(itemSpring, [0, 1], [50, 0])}px) translateX(${driftX}px) scale(${interpolate(itemSpring, [0, 1], [0.88, 1])})`,
                opacity: itemSpring,
                boxSizing: 'border-box',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: `${item.color || COLORS.terracotta}18`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FaIcon icon={item.icon} size={22} color={item.color || COLORS.terracotta} />
                </div>

                <div
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    backgroundColor: '#FEF2F2',
                    border: '1.5px solid #FECACA',
                    fontFamily: FONTS.inter,
                    fontSize: 10,
                    fontWeight: 800,
                    color: '#DC2626',
                  }}
                >
                  {item.badge}
                </div>
              </div>

              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, color: COLORS.inkMuted }}>
                  {item.category}
                </div>
                <div style={{ fontFamily: FONTS.inter, fontSize: 20, fontWeight: 900, color: COLORS.inkPrimary, marginTop: 2 }}>
                  {item.name}
                </div>
              </div>

              <div style={{ fontFamily: FONTS.inter, fontSize: 13, color: COLORS.inkSecondary, lineHeight: 1.4 }}>
                {item.description}
              </div>
            </div>

            {/* Red Break / Disconnect Indicator between cards */}
            {index < siloList.length - 1 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  opacity: interpolate(itemSpring, [0, 1], [0, 0.8]),
                }}
              >
                <div style={{ width: 2, height: 20, borderLeft: '2px dashed #EF4444' }} />
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: '#FEE2E2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FaIcon icon="xmark" size={12} color="#DC2626" />
                </div>
                <div style={{ width: 2, height: 20, borderLeft: '2px dashed #EF4444' }} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
