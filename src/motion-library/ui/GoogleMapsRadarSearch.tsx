import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface LocationCardItem {
  id: string;
  name: string;
  rating?: string;
  reviews?: string;
  category?: string;
  tagBg?: string;
  tagColor?: string;
  address?: string;
  status?: string;
  letter?: string;
  badgeColor?: string;
  left: number;
  top: number;
  delay?: number;
  anchorX?: number;
  anchorY?: number;
  dotX?: number;
  dotY?: number;
  dotColor?: string;
  isHeroDot?: boolean;
}

export interface GoogleMapsRadarSearchProps {
  searchQuery?: string;
  cards?: LocationCardItem[];
  pinTipX?: number;
  pinTipY?: number;
  cardWidth?: number;
  delay?: number;
  sweepSpeed?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const DEFAULT_MAP_CARDS: LocationCardItem[] = [
  {
    id: 'kim',
    name: 'Nha Khoa Kim',
    rating: '4.8',
    reviews: '(428)',
    category: 'Nha khoa',
    tagBg: '#E6F4EA',
    tagColor: '#137333',
    address: '395 Nguyễn Đình Chiểu, Q.3',
    status: 'Đang mở · Đóng 20:00 · 028 7308 6899',
    letter: 'K',
    badgeColor: '#1B4D3E',
    left: 200,
    top: 155,
    delay: 10,
    anchorX: 440,
    anchorY: 265,
    dotX: 450,
    dotY: 340,
    dotColor: '#8E8E93',
  },
  {
    id: 'paris',
    name: 'Nha Khoa Paris',
    rating: '4.9',
    reviews: '(512)',
    category: 'Nha khoa',
    tagBg: '#FCE8E6',
    tagColor: '#C5221F',
    address: '84A Bà Huyện Thanh Quan, Q.3',
    status: 'Đang mở · Đóng 18:00 · 0943 776 699',
    letter: 'P',
    badgeColor: '#A83B18',
    left: 560,
    top: 155,
    delay: 14,
    anchorX: 640,
    anchorY: 265,
    dotX: 630,
    dotY: 340,
    dotColor: '#E25B38',
    isHeroDot: true,
  },
  {
    id: 'ident',
    name: 'Nha Khoa I-Dent',
    rating: '4.9',
    reviews: '(390)',
    category: 'Chỉnh nha',
    tagBg: '#FEF7E0',
    tagColor: '#B06000',
    address: '19U Nguyễn Hữu Cảnh, Bình Thạnh',
    status: 'Đang mở · Đóng 19:30 · 094 1818 618',
    letter: 'I',
    badgeColor: '#7C5A1E',
    left: 140,
    top: 390,
    delay: 18,
    anchorX: 460,
    anchorY: 450,
    dotX: 480,
    dotY: 455,
    dotColor: '#8E8E93',
  },
  {
    id: 'dongnam',
    name: 'Nha Khoa Đông Nam',
    rating: '4.8',
    reviews: '(340)',
    category: 'Nha khoa',
    tagBg: '#E6F4EA',
    tagColor: '#137333',
    address: '411 Nguyễn Kiệm, Phú Nhuận',
    status: 'Đang mở · Đóng 19:00 · 028 7307 7141',
    letter: 'Đ',
    badgeColor: '#2D5A27',
    left: 620,
    top: 390,
    delay: 22,
    anchorX: 620,
    anchorY: 450,
    dotX: 600,
    dotY: 455,
    dotColor: '#8E8E93',
  },
  {
    id: 'peace',
    name: 'Nha Khoa Peace',
    rating: '4.8',
    reviews: '(263)',
    category: 'Nha khoa',
    tagBg: '#FCE8E6',
    tagColor: '#C5221F',
    address: '563 Trần Hưng Đạo, Q.1',
    status: 'Đang mở · Đóng 20:00 · 1900 2102',
    letter: 'P',
    badgeColor: '#8B263E',
    left: 200,
    top: 625,
    delay: 26,
    anchorX: 440,
    anchorY: 625,
    dotX: 450,
    dotY: 550,
    dotColor: '#8E8E93',
  },
  {
    id: 'flora',
    name: 'Nha Khoa Flora',
    rating: '4.7',
    reviews: '(288)',
    category: 'Phòng khám răng',
    tagBg: '#E8F0FE',
    tagColor: '#1A73E8',
    address: '326 Nguyễn Thị Minh Khai, Q.3',
    status: 'Đang mở · Đóng 19:00 · 028 7305 8999',
    letter: 'F',
    badgeColor: '#2A6496',
    left: 560,
    top: 625,
    delay: 30,
    anchorX: 640,
    anchorY: 625,
    dotX: 630,
    dotY: 550,
    dotColor: '#8E8E93',
  },
];

/**
 * GoogleMapsRadarSearch:
 * Linh kiện bản đồ tìm kiếm Google Maps với con trỏ pin đỏ trung tâm,
 * chùm quét radar 360 độ, sóng lan tỏa (ripples), đường dẫn tín hiệu động
 * và các thẻ địa điểm nổi bồng bềnh với hiệu ứng highlight radar.
 */
export const GoogleMapsRadarSearch: React.FC<GoogleMapsRadarSearchProps> = ({
  searchQuery,
  cards = DEFAULT_MAP_CARDS,
  pinTipX = 540,
  pinTipY = 460,
  cardWidth = 320,
  delay = 0,
  sweepSpeed = 3.6,
  width = 1080,
  height = 920,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Radar continuous rotation
  const sweepAngle = (adjustedFrame * sweepSpeed) % 360;

  // Pulsing ripple waves
  const ripple1 = (adjustedFrame % 50) / 50;
  const ripple2 = ((adjustedFrame + 25) % 50) / 50;

  // Pin entry spring physics
  const pinSpring = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 180 },
  });
  const pinScale = interpolate(pinSpring, [0, 1], [0.3, 1]);
  const pinTranslateY = interpolate(pinSpring, [0, 1], [-60, 0]);

  // Optional search bar spring
  const searchBarSpring = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: 'transparent',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* 1. Subtle Map Background: Grid + Terrain curves + Building blocks */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width,
          height,
        }}
      >
        <defs>
          <pattern id="gmapsStreetGrid" width="110" height="110" patternUnits="userSpaceOnUse">
            <path d="M 110 0 L 0 0 0 110" fill="none" stroke="#EAE6DF" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* Street Grid */}
        <rect width="100%" height="100%" fill="url(#gmapsStreetGrid)" />

        {/* Soft Organic Terrain Contour */}
        <path
          d={`M 0 0 Q ${width * 0.2} ${height * 0.2} ${width * 0.16} ${height * 0.5} T 0 ${height} Z`}
          fill="#EFEAE1"
          opacity={0.55}
        />

        {/* Faint Building Lots / Blocks scattered on the map */}
        <rect x={80} y={80} width={85} height={65} rx={6} fill="#ECE7DE" opacity={0.6} />
        <rect x={width - 190} y={70} width={110} height={85} rx={8} fill="#ECE7DE" opacity={0.6} />
        <rect x={70} y={470} width={95} height={75} rx={6} fill="#ECE7DE" opacity={0.5} />
        <rect x={width - 190} y={450} width={120} height={90} rx={8} fill="#ECE7DE" opacity={0.5} />
        <rect x={width - 170} y={240} width={90} height={80} rx={6} fill="#ECE7DE" opacity={0.4} />
      </svg>

      {/* 2. Optional Floating Search Bar */}
      {searchQuery && (
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: '50%',
            transform: `translateX(-50%) translateY(${interpolate(searchBarSpring, [0, 1], [-20, 0])}px) scale(${interpolate(searchBarSpring, [0, 1], [0.95, 1])})`,
            opacity: interpolate(searchBarSpring, [0, 0.3], [0, 1]),
            zIndex: 35,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: '10px 22px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
            border: '1.5px solid rgba(0, 0, 0, 0.06)',
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#EA4335" strokeWidth="2.5">
            <path d="M 21 21 L 15 15 M 17 10 C 17 13.866 13.866 17 10 17 C 6.134 17 3 13.866 3 10 C 3 6.134 6.134 3 10 3 C 13.866 3 17 6.134 17 10 Z" />
          </svg>
          <span style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 700, color: '#1C1C1E' }}>
            {searchQuery}
          </span>
          <span style={{ backgroundColor: '#E8F0FE', color: '#1967D2', fontSize: 12, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>
            Google Maps
          </span>
        </div>
      )}

      {/* 3. Radar Geometry Rings & Crosshairs Layer */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width,
          height,
          pointerEvents: 'none',
        }}
      >
        {/* Outer dashed circle (R = 280) */}
        <circle
          cx={pinTipX}
          cy={pinTipY}
          r={280}
          fill="none"
          stroke="#9E988D"
          strokeWidth="1.8"
          strokeDasharray="6 8"
          opacity={0.85}
        />

        {/* Inner solid circle (R = 95) */}
        <circle
          cx={pinTipX}
          cy={pinTipY}
          r={95}
          fill="none"
          stroke="rgba(226, 75, 56, 0.45)"
          strokeWidth="1.8"
        />

        {/* Innermost dashed circle (R = 28) */}
        <circle
          cx={pinTipX}
          cy={pinTipY}
          r={28}
          fill="none"
          stroke="#B0AAA0"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />

        {/* Crosshair guide lines through center */}
        <line
          x1={pinTipX - 280}
          y1={pinTipY}
          x2={pinTipX + 280}
          y2={pinTipY}
          stroke="#D0CAC0"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <line
          x1={pinTipX}
          y1={pinTipY - 280}
          x2={pinTipX}
          y2={pinTipY + 280}
          stroke="#D0CAC0"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />

        {/* 12 Outer Circle Tick Marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = pinTipX + Math.cos(angle) * 272;
          const y1 = pinTipY + Math.sin(angle) * 272;
          const x2 = pinTipX + Math.cos(angle) * 288;
          const y2 = pinTipY + Math.sin(angle) * 288;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#8E887E"
              strokeWidth="2"
            />
          );
        })}

        {/* Pulsing Ripple Rings */}
        <circle
          cx={pinTipX}
          cy={pinTipY}
          r={280 * ripple1}
          fill="none"
          stroke="rgba(226, 75, 56, 0.35)"
          strokeWidth="1.5"
          opacity={1 - ripple1}
        />
        <circle
          cx={pinTipX}
          cy={pinTipY}
          r={280 * ripple2}
          fill="none"
          stroke="rgba(226, 75, 56, 0.35)"
          strokeWidth="1.5"
          opacity={1 - ripple2}
        />

        {/* Connector Lines with animated data flow signal & beacon pings */}
        {cards.map((card, idx) => {
          const cardDelay = card.delay ?? idx * 4;
          const cardSpring = spring({
            frame: Math.max(0, adjustedFrame - cardDelay),
            fps,
            config: { damping: 15, mass: 0.6, stiffness: 180 },
          });
          const lineOpacity = interpolate(cardSpring, [0, 0.4], [0, 1]);

          const anchorX = card.anchorX ?? card.left + cardWidth / 2;
          const anchorY = card.anchorY ?? card.top;
          const dotX = card.dotX ?? (anchorX + pinTipX) / 2;
          const dotY = card.dotY ?? (anchorY + pinTipY) / 2;

          // Calculate card angle from center for radar sweep detection
          const dx = dotX - pinTipX;
          const dy = dotY - pinTipY;
          let cardAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (cardAngle < 0) cardAngle += 360;
          const angleDiff = Math.abs((sweepAngle - cardAngle + 360) % 360);
          const isScanned = adjustedFrame > cardDelay + 15 && (angleDiff < 25 || angleDiff > 335);

          // Radar beacon ping wave on each dot
          const pingProgress = ((adjustedFrame + idx * 10) % 45) / 45;

          return (
            <g key={`conn-${card.id}`} opacity={lineOpacity}>
              {/* Moving signal dashed line */}
              <line
                x1={pinTipX}
                y1={pinTipY}
                x2={anchorX}
                y2={anchorY}
                stroke={isScanned ? '#E24B38' : '#BBB5A9'}
                strokeWidth={isScanned ? '2.2' : '1.6'}
                strokeDasharray="4 5"
                strokeDashoffset={-adjustedFrame * 2.2}
              />

              {/* Expanding radar beacon ring on dot */}
              {adjustedFrame > cardDelay + 10 && (
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={4 + 14 * pingProgress}
                  fill="none"
                  stroke={card.isHeroDot ? 'rgba(226, 91, 56, 0.5)' : 'rgba(142, 142, 147, 0.4)'}
                  strokeWidth="1.4"
                  opacity={1 - pingProgress}
                />
              )}

              {/* Core dot */}
              <circle
                cx={dotX}
                cy={dotY}
                r={card.isHeroDot ? 6 : 4.5}
                fill={isScanned ? '#E24B38' : card.dotColor || '#8E8E93'}
                stroke={card.isHeroDot || isScanned ? 'rgba(226, 91, 56, 0.4)' : 'none'}
                strokeWidth={card.isHeroDot || isScanned ? 5 : 0}
              />
            </g>
          );
        })}
      </svg>

      {/* 4. Conical Rotating Radar Scanning Beam */}
      <div
        style={{
          position: 'absolute',
          top: pinTipY - 280,
          left: pinTipX - 280,
          width: 560,
          height: 560,
          borderRadius: '50%',
          overflow: 'hidden',
          pointerEvents: 'none',
          transform: `rotate(${sweepAngle}deg)`,
          transformOrigin: 'center center',
          opacity: 0.75,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background:
              'conic-gradient(from 0deg, rgba(226, 75, 56, 0.28) 0deg, rgba(226, 75, 56, 0.12) 22deg, transparent 45deg, transparent 360deg)',
          }}
        />
      </div>

      {/* 5. Center Red Map Pin & Ground Shadow */}
      <div
        style={{
          position: 'absolute',
          left: pinTipX,
          top: pinTipY,
          transform: `translate(-50%, -100%) translateY(${pinTranslateY}px) scale(${pinScale})`,
          transformOrigin: 'center bottom',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -6,
            transform: 'translateX(-50%)',
            width: 38,
            height: 12,
            backgroundColor: 'rgba(0, 0, 0, 0.22)',
            borderRadius: '50%',
            filter: 'blur(2px)',
          }}
        />
        <svg
          viewBox="0 0 72 96"
          width="72"
          height="96"
          style={{
            filter: 'drop-shadow(0 10px 18px rgba(226, 75, 56, 0.38))',
            display: 'block',
          }}
        >
          <path
            d="M 36 0 C 16.1 0 0 16.1 0 36 C 0 57.6 31.5 90.8 32.9 92.2 C 34.5 93.9 37.5 93.9 39.1 92.2 C 40.5 90.8 72 57.6 72 36 C 72 16.1 55.9 0 36 0 Z"
            fill="#EA4335"
          />
          <circle cx="36" cy="36" r="14" fill="#FFFFFF" />
        </svg>
      </div>

      {/* 6. Location Cards with organic floating oscillation & radar sweep highlight */}
      {cards.map((card, idx) => {
        const cardDelay = card.delay ?? idx * 4;
        const cardSpring = spring({
          frame: Math.max(0, adjustedFrame - cardDelay),
          fps,
          config: { damping: 15, mass: 0.6, stiffness: 180 },
        });

        // Floating physics
        const isSettled = adjustedFrame > cardDelay + 20;
        const floatY = isSettled ? Math.sin((adjustedFrame + idx * 16) * 0.065) * 3.5 : 0;
        const floatRot = isSettled ? Math.cos((adjustedFrame + idx * 14) * 0.05) * 0.45 : 0;

        const anchorX = card.anchorX ?? card.left + cardWidth / 2;
        const anchorY = card.anchorY ?? card.top;
        const dotX = card.dotX ?? (anchorX + pinTipX) / 2;
        const dotY = card.dotY ?? (anchorY + pinTipY) / 2;

        const dx = dotX - pinTipX;
        const dy = dotY - pinTipY;
        let cardAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (cardAngle < 0) cardAngle += 360;
        const angleDiff = Math.abs((sweepAngle - cardAngle + 360) % 360);
        const isScanning = isSettled && (angleDiff < 24 || angleDiff > 336);

        const opacity = interpolate(cardSpring, [0, 0.3], [0, 1]);
        const baseScale = interpolate(cardSpring, [0, 1], [0.65, 1]);
        const scale = baseScale * (isScanning ? 1.028 : 1);
        const translateY = interpolate(cardSpring, [0, 1], [24, 0]) + floatY;

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              top: card.top,
              left: card.left,
              width: cardWidth,
              backgroundColor: '#FFFFFF',
              borderRadius: 18,
              padding: '13px 15px',
              boxShadow: isScanning
                ? '0 14px 34px rgba(226, 75, 56, 0.18), 0 3px 10px rgba(0, 0, 0, 0.06)'
                : '0 10px 28px rgba(0, 0, 0, 0.09), 0 2px 8px rgba(0, 0, 0, 0.04)',
              border: isScanning
                ? '1.5px solid rgba(226, 75, 56, 0.4)'
                : '1px solid rgba(0, 0, 0, 0.06)',
              opacity,
              transform: `translateY(${translateY}px) rotate(${floatRot}deg) scale(${scale})`,
              transition: 'border 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              zIndex: isScanning ? 35 : 30,
            }}
          >
            {/* Header: Name + Rating vs Avatar Badge */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ flex: 1, marginRight: 8, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 17.5,
                    fontWeight: 800,
                    color: '#1C1C1E',
                    letterSpacing: '-0.3px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {card.name}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    marginTop: 3,
                  }}
                >
                  {card.rating && (
                    <span
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 15,
                        fontWeight: 800,
                        color: '#1C1C1E',
                      }}
                    >
                      {card.rating}
                    </span>
                  )}
                  <div style={{ display: 'flex', gap: 2 }}>
                    {[0, 1, 2, 3, 4].map((s) => (
                      <FaIcon key={s} icon="star" size={11} color="#F59E0B" />
                    ))}
                  </div>
                  {card.reviews && (
                    <span
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 13.5,
                        color: '#6E6E73',
                        fontWeight: 600,
                      }}
                    >
                      {card.reviews}
                    </span>
                  )}
                </div>
              </div>

              {card.letter && (
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    backgroundColor: card.badgeColor || '#EA4335',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontFamily: FONTS.inter,
                    fontSize: 15.5,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {card.letter}
                </div>
              )}
            </div>

            {/* Tag + Address */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 2,
              }}
            >
              {card.category && (
                <span
                  style={{
                    backgroundColor: card.tagBg || '#E8F0FE',
                    color: card.tagColor || '#1A73E8',
                    padding: '3px 8px',
                    borderRadius: 5,
                    fontFamily: FONTS.inter,
                    fontSize: 13.5,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {card.category}
                </span>
              )}
              {card.address && (
                <span
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 13.5,
                    color: '#3A3A3C',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {card.address}
                </span>
              )}
            </div>

            {/* Status row: Open ... */}
            {card.status && (
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 13,
                  color: '#1E8E3E',
                  fontWeight: 700,
                  marginTop: 2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {card.status}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
