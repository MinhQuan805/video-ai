import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { motionProgress, revealOpacity, riseIn, snapProgress, windowEntranceStyle } from '../motion';

const REPO_ENTRIES: Array<{
  name: string;
  kind: 'folder' | 'file';
  updated: string;
  highlight?: boolean;
}> = [
  { name: '.github', kind: 'folder', updated: '4 days ago' },
  { name: 'docs', kind: 'folder', updated: '2 days ago' },
  { name: 'harvey', kind: 'folder', updated: '4 days ago', highlight: true },
  { name: 'prompts', kind: 'folder', updated: '4 days ago' },
  { name: 'scripts', kind: 'folder', updated: '4 days ago' },
  { name: 'sellbird', kind: 'folder', updated: '2 days ago', highlight: true },
  { name: 'skills', kind: 'folder', updated: '4 days ago' },
  { name: 'tests', kind: 'folder', updated: '2 days ago' },
  { name: '.dockerignore', kind: 'file', updated: '4 days ago' },
  { name: '.env.example', kind: 'file', updated: '4 days ago' },
];

export const Scene10_OpenSourceOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Sync with captions: "100% miễn phí..." (~frame 16..84) -> "hoạt động với cả Claude Code và..." (frame 84..152)
  const titleProgress = motionProgress(frame, 14, 18);
  const freeExit = interpolate(frame, [74, 84], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const freeOpacity = revealOpacity(titleProgress) * freeExit;

  // Appear right when speaker starts "hoạt động với cả..." (global 1429 = local frame 84)
  const claudePop = snapProgress(frame, 84, 16);
  const codexPop = snapProgress(frame, 94, 16);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        zIndex: 20,
      }}
    >
      {/* Centered vertically in ui-full mode above y=1580 captions (no speaker face) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 220,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: 960,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          {/* Unified top header slot so the GitHub window stays rock-steady */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 220,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Phase A: 100% free pill ("...100% miễn phí và mã nguồn mở") */}
            <div
              style={{
                position: 'absolute',
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                fontFamily: FONTS.inter,
                fontSize: 44,
                fontWeight: 900,
                padding: '18px 52px',
                borderRadius: 44,
                transform: `translateY(${interpolate(titleProgress, [0, 1], [-18, 0])}px) scale(${interpolate(titleProgress, [0, 1], [0.85, 1])})`,
                opacity: freeOpacity,
              }}
            >
              {Math.round(100 * titleProgress)}% free
            </div>

            {/* Phase B: Extra-large, text-free Claude Code & Codex icons tilted ±5deg ("hoạt động với cả...") */}
            {frame >= 84 && (
              <div
                style={{
                  position: 'absolute',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 64,
                }}
              >
                <div
                  style={{
                    width: 204,
                    height: 204,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: 48,
                    padding: 28,
                    boxSizing: 'border-box',
                    opacity: revealOpacity(claudePop),
                    transform: `translateY(${interpolate(claudePop, [0, 1], [28, 0])}px) scale(${interpolate(claudePop, [0, 1], [0.82, 1])}) rotate(${interpolate(claudePop, [0, 1], [-12, -5])}deg)`,
                  }}
                >
                  <Img
                    src={staticFile('icon/claude-code.png')}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>

                <div
                  style={{
                    width: 204,
                    height: 204,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #E5E7EB',
                    borderRadius: 48,
                    padding: 28,
                    boxSizing: 'border-box',
                    opacity: revealOpacity(codexPop),
                    transform: `translateY(${interpolate(codexPop, [0, 1], [28, 0])}px) scale(${interpolate(codexPop, [0, 1], [0.82, 1])}) rotate(${interpolate(codexPop, [0, 1], [12, 5])}deg)`,
                  }}
                >
                  <Img
                    src={staticFile('icon/codex.png')}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* GitHub Repository Browser Window matching user's screenshot */}
          <div
            style={{
              width: 960,
              ...windowEntranceStyle(frame, 0, 20, 40),
            }}
          >
            <MacWindow width={960} url="github.com/ethanplusai/harvey">
              <div style={{ padding: '16px 26px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Top Branch + Action Bar matching GitHub */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...riseIn(frame, 6, 16, 12),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        backgroundColor: '#F6F8FA',
                        border: '1.5px solid #D0D7DE',
                        borderRadius: 8,
                        padding: '7px 14px',
                        fontFamily: FONTS.inter,
                        fontSize: 20,
                        fontWeight: 700,
                        color: '#1F2328',
                      }}
                    >
                      <FaIcon icon="code-branch" size={16} color="#656D76" />
                      <span>main</span>
                      <span style={{ fontSize: 15, color: '#656D76', marginLeft: 2 }}>▾</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Img src={staticFile('icon/GitHub.png')} style={{ width: 24, height: 24, objectFit: 'contain' }} />
                      <span style={{ fontFamily: FONTS.inter, fontSize: 21, fontWeight: 800, color: '#0969DA' }}>
                        ethanplusai / harvey
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        backgroundColor: '#1F883D',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '7px 16px',
                        fontFamily: FONTS.inter,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      <FaIcon icon="code" size={16} color="#FFFFFF" />
                      <span>Code</span>
                      <span style={{ fontSize: 14, opacity: 0.9 }}>▾</span>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 40,
                        height: 38,
                        backgroundColor: '#F6F8FA',
                        border: '1.5px solid #D0D7DE',
                        borderRadius: 8,
                      }}
                    >
                      <FaIcon icon="ellipsis" size={18} color="#1F2328" />
                    </div>
                  </div>
                </div>

                {/* Repository File Tree Box */}
                <div
                  style={{
                    border: '1.5px solid #D0D7DE',
                    borderRadius: 10,
                    backgroundColor: '#FFFFFF',
                    overflow: 'hidden',
                  }}
                >
                  {/* Commit Header Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#F6F8FA',
                      borderBottom: '1.5px solid #D0D7DE',
                      padding: '10px 18px',
                      ...riseIn(frame, 10, 14, 10),
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Img
                        src={staticFile('tech-explainer/2026-11-9/ethan_avatar.png')}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '1px solid #D0D7DE',
                        }}
                      />
                      <span style={{ fontFamily: FONTS.inter, fontSize: 19, fontWeight: 700, color: '#1F2328' }}>
                        ethanplusai
                      </span>
                      <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 500, color: '#656D76' }}>
                        2 days ago
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <FaIcon icon="ellipsis" size={16} color="#656D76" />
                      <FaIcon icon="clock-rotate-left" size={17} color="#656D76" />
                    </div>
                  </div>

                  {/* Directory & File Rows */}
                  {REPO_ENTRIES.map((entry, idx) => (
                    <div
                      key={entry.name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '6px 18px',
                        height: 36,
                        boxSizing: 'border-box',
                        borderBottom: '1px solid #D8DEE4',
                        backgroundColor: entry.highlight ? '#F8FAFC' : '#FFFFFF',
                        ...riseIn(frame, 12 + idx * 2, 12, 8),
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <FaIcon
                          icon={entry.kind === 'folder' ? 'folder' : 'file'}
                          size={18}
                          color={entry.kind === 'folder' ? '#54AEFF' : '#656D76'}
                        />
                        <span
                          style={{
                            fontFamily: FONTS.inter,
                            fontSize: 19,
                            fontWeight: entry.highlight ? 700 : 500,
                            color: '#1F2328',
                          }}
                        >
                          {entry.name}
                        </span>
                      </div>

                      <span style={{ fontFamily: FONTS.inter, fontSize: 17, fontWeight: 500, color: '#656D76' }}>
                        {entry.updated}
                      </span>
                    </div>
                  ))}

                  {/* View all files row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 36,
                      fontFamily: FONTS.inter,
                      fontSize: 18,
                      fontWeight: 600,
                      color: '#656D76',
                      backgroundColor: '#FFFFFF',
                      ...riseIn(frame, 32, 12, 6),
                    }}
                  >
                    View all files
                  </div>
                </div>

                {/* README Header & sellbird Logo Showcase matching bottom of screenshot */}
                <div
                  style={{
                    border: '1.5px solid #D0D7DE',
                    borderRadius: 10,
                    backgroundColor: '#FFFFFF',
                    overflow: 'hidden',
                    ...riseIn(frame, 26, 16, 12),
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 20px',
                      height: 44,
                      borderBottom: '1px solid #D8DEE4',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 28, height: '100%' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          height: '100%',
                          borderBottom: '2.5px solid #FD8C73',
                          boxSizing: 'border-box',
                          fontFamily: FONTS.inter,
                          fontSize: 18,
                          fontWeight: 700,
                          color: '#1F2328',
                        }}
                      >
                        <FaIcon icon="book" size={16} color="#656D76" />
                        <span>README</span>
                      </div>
                      <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 500, color: '#656D76' }}>
                        Code of conduct
                      </span>
                      <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 500, color: '#656D76' }}>
                        More ▾
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontFamily: FONTS.inter,
                        fontSize: 16,
                        fontWeight: 600,
                        color: '#656D76',
                      }}
                    >
                      <FaIcon icon="star" size={15} color="#EAB308" />
                      <span>1.8k</span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '14px 20px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <Img
                      src={staticFile('tech-explainer/2026-11-9/sellbird_logo.png')}
                      style={{ height: 52, objectFit: 'contain' }}
                    />
                  </div>
                </div>
              </div>
            </MacWindow>
          </div>
        </div>
      </div>
    </div>
  );
};

