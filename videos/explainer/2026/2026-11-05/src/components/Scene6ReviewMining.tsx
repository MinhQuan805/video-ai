import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export const Scene6ReviewMining: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Window 1 (App Store) entrance
  const appStoreEntrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  // Window 2 (Reddit) entrance
  const redditEntrance = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  // Highlight animations
  const hStoreTitle = interpolate(frame, [30, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hStoreL1 = interpolate(frame, [44, 62], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hStoreL2 = interpolate(frame, [54, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Solution pill 1 (App Store) spring pop
  const pill1Spring = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 220 },
  });

  // Reddit highlight & pill
  const hReddit = interpolate(frame, [78, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pill2Spring = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 220 },
  });

  return (
    <div
      style={{
        width: 860,
        height: 660,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 16,
      }}
    >
      {/* 1. TOP SAFARI WINDOW: App Store Reviews (Matching Nick Frame 20-22) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 340,
          backgroundColor: '#FFFFFF',
          borderRadius: 22,
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: appStoreEntrance,
          transform: `scale(${interpolate(appStoreEntrance, [0, 1], [0.93, 1])})`,
        }}
      >
        {/* Running LED Border in Orange */}
        <RunningLedBorder width={860} height={340} borderRadius={22} />

        {/* Safari Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 18px',
            backgroundColor: '#F8FAFC',
            borderBottom: '1px solid #E2E8F0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, color: '#94A3B8', fontSize: 13 }}>
              <span>◧</span>
              <span>‹</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 14,
              fontWeight: 600,
              color: '#334155',
              backgroundColor: '#FFFFFF',
              padding: '3px 20px',
              borderRadius: 8,
              border: '1px solid #E2E8F0',
            }}
          >
            <span style={{ fontSize: 12, color: '#64748B' }}>🔒</span>
            <span>apps.apple.com/us/app/calendly-mobile/reviews</span>
          </div>

          <div style={{ display: 'flex', gap: 10, color: '#64748B', fontSize: 13 }}>
            <span>⤤</span>
            <span>+</span>
          </div>
        </div>

        {/* Content: App Store Review Screenshot with Overlaid Highlight */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: '8px 16px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 580,
              marginTop: -170, // Focus cleanly on "Terrible Mobile App" review
            }}
          >
            <Img
              src={staticFile('tech-explainer/2026-11-5/calendly_reviews_store_2.png')}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />

            {/* Red Highlight: "Terrible Mobile App" */}
            <div
              style={{
                position: 'absolute',
                left: '8.6%',
                top: '57.8%',
                width: '30.6%',
                height: '3.7%',
                backgroundColor: '#F87171',
                opacity: 0.45,
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${hStoreTitle})`,
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />

            {/* Red Highlight Line 1: "I cannot explain how frustrating it is..." */}
            <div
              style={{
                position: 'absolute',
                left: '8.6%',
                top: '69.7%',
                width: '82.1%',
                height: '3.4%',
                backgroundColor: '#F87171',
                opacity: 0.45,
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${hStoreL1})`,
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />

            {/* Red Highlight Line 2: "on your phone. I run an insurance agency..." */}
            <div
              style={{
                position: 'absolute',
                left: '8.6%',
                top: '73.9%',
                width: '79.6%',
                height: '3.4%',
                backgroundColor: '#F87171',
                opacity: 0.45,
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${hStoreL2})`,
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />

            {/* Nick-style Blue Solution Badge: "✓ fix: one-tap cancel" */}
            <div
              style={{
                position: 'absolute',
                left: '46%',
                top: '56%',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#0066FF',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 20,
                fontSize: 16,
                fontWeight: 800,
                boxShadow: '0 4px 16px rgba(0, 102, 255, 0.4)',
                transform: `scale(${pill1Spring})`,
                opacity: pill1Spring,
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <span style={{ fontSize: 16 }}>✓</span>
              <span>fix: one-tap cancel</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. BOTTOM SAFARI WINDOW: Reddit Micro-SaaS Complaint (Replacing G2) */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 290,
          backgroundColor: '#FFFFFF',
          borderRadius: 22,
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: redditEntrance,
          transform: `scale(${interpolate(redditEntrance, [0, 1], [0.93, 1])})`,
        }}
      >
        {/* Running LED Border in Orange */}
        <RunningLedBorder width={860} height={290} borderRadius={22} />

        {/* Safari Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 18px',
            backgroundColor: '#F8FAFC',
            borderBottom: '1px solid #E2E8F0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 7 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, color: '#94A3B8', fontSize: 13 }}>
              <span>◧</span>
              <span>‹</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 14,
              fontWeight: 600,
              color: '#334155',
              backgroundColor: '#FFFFFF',
              padding: '3px 20px',
              borderRadius: 8,
              border: '1px solid #E2E8F0',
            }}
          >
            <span style={{ fontSize: 12, color: '#64748B' }}>🔒</span>
            <span>reddit.com/r/micro_saas</span>
          </div>

          <div style={{ display: 'flex', gap: 10, color: '#64748B', fontSize: 13 }}>
            <span>⤤</span>
            <span>+</span>
          </div>
        </div>

        {/* Content: Reddit Post Screenshot with Highlight & Pill */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 24px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 720,
            }}
          >
            <Img
              src={staticFile('tech-explainer/2026-11-5/reddit_calendly_complaint.png')}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />

            {/* Blue Highlight: "No way im gonna pay calendly $100/year" */}
            <div
              style={{
                position: 'absolute',
                left: '3.6%',
                top: '47.8%',
                width: '71.0%',
                height: '19.0%',
                backgroundColor: '#38BDF8',
                opacity: 0.45,
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${hReddit})`,
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />

            {/* Nick-style Blue Solution Badge: "✓ fix: free personal plan" */}
            <div
              style={{
                position: 'absolute',
                right: '18px',
                top: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: '#0066FF',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 20,
                fontSize: 16,
                fontWeight: 800,
                boxShadow: '0 4px 16px rgba(0, 102, 255, 0.4)',
                transform: `scale(${pill2Spring})`,
                opacity: pill2Spring,
                pointerEvents: 'none',
                zIndex: 10,
              }}
            >
              <span style={{ fontSize: 16 }}>✓</span>
              <span>fix: free personal plan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
