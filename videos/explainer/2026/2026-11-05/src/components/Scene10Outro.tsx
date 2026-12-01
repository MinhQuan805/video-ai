import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export const Scene10Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main container card
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  // Staggered badges entrance
  const b1Spring = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 13, mass: 0.5, stiffness: 200 } });
  const b2Spring = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 13, mass: 0.5, stiffness: 200 } });
  const b3Spring = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 13, mass: 0.5, stiffness: 200 } });

  // Reusable Phone Frame Header (Dynamic Island)
  const renderPhoneTopBar = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4px',
        marginBottom: 6,
      }}
    >
      <span style={{ fontSize: 9, fontWeight: 700, color: '#0F172A' }}>9:41</span>
      <div style={{ width: 44, height: 12, borderRadius: 6, backgroundColor: '#0F172A' }} />
      <div
        style={{
          width: 14,
          height: 7,
          borderRadius: 2,
          border: '1px solid #0F172A',
          display: 'flex',
          alignItems: 'center',
          padding: 0.5,
        }}
      >
        <div style={{ width: 9, height: 4, borderRadius: 1, backgroundColor: '#0F172A' }} />
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: 'relative',
        width: 860,
        height: 640,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.09)',
        padding: '24px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: cardEntrance,
        transform: `scale(${interpolate(cardEntrance, [0, 1], [0.93, 1])})`,
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Running LED Border in Orange */}
      <RunningLedBorder width={860} height={640} borderRadius={28} id="s10-led" />

      {/* 1. Header Bar: App Icon S + Title + Subtitle + GET Blue Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingBottom: 6,
        }}
      >
        {/* Left: App Logo + Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {/* Orange Squircle Logo with white S */}
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              backgroundColor: '#FF6422',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(255, 100, 34, 0.35)',
            }}
          >
            <span
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: '#FFFFFF',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                marginTop: -4,
              }}
            >
              S
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '-0.8px',
                lineHeight: 1.1,
              }}
            >
              Slotted
            </span>
            <span style={{ fontSize: 18, color: '#64748B', fontWeight: 600 }}>
              Scheduling, minus the bloat
            </span>
            <span style={{ fontSize: 18, color: '#0066FF', fontWeight: 800 }}>
              by you
            </span>
          </div>
        </div>

        {/* Right: Blue GET Pill Button */}
        <div
          style={{
            backgroundColor: '#0066FF',
            color: '#FFFFFF',
            padding: '10px 32px',
            borderRadius: 22,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.5px',
            boxShadow: '0 6px 20px rgba(0, 102, 255, 0.4)',
          }}
        >
          GET
        </div>
      </div>

      {/* 2. Middle: 3 Phones with Slotted Brand & Orange Accents */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          width: '100%',
          padding: '4px 0',
        }}
      >
        {/* PHONE 1: Today Schedule with Slotted Orange Logo & Tinted Cards */}
        <div
          style={{
            width: 242,
            height: 380,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            border: '2.5px solid #0F172A',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
            padding: '8px 10px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {renderPhoneTopBar()}
          {/* Brand header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 4,
                backgroundColor: '#FF6422',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 900, color: '#FFFFFF' }}>S</span>
            </div>
            <span style={{ fontSize: 9, fontWeight: 800, color: '#0F172A' }}>Slotted</span>
          </div>
          <span style={{ fontSize: 16, fontWeight: 900, color: '#0F172A' }}>Today</span>
          <span style={{ fontSize: 8, color: '#64748B', fontWeight: 600, marginBottom: 6 }}>Tuesday, June 23</span>
          {/* Event items in pale orange theme */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {[
              { t: 'Intro call', sub: '30 min · 9:30' },
              { t: 'Design review', sub: '45 min · 11:00' },
              { t: 'Coffee chat', sub: '15 min · 14:00' },
              { t: 'Team sync', sub: '30 min · 16:30' },
            ].map((ev) => (
              <div
                key={ev.t}
                style={{
                  padding: '4px 8px',
                  backgroundColor: '#FFF7ED',
                  borderRadius: 6,
                  borderLeft: '2.5px solid #FF6422',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 800, color: '#0F172A' }}>{ev.t}</span>
                <span style={{ fontSize: 7, color: '#64748B' }}>{ev.sub}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 'auto',
              width: '100%',
              padding: '6px 0',
              borderRadius: 14,
              backgroundColor: '#FF6422',
              color: '#FFFFFF',
              textAlign: 'center',
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            New event
          </div>
        </div>

        {/* PHONE 2: Book a time (Calendar Picker with Orange Active Date) */}
        <div
          style={{
            width: 242,
            height: 380,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            border: '2.5px solid #0F172A',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
            padding: '8px 10px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {renderPhoneTopBar()}
          {/* Brand header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 4,
                backgroundColor: '#FF6422',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 900, color: '#FFFFFF' }}>S</span>
            </div>
            <span style={{ fontSize: 9, fontWeight: 800, color: '#0F172A' }}>Slotted</span>
          </div>
          <span style={{ fontSize: 15, fontWeight: 900, color: '#0F172A' }}>Book a time</span>
          <span style={{ fontSize: 8, color: '#64748B', marginBottom: 4 }}>Intro call · 30 min</span>
          {/* Calendar grid preview */}
          <div style={{ padding: '4px', backgroundColor: '#FAFAFA', borderRadius: 8, marginBottom: 4 }}>
            <div style={{ fontSize: 8, fontWeight: 800, color: '#0F172A', textAlign: 'center', marginBottom: 2 }}>
              June 2026
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 2,
                fontSize: 6,
                textAlign: 'center',
                color: '#64748B',
              }}
            >
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <span key={i} style={{ fontWeight: 700 }}>{d}</span>
              ))}
              {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => {
                const isSelected = d === 23;
                return (
                  <span
                    key={d}
                    style={{
                      padding: '1px 0',
                      borderRadius: 3,
                      backgroundColor: isSelected ? '#FF6422' : 'transparent',
                      color: isSelected ? '#FFFFFF' : '#0F172A',
                      fontWeight: isSelected ? 800 : 500,
                    }}
                  >
                    {d}
                  </span>
                );
              })}
            </div>
          </div>
          {/* Time chips */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
            <div style={{ flex: 1, padding: '3px 0', textAlign: 'center', fontSize: 7, borderRadius: 4, border: '1px solid #E2E8F0', color: '#0F172A' }}>9:30</div>
            <div style={{ flex: 1, padding: '3px 0', textAlign: 'center', fontSize: 7, borderRadius: 4, backgroundColor: '#FF6422', color: '#FFFFFF', fontWeight: 800 }}>10:00</div>
            <div style={{ flex: 1, padding: '3px 0', textAlign: 'center', fontSize: 7, borderRadius: 4, border: '1px solid #E2E8F0', color: '#0F172A' }}>10:30</div>
          </div>
          <div
            style={{
              marginTop: 'auto',
              width: '100%',
              padding: '6px 0',
              borderRadius: 14,
              backgroundColor: '#FF6422',
              color: '#FFFFFF',
              textAlign: 'center',
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            Confirm
          </div>
        </div>

        {/* PHONE 3: Plans Pro Card with Slotted Branding */}
        <div
          style={{
            width: 242,
            height: 380,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            border: '2.5px solid #0F172A',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
            padding: '8px 10px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {renderPhoneTopBar()}
          {/* Brand header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 4,
                backgroundColor: '#FF6422',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 900, color: '#FFFFFF' }}>S</span>
            </div>
            <span style={{ fontSize: 9, fontWeight: 800, color: '#0F172A' }}>Slotted</span>
          </div>
          <span style={{ fontSize: 16, fontWeight: 900, color: '#0F172A', marginBottom: 4 }}>Plans</span>
          {/* Pro Card */}
          <div
            style={{
              padding: '6px 8px',
              borderRadius: 10,
              border: '1.5px solid #FFEDD5',
              backgroundColor: '#FFF7ED',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#0F172A' }}>Pro</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#EA580C' }}>One flat price</span>
            </div>
            <span style={{ fontSize: 7, color: '#9A3412', marginBottom: 2 }}>For any team size</span>
            {[
              'Unlimited event types',
              'Reminders',
              'Payments',
              'Calendar sync',
              'Team pages',
            ].map((f) => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 7, color: '#FF6422', fontWeight: 900 }}>✓</span>
                <span style={{ fontSize: 7, color: '#0F172A', fontWeight: 600 }}>{f}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 'auto',
              width: '100%',
              padding: '6px 0',
              borderRadius: 14,
              backgroundColor: '#FF6422',
              color: '#FFFFFF',
              textAlign: 'center',
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            Choose Pro
          </div>
        </div>
      </div>

      {/* 3. Bottom Badges: landing page | store listing | live on your domain */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          width: '100%',
        }}
      >
        {[
          { label: 'landing page', springVal: b1Spring },
          { label: 'store listing', springVal: b2Spring },
          { label: 'live on your domain', springVal: b3Spring },
        ].map((b) => (
          <div
            key={b.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: '#0066FF',
              color: '#FFFFFF',
              padding: '8px 18px',
              borderRadius: 20,
              fontSize: 16,
              fontWeight: 800,
              boxShadow: '0 4px 16px rgba(0, 102, 255, 0.35)',
              opacity: b.springVal,
              transform: `scale(${b.springVal})`,
            }}
          >
            <span style={{ fontSize: 16 }}>✓</span>
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
