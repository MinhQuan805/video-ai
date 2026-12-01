import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import { MacWindow } from '../components/MacWindow';
import { SalesHookBanner } from '../components/SalesHookBanner';
import { motionProgress, revealOpacity, riseIn, typedSlice, windowEntranceStyle } from '../motion';

export const Scene1_SalesHook: React.FC = () => {
  const frame = useCurrentFrame();

  const titleProgress = motionProgress(frame, 0, 20);
  const cursorBlink = Math.floor(frame / 5) % 2 === 0;

  const cmd1 = typedSlice('set up Harvey for me', frame, 12, 34);
  const cmd2 = typedSlice('Bash(git clone ethanplusai/harvey)', frame, 38, 60);
  const cmd3 = typedSlice('Bash(harvey --init-sales-rep)', frame, 72, 90);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 900,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 960,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Top Title & Flat Blue Serif Banner matching reference */}
          <SalesHookBanner
            style={{
              transform: `translateY(${interpolate(titleProgress, [0, 1], [-32, 0])}px) scale(${interpolate(titleProgress, [0, 1], [0.88, 1])})`,
              opacity: revealOpacity(titleProgress),
              marginBottom: 28,
            }}
          />

          {/* macOS Dark Terminal Window matching reference */}
          <div
            style={{
              width: 960,
              ...windowEntranceStyle(frame, 8, 20, 44),
            }}
          >
            <MacWindow
              width={960}
              revealAt={10}
              dark
              title="claude -- ~/harvey"
              titleIcon={
                <Img
                  src={staticFile('icon/claude-code.png')}
                  style={{ width: 22, height: 22, objectFit: 'contain' }}
                />
              }
            >
              <div
                style={{
                  padding: '32px 38px 36px',
                  fontFamily: FONTS.mono,
                  fontSize: 27,
                  lineHeight: 1.55,
                  color: '#F3F4F6',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                }}
              >
                {/* Two-line Claude Code header matching reference */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    ...riseIn(frame, 10, 14, 12),
                  }}
                >
                  <Img
                    src={staticFile('icon/claude-code.png')}
                    style={{ width: 64, height: 64, objectFit: 'contain' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span
                      style={{
                        fontFamily: FONTS.inter,
                        fontWeight: 800,
                        fontSize: 34,
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                      }}
                    >
                      Claude Code
                    </span>
                    <span style={{ color: '#9CA3AF', fontSize: 22, fontWeight: 500 }}>
                      ~/harvey
                    </span>
                  </div>
                </div>

                {/* Bordered Prompt Input Box matching reference */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    border: '1.5px solid rgba(255, 255, 255, 0.22)',
                    borderRadius: 12,
                    padding: '18px 24px',
                    backgroundColor: '#121214',
                    ...riseIn(frame, 11, 10, 10),
                  }}
                >
                  <span style={{ color: '#9CA3AF', fontWeight: 700 }}>&gt;</span>
                  <span style={{ color: '#FFFFFF', fontWeight: 600, display: 'inline-flex', alignItems: 'center' }}>
                    <span>{cmd1.visible}</span>
                    {cmd1.started && !cmd2.started && cursorBlink && (
                      <span
                        style={{
                          display: 'inline-block',
                          width: 14,
                          height: 30,
                          backgroundColor: '#FFFFFF',
                          marginLeft: 4,
                        }}
                      />
                    )}
                  </span>
                </div>

                {/* Typed Bash steps after prompt */}
                {cmd2.started && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#D97706' }} />
                      <span style={{ color: '#D1D5DB', fontSize: 23 }}>
                        {cmd2.visible}
                        {cmd2.active && cursorBlink && <span style={{ color: '#60A5FA' }}>▌</span>}
                      </span>
                    </div>
                    <div style={{ paddingLeft: 24, color: '#10B981', fontSize: 22, ...riseIn(frame, 61, 12, 10) }}>
                      ↳ Cloning into &apos;harvey&apos;... done · 100%
                    </div>
                  </div>
                )}

                {cmd3.started && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#3B82F6' }} />
                      <span style={{ color: '#D1D5DB', fontSize: 23 }}>
                        {cmd3.visible}
                        {frame >= 72 && cursorBlink && <span style={{ color: '#60A5FA' }}>▌</span>}
                      </span>
                    </div>
                    <div style={{ paddingLeft: 24, color: '#34D399', fontSize: 22, ...riseIn(frame, 90, 12, 8) }}>
                      ↳ AI Sales Rep sẵn sàng
                    </div>
                  </div>
                )}
              </div>
            </MacWindow>
          </div>
        </div>
      </div>
    </div>
  );
};

