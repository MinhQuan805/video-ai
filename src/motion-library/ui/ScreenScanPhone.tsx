import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface ScreenScanPhoneProps {
  title?: string;
  planTitle?: string;
  planSubtitle?: string;
  planDesc?: string;
  features?: string[];
  buttonText?: string;
  scanStartFrame?: number;
  scanEndFrame?: number;
  width?: number;
  height?: number;
  scale?: number;
  children?: React.ReactNode;
  emptyWireframe?: React.ReactNode;
  style?: React.CSSProperties;
}

export const DEFAULT_SCAN_FEATURES = [
  'Unlimited event types',
  'Reminders',
  'Payments',
  'Calendar sync',
  'Team pages',
];

/**
 * ScreenScanPhone:
 * Mobile wireframe to rebuilt UI laser scanner component.
 * Features a modern smartphone chassis, Dynamic Island, status bar,
 * laser beam sweep with glow trail, and animated transition from wireframe skeleton
 * into pixel-perfect application UI.
 */
export const ScreenScanPhone: React.FC<ScreenScanPhoneProps> = ({
  title = 'Plans',
  planTitle = 'Pro',
  planSubtitle = 'One flat price',
  planDesc = 'for any team size',
  features = DEFAULT_SCAN_FEATURES,
  buttonText = 'Choose Pro',
  scanStartFrame = 15,
  scanEndFrame = 65,
  width = 250,
  height = 510,
  scale = 1,
  children,
  emptyWireframe,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  // Scan progress: 0 to 1
  const scanProgress = interpolate(frame, [scanStartFrame, scanEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const topPercent = scanProgress * 100;
  const isScanning = frame >= scanStartFrame && frame <= scanEndFrame + 10;

  // Status Bar + Dynamic Island
  const renderPhoneTopBar = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4px',
        marginBottom: 10,
        zIndex: 20,
      }}
    >
      <span style={{ fontSize: 10, fontWeight: 800, color: '#0F172A' }}>9:41</span>
      <div
        style={{
          width: 52,
          height: 14,
          borderRadius: 8,
          backgroundColor: '#0F172A',
        }}
      />
      <div
        style={{
          width: 16,
          height: 8,
          borderRadius: 2.5,
          border: '1.2px solid #0F172A',
          padding: 0.8,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div style={{ width: 10, height: 4.5, borderRadius: 1.2, backgroundColor: '#0F172A' }} />
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 40,
        border: '3.5px solid #0F172A',
        backgroundColor: '#FFFFFF',
        padding: '12px 14px 14px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        boxShadow: '0 20px 48px rgba(15, 23, 42, 0.12), 0 4px 12px rgba(15, 23, 42, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
        opacity: entrance,
        transform: `scale(${interpolate(entrance, [0, 1], [0.93, 1]) * scale})`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {/* 1. SKELETON WIREFRAME LAYER (Unscanned state) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '12px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          clipPath: `inset(${topPercent}% 0 0 0)`,
        }}
      >
        {renderPhoneTopBar()}

        {emptyWireframe ? (
          emptyWireframe
        ) : (
          <>
            {/* Top Bar Skeleton */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: '#E2E8F0' }} />
                <div style={{ width: 55, height: 12, borderRadius: 4, backgroundColor: '#E2E8F0' }} />
              </div>
              <div style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: '#E2E8F0' }} />
            </div>

            {/* Plans Heading Skeleton */}
            <div style={{ width: 75, height: 22, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 14 }} />

            {/* Card Skeleton */}
            <div
              style={{
                border: '2px solid #E2E8F0',
                borderRadius: 22,
                padding: '16px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                backgroundColor: '#F8FAFC',
              }}
            >
              <div style={{ width: 45, height: 18, borderRadius: 4, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 110, height: 14, borderRadius: 4, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 85, height: 10, borderRadius: 4, backgroundColor: '#F1F5F9', marginBottom: 8 }} />
              {[85, 70, 75, 80, 65].map((w, i) => (
                <div key={i} style={{ width: `${w}%`, height: 10, borderRadius: 4, backgroundColor: '#F1F5F9' }} />
              ))}
            </div>

            {/* Bottom Button Skeleton */}
            <div style={{ marginTop: 'auto', width: '100%', height: 42, borderRadius: 21, backgroundColor: '#E2E8F0' }} />
          </>
        )}
      </div>

      {/* 2. REBUILT ACTIVE UI LAYER (Revealed by Laser Scan) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '12px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          clipPath: `inset(0 0 ${Math.max(0, 100 - topPercent)}% 0)`,
        }}
      >
        {renderPhoneTopBar()}

        {children ? (
          children
        ) : (
          <>
            {/* Top Bar with Untitled and Avatar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    backgroundColor: '#E2E8F0',
                  }}
                />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A' }}>Untitled</span>
              </div>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: '#E2E8F0',
                }}
              />
            </div>

            {/* Big Section Heading: Plans */}
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '-0.5px',
                marginBottom: 12,
              }}
            >
              {title}
            </div>

            {/* Main Pricing / Features Card */}
            <div
              style={{
                border: '2px solid #0F172A',
                borderRadius: 22,
                padding: '16px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                backgroundColor: '#FFFFFF',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
              }}
            >
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#0F172A',
                  letterSpacing: '-0.4px',
                }}
              >
                {planTitle}
              </span>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.2px',
                }}
              >
                {planSubtitle}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#64748B',
                  marginBottom: 8,
                }}
              >
                {planDesc}
              </span>

              {/* Checklist items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {features.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#0F172A',
                    }}
                  >
                    <FaIcon icon="check" size={11} color="#0F172A" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Call to Action Button */}
            <div
              style={{
                marginTop: 'auto',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: 22,
                padding: '11px 0',
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '-0.2px',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)',
              }}
            >
              {buttonText}
            </div>
          </>
        )}
      </div>

      {/* 3. GLOWING LASER SCAN BEAM */}
      {isScanning && scanProgress > 0 && scanProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            top: `${topPercent}%`,
            left: 0,
            right: 0,
            transform: 'translateY(-50%)',
            zIndex: 40,
            pointerEvents: 'none',
          }}
        >
          {/* Intense Laser Line */}
          <div
            style={{
              width: '100%',
              height: 3,
              background:
                'linear-gradient(90deg, transparent, #38BDF8, #0066FF, #38BDF8, transparent)',
              boxShadow:
                '0 0 10px #38BDF8, 0 0 20px rgba(0, 102, 255, 0.9), 0 0 35px #38BDF8',
            }}
          />
          {/* Glow Trail above beam */}
          <div
            style={{
              position: 'absolute',
              bottom: 3,
              left: 0,
              right: 0,
              height: 30,
              background:
                'linear-gradient(0deg, rgba(56, 189, 248, 0.28), transparent)',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}
    </div>
  );
};
