import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface SearchResultItem {
  id?: string;
  title: string;
  app: string;
  icon: string;
  category: string;
}

export interface SearchDesktopMockupProps {
  delay?: number;
  queryText?: string;
  typingSpeed?: number;
  results?: SearchResultItem[];
  width?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * SearchDesktopMockup: macOS Spotlight / unified desktop search bar
 * with animated character typing, blinking cursor, and instant drop-down results.
 */
export const SearchDesktopMockup: React.FC<SearchDesktopMockupProps> = ({
  delay = 0,
  queryText = 'Báo cáo doanh thu Q3 và hợp đồng',
  typingSpeed = 1.2,
  results,
  width = 720,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const typingStart = delay + 10;
  const charsCount = Math.floor(Math.max(0, (frame - typingStart) * typingSpeed));
  const currentQuery = queryText.slice(0, charsCount);

  const defaultResults: SearchResultItem[] = [
    { id: '1', title: 'Bao-cao-doanh-thu-Q3-2026.pdf', app: 'Google Drive', icon: 'file-pdf', category: 'Tài liệu' },
    { id: '2', title: 'Hop-dong-khach-hang-VIP.docx', app: 'OneDrive', icon: 'file-word', category: 'Hợp đồng' },
    { id: '3', title: 'Cap-nhat-doanh-thu-zalo.msg', app: 'Zalo Work', icon: 'message', category: 'Tin nhắn' },
  ];

  const resultList = results || defaultResults;

  return (
    <div
      style={{
        position: 'relative',
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: '24px 28px',
        border: '2px solid rgba(29, 28, 26, 0.12)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.12)',
        boxSizing: 'border-box',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.92, 1]) * scale})`,
        opacity: entrance,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        ...style,
      }}
    >
      {/* Search Bar Input Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <FaIcon icon="magnifying-glass" size={24} color={COLORS.terracotta} />
        <div style={{ flex: 1, fontFamily: FONTS.inter, fontSize: 22, fontWeight: 700, color: COLORS.inkPrimary, display: 'flex', alignItems: 'center' }}>
          <span>{currentQuery}</span>
          <span
            style={{
              display: 'inline-block',
              width: 2.5,
              height: 24,
              backgroundColor: COLORS.terracotta,
              marginLeft: 4,
              opacity: Math.floor(frame / 12) % 2 === 0 ? 1 : 0,
            }}
          />
        </div>
        <div
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            backgroundColor: '#F1F5F9',
            fontFamily: FONTS.mono,
            fontSize: 12,
            fontWeight: 700,
            color: '#64748B',
          }}
        >
          ESC
        </div>
      </div>

      {/* Dropdown Results (Visible after query has started typing) */}
      {charsCount > 6 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid rgba(29, 28, 26, 0.08)', paddingTop: 14 }}>
          {resultList.map((item, idx) => {
            const resSpring = spring({
              frame: Math.max(0, frame - typingStart - 12 - idx * 6),
              fps,
              config: SPRING_PRESETS.pop,
            });

            return (
              <div
                key={item.id || idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: 14,
                  backgroundColor: idx === 0 ? COLORS.terracottaLight : '#FAF9F5',
                  border: idx === 0 ? `1.5px solid ${COLORS.terracotta}` : '1px solid rgba(29, 28, 26, 0.05)',
                  transform: `translateY(${interpolate(resSpring, [0, 1], [15, 0])}px)`,
                  opacity: resSpring,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <FaIcon icon={item.icon} size={18} color={idx === 0 ? COLORS.terracotta : COLORS.inkSecondary} />
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 15, fontWeight: 700, color: COLORS.inkPrimary }}>
                      {item.title}
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: COLORS.inkMuted }}>
                      {item.app} • {item.category}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '4px 8px',
                    borderRadius: 6,
                    backgroundColor: idx === 0 ? COLORS.terracotta : '#E2E8F0',
                    color: idx === 0 ? '#FFFFFF' : '#475569',
                    fontFamily: FONTS.mono,
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  ENTER
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
