import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export const Scene2ReplicaRepo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  // Animated highlighter sweeps directly on the screenshot (Matching Nick Frame 6-7)
  const h1 = interpolate(frame, [14, 32], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const h2 = interpolate(frame, [34, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const h3 = interpolate(frame, [52, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const h4 = interpolate(frame, [62, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'relative',
        width: 860,
        height: 660,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        opacity: cardEntrance,
        transform: `scale(${interpolate(cardEntrance, [0, 1], [0.93, 1])})`,
      }}
    >
      <RunningLedBorder width={860} height={660} borderRadius={24} />
      {/* 1. Safari Browser Navigation Bar (Matching Nick Frame 6-7) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        {/* Left: Traffic Lights & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>
          <div style={{ display: 'flex', gap: 10, color: '#94A3B8' }}>
            <span style={{ fontSize: 14 }}>◧</span>
            <span style={{ fontSize: 14 }}>‹</span>
            <span style={{ fontSize: 14, color: '#CBD5E1' }}>›</span>
          </div>
        </div>

        {/* Center: URL Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 16,
            fontWeight: 600,
            color: '#334155',
            backgroundColor: '#FFFFFF',
            padding: '5px 24px',
            borderRadius: 10,
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          }}
        >
          <span style={{ fontSize: 14, color: '#64748B' }}>🔒</span>
          <span>github.com/Jakeschincariol/replica-skill</span>
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', gap: 12, color: '#64748B' }}>
          <span style={{ fontSize: 14 }}>⤤</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>+</span>
          <span style={{ fontSize: 14 }}>⧉</span>
        </div>
      </div>

      {/* 2. Content: The Real Screenshot with Highlighters drawn directly on top */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 760,
          }}
        >
          {/* Real README Screenshot Image provided by user */}
          <Img
            src={staticFile('tech-explainer/2026-11-5/github_replica_readme.png')}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />

          {/* Highlight 1: "One reverse-engineers the app you want to clone." */}
          <div
            style={{
              position: 'absolute',
              left: '6.6%',
              top: '28.3%',
              width: '81.8%',
              height: '3.6%',
              backgroundColor: '#38BDF8',
              opacity: 0.45,
              mixBlendMode: 'multiply',
              borderRadius: 4,
              transform: `scaleX(${h1})`,
              transformOrigin: 'left center',
              pointerEvents: 'none',
            }}
          />

          {/* Highlight 2: "One rebuilds it. One tests it for bugs." */}
          <div
            style={{
              position: 'absolute',
              left: '6.6%',
              top: '32.6%',
              width: '60.9%',
              height: '3.6%',
              backgroundColor: '#38BDF8',
              opacity: 0.45,
              mixBlendMode: 'multiply',
              borderRadius: 4,
              transform: `scaleX(${h2})`,
              transformOrigin: 'left center',
              pointerEvents: 'none',
            }}
          />

          {/* Highlight 3: "it reads what the app's users hate and" (starts exactly at 'it reads') */}
          <div
            style={{
              position: 'absolute',
              left: '30.7%',
              top: '37.4%',
              width: '60.5%',
              height: '3.6%',
              backgroundColor: '#38BDF8',
              opacity: 0.45,
              mixBlendMode: 'multiply',
              borderRadius: 4,
              transform: `scaleX(${h3})`,
              transformOrigin: 'left center',
              pointerEvents: 'none',
            }}
          />

          {/* Highlight 4: "hate and fixes it in yours, so you have an app you can sell." */}
          <div
            style={{
              position: 'absolute',
              left: '6.6%',
              top: '41.8%',
              width: '78.4%',
              height: '3.6%',
              backgroundColor: '#38BDF8',
              opacity: 0.45,
              mixBlendMode: 'multiply',
              borderRadius: 4,
              transform: `scaleX(${h4})`,
              transformOrigin: 'left center',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
};
