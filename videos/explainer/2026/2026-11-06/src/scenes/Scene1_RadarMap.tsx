import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

interface DentistCardData {
  id: string;
  name: string;
  rating: string;
  reviews: string;
  category: string;
  tagBg: string;
  tagColor: string;
  address: string;
  status: string;
  letter: string;
  badgeColor: string;
  left: number;
  top: number;
  delay: number;
  anchorX: number;
  anchorY: number;
  dotX: number;
  dotY: number;
  dotColor?: string;
  isHeroDot?: boolean;
}

const PIN_TIP_X = 540;
const PIN_TIP_Y = 460;
const CARD_WIDTH = 320;

const DENTIST_CARDS: DentistCardData[] = [
  // 1. Top Left (Nha Khoa Kim - TP.HCM)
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
  // 2. Top Right (Nha Khoa Paris - TP.HCM)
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
  // 3. Mid Left (Nha Khoa I-Dent - lệch ra ngoài 60px)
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
  // 4. Mid Right (Nha Khoa Đông Nam - lệch ra ngoài 60px)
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
  // 5. Bot Left (Nha Khoa Peace Dentistry - TP.HCM)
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
  // 6. Bot Right (Nha Khoa Flora - TP.HCM)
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

export const Scene1_RadarMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transition timing
  // Phase 1 (Radar Map): 0 -> 118 frames
  // Phase 2 (Scrape Unlimited Local Leads + Comparison Cards): 118 -> 200 frames (sớm hơn 1s)
  const phase1Exit = interpolate(frame, [114, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phase1TranslateY = interpolate(frame, [114, 120], [0, -35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Radar continuous rotation
  const sweepAngle = (frame * 3.6) % 360;

  // Radar ripple waves
  const ripple1 = (frame % 50) / 50;
  const ripple2 = ((frame + 25) % 50) / 50;

  // Pin entry spring with subtle organic breathing hover
  const pinSpring = spring({
    frame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 180 },
  });
  const pinScale = interpolate(pinSpring, [0, 1], [0.3, 1]);
  const pinHover = frame > 25 ? Math.sin(frame * 0.08) * 3 : 0;
  const pinTranslateY = interpolate(pinSpring, [0, 1], [-60, 0]) + pinHover;

  // Phase 2 springs (xuất hiện sớm hơn 1 giây: frame 118 thay vì 148)
  const phase2Spring = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: { damping: 15, mass: 0.7, stiffness: 180 },
  });
  const phase2Opacity = interpolate(phase2Spring, [0, 0.4], [0, 1]);
  const phase2TranslateY = interpolate(phase2Spring, [0, 1], [40, 0]);

  // Phase 2 Cards Spring
  const card1Spring = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 180 },
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - 124),
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 180 },
  });

  // Counter animation for Leads Found (counts smoothly from 154 to 267)
  const leadsCount = Math.round(
    interpolate(frame, [120, 150], [154, 267], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Cost morph animation (starts at $585, then flips to 0đ in orange)
  const isZeroCost = frame >= 155;
  const zeroMorphSpring = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 220 },
  });
  const zeroScale = interpolate(zeroMorphSpring, [0, 1], [0.8, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* PHASE 1: RADAR MAP & 6 DENTIST CARDS (Frame 0 - 148)          */}
      {/* ============================================================== */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 920,
          opacity: phase1Exit,
          transform: `translateY(${phase1TranslateY}px)`,
          pointerEvents: 'none',
        }}
      >
        {/* Subtle Map Background: Grid + Terrain curves + Building blocks */}
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1080,
            height: 920,
          }}
        >
          <defs>
            <pattern id="streetGrid" width="110" height="110" patternUnits="userSpaceOnUse">
              <path d="M 110 0 L 0 0 0 110" fill="none" stroke="#EAE6DF" strokeWidth="1.2" />
            </pattern>
          </defs>

          {/* Street Grid */}
          <rect width="100%" height="100%" fill="url(#streetGrid)" />

          {/* Soft Organic Terrain Curve (matching Nick 3 left terrain) */}
          <path
            d="M 0 0 Q 220 180 180 460 T 0 920 Z"
            fill="#EFEAE1"
            opacity={0.55}
          />

          {/* Faint Building Lots / Blocks scattered on the map */}
          <rect x="80" y="80" width="85" height="65" rx="6" fill="#ECE7DE" opacity={0.6} />
          <rect x="890" y="70" width="110" height="85" rx="8" fill="#ECE7DE" opacity={0.6} />
          <rect x="70" y="470" width="95" height="75" rx="6" fill="#ECE7DE" opacity={0.5} />
          <rect x="890" y="450" width="120" height="90" rx="8" fill="#ECE7DE" opacity={0.5} />
          <rect x="910" y="240" width="90" height="80" rx="6" fill="#ECE7DE" opacity={0.4} />
        </svg>

        {/* Radar Geometry Rings & Crosshairs Layer */}
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1080,
            height: 920,
            pointerEvents: 'none',
          }}
        >
          {/* Outer dashed circle (R = 280) */}
          <circle
            cx={PIN_TIP_X}
            cy={PIN_TIP_Y}
            r={280}
            fill="none"
            stroke="#9E988D"
            strokeWidth="1.8"
            strokeDasharray="6 8"
            opacity={0.85}
          />

          {/* Inner solid circle (R = 95) */}
          <circle
            cx={PIN_TIP_X}
            cy={PIN_TIP_Y}
            r={95}
            fill="none"
            stroke="rgba(226, 75, 56, 0.45)"
            strokeWidth="1.8"
          />

          {/* Innermost dashed circle (R = 28) */}
          <circle
            cx={PIN_TIP_X}
            cy={PIN_TIP_Y}
            r={28}
            fill="none"
            stroke="#B0AAA0"
            strokeWidth="1.4"
            strokeDasharray="3 4"
          />

          {/* Crosshair guide lines through center */}
          <line
            x1={PIN_TIP_X - 280}
            y1={PIN_TIP_Y}
            x2={PIN_TIP_X + 280}
            y2={PIN_TIP_Y}
            stroke="#D0CAC0"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <line
            x1={PIN_TIP_X}
            y1={PIN_TIP_Y - 280}
            x2={PIN_TIP_X}
            y2={PIN_TIP_Y + 280}
            stroke="#D0CAC0"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />

          {/* 12 Outer Circle Tick Marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = PIN_TIP_X + Math.cos(angle) * 272;
            const y1 = PIN_TIP_Y + Math.sin(angle) * 272;
            const x2 = PIN_TIP_X + Math.cos(angle) * 288;
            const y2 = PIN_TIP_Y + Math.sin(angle) * 288;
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
            cx={PIN_TIP_X}
            cy={PIN_TIP_Y}
            r={280 * ripple1}
            fill="none"
            stroke="rgba(226, 75, 56, 0.35)"
            strokeWidth="1.5"
            opacity={1 - ripple1}
          />
          <circle
            cx={PIN_TIP_X}
            cy={PIN_TIP_Y}
            r={280 * ripple2}
            fill="none"
            stroke="rgba(226, 75, 56, 0.35)"
            strokeWidth="1.5"
            opacity={1 - ripple2}
          />

          {/* Connector Lines with animated data flow signal & beacon pings */}
          {DENTIST_CARDS.map((card, idx) => {
            const cardSpring = spring({
              frame: Math.max(0, frame - card.delay),
              fps,
              config: { damping: 15, mass: 0.6, stiffness: 180 },
            });
            const lineOpacity = interpolate(cardSpring, [0, 0.4], [0, 1]);

            // Calculate card angle from center for radar sweep detection
            const dx = card.dotX - PIN_TIP_X;
            const dy = card.dotY - PIN_TIP_Y;
            let cardAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
            if (cardAngle < 0) cardAngle += 360;
            const angleDiff = Math.abs((sweepAngle - cardAngle + 360) % 360);
            const isScanned = frame > card.delay + 15 && (angleDiff < 25 || angleDiff > 335);

            // Radar beacon ping wave on each dot
            const pingProgress = ((frame + idx * 10) % 45) / 45;

            return (
              <g key={`conn-${card.id}`} opacity={lineOpacity}>
                {/* Moving signal dashed line */}
                <line
                  x1={PIN_TIP_X}
                  y1={PIN_TIP_Y}
                  x2={card.anchorX}
                  y2={card.anchorY}
                  stroke={isScanned ? '#E24B38' : '#BBB5A9'}
                  strokeWidth={isScanned ? '2.2' : '1.6'}
                  strokeDasharray="4 5"
                  strokeDashoffset={-frame * 2.2}
                />

                {/* Expanding radar beacon ring on dot */}
                {frame > card.delay + 10 && (
                  <circle
                    cx={card.dotX}
                    cy={card.dotY}
                    r={4 + 14 * pingProgress}
                    fill="none"
                    stroke={card.isHeroDot ? 'rgba(226, 91, 56, 0.5)' : 'rgba(142, 142, 147, 0.4)'}
                    strokeWidth="1.4"
                    opacity={1 - pingProgress}
                  />
                )}

                {/* Core dot */}
                <circle
                  cx={card.dotX}
                  cy={card.dotY}
                  r={card.isHeroDot ? 6 : 4.5}
                  fill={isScanned ? '#E24B38' : card.dotColor || '#8E8E93'}
                  stroke={card.isHeroDot || isScanned ? 'rgba(226, 91, 56, 0.4)' : 'none'}
                  strokeWidth={card.isHeroDot || isScanned ? 5 : 0}
                />
              </g>
            );
          })}
        </svg>

        {/* Conical Rotating Radar Scanning Beam */}
        <div
          style={{
            position: 'absolute',
            top: PIN_TIP_Y - 280,
            left: PIN_TIP_X - 280,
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

        {/* Center Red Map Pin & Ground Shadow */}
        <div
          style={{
            position: 'absolute',
            left: PIN_TIP_X,
            top: PIN_TIP_Y,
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

        {/* The 6 Dentist Cards (với hiệu ứng float nhịp nhàng & radar sweep highlight) */}
        {DENTIST_CARDS.map((card, idx) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - card.delay),
            fps,
            config: { damping: 15, mass: 0.6, stiffness: 180 },
          });

          // Hiệu ứng floating bồng bềnh hữu cơ sau khi xuất hiện
          const isSettled = frame > card.delay + 20;
          const floatY = isSettled ? Math.sin((frame + idx * 16) * 0.065) * 3.5 : 0;
          const floatRot = isSettled ? Math.cos((frame + idx * 14) * 0.05) * 0.45 : 0;

          // Phát hiện radar quét qua card để tạo hiệu ứng sáng nổi bật
          const dx = card.dotX - PIN_TIP_X;
          const dy = card.dotY - PIN_TIP_Y;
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
                width: CARD_WIDTH,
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
                <div style={{ flex: 1, marginRight: 8 }}>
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
                    <span
                      style={{
                        color: '#F59E0B',
                        fontSize: 12.5,
                        letterSpacing: '-0.5px',
                      }}
                    >
                      {'★'.repeat(5)}
                    </span>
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
                  </div>
                </div>

                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    backgroundColor: card.badgeColor,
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
                <span
                  style={{
                    backgroundColor: card.tagBg,
                    color: card.tagColor,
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
              </div>

              {/* Status row: Open ... */}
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
            </div>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* PHASE 2: SCRAPE UNLIMITED LOCAL LEADS & COST (Frame 148 - 200) */}
      {/* Khớp 100% với Nick 3 frame 4 & 5 và ảnh người dùng gửi          */}
      {/* ============================================================== */}
      {frame >= 115 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1080,
            height: 920,
            opacity: phase2Opacity,
            transform: `translateY(${phase2TranslateY}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 40,
          }}
        >
          {/* Top Label */}
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '3.5px',
              color: '#3A3A3C',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            GOOGLE MAPS SCRAPER KIT
          </div>

          {/* Main Headline */}
          <div
            style={{
              fontFamily: FONTS.inter,
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: '-1.2px',
              lineHeight: 1.16,
              textAlign: 'center',
              color: '#1C1C1E',
              marginBottom: 32,
            }}
          >
            Quét Không Giới Hạn
            <br />
            <span style={{ color: '#C85228' }}>Lead</span> Khách Hàng Tiềm Năng
          </div>

          {/* Two Comparison Cards Side-by-Side */}
          <div
            style={{
              display: 'flex',
              gap: 24,
              width: 720,
              justifyContent: 'center',
            }}
          >
            {/* Card 1: LEAD TÌM THẤY */}
            <div
              style={{
                width: 350,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '28px 32px',
                boxShadow:
                  '0 12px 36px rgba(0, 0, 0, 0.07), 0 2px 8px rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                transform: `scale(${interpolate(card1Spring, [0, 1], [0.85, 1])})`,
                opacity: interpolate(card1Spring, [0, 0.3], [0, 1]),
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: '#C85228',
                  textTransform: 'uppercase',
                  marginBottom: 10,
                }}
              >
                LEAD TÌM THẤY
              </div>
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 88,
                  fontWeight: 900,
                  letterSpacing: '-3px',
                  color: '#1C1C1E',
                  lineHeight: 1.0,
                  marginBottom: 12,
                }}
              >
                {leadsCount}
              </div>
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#1C1C1E',
                }}
              >
                Lead chất lượng cao
              </div>
            </div>

            {/* Card 2: CHI PHÍ ($585 -> 0đ free!) */}
            <div
              style={{
                width: 350,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '28px 32px',
                boxShadow:
                  '0 12px 36px rgba(0, 0, 0, 0.07), 0 2px 8px rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                transform: `scale(${interpolate(card2Spring, [0, 1], [0.85, 1])})`,
                opacity: interpolate(card2Spring, [0, 0.3], [0, 1]),
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: '#C85228',
                  textTransform: 'uppercase',
                  marginBottom: 10,
                }}
              >
                CHI PHÍ
              </div>

              {/* Dynamic Number Transition: $585 -> 0đ */}
              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 88,
                  fontWeight: 900,
                  letterSpacing: '-3px',
                  color: isZeroCost ? '#C85228' : '#1C1C1E',
                  lineHeight: 1.0,
                  marginBottom: 12,
                  transform: isZeroCost ? `scale(${zeroScale})` : 'scale(1)',
                  transition: 'color 0.15s ease',
                }}
              >
                {isZeroCost ? '0đ' : '$585'}
              </div>

              <div
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#1C1C1E',
                }}
              >
                mỗi tháng
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

