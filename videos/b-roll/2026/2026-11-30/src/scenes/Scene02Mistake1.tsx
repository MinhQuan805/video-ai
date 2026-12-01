import React from 'react';
import { AbsoluteFill, interpolateColors, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  faBug,
  faCode,
  faCopy,
  faEyeSlash,
  faPaperPlane,
  faPaste,
  faQuestion,
  faRotateRight,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';
import { FaIcon, FONT_MONO } from '../common';

// Strict 3-Color Palette: Pure White, Neutral Cool Grey, Crisp Warm Orange
const WHITE = '#FFFFFF';
const GREY_50 = '#F4F4F5';
const GREY_100 = '#E4E4E7';
const GREY_200 = '#D4D4D8';
const GREY_400 = '#A1A1AA';
const GREY_500 = '#71717A';
const ORANGE = '#F97316';
const ORANGE_LIGHT = '#FB923C';
const ORANGE_SOFT = '#FFF7ED';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const AI_MINI_ROWS = [
  { indent: 0, w1: 68, w2: 54 },
  { indent: 14, w1: 82, w2: 40 },
  { indent: 14, w1: 58, w2: 66 },
  { indent: 0, w1: 74, w2: 48 },
];

const EDITOR_ROWS = [
  { indent: 0, tokens: [88, 128, 64] },
  { indent: 20, tokens: [110, 146] },
  { indent: 20, tokens: [74, 118, 82] },
  { indent: 0, tokens: [102, 134] },
];

const QUESTION_BADGES = [
  { left: 112, top: 64, size: 46, iconSize: 19, rot: -10 },
  { left: 192, top: 38, size: 54, iconSize: 22, rot: 6 },
  { left: 268, top: 72, size: 44, iconSize: 18, rot: 12 },
];

/**
 * Phase 1 — Scene 02 (190 -> 424f | 234f = 7.80s):
 * "Blind Copy-Paste -> Unread Bug & Confusion -> Endless AI Rescue Loop"
 * - Act 1 (f0..92): Ctrl+C copies code from AI -> flies into Editor -> Ctrl+V pastes -> EyeSlash blurs code (unread).
 * - Act 2 (f92..162): Row 2 erupts with orange Bug + shake -> 3 Question badges pop over blurred code ("mù tịt").
 * - Act 3 (f162..234): PaperPlane rescue puck shoots Editor -> AI -> AI fires patch back -> all 4 rows cascade Orange bugs + endless Retry loop.
 */
export const Scene02Mistake1: React.FC = () => {
  const f = useCurrentFrame(); // 0..234
  const { fps } = useVideoConfig();

  const sp = (delay: number, damping = 20, stiffness = 140, mass = 0.85) =>
    spring({
      frame: f - delay,
      fps,
      config: { damping, stiffness, mass },
    });

  // Card entrances
  const aiCardIn = clamp01(sp(0, 21, 140));
  const edCardIn = clamp01(sp(3, 21, 140));

  // Act 1: Ctrl+C -> Flying Sheet -> Ctrl+V -> EyeSlash Blur
  const copyKeyVis = clamp01(sp(8, 20, 155)) * (1 - clamp01(sp(36, 20, 155)));
  const cPress = f >= 14 && f <= 24 ? Math.sin(((f - 14) / 10) * Math.PI) : 0;

  const flyP = clamp01(sp(20, 20, 125));
  const sheetVis = (f >= 18 ? 1 : 0) * (1 - clamp01(sp(41, 22, 180)));
  const sheetX = 300 + (675 - 300) * flyP;
  const sheetY = 178 + (184 - 178) * flyP - 34 * Math.sin(flyP * Math.PI);

  const pastedIn = clamp01(sp(40, 19, 155));
  const pasteKeyVis = clamp01(sp(36, 20, 155)) * (1 - clamp01(sp(55, 20, 155)));
  const vPress = f >= 40 && f <= 50 ? Math.sin(((f - 40) / 10) * Math.PI) : 0;

  const codeBlur = 2.4 * clamp01(sp(58, 20, 130));
  const eyeVis = clamp01(sp(56, 17, 160)) * (1 - clamp01(sp(84, 20, 150)));
  const unreadChipIn = clamp01(sp(82, 20, 150));

  // Act 2: Bug eruption + impact shake + 3 question badges
  const shake1 =
    f >= 96 ? Math.sin((f - 96) * 1.35) * Math.exp(-(f - 96) * 0.22) * 7 : 0;
  const shake2 =
    f >= 198 ? Math.sin((f - 198) * 1.45) * Math.exp(-(f - 198) * 0.2) * 9 : 0;

  // Per-row bug levels across Act 2 -> Act 3 cascade
  const bugLevels = [
    clamp01(sp(198, 18, 155)),
    clamp01(sp(96, 18, 155) - sp(166, 20, 160) * 0.65 + sp(201, 18, 155)),
    clamp01(sp(204, 18, 155)),
    clamp01(sp(207, 18, 155)),
  ];

  // Act 3: Rescue packet (Editor -> AI) & Patch packet (AI -> Editor) & Loop lock
  const reqP = clamp01(sp(164, 20, 135));
  const reqVis = (f >= 163 ? 1 : 0) * (1 - clamp01(sp(179, 22, 180)));
  const reqX = 580 + (310 - 580) * reqP;
  const reqY = 150 - 28 * Math.sin(reqP * Math.PI);

  const aiSpinVis = clamp01(sp(176, 20, 155)) * (1 - clamp01(sp(198, 20, 155)));

  const resP = clamp01(sp(184, 20, 135));
  const resVis = (f >= 183 ? 1 : 0) * (1 - clamp01(sp(199, 22, 180)));
  const resX = 310 + (580 - 310) * resP;
  const resY = 195 + 26 * Math.sin(resP * Math.PI);

  const loopIn = clamp01(sp(198, 17, 160));
  const loopSpin = f >= 198 ? (f - 198) * 7 : 0;

  // Active border highlight for AI source card during copy or rescue processing
  const aiActive = clamp01(
    (f >= 10 && f <= 42 ? sp(10, 20, 150) * (1 - sp(34, 20, 150)) : 0) +
      (f >= 176 && f <= 202 ? sp(176, 20, 150) * (1 - sp(196, 20, 150)) : 0)
  );

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== LEFT CARD: AI SOURCE (190..410) ================== */}
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 24,
          width: 220,
          height: 292,
          borderRadius: 26,
          backgroundColor: WHITE,
          border: `1.5px solid ${interpolateColors(aiActive, [0, 1], [GREY_100, ORANGE])}`,
          boxShadow: '0 20px 44px rgba(15, 23, 42, 0.13), 0 4px 12px rgba(15, 23, 42, 0.06)',
          padding: '18px 18px 20px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: aiCardIn,
          transform: `translateY(${(1 - aiCardIn) * 24}px) scale(${0.95 + aiCardIn * 0.05})`,
        }}
      >
        {/* AI Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              backgroundColor: ORANGE_SOFT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaIcon icon={faWandMagicSparkles} size={16} color={ORANGE} />
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              color: GREY_500,
              letterSpacing: '0.02em',
            }}
          >
            AI
          </span>
        </div>

        {/* Mini AI Output Rows + Act 3 Processing Overlay */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            marginTop: 14,
            borderRadius: 16,
            backgroundColor: GREY_50,
            padding: 14,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          {AI_MINI_ROWS.map((r, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 7, paddingLeft: r.indent }}>
              <div style={{ width: r.w1, height: 10, borderRadius: 999, backgroundColor: GREY_200 }} />
              <div style={{ width: r.w2, height: 10, borderRadius: 999, backgroundColor: GREY_100 }} />
            </div>
          ))}

          {aiSpinVis > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(255, 247, 237, 0.88)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: aiSpinVis,
              }}
            >
              <div style={{ transform: `rotate(${(f - 176) * 14}deg)`, display: 'flex' }}>
                <FaIcon icon={faRotateRight} size={24} color={ORANGE} />
              </div>
            </div>
          )}
        </div>

        {/* Tactile 3D Ctrl+C Keycap */}
        {copyKeyVis > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 18,
              height: 40,
              padding: '0 14px',
              borderRadius: 12,
              backgroundColor: WHITE,
              border: `1.5px solid ${ORANGE}`,
              boxShadow: `0 ${4 - cPress * 3}px 0 ${ORANGE_LIGHT}, 0 8px 18px rgba(249, 115, 22, 0.20)`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              opacity: copyKeyVis,
              transform: `translate(-50%, ${cPress * 3}px) scale(${0.85 + copyKeyVis * 0.15})`,
              zIndex: 6,
            }}
          >
            <FaIcon icon={faCopy} size={14} color={ORANGE} />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
                color: ORANGE,
                whiteSpace: 'nowrap',
              }}
            >
              Ctrl+C
            </span>
          </div>
        )}
      </div>

      {/* ================== RIGHT CARD: CODE EDITOR (460..890) ================== */}
      <div
        style={{
          position: 'absolute',
          left: 460,
          top: 24,
          width: 430,
          height: 292,
          borderRadius: 26,
          backgroundColor: WHITE,
          border: `1.5px solid ${GREY_100}`,
          boxShadow: '0 20px 44px rgba(15, 23, 42, 0.13), 0 4px 12px rgba(15, 23, 42, 0.06)',
          padding: '18px 20px 20px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: edCardIn,
          transform: `translateX(${shake1 + shake2}px) translateY(${(1 - edCardIn) * 24}px) scale(${0.95 + edCardIn * 0.05})`,
        }}
      >
        {/* Editor Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: GREY_50,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon={faCode} size={16} color={GREY_500} />
            </div>

            {unreadChipIn > 0.01 && (
              <div
                style={{
                  width: 30,
                  height: 26,
                  borderRadius: 999,
                  backgroundColor: ORANGE_SOFT,
                  border: `1px solid ${ORANGE_LIGHT}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: unreadChipIn,
                  transform: `scale(${0.7 + unreadChipIn * 0.3})`,
                }}
              >
                <FaIcon icon={faEyeSlash} size={12} color={ORANGE} />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: GREY_200 }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: GREY_200 }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: GREY_100 }} />
          </div>
        </div>

        {/* Editor Body */}
        <div style={{ position: 'relative', height: 204, marginTop: 14 }}>
          {/* Empty Dashed Drop-Zone before Paste */}
          {f < 42 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 18,
                backgroundColor: GREY_50,
                border: `2px dashed ${GREY_200}`,
                boxSizing: 'border-box',
                opacity: 1 - pastedIn,
              }}
            />
          )}

          {/* Pasted Code Rows (blurred unread tokens, razor-sharp row borders & Bug icons) */}
          {f >= 40 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                opacity: pastedIn,
                transform: `scale(${0.96 + pastedIn * 0.04})`,
              }}
            >
              {EDITOR_ROWS.map((row, idx) => {
                const lvl = bugLevels[idx];
                const rowBg = interpolateColors(lvl, [0, 1], [GREY_50, ORANGE_SOFT]);
                const rowBorder = interpolateColors(
                  lvl,
                  [0, 1],
                  [GREY_100, 'rgba(249, 115, 22, 0.45)']
                );

                return (
                  <div
                    key={idx}
                    style={{
                      height: 44,
                      borderRadius: 13,
                      backgroundColor: rowBg,
                      border: `1.5px solid ${rowBorder}`,
                      boxSizing: 'border-box',
                      padding: '0 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Blurred Unread Code Bars */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        paddingLeft: row.indent,
                        filter: codeBlur > 0.05 ? `blur(${codeBlur}px)` : undefined,
                      }}
                    >
                      {row.tokens.map((w, tIdx) => (
                        <div
                          key={tIdx}
                          style={{
                            width: w,
                            height: 10,
                            borderRadius: 999,
                            backgroundColor: interpolateColors(
                              lvl,
                              [0, 1],
                              [tIdx === 0 ? GREY_200 : GREY_100, tIdx === 0 ? ORANGE : ORANGE_LIGHT]
                            ),
                          }}
                        />
                      ))}
                    </div>

                    {/* Sharp Bug Badge */}
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: ORANGE,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: lvl,
                        transform: `scale(${0.4 + lvl * 0.6})`,
                        boxShadow: '0 4px 10px rgba(249, 115, 22, 0.28)',
                        flexShrink: 0,
                      }}
                    >
                      <FaIcon icon={faBug} size={13} color={WHITE} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tactile 3D Ctrl+V Keycap */}
          {pasteKeyVis > 0.01 && (
            <div
              style={{
                position: 'absolute',
                right: 12,
                bottom: 8,
                height: 40,
                padding: '0 14px',
                borderRadius: 12,
                backgroundColor: WHITE,
                border: `1.5px solid ${ORANGE}`,
                boxShadow: `0 ${4 - vPress * 3}px 0 ${ORANGE_LIGHT}, 0 8px 18px rgba(249, 115, 22, 0.20)`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: pasteKeyVis,
                transform: `translateY(${vPress * 3}px) scale(${0.85 + pasteKeyVis * 0.15})`,
                zIndex: 6,
              }}
            >
              <FaIcon icon={faPaste} size={14} color={ORANGE} />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 800,
                  color: ORANGE,
                  whiteSpace: 'nowrap',
                }}
              >
                Ctrl+V
              </span>
            </div>
          )}

          {/* Act 1 Unread Medallion (faEyeSlash) */}
          {eyeVis > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 72,
                height: 72,
                borderRadius: '50%',
                backgroundColor: WHITE,
                border: `2.5px solid ${ORANGE}`,
                boxShadow: '0 14px 32px rgba(249, 115, 22, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: eyeVis,
                transform: `translate(-50%, -50%) scale(${0.65 + eyeVis * 0.35})`,
                zIndex: 8,
              }}
            >
              <FaIcon icon={faEyeSlash} size={30} color={ORANGE} />
            </div>
          )}

          {/* Act 2 Confusion Question Badges */}
          {f >= 120 &&
            QUESTION_BADGES.map((q, qIdx) => {
              const qPop =
                clamp01(sp(120 + qIdx * 6, 16, 165)) *
                (1 - clamp01(sp(156, 20, 155)));
              if (qPop <= 0.01) return null;
              return (
                <div
                  key={qIdx}
                  style={{
                    position: 'absolute',
                    left: q.left,
                    top: q.top,
                    width: q.size,
                    height: q.size,
                    borderRadius: '50%',
                    backgroundColor: WHITE,
                    border: `2px solid ${ORANGE}`,
                    boxShadow: '0 10px 24px rgba(249, 115, 22, 0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: qPop,
                    transform: `scale(${0.5 + qPop * 0.5}) rotate(${q.rot}deg)`,
                    zIndex: 8,
                  }}
                >
                  <FaIcon icon={faQuestion} size={q.iconSize} color={ORANGE} />
                </div>
              );
            })}
        </div>
      </div>

      {/* ================== CROSS-CARD PROPS & BRIDGE LOOP ================== */}
      {/* Act 1 Flying Code Sheet (AI -> Editor) */}
      {sheetVis > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: sheetX - 105,
            top: sheetY - 59,
            width: 210,
            height: 118,
            borderRadius: 18,
            backgroundColor: WHITE,
            border: `2px solid ${ORANGE}`,
            boxShadow: '0 18px 38px rgba(249, 115, 22, 0.24)',
            padding: '18px 20px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 12,
            opacity: sheetVis,
            transform: `scale(${0.85 + 0.15 * Math.sin(flyP * Math.PI)}) rotate(${-4 + 8 * flyP}deg)`,
            zIndex: 12,
          }}
        >
          <div style={{ width: '84%', height: 11, borderRadius: 999, backgroundColor: ORANGE_LIGHT }} />
          <div style={{ width: '68%', height: 11, borderRadius: 999, backgroundColor: GREY_200 }} />
          <div style={{ width: '92%', height: 11, borderRadius: 999, backgroundColor: ORANGE }} />
        </div>
      )}

      {/* Act 3 Rescue Packet (Editor -> AI) */}
      {reqVis > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: reqX - 25,
            top: reqY - 25,
            width: 50,
            height: 50,
            borderRadius: '50%',
            backgroundColor: WHITE,
            border: `2px solid ${ORANGE}`,
            boxShadow: '0 12px 26px rgba(249, 115, 22, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: reqVis,
            zIndex: 12,
          }}
        >
          <FaIcon icon={faPaperPlane} size={18} color={ORANGE} />
        </div>
      )}

      {/* Act 3 Return Patch Packet (AI -> Editor) */}
      {resVis > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: resX - 25,
            top: resY - 25,
            width: 50,
            height: 50,
            borderRadius: '50%',
            backgroundColor: ORANGE,
            border: `2px solid ${WHITE}`,
            boxShadow: '0 12px 26px rgba(249, 115, 22, 0.30)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: resVis,
            zIndex: 12,
          }}
        >
          <FaIcon icon={faCode} size={18} color={WHITE} />
        </div>
      )}

      {/* Act 3 Endless Retry Loop Medallion + Bridge Arcs */}
      {loopIn > 0.01 && (
        <>
          <svg
            width={1080}
            height={350}
            viewBox="0 0 1080 350"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 11 }}
          >
            <path
              d="M 402 142 Q 435 104 468 142"
              fill="none"
              stroke={ORANGE}
              strokeWidth={3}
              strokeDasharray="6 6"
              strokeLinecap="round"
              opacity={loopIn}
            />
            <path
              d="M 468 198 Q 435 236 402 198"
              fill="none"
              stroke={ORANGE}
              strokeWidth={3}
              strokeDasharray="6 6"
              strokeLinecap="round"
              opacity={loopIn}
            />
          </svg>

          <div
            style={{
              position: 'absolute',
              left: 435 - 30,
              top: 170 - 30,
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: WHITE,
              border: `2.5px solid ${ORANGE}`,
              boxShadow: '0 14px 32px rgba(249, 115, 22, 0.30)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: loopIn,
              transform: `scale(${0.6 + loopIn * 0.4})`,
              zIndex: 12,
            }}
          >
            <div style={{ transform: `rotate(${loopSpin}deg)`, display: 'flex' }}>
              <FaIcon icon={faRotateRight} size={24} color={ORANGE} />
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
