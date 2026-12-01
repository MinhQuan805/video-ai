import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
  ProjectTile,
  ProjectTileKind,
} from './common';

const TILE_KINDS: ProjectTileKind[] = ['dashboard', 'folder', 'checklist', 'brand', 'books'];
const TILE_X = [176, 358, 540, 722, 904];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

/**
 * Scene 01 — Hook (0 -> 115 frames | 0.00s -> 3.84s, Split-Screen)
 * Silky GSAP curves (expo.out / back.out(1.38) / power2.inOut) matching sample.mp4 1:1.
 */
export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();

  const titleShift = easeExpo(f, 20, 36);
  const weekendIn = easeExpo(f, 54, 68);
  const aiWireFadeOut = 1 - easeIO(f, 52, 62);
  const nonCarryOut = 1 - easeIO(f, 105, 115);

  const fivePop = easeBack(f, 0, 14);
  const fiveScale = interpolate(titleShift, [0, 1], [1.9, 1]);
  const fiveY = interpolate(titleShift, [0, 1], [240, 205]);
  const duAnIn = easeExpo(f, 22, 35);
  const duAnWidth = interpolate(titleShift, [0, 1], [0, 218]);

  const aiPop = easeBack(f, 24, 38);
  const wireDraw = easeExpo(f, 28, 46);

  const isWeekendActive = f >= 54;
  const t7Flash = easeBack(f, 65, 76);
  const cnFlash = easeBack(f, 70, 81);
  const blinkWave =
    f >= 78 && f <= 106 ? 0.5 + 0.5 * Math.sin(((f - 78) / 14) * Math.PI * 2) : 0;

  const carryProgress = easeIO(f, 104, 115);
  const tileRowY = interpolate(carryProgress, [0, 1], [635, 480]);
  const tileRowScale = interpolate(carryProgress, [0, 1], [1, 1.08]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: fiveY,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: nonCarryOut,
          transform: `translateY(${(1 - nonCarryOut) * -14}px)`,
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            height: 92,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 78,
              fontWeight: 800,
              color: PAPER_ACCENT,
              lineHeight: 1,
              display: 'inline-block',
              transform: `scale(${fivePop * fiveScale})`,
              transformOrigin: 'center center',
              marginRight: interpolate(titleShift, [0, 1], [0, 18]),
            }}
          >
            5
          </span>
          <div
            style={{
              width: duAnWidth,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              opacity: duAnIn,
              transform: `translateY(${(1 - duAnIn) * 14}px)`,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.frauncesNormal,
                fontSize: 74,
                fontWeight: 800,
                color: PAPER_INK,
                letterSpacing: '-1.5px',
                lineHeight: 1,
              }}
            >
              dự án
            </span>
          </div>
        </div>

        {weekendIn > 0 && (
          <div
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 70,
              fontWeight: 700,
              color: PAPER_ACCENT,
              letterSpacing: '-1px',
              lineHeight: 1.08,
              marginTop: 4,
              opacity: weekendIn,
              transform: `translateY(${(1 - weekendIn) * 16}px)`,
            }}
          >
            cho cuối tuần
          </div>
        )}
      </div>

      {/* AI Hub + Dashed Conduits + Traveling Blinking Dots */}
      {f >= 24 && aiWireFadeOut > 0.01 && (
        <div style={{ opacity: aiWireFadeOut }}>
          <svg
            width={1080}
            height={750}
            viewBox="0 0 1080 750"
            style={{ position: 'absolute', top: 0, left: 0 }}
          >
            {TILE_X.map((tx, idx) => {
              const hubX = 540;
              const hubY = 472;
              const endY = 632;
              const ctrlY = 555;
              const d = `M ${hubX} ${hubY} Q ${hubX} ${ctrlY}, ${tx} ${endY}`;
              const pathLen = 460;
              const dashOffset = (1 - wireDraw) * pathLen;

              const tCycle = f >= 34 ? ((f - 34 - idx * 2) % 24) / 24 : -1;
              const validT = tCycle >= 0 && tCycle <= 1 && wireDraw > 0.7;
              const u = Math.max(0, Math.min(1, tCycle));
              const dotX = (1 - u) * (1 - u) * hubX + 2 * (1 - u) * u * hubX + u * u * tx;
              const dotY = (1 - u) * (1 - u) * hubY + 2 * (1 - u) * u * ctrlY + u * u * endY;
              const dotOpacity = validT ? Math.sin(u * Math.PI) : 0;

              return (
                <g key={idx}>
                  <path
                    d={d}
                    fill="none"
                    stroke={PAPER_ACCENT}
                    strokeWidth={3}
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                    strokeOpacity={0.75}
                    strokeDashoffset={dashOffset}
                  />
                  {dotOpacity > 0.02 && (
                    <>
                      <circle cx={dotX} cy={dotY} r={10} fill={PAPER_ACCENT} opacity={dotOpacity * 0.25} />
                      <circle cx={dotX} cy={dotY} r={5} fill={PAPER_ACCENT} opacity={dotOpacity} />
                    </>
                  )}
                </g>
              );
            })}
          </svg>

          <div
            style={{
              position: 'absolute',
              left: 540 - 46,
              top: 380,
              transform: `scale(${aiPop})`,
            }}
          >
            <AiHubTile size={92} />
          </div>
        </div>
      )}

      {/* 7-Day Strip (T2..CN) */}
      {isWeekendActive && nonCarryOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 430,
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            opacity: nonCarryOut,
          }}
        >
          {DAYS.map((day, idx) => {
            const pop = easeBack(f, 54 + idx * 1.8, 66 + idx * 1.8);
            const isT7 = day === 'T7';
            const isCN = day === 'CN';
            const activeAmt = isT7 ? t7Flash : isCN ? cnFlash : 0;
            const mutedAmt = !isT7 && !isCN ? Math.max(t7Flash, cnFlash) : 0;
            const pulseBoost = isT7 || isCN ? blinkWave * 0.06 : 0;
            const boxOpacity = Math.min(1, pop * 1.2) * (1 - mutedAmt * 0.52);

            return (
              <div
                key={day}
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 18,
                  backgroundColor: activeAmt > 0.4 ? PAPER_ACCENT : '#FFFFFF',
                  border:
                    activeAmt > 0.4
                      ? `2px solid ${PAPER_ACCENT}`
                      : '1.5px solid rgba(30, 29, 27, 0.12)',
                  boxShadow:
                    activeAmt > 0.4
                      ? `0 10px 26px rgba(200, 82, 40, ${0.28 + blinkWave * 0.24})`
                      : '0 6px 16px rgba(30, 29, 27, 0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.inter,
                  fontSize: 30,
                  fontWeight: 800,
                  color: activeAmt > 0.4 ? '#FFFFFF' : CARD_INK,
                  opacity: boxOpacity,
                  transform: `scale(${pop * (1 + activeAmt * 0.06 + pulseBoost)})`,
                }}
              >
                {day}
              </div>
            );
          })}
        </div>
      )}

      {/* Five Project Tiles (smooth GSAP back.out pop, carry over at f104..115) */}
      {TILE_KINDS.map((kind, idx) => {
        const pop = easeBack(f, 2 + idx * 3, 15 + idx * 3);
        const wirePulse =
          f >= 40 && f < 56
            ? 1 + 0.06 * Math.max(0, Math.sin(((f - 40 - idx * 2) / 6) * Math.PI))
            : 1;

        return (
          <div
            key={kind}
            style={{
              position: 'absolute',
              left: TILE_X[idx] - 47,
              top: tileRowY,
              transform: `scale(${pop * tileRowScale * wirePulse}) translateY(${(1 - Math.min(1, pop)) * 16}px)`,
              opacity: Math.min(1, pop * 1.5),
            }}
          >
            <ProjectTile kind={kind} size={94} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
