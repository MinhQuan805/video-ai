import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export interface CommandPillItem {
  prefix: string;
  name: string;
}

export interface CommandMatrixCardProps {
  repoPath?: string;
  numberText?: string;
  skillsLabel?: string;
  leftSkills?: CommandPillItem[];
  rightSkills?: CommandPillItem[];
  delay?: number;
  stagger?: number;
  width?: number;
  height?: number;
  scale?: number;
  showRunningLed?: boolean;
  ledColor?: string;
  style?: React.CSSProperties;
}

export const DEFAULT_GENERIC_LEFT_COMMANDS: CommandPillItem[] = [
  { prefix: '/', name: 'audit' },
  { prefix: '/', name: 'design' },
  { prefix: '/', name: 'backend' },
  { prefix: '/', name: 'database' },
  { prefix: '/', name: 'test' },
  { prefix: '/', name: 'deploy' },
];

export const DEFAULT_GENERIC_RIGHT_COMMANDS: CommandPillItem[] = [
  { prefix: '/', name: 'architect' },
  { prefix: '/', name: 'build' },
  { prefix: '/', name: 'optimize' },
  { prefix: '/', name: 'security' },
  { prefix: '/', name: 'release' },
];

/**
 * CommandMatrixCard:
 * Generic developer matrix card showing a high-tech count badge, repo path,
 * and 2-column command pills with staggered spring reveals and glowing LED border.
 */
export const CommandMatrixCard: React.FC<CommandMatrixCardProps> = ({
  repoPath = 'github.com/developer/skills',
  numberText = '12',
  skillsLabel = 'skills',
  leftSkills = DEFAULT_GENERIC_LEFT_COMMANDS,
  rightSkills = DEFAULT_GENERIC_RIGHT_COMMANDS,
  delay = 0,
  stagger = 2,
  width = 860,
  height = 620,
  scale = 1,
  showRunningLed = true,
  ledColor = '#FF6B00',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main card
  const cardSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 140 },
  });

  const cardOpacity = interpolate(cardSpring, [0, 1], [0, 1]);
  const cardScale = interpolate(cardSpring, [0, 1], [0.93, 1]) * scale;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '36px 40px 32px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {showRunningLed && (
        <RunningLedBorder
          width={width}
          height={height}
          borderRadius={24}
          color={ledColor}
          baseBorderColor="rgba(255, 107, 0, 0.2)"
        />
      )}

      {/* Top Repo URL Path */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          color: '#64748B',
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: '-0.3px',
          marginBottom: 20,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
            stroke="#64748B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{repoPath}</span>
      </div>

      {/* Big Number Badge + Label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 32,
        }}
      >
        <div
          style={{
            backgroundColor: '#0F172A',
            color: '#38BDF8',
            fontSize: 48,
            fontWeight: 800,
            padding: '4px 22px',
            borderRadius: 16,
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.25), inset 0 0 12px rgba(56, 189, 248, 0.3)',
            letterSpacing: '-1px',
            lineHeight: 1.15,
          }}
        >
          {numberText}
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '-1px',
          }}
        >
          {skillsLabel}
        </div>
      </div>

      {/* 2-Column Command Pills Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '14px 24px',
          width: '100%',
        }}
      >
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {leftSkills.map((skill, index) => {
            const itemDelay = delay + 6 + index * stagger;
            const itemSpring = spring({
              frame: Math.max(0, frame - itemDelay),
              fps,
              config: { damping: 16, mass: 0.6, stiffness: 180 },
            });
            const opacity = interpolate(itemSpring, [0, 1], [0, 1]);
            const translateX = interpolate(itemSpring, [0, 1], [-20, 0]);

            return (
              <div
                key={`left-${skill.name}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 12,
                  padding: '10px 18px',
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#1E293B',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
                  opacity,
                  transform: `translateX(${translateX}px)`,
                }}
              >
                <span style={{ color: '#94A3B8', fontWeight: 500 }}>{skill.prefix}</span>
                <span style={{ color: '#0F172A' }}>{skill.name}</span>
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {rightSkills.map((skill, index) => {
            const itemDelay = delay + 8 + index * stagger;
            const itemSpring = spring({
              frame: Math.max(0, frame - itemDelay),
              fps,
              config: { damping: 16, mass: 0.6, stiffness: 180 },
            });
            const opacity = interpolate(itemSpring, [0, 1], [0, 1]);
            const translateX = interpolate(itemSpring, [0, 1], [20, 0]);

            return (
              <div
                key={`right-${skill.name}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 12,
                  padding: '10px 18px',
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#1E293B',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
                  opacity,
                  transform: `translateX(${translateX}px)`,
                }}
              >
                <span style={{ color: '#94A3B8', fontWeight: 500 }}>{skill.prefix}</span>
                <span style={{ color: '#0F172A' }}>{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
