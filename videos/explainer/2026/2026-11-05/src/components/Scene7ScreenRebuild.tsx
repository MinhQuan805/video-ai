import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export const Scene7ScreenRebuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main container card
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });

  // Screen progression header: screen 1 -> screen 4 -> screen 5 of 18
  const screenNum = frame < 45 ? 1 : frame < 80 ? 4 : 5;
  const progressPercent = interpolate(frame, [0, 120], [15, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Slide offset as screens progress
  const slideX = interpolate(frame, [45, 90], [0, -80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ----------------------------------------------------
  // SCAN PROGRESS TIMINGS FOR THE 3 PHONES
  // ----------------------------------------------------
  // Phone 1 (Today): Scan sweeps down from frame 10 to 42
  const p1Scan = interpolate(frame, [10, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phone 2 (Event types): Scan sweeps down from frame 45 to 78
  const p2Scan = interpolate(frame, [45, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phone 3 (Plans): Scan sweeps down from frame 78 to 112
  const p3Scan = interpolate(frame, [78, 112], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Reusable Scan Beam Laser
  const renderScanBeam = (progress: number) => {
    if (progress <= 0 || progress >= 1) return null;
    const topPercent = progress * 100;

    return (
      <div
        style={{
          position: 'absolute',
          top: `${topPercent}%`,
          left: 0,
          right: 0,
          transform: 'translateY(-50%)',
          zIndex: 35,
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
    );
  };

  // Reusable Phone Frame Header (Dynamic Island + Status Bar)
  const renderPhoneTopBar = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4px',
        marginBottom: 8,
      }}
    >
      <span style={{ fontSize: 11, fontWeight: 700, color: '#0F172A' }}>9:41</span>
      <div
        style={{
          width: 58,
          height: 16,
          borderRadius: 8,
          backgroundColor: '#0F172A',
        }}
      />
      <div
        style={{
          width: 18,
          height: 9,
          borderRadius: 2.5,
          border: '1.5px solid #0F172A',
          display: 'flex',
          alignItems: 'center',
          padding: 1,
        }}
      >
        <div
          style={{
            width: 11,
            height: 5,
            borderRadius: 1,
            backgroundColor: '#0F172A',
          }}
        />
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: 'relative',
        width: 860,
        height: 600,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        opacity: cardEntrance,
        transform: `scale(${interpolate(cardEntrance, [0, 1], [0.93, 1])})`,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Running LED Border in Orange */}
      <RunningLedBorder width={860} height={600} borderRadius={24} id="s7-led" />

      {/* 1. Header Bar: replica-build | screen X of 18 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 7 }}>
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>
          <span
            style={{
              fontFamily:
                '"SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace',
              fontSize: 16,
              fontWeight: 800,
              color: '#0F172A',
              marginLeft: 8,
            }}
          >
            replica-build
          </span>
        </div>

        <div style={{ fontSize: 15, fontWeight: 700, color: '#64748B' }}>
          screen{' '}
          <span style={{ color: '#0066FF', fontSize: 19, fontWeight: 900 }}>
            {screenNum}
          </span>{' '}
          of 18
        </div>
      </div>

      {/* 2. Blue Progress Line under Header */}
      <div style={{ height: 3, width: '100%', backgroundColor: '#E2E8F0', zIndex: 10 }}>
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            backgroundColor: '#0066FF',
            transition: 'width 0.2s ease',
          }}
        />
      </div>

      {/* 3. Mobile Screens Stage with Horizontal Slide */}
      <div
        style={{
          flex: 1,
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          backgroundColor: '#F8FAFC',
          transform: `translateX(${slideX}px)`,
          position: 'relative',
        }}
      >
        {/* ==================================================== */}
        {/* PHONE 1: TODAY SCHEDULE                             */}
        {/* ==================================================== */}
        <div
          style={{
            position: 'relative',
            width: 242,
            height: 490,
            backgroundColor: '#FFFFFF',
            borderRadius: 36,
            border: '3px solid #0F172A',
            boxShadow: '0 16px 36px rgba(15, 23, 42, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Skeleton Layer (revealed ahead of scan line) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(${p1Scan * 100}% 0 0 0)`,
            }}
          >
            {renderPhoneTopBar()}
            <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 10 }} />
            <div style={{ width: 90, height: 18, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 6 }} />
            <div style={{ width: 130, height: 10, borderRadius: 4, backgroundColor: '#F1F5F9', marginBottom: 16 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ width: '100%', height: 44, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '100%', height: 44, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '100%', height: 44, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '100%', height: 44, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
            </div>
            <div style={{ marginTop: 'auto', width: '100%', height: 38, borderRadius: 19, backgroundColor: '#E2E8F0' }} />
          </div>

          {/* Rebuilt Active UI Layer (revealed behind scan line) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(0 0 ${(1 - p1Scan) * 100}% 0)`,
            }}
          >
            {renderPhoneTopBar()}
            {/* Header info */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: '#E2E8F0' }} />
            </div>
            <span style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.4px' }}>
              Today
            </span>
            <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600, margin: '2px 0 12px' }}>
              Tuesday, June 23
            </span>

            {/* 4 Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { title: 'Intro call', sub: '30 min · 9:30', bar: '#0066FF' },
                { title: 'Design review', sub: '45 min · 11:00', bar: '#10B981' },
                { title: 'Coffee chat', sub: '15 min · 14:00', bar: '#F59E0B' },
                { title: 'Team sync', sub: '30 min · 16:30', bar: '#8B5CF6' },
              ].map((ev) => (
                <div
                  key={ev.title}
                  style={{
                    padding: '6px 10px',
                    backgroundColor: '#F8FAFC',
                    borderRadius: 8,
                    borderLeft: `3px solid ${ev.bar}`,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#0F172A' }}>{ev.title}</span>
                  <span style={{ fontSize: 10, color: '#64748B' }}>{ev.sub}</span>
                </div>
              ))}
            </div>

            {/* Bottom Button */}
            <div
              style={{
                marginTop: 'auto',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: 20,
                padding: '10px 0',
                textAlign: 'center',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              New event
            </div>
          </div>

          {/* Laser Scan Beam */}
          {renderScanBeam(p1Scan)}
        </div>

        {/* ==================================================== */}
        {/* PHONE 2: EVENT TYPES                                */}
        {/* ==================================================== */}
        <div
          style={{
            position: 'relative',
            width: 242,
            height: 490,
            backgroundColor: '#FFFFFF',
            borderRadius: 36,
            border: '3px solid #0F172A',
            boxShadow: '0 16px 36px rgba(15, 23, 42, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Skeleton Layer */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(${p2Scan * 100}% 0 0 0)`,
            }}
          >
            {renderPhoneTopBar()}
            <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 10 }} />
            <div style={{ width: 110, height: 18, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 16 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ width: '100%', height: 56, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '100%', height: 56, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '100%', height: 56, borderRadius: 10, backgroundColor: '#F1F5F9' }} />
            </div>
            <div style={{ marginTop: 'auto', width: '100%', height: 38, borderRadius: 19, backgroundColor: '#E2E8F0' }} />
          </div>

          {/* Rebuilt Active UI Layer */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(0 0 ${(1 - p2Scan) * 100}% 0)`,
            }}
          >
            {renderPhoneTopBar()}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: '#E2E8F0' }} />
            </div>
            <span style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.4px', marginBottom: 12 }}>
              Event types
            </span>

            {/* 3 Event Types Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { title: 'Intro call', sub: 'One-on-one · 30 min' },
                { title: 'Consultation', sub: 'One-on-one · 60 min' },
                { title: 'Workshop', sub: 'Group · 90 min' },
              ].map((et) => (
                <div
                  key={et.title}
                  style={{
                    padding: '8px 10px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: 10,
                    border: '1.5px solid #E2E8F0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{et.title}</span>
                    <span style={{ fontSize: 10, color: '#64748B' }}>{et.sub}</span>
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: '#0066FF',
                      border: '1px solid #BFDBFE',
                      borderRadius: 6,
                      padding: '3px 7px',
                      backgroundColor: '#EFF6FF',
                    }}
                  >
                    Copy link
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Button */}
            <div
              style={{
                marginTop: 'auto',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: 20,
                padding: '10px 0',
                textAlign: 'center',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              New event type
            </div>
          </div>

          {/* Laser Scan Beam */}
          {renderScanBeam(p2Scan)}
        </div>

        {/* ==================================================== */}
        {/* PHONE 3: PLANS (100% MATCHING USER IMAGE 2)          */}
        {/* ==================================================== */}
        <div
          style={{
            position: 'relative',
            width: 242,
            height: 490,
            backgroundColor: '#FFFFFF',
            borderRadius: 36,
            border: '3px solid #0F172A',
            boxShadow: '0 16px 36px rgba(15, 23, 42, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Skeleton Layer (Image 3 style) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(${p3Scan * 100}% 0 0 0)`,
            }}
          >
            {renderPhoneTopBar()}
            <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 10 }} />
            <div style={{ width: 80, height: 22, borderRadius: 6, backgroundColor: '#E2E8F0', marginBottom: 14 }} />
            {/* Big Card Block Skeleton */}
            <div
              style={{
                width: '100%',
                height: 230,
                borderRadius: 18,
                backgroundColor: '#F8FAFC',
                border: '2px solid #E2E8F0',
                padding: '12px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ width: 50, height: 16, borderRadius: 4, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 120, height: 12, borderRadius: 4, backgroundColor: '#E2E8F0' }} />
              <div style={{ width: 90, height: 10, borderRadius: 4, backgroundColor: '#F1F5F9', marginBottom: 8 }} />
              <div style={{ width: '85%', height: 10, borderRadius: 4, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '70%', height: 10, borderRadius: 4, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '75%', height: 10, borderRadius: 4, backgroundColor: '#F1F5F9' }} />
              <div style={{ width: '80%', height: 10, borderRadius: 4, backgroundColor: '#F1F5F9' }} />
            </div>
            {/* Button Skeleton */}
            <div style={{ marginTop: 'auto', width: '100%', height: 42, borderRadius: 21, backgroundColor: '#E2E8F0' }} />
          </div>

          {/* Rebuilt Active UI Layer (100% Matching Image 2) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
              clipPath: `inset(0 0 ${(1 - p3Scan) * 100}% 0)`,
            }}
          >
            {renderPhoneTopBar()}

            {/* Header info */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#E2E8F0' }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', marginLeft: 6 }}>Untitled</span>
              <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: '#E2E8F0', marginLeft: 'auto' }} />
            </div>

            {/* Title: Plans */}
            <span style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.5px', marginBottom: 10 }}>
              Plans
            </span>

            {/* Pro Card (Crisp border and typography matching Image 2) */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                border: '2px solid #0F172A',
                padding: '14px 14px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.5px' }}>
                Pro
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', margin: '2px 0 1px' }}>
                One flat price
              </span>
              <span style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 12 }}>
                for any team size
              </span>

              {/* 5 Features with checkmarks */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                  'Unlimited event types',
                  'Reminders',
                  'Payments',
                  'Calendar sync',
                  'Team pages',
                ].map((feat) => (
                  <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: '#0F172A' }}>✓</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.2px' }}>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Choose Pro Button (Solid Black Pill matching Image 2) */}
            <div
              style={{
                marginTop: 'auto',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                borderRadius: 22,
                padding: '12px 0',
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '-0.2px',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.2)',
              }}
            >
              Choose Pro
            </div>
          </div>

          {/* Laser Scan Beam */}
          {renderScanBeam(p3Scan)}
        </div>
      </div>
    </div>
  );
};
