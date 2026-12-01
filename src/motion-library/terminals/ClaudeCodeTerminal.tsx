import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  Caret,
  fadeUpAt,
  introBounceIn,
  useTypewriter,
} from './ai-composer-utils';
import { RunningLedBorder } from '../../../videos/explainer/2026/2026-11-05/src/components/RunningLedBorder';

export type ClaudeCodeTerminalProps = {
  title?: string;
  userName?: string;
  model?: string;
  cwd?: string;
  whatsNewTitle?: string;
  whatsNew?: string[];
  placeholder?: string;
  prompt?: string;
  accentColor?: string;
  width?: number;
  height?: number;
  speed?: number;
};

const TRAFFIC_LIGHTS = ['#FF5F56', '#FFBD2E', '#27C93F'];

/** Official Claude Code 8-bit Robot Mascot from RemotionUI */
function ClaudeMascot({ accent, size = 68 }: { accent: string; size?: number }) {
  return (
    <svg height={size} width={size} viewBox="0 0 24 24" style={{ display: 'block' }}>
      <title>Claude Code</title>
      <path
        clipRule="evenodd"
        d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
        fill={accent}
        fillRule="evenodd"
      />
    </svg>
  );
}

/**
 * ClaudeCodeTerminal: Giao diện Terminal Claude Code cao cấp từ RemotionUI (remotionui.com)
 * Tích hợp mascot Claude, khung dashed welcome box, typewriter gõ lệnh CLI và viền LED cam lướt nhẹ.
 */
export const ClaudeCodeTerminal: React.FC<ClaudeCodeTerminalProps> = ({
  title = 'Claude Code v2.0.0',
  userName = 'developer',
  model = 'Sonnet 3.7 • Max 20x',
  cwd = '~/my-app',
  whatsNewTitle = "What's new",
  whatsNew = [
    '/plugin marketplace add Jakeschincariol/replica-skill',
    '/plugin install replica-skill · 11 skills',
  ],
  placeholder = 'Try "replica-recon <url>"',
  prompt = '/replica-skill:replica-recon calendly.com',
  accentColor = '#FF6B00',
  width = 860,
  height = 560,
  speed = 1.1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tw = useTypewriter(prompt, {
    cps: 26,
    speed,
    startFrame: 32,
  });
  const showText = tw.count > 0;

  const intro = introBounceIn(frame * speed, fps);
  const leftFade = fadeUpAt(frame * speed, [4, 18]);
  const rightFade = fadeUpAt(frame * speed, [10, 24]);
  const promptFade = fadeUpAt(frame * speed, [16, 30]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#0F141C',
        borderRadius: 22,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        opacity: intro.scale,
        transform: `translateY(${intro.translateY}px) scale(${intro.scale})`,
        transformOrigin: 'center top',
        fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
      }}
    >
      {/* Running LED Border in Orange */}
      <RunningLedBorder width={width} height={height} borderRadius={22} baseBorderColor="rgba(255, 107, 0, 0.3)" id="remotionui-claude" />

      {/* Terminal Title Bar */}
      <div
        style={{
          height: 44,
          backgroundColor: '#181E29',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          {TRAFFIC_LIGHTS.map((color) => (
            <div
              key={color}
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: color,
              }}
            />
          ))}
        </div>

        <div style={{ fontSize: 14, color: '#94A3B8', fontWeight: 600, letterSpacing: '0.3px' }}>
          claude — my-app
        </div>

        <div
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: accentColor,
            border: `1px solid ${accentColor}`,
            padding: '2px 8px',
            borderRadius: 6,
            letterSpacing: '0.5px',
          }}
        >
          CLAUDE CODE
        </div>
      </div>

      {/* Terminal Body */}
      <div
        style={{
          flex: 1,
          padding: '22px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* RemotionUI Dashed Welcome Box */}
        <div
          style={{
            position: 'relative',
            border: `1.5px dashed ${accentColor}`,
            borderRadius: 12,
            backgroundColor: 'rgba(255, 107, 0, 0.03)',
            padding: '20px 22px 18px',
            display: 'flex',
            flexDirection: 'row',
            gap: 20,
            opacity: leftFade.opacity,
            transform: `translateY(${leftFade.translateY}px)`,
          }}
        >
          {/* Legend Badge */}
          <span
            style={{
              position: 'absolute',
              top: -11,
              left: 20,
              padding: '0 10px',
              backgroundColor: '#0F141C',
              color: accentColor,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.5px',
            }}
          >
            {title}
          </span>

          {/* Left Column: Mascot & User Info */}
          <div
            style={{
              width: '42%',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              borderRight: `1px dashed rgba(255, 107, 0, 0.3)`,
              paddingRight: 16,
            }}
          >
            <div style={{ fontSize: 16, color: '#FFFFFF', fontWeight: 700 }}>
              Welcome back {userName}!
            </div>
            <div style={{ alignSelf: 'center', margin: '4px 0' }}>
              <ClaudeMascot accent={accentColor} size={60} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ fontSize: 12, color: '#94A3B8' }}>{model}</div>
              <div style={{ fontSize: 12, color: '#64748B' }}>{cwd}</div>
            </div>
          </div>

          {/* Right Column: What's New & Skills */}
          <div
            style={{
              width: '58%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
              opacity: rightFade.opacity,
              transform: `translateY(${rightFade.translateY}px)`,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: accentColor, letterSpacing: '0.3px' }}>
              {whatsNewTitle}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {whatsNew.map((line) => (
                <div
                  key={line}
                  style={{
                    fontSize: 13,
                    color: line.includes('✓') ? '#38BDF8' : '#F8FAFC',
                    lineHeight: 1.4,
                  }}
                >
                  {line}
                </div>
              ))}
              <div style={{ fontSize: 12, color: '#64748B' }}>
                ... /help for commands
              </div>
            </div>
          </div>
        </div>

        {/* CLI Prompt Line with Typewriter & Blinking Caret */}
        <div
          style={{
            padding: '14px 18px',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.06)',
            opacity: promptFade.opacity,
            transform: `translateY(${promptFade.translateY}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 16,
              whiteSpace: 'pre',
            }}
          >
            <span style={{ color: accentColor, fontWeight: 800, marginRight: 8 }}>&gt;</span>
            {showText ? (
              <span
                style={{
                  position: 'relative',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {tw.text}
                <span style={{ opacity: 0.85, display: 'inline-flex' }}>
                  <Caret
                    width={10}
                    height={20}
                    color={accentColor}
                    blink={!tw.typing}
                    speed={speed}
                    marginLeft={4}
                  />
                </span>
              </span>
            ) : (
              <span
                style={{
                  position: 'relative',
                  color: '#64748B',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <Caret
                  width={10}
                  height={20}
                  color={accentColor}
                  blink={!tw.typing}
                  speed={speed}
                />
                <span style={{ marginLeft: 8 }}>{placeholder}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
