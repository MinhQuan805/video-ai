import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface TypewriterPaperPrinterProps {
  delay?: number;
  systemRole?: string;
  maxMeters?: number;
  width?: number;
  scale?: number;
  statusText?: string;
  style?: React.CSSProperties;
}

/**
 * TypewriterPaperPrinter: Ẩn dụ máy đánh máy / trục in giấy cơ học (Typewriter Platen & Printer Roller).
 * - Trục cuốn kim loại bên dưới có 2 bánh răng xoay nhả cuộn giấy typewriter nhô lên liên tục.
 * - Thước đo cuộn dọc bên trái trượt kim chỉ báo mét giấy in (116m, DÀI).
 * - Văn bản kiểu máy chữ (typewriter mono) in ra từng dòng theo thời gian thực.
 */
export const TypewriterPaperPrinter: React.FC<TypewriterPaperPrinterProps> = ({
  delay = 0,
  systemRole = '"Chuyên gia 20 năm kinh nghiệm"',
  maxMeters = 116,
  width = 820,
  scale = 1,
  statusText = 'PRINTING...',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Paper scroll expansion (unrolling upwards from the typewriter feed slot)
  const scrollSpring = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: { damping: 14, mass: 1.1, stiffness: 95 },
  });

  const paperHeight = interpolate(scrollSpring, [0, 1], [60, 380], {
    extrapolateRight: 'clamp',
  });

  const lengthMeters = Math.round(interpolate(scrollSpring, [0, 1], [1, maxMeters]));
  const rulerNeedleBottom = interpolate(scrollSpring, [0, 1], [8, 88]);

  // Subtle typewriter paper flutter / jitter as it gets fed through the platen
  const paperFlutter = Math.sin((frame - delay) * 0.15) * 0.7;

  // Mechanical typewriter platen gears rotation
  const gearAngle = ((frame - delay) * 9) % 360;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: 480,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.92, 1]) * scale})`,
        opacity: entrance,
        ...style,
      }}
    >
      {/* 1. Left Vertical Gauge: Đo độ dài giấy in (116m, thước đo tỷ lệ) */}
      <div
        style={{
          position: 'absolute',
          left: 10,
          bottom: 20,
          width: 82,
          height: 380,
          backgroundColor: '#EDE8DF',
          borderRadius: 20,
          border: '1.5px solid rgba(26,24,22,0.1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 8px',
          boxShadow: '0 10px 24px rgba(0,0,0,0.06)',
          zIndex: 30,
          boxSizing: 'border-box',
        }}
      >
        {/* Sliding Indicator Needle Arrow */}
        <div
          style={{
            position: 'absolute',
            right: -10,
            bottom: `${rulerNeedleBottom}%`,
            transform: 'translateY(50%)',
            display: 'flex',
            alignItems: 'center',
            zIndex: 35,
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderTop: '7px solid transparent',
              borderBottom: '7px solid transparent',
              borderRight: `10px solid ${COLORS.terracotta}`,
            }}
          />
        </div>

        <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 900, color: COLORS.terracotta }}>
          {lengthMeters}m
        </div>

        {/* Ruler Notches */}
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 12, width: '100%', alignItems: 'flex-end', paddingRight: 6 }}>
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 2,
                width: i % 4 === 0 ? 30 : 16,
                backgroundColor: COLORS.ink,
                opacity: i % 4 === 0 ? 0.75 : 0.35,
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: FONTS.mono, fontSize: 13, fontWeight: 800, color: COLORS.terracotta }}>
          DÀI <FaIcon icon="ruler" size={13} color={COLORS.terracotta} />
        </div>
      </div>

      {/* 2. Typewriter Paper Feed Assembly (Trục in nhả giấy máy chữ) */}
      <div
        style={{
          position: 'relative',
          width: 660,
          marginLeft: 90,
          height: '100%',
        }}
      >
        {/* Continuous Typewriter Paper Sheet emerging from bottom slot */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 20,
            right: 20,
            height: paperHeight,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            zIndex: 15,
          }}
        >
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px 24px 0 0',
              border: '2px solid rgba(26,24,22,0.12)',
              borderBottom: 'none',
              boxShadow: '0 -16px 40px rgba(0,0,0,0.08)',
              padding: '28px 32px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              transform: `rotate(${paperFlutter}deg)`,
              transformOrigin: 'bottom center',
            }}
          >
            {/* Typewriter Header */}
            <div style={{ borderBottom: '1.5px dashed rgba(26,24,22,0.12)', paddingBottom: 16 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.terracotta, fontWeight: 800, letterSpacing: 1 }}>
                SYSTEM ROLE:
              </div>
              <div style={{ fontFamily: FONTS.inter, fontSize: 26, fontWeight: 800, color: COLORS.inkPrimary, marginTop: 4 }}>
                {systemRole}
              </div>
            </div>

            {/* Typewriter ink lines */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ height: 10, width: '92%', backgroundColor: 'rgba(26,24,22,0.15)', borderRadius: 5 }} />
              <div style={{ height: 10, width: '78%', backgroundColor: 'rgba(26,24,22,0.12)', borderRadius: 5 }} />
              <div style={{ height: 10, width: '86%', backgroundColor: 'rgba(26,24,22,0.12)', borderRadius: 5 }} />
              <div style={{ height: 10, width: '64%', backgroundColor: 'rgba(26,24,22,0.1)', borderRadius: 5 }} />
            </div>

            {/* Continuous printed lines */}
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  height: 12,
                  backgroundColor: '#F3F4F6',
                  borderRadius: 4,
                  width: `${88 - (idx % 3) * 12}%`,
                  opacity: 0.7,
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. Typewriter Platen / Roller Bar (Trục máy đánh chữ xoay bánh răng) */}
        <div
          style={{
            position: 'absolute',
            bottom: 6,
            left: 0,
            right: 0,
            height: 48,
            backgroundColor: '#B59E7D',
            borderRadius: 24,
            border: '2px solid rgba(26,24,22,0.15)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            boxSizing: 'border-box',
            zIndex: 25,
          }}
        >
          {/* Left Turning Gear / Platen Knob */}
          <div style={{ transform: `rotate(${gearAngle}deg)` }}>
            <FaIcon icon="gear" size={24} color="#8C7355" />
          </div>

          {/* Central Carriage Feed Progress Bar */}
          <div
            style={{
              flex: 1,
              maxWidth: 320,
              height: 10,
              backgroundColor: '#8C7355',
              borderRadius: 5,
              overflow: 'hidden',
              position: 'relative',
              margin: '0 20px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: `${Math.min(100, (lengthMeters / maxMeters) * 100)}%`,
                backgroundColor: COLORS.terracotta,
                borderRadius: 5,
              }}
            />
          </div>

          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 11,
              fontWeight: 800,
              color: '#4A3B2C',
              letterSpacing: 1.5,
            }}
          >
            {statusText}
          </span>

          {/* Right Turning Gear / Platen Knob */}
          <div style={{ transform: `rotate(-${gearAngle}deg)` }}>
            <FaIcon icon="gear" size={24} color="#8C7355" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Backward-compatible alias
export const PromptScrollFeeder = TypewriterPaperPrinter;
