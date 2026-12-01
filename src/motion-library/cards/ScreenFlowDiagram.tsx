import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface ScreenFlowDiagramProps {
  headerLogo?: string;
  headerDomain?: string;
  footerDoc?: string;
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
  showRunningLed?: boolean;
  ledColor?: string;
  style?: React.CSSProperties;
}

/**
 * ScreenFlowDiagram: Tái hiện 100% diagram kiến trúc màn hình của Nick Saraev
 * Header: Logo Calendly + calendly.com
 * Footer: replica/recon.md
 * 5 màn hình mobile UI (Home -> Event types -> Booking page, Home -> Recaps, Contacts)
 * Nối với nhau bằng các mũi tên xanh uốn cong mượt mà.
 */
export const ScreenFlowDiagram: React.FC<ScreenFlowDiagramProps> = ({
  headerLogo = 'icon/calendly.png',
  headerDomain = 'calendly.com',
  footerDoc = 'replica/recon.md',
  width = 860,
  height = 600,
  delay = 0,
  scale = 1,
  showRunningLed = true,
  ledColor = '#FF6B00',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring cho container
  const containerSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });

  const cardOpacity = interpolate(containerSpring, [0, 1], [0, 1]);
  const cardScale = interpolate(containerSpring, [0, 1], [0.93, 1]) * scale;

  // Staggered springs cho 5 màn hình
  const sHome = spring({ frame: Math.max(0, frame - delay - 4), fps, config: { damping: 16, mass: 0.6, stiffness: 200 } });
  const sEvent = spring({ frame: Math.max(0, frame - delay - 14), fps, config: { damping: 16, mass: 0.6, stiffness: 200 } });
  const sBooking = spring({ frame: Math.max(0, frame - delay - 24), fps, config: { damping: 16, mass: 0.6, stiffness: 200 } });
  const sRecaps = spring({ frame: Math.max(0, frame - delay - 32), fps, config: { damping: 16, mass: 0.6, stiffness: 200 } });
  const sContacts = spring({ frame: Math.max(0, frame - delay - 40), fps, config: { damping: 16, mass: 0.6, stiffness: 200 } });

  // Arrow progress
  const a1 = interpolate(frame, [delay + 10, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const a2 = interpolate(frame, [delay + 20, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const a3 = interpolate(frame, [delay + 28, delay + 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Calculate LED border parameters
  const borderRadius = 24;
  const straightX = Math.max(0, width - 2 * borderRadius);
  const straightY = Math.max(0, height - 2 * borderRadius);
  const perimeter = 2 * straightX + 2 * straightY + 2 * Math.PI * borderRadius;
  const ledLength = 140;
  const gap = Math.max(10, perimeter / 2 - ledLength);
  const dashArray = `${ledLength} ${gap}`;
  const offset = -(frame * 4) % perimeter;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08), 0 0 35px rgba(0, 102, 255, 0.05)',
        border: '1px solid rgba(226, 232, 240, 0.8)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 32px 18px 32px',
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        transformOrigin: 'center center',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        ...style,
      }}
    >
      {/* 1. Running LED Border */}
      {showRunningLed && (
        <svg
          width={width}
          height={height}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            zIndex: 40,
            overflow: 'visible',
          }}
        >
          <defs>
            <filter id="screen-flow-led-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base border */}
          <rect
            x={1.5}
            y={1.5}
            width={width - 3}
            height={height - 3}
            rx={borderRadius}
            ry={borderRadius}
            fill="none"
            stroke="rgba(255, 107, 0, 0.18)"
            strokeWidth={2}
          />

          {/* Glowing pulse */}
          <rect
            x={1.5}
            y={1.5}
            width={width - 3}
            height={height - 3}
            rx={borderRadius}
            ry={borderRadius}
            fill="none"
            stroke={ledColor}
            strokeWidth={3}
            strokeDasharray={dashArray}
            strokeDashoffset={offset}
            strokeLinecap="round"
            filter="url(#screen-flow-led-glow)"
          />
        </svg>
      )}

      {/* 2. Top Header: Logo + Domain (Nick style) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img
            src={staticFile(headerLogo)}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
        <span
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '-0.5px',
          }}
        >
          {headerDomain}
        </span>
      </div>

      {/* 3. Diagram Stage: 5 Screens with Flow Arrows */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 460,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        {/* SVG Flow Arrows Overlay */}
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          <defs>
            <marker
              id="arrow-head-blue"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M 1 1 L 6 4 L 1 7 Z" fill="#0066FF" />
            </marker>
          </defs>

          {/* Arrow 1: Home -> Event types */}
          <path
            d="M 230 100 Q 255 92 280 100"
            fill="none"
            stroke="#0066FF"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#arrow-head-blue)"
            strokeDasharray={70}
            strokeDashoffset={(1 - a1) * 70}
            opacity={a1}
          />

          {/* Arrow 2: Event types -> Booking page */}
          <path
            d="M 480 100 Q 520 92 560 100"
            fill="none"
            stroke="#0066FF"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#arrow-head-blue)"
            strokeDasharray={70}
            strokeDashoffset={(1 - a2) * 70}
            opacity={a2}
          />

          {/* Arrow 3: Home -> Recaps (curving down-right) */}
          <path
            d="M 180 200 Q 200 225 240 235"
            fill="none"
            stroke="#0066FF"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#arrow-head-blue)"
            strokeDasharray={90}
            strokeDashoffset={(1 - a3) * 90}
            opacity={a3}
          />
        </svg>

        {/* TOP ROW: Home -> Event types -> Booking page */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0 20px',
            boxSizing: 'border-box',
          }}
        >
          {/* SCREEN 1: Home */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 170,
              opacity: sHome,
              transform: `scale(${interpolate(sHome, [0, 1], [0.85, 1])})`,
            }}
          >
            {/* Phone Mini Frame */}
            <div
              style={{
                width: 170,
                height: 160,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header Bar */}
              <div
                style={{
                  backgroundColor: '#EFF6FF',
                  padding: '7px 10px',
                  borderBottom: '1px solid #DBEAFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 800, color: '#1E3A8A' }}>26 June</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <FaIcon icon="bell" size={10} color="#3B82F6" />
                  <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#3B82F6' }} />
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#64748B' }}>Today's agenda</span>
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderLeft: '3px solid #8B5CF6',
                    borderRadius: 4,
                    padding: '4px 6px',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#0F172A' }}>Coaching session</span>
                  <span style={{ fontSize: 8, color: '#64748B' }}>10:00 - 10:45 AM</span>
                </div>
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderLeft: '3px solid #F59E0B',
                    borderRadius: 4,
                    padding: '4px 6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#0F172A' }}>Quick chat</span>
                  <div style={{ width: 14, height: 7, borderRadius: 4, backgroundColor: '#8B5CF6' }} />
                </div>
              </div>
            </div>
            <span style={{ marginTop: 8, fontSize: 17, fontWeight: 800, color: '#0F172A' }}>Home</span>
          </div>

          {/* SCREEN 2: Event types */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 170,
              opacity: sEvent,
              transform: `scale(${interpolate(sEvent, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: 170,
                height: 160,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header */}
              <div
                style={{
                  backgroundColor: '#EFF6FF',
                  padding: '7px 10px',
                  borderBottom: '1px solid #DBEAFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800, color: '#1E3A8A' }}>Scheduling</span>
                <FaIcon icon="search" size={10} color="#64748B" />
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: 4, padding: '6px 10px', borderBottom: '1px solid #F1F5F9' }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: '#0066FF', backgroundColor: '#EFF6FF', padding: '2px 5px', borderRadius: 4 }}>
                  Event types
                </span>
                <span style={{ fontSize: 8, color: '#94A3B8' }}>Single links</span>
              </div>

              {/* Event Cards */}
              <div style={{ padding: '6px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ borderLeft: '3px solid #8B5CF6', paddingLeft: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#0F172A', display: 'block' }}>Coaching</span>
                  <span style={{ fontSize: 8, color: '#64748B' }}>One-on-One • 30m</span>
                </div>
                <div style={{ borderLeft: '3px solid #EF4444', paddingLeft: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#0F172A', display: 'block' }}>Meal planning</span>
                  <span style={{ fontSize: 8, color: '#64748B' }}>Group • 45m</span>
                </div>
              </div>
            </div>
            <span style={{ marginTop: 8, fontSize: 17, fontWeight: 800, color: '#0F172A' }}>Event types</span>
          </div>

          {/* SCREEN 3: Booking page */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 170,
              opacity: sBooking,
              transform: `scale(${interpolate(sBooking, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: 170,
                height: 160,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '8px 10px',
                textAlign: 'center',
                boxSizing: 'border-box',
              }}
            >
              {/* Host Avatar */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: '#E0E7FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 4,
                }}
              >
                <FaIcon icon="user" size={12} color="#4338CA" />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#0F172A' }}>Meet and Greet</span>
              <span style={{ fontSize: 8, color: '#64748B', margin: '4px 0' }}>Select a Day • June 2026</span>

              {/* Calendar Mini Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: 3,
                  width: '100%',
                  marginTop: 4,
                }}
              >
                {['19', '20', '21', '22', '23'].map((d, i) => (
                  <div
                    key={d}
                    style={{
                      padding: '3px 0',
                      borderRadius: 3,
                      fontSize: 8,
                      fontWeight: 700,
                      backgroundColor: i === 2 ? '#0066FF' : '#F8FAFC',
                      color: i === 2 ? '#FFFFFF' : '#334155',
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <span style={{ marginTop: 8, fontSize: 17, fontWeight: 800, color: '#0F172A' }}>Booking page</span>
          </div>
        </div>

        {/* BOTTOM ROW: Recaps + Contacts */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 60,
            paddingLeft: 220, // Offset to align underneath Event types / between Home & Event
          }}
        >
          {/* SCREEN 4: Recaps */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 170,
              opacity: sRecaps,
              transform: `scale(${interpolate(sRecaps, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: 170,
                height: 150,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: '5px 8px',
                  borderBottom: '1px solid #F1F5F9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#0F172A',
                }}
              >
                <span>‹</span>
                <span>Chat with Lily</span>
              </div>

              {/* Video Player Box */}
              <div
                style={{
                  height: 60,
                  backgroundColor: '#D97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  color: '#FFFFFF',
                  fontSize: 18,
                }}
              >
                <span>▶</span>
              </div>

              {/* Summary */}
              <div style={{ padding: '6px 8px', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: '#0066FF' }}>Highlights • Transcript</span>
                <span style={{ fontSize: 7, color: '#64748B', lineHeight: '9px' }}>
                  Action items and smart recap generated for client...
                </span>
              </div>
            </div>
            <span style={{ marginTop: 8, fontSize: 17, fontWeight: 800, color: '#0F172A' }}>Recaps</span>
          </div>

          {/* SCREEN 5: Contacts */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 170,
              opacity: sContacts,
              transform: `scale(${interpolate(sContacts, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: 170,
                height: 150,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.05)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                padding: '8px 10px',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#0F172A' }}>‹ Layla Richards</span>
                <FaIcon icon="pencil" size={9} color="#94A3B8" />
              </div>

              <div style={{ display: 'flex', gap: 6, margin: '6px 0' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: '#FDE68A' }} />
                <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                  <span style={{ fontSize: 7, padding: '2px 4px', backgroundColor: '#F1F5F9', borderRadius: 3 }}>Chat</span>
                  <span style={{ fontSize: 7, padding: '2px 4px', backgroundColor: '#F1F5F9', borderRadius: 3 }}>Call</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: 4 }}>
                <span style={{ fontSize: 8, fontWeight: 700, color: '#64748B' }}>Activity</span>
                <span style={{ fontSize: 8, color: '#0F172A', display: 'block', marginTop: 2 }}>
                  First consultation • 30m
                </span>
              </div>
            </div>
            <span style={{ marginTop: 8, fontSize: 17, fontWeight: 800, color: '#0F172A' }}>Contacts</span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Right Footer: replica/recon.md */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <span
          style={{
            fontFamily: '"SF Mono", Menlo, Monaco, Consolas, monospace',
            fontSize: 16,
            fontWeight: 600,
            color: '#64748B',
            letterSpacing: '-0.3px',
          }}
        >
          {footerDoc}
        </span>
      </div>
    </div>
  );
};
