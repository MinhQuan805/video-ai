import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface QueryCardItem {
  id?: string;
  category: string;
  question: string;
  statusBadge: string;
  badgeType?: 'danger' | 'warning' | 'info';
  icon?: string;
  delayOffset?: number;
}

export interface StackedQueryCardsProps {
  delay?: number;
  width?: number;
  cards?: QueryCardItem[];
  gap?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * StackedQueryCards: Three sequential question/task cards that drop down
 * with juicy physical impact recoil, subtle rotational locking, and alert badges
 * (as seen in high-impact problem statements).
 */
export const StackedQueryCards: React.FC<StackedQueryCardsProps> = ({
  delay = 0,
  width = 920,
  cards,
  gap = 14,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const defaultCards: QueryCardItem[] = [
    {
      id: '1',
      category: 'TIN NHẮN NỘI BỘ • VỪA XONG',
      question: '"File ở đâu anh?"',
      statusBadge: 'CHỜ TÌM',
      badgeType: 'danger',
      icon: 'folder-open',
    },
    {
      id: '2',
      category: 'ZALO KHÁCH HÀNG • 1 PHÚT TRƯỚC',
      question: '"Khách chốt chưa chị?"',
      statusBadge: 'CHƯA LƯU',
      badgeType: 'warning',
      icon: 'bell',
    },
    {
      id: '3',
      category: 'ĐỘI DỰ ÁN • 2 PHÚT TRƯỚC',
      question: '"Việc này ai đang làm?"',
      statusBadge: 'THIẾU ĐẦU MỐI',
      badgeType: 'danger',
      icon: 'circle-exclamation',
    },
  ];

  const cardList = cards || defaultCards;

  // Staggered drop springs
  const dropSpring1 = spring({
    frame: Math.max(0, frame - delay - 3),
    fps,
    config: { damping: 12, mass: 0.9, stiffness: 130 },
  });

  const dropSpring2 = spring({
    frame: Math.max(0, frame - delay - 18),
    fps,
    config: { damping: 12, mass: 0.9, stiffness: 130 },
  });

  const dropSpring3 = spring({
    frame: Math.max(0, frame - delay - 38),
    fps,
    config: { damping: 12, mass: 0.9, stiffness: 130 },
  });

  // Physical impact recoils when top cards land on bottom cards
  const impactOnCard1 = spring({
    frame: Math.max(0, frame - delay - 20),
    fps,
    config: { damping: 10, mass: 0.5, stiffness: 220 },
  });
  const recoil1 = interpolate(impactOnCard1, [0, 0.35, 1], [0, 8, 0]);

  const impactOnCard2 = spring({
    frame: Math.max(0, frame - delay - 40),
    fps,
    config: { damping: 10, mass: 0.5, stiffness: 220 },
  });
  const recoil2 = interpolate(impactOnCard2, [0, 0.35, 1], [0, 8, 0]);

  // Rotational settles
  const rot1 = interpolate(dropSpring1, [0, 0.65, 1], [-12, 1, -2]);
  const rot2 = interpolate(dropSpring2, [0, 0.65, 1], [10, -1, 1.5]);
  const rot3 = interpolate(dropSpring3, [0, 0.65, 1], [-10, 2, -1]);

  const dropY1 = interpolate(dropSpring1, [0, 1], [-600, 0]);
  const dropY2 = interpolate(dropSpring2, [0, 1], [-650, 0]);
  const dropY3 = interpolate(dropSpring3, [0, 1], [-700, 0]);

  const springs = [
    { drop: dropSpring1, y: dropY1 + recoil1, rot: rot1, z: 1 },
    { drop: dropSpring2, y: dropY2 + recoil2, rot: rot2, z: 2 },
    { drop: dropSpring3, y: dropY3, rot: rot3, z: 3 },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width,
        gap,
        position: 'relative',
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {cardList.slice(0, 3).map((item, index) => {
        const s = springs[index];
        const opacity = interpolate(s.drop, [0, 0.15, 1], [0, 1, 1]);

        return (
          <div
            key={item.id || index}
            style={{
              position: 'relative',
              width: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: 30,
              padding: '24px 34px',
              border: '2px solid rgba(29, 28, 26, 0.12)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              transform: `translateY(${s.y}px) rotate(${s.rot}deg) scale(${interpolate(s.drop, [0, 1], [0.88, 1])})`,
              opacity,
              zIndex: s.z,
              boxSizing: 'border-box',
              willChange: 'transform, opacity',
            }}
          >
            {/* Left Round Badge Icon */}
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 22,
                backgroundColor: COLORS.terracottaLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FaIcon
                icon={item.icon || 'circle-exclamation'}
                size={28}
                color={COLORS.terracotta}
              />
            </div>

            {/* Central Information */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLORS.terracotta,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                {item.category}
              </div>
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 34,
                  fontWeight: 900,
                  color: COLORS.inkPrimary,
                  letterSpacing: -0.6,
                  lineHeight: 1.15,
                  marginTop: 2,
                }}
              >
                {item.question}
              </div>
            </div>

            {/* Right Status Badge */}
            <div
              style={{
                backgroundColor: item.badgeType === 'warning' ? '#FFFBEB' : '#FEF2F2',
                padding: '10px 18px',
                borderRadius: 999,
                border: `1.5px solid ${item.badgeType === 'warning' ? '#FDE68A' : '#FECACA'}`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: item.badgeType === 'warning' ? '#D97706' : '#EF4444',
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 13,
                  fontWeight: 900,
                  color: item.badgeType === 'warning' ? '#B45309' : '#DC2626',
                  letterSpacing: 0.4,
                }}
              >
                {item.statusBadge}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
