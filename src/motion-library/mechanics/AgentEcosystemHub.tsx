import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface HubAppItem {
  name: string;
  icon?: string;
  color?: string;
  customIcon?: React.ReactNode;
}

export interface AgentEcosystemHubProps {
  delay?: number;
  width?: number;
  height?: number;
  scale?: number;
  apps?: HubAppItem[];
  label?: string;
  style?: React.CSSProperties;
}

/**
 * AgentEcosystemHub: Central AI Agent head connected via curved kinetic cable conduits
 * with pulsating data flow to surrounding application ecosystem cards.
 */
export const AgentEcosystemHub: React.FC<AgentEcosystemHubProps> = ({
  delay = 0,
  width = 620,
  height = 460,
  scale = 1,
  label = 'Agent',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const robotSpring = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: { damping: 11, mass: 0.7, stiffness: 180 },
  });

  // Cable progress and data pulse
  const cableProgress = interpolate(frame, [delay + 16, delay + 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // App entrance springs
  const appSpring1 = spring({ frame: Math.max(0, frame - delay - 6), fps, config: SPRING_PRESETS.pop });
  const appSpring2 = spring({ frame: Math.max(0, frame - delay - 10), fps, config: SPRING_PRESETS.pop });
  const appSpring3 = spring({ frame: Math.max(0, frame - delay - 14), fps, config: SPRING_PRESETS.pop });
  const appSpring4 = spring({ frame: Math.max(0, frame - delay - 18), fps, config: SPRING_PRESETS.pop });

  // Eye blink animation
  const isBlinking = (frame - delay) % 90 >= 60 && (frame - delay) % 90 <= 65;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateY(${interpolate(entrance, [0, 1], [40, 0])}px) scale(${interpolate(entrance, [0, 1], [0.92, 1]) * scale})`,
        opacity: entrance,
        ...style,
      }}
    >
      {/* Curved SVG Conduits */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 5,
        }}
        viewBox="0 0 620 460"
      >
        {/* Top-Left Curve */}
        <path
          d="M 230 190 C 160 190, 140 130, 80 110"
          fill="none"
          stroke={COLORS.terracotta}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={(1 - cableProgress) * 240}
        />
        {/* Top-Right Curve */}
        <path
          d="M 390 190 C 460 190, 480 130, 540 110"
          fill="none"
          stroke={COLORS.terracotta}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={(1 - cableProgress) * 240}
        />
        {/* Bottom-Left Curve */}
        <path
          d="M 230 260 C 160 260, 140 320, 80 340"
          fill="none"
          stroke={COLORS.terracotta}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={(1 - cableProgress) * 240}
        />
        {/* Bottom-Right Curve */}
        <path
          d="M 390 260 C 460 260, 480 320, 540 340"
          fill="none"
          stroke={COLORS.terracotta}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={(1 - cableProgress) * 240}
        />

        {/* Pulsating data dots traveling along the cables */}
        {cableProgress > 0.4 && (
          <>
            {[0, 1].map((dot) => {
              const pulse = ((frame * 0.05 + dot * 0.5) % 1);
              return (
                <circle
                  key={dot}
                  cx={230 - pulse * 140}
                  cy={190 - Math.sin(pulse * Math.PI) * 50}
                  r={5}
                  fill={COLORS.terracotta}
                />
              );
            })}
          </>
        )}
      </svg>

      {/* 4 App Cards at the 4 Corners */}
      {/* 1. Top-Left: Gmail */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 20,
          width: 90,
          height: 90,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
          border: '1.5px solid rgba(29, 28, 26, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${appSpring1})`,
          opacity: appSpring1,
          zIndex: 10,
        }}
      >
        <FaIcon icon="envelope" size={40} color="#EA4335" />
      </div>

      {/* 2. Top-Right: Google Calendar */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          right: 20,
          width: 90,
          height: 90,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
          border: '1.5px solid rgba(29, 28, 26, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${appSpring2})`,
          opacity: appSpring2,
          zIndex: 10,
        }}
      >
        <div style={{ fontFamily: FONTS.inter, fontSize: 32, fontWeight: 900, color: '#4285F4', lineHeight: 1 }}>
          31
        </div>
      </div>

      {/* 3. Bottom-Left: Google Drive */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: 20,
          width: 90,
          height: 90,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
          border: '1.5px solid rgba(29, 28, 26, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${appSpring3})`,
          opacity: appSpring3,
          zIndex: 10,
        }}
      >
        <FaIcon icon="hard-drive" size={40} color="#34A853" />
      </div>

      {/* 4. Bottom-Right: Google Sheets */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          right: 20,
          width: 90,
          height: 90,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
          border: '1.5px solid rgba(29, 28, 26, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${appSpring4})`,
          opacity: appSpring4,
          zIndex: 10,
        }}
      >
        <FaIcon icon="table" size={38} color="#0F9D58" />
      </div>

      {/* Central Robot Agent Head */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${robotSpring})`,
          opacity: robotSpring,
          zIndex: 20,
        }}
      >
        {/* Antenna */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: COLORS.terracotta }} />
          <div style={{ width: 4, height: 16, backgroundColor: COLORS.terracotta }} />
        </div>

        {/* Robot Head Body */}
        <div
          style={{
            width: 170,
            height: 170,
            backgroundColor: '#1E1D1B',
            borderRadius: 44,
            boxShadow: '0 24px 56px rgba(0,0,0,0.22)',
            border: '3px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          {/* Left Eye */}
          <div
            style={{
              width: 30,
              height: isBlinking ? 4 : 18,
              borderRadius: 999,
              backgroundColor: COLORS.terracotta,
              boxShadow: `0 0 14px ${COLORS.terracotta}`,
              transition: 'height 0.05s',
            }}
          />
          {/* Right Eye */}
          <div
            style={{
              width: 30,
              height: isBlinking ? 4 : 18,
              borderRadius: 999,
              backgroundColor: COLORS.terracotta,
              boxShadow: `0 0 14px ${COLORS.terracotta}`,
              transition: 'height 0.05s',
            }}
          />
        </div>

        {/* Agent Label */}
        <div
          style={{
            marginTop: 14,
            fontFamily: FONTS.inter,
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.terracotta,
            letterSpacing: 0.5,
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};
