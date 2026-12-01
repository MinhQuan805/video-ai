import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  PAPER_INK,
  ProjectTile,
  ProjectTileKind,
  springVal,
} from './common';

const TILE_KINDS: ProjectTileKind[] = ['dashboard', 'folder', 'checklist', 'brand', 'books'];
const START_TILE_X = [176, 358, 540, 722, 904];

const PAN_OFFSETS = [
  { dx: 185, dy: -115, rot: -6 },
  { dx: 280, dy: -112, rot: 5 },
  { dx: 232, dy: -188, rot: -3 },
  { dx: 145, dy: -195, rot: 7 },
  { dx: 318, dy: -192, rot: -5 },
];

/**
 * Scene 02 — Payoff (115 -> 232 frames | 3.84s -> 7.72s, FULLSCREEN MOTION)
 * Silky GSAP curves + critically damped seesaw physics.
 */
export const Scene02Payoff: React.FC = () => {
  const f = useCurrentFrame(); // 0..117 (global 115..232)

  // === SUB-BEAT 2A (f0..57) ===
  const sub2AOut = 1 - easeIO(f, 48, 57);
  const headLine1 = easeExpo(f, 0, 14);
  const headLine2 = easeExpo(f, 31, 44);

  const scaleIn = easeExpo(f, 12, 26);
  const dropImpact = springVal(f, 29, { damping: 16, mass: 1.05, stiffness: 135 });
  const beamAngle = interpolate(dropImpact, [0, 1], [-10, 13]);
  const beamRad = (beamAngle * Math.PI) / 180;

  const pivotX = 540;
  const pivotY = 955;
  const armLen = 250;
  const leftPanX = pivotX - Math.cos(beamRad) * armLen;
  const leftPanY = pivotY - Math.sin(beamRad) * armLen;
  const rightPanY = pivotY + Math.sin(beamRad) * armLen;

  // === SUB-BEAT 2B (f52..117) ===
  const sub2BVisible = f >= 52;
  const sub2BOut = 1 - easeIO(f, 107, 117);
  const header95Pop = easeBack(f, 70, 84);
  const highlightProgress = easeOut(f, 76, 88);
  const youHereIn = easeExpo(f, 82, 93);
  const top5Blink =
    f >= 86 && f <= 110 ? 0.5 + 0.5 * Math.sin(((f - 86) / 10) * Math.PI * 2) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== SUB-BEAT 2A ================== */}
      {f < 58 && sub2AOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: sub2AOut,
            transform: `scale(${interpolate(sub2AOut, [0, 1], [0.95, 1])})`,
          }}
        >
          <div style={{ position: 'absolute', left: 0, right: 0, top: 255, textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONTS.frauncesNormal,
                fontSize: 74,
                fontWeight: 800,
                color: PAPER_INK,
                letterSpacing: '-1.5px',
                lineHeight: 1.1,
                opacity: headLine1,
                transform: `translateY(${(1 - headLine1) * 18}px)`,
              }}
            >
              Học qua làm,
            </div>
            {headLine2 > 0 && (
              <div
                style={{
                  fontFamily: FONTS.frauncesItalic,
                  fontSize: 74,
                  fontWeight: 700,
                  color: PAPER_ACCENT,
                  letterSpacing: '-1px',
                  lineHeight: 1.12,
                  marginTop: 6,
                  opacity: headLine2,
                  transform: `translateY(${(1 - headLine2) * 18}px)`,
                }}
              >
                hơn khoá học
              </div>
            )}
          </div>

          <div
            style={{
              opacity: scaleIn,
              transform: `translateY(${(1 - scaleIn) * 55}px)`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: leftPanX - 135,
                top: leftPanY - 160,
                width: 270,
                height: 168,
                transform: `rotate(${beamAngle}deg)`,
                transformOrigin: 'center bottom',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  top: -12,
                  width: 242,
                  height: 148,
                  borderRadius: 22,
                  backgroundColor: '#D6E4F0',
                  border: '2px solid rgba(30,29,27,0.10)',
                  transform: 'rotate(-6deg)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 12,
                  width: 268,
                  height: 152,
                  borderRadius: 24,
                  backgroundColor: '#E8F0F7',
                  border: '2px solid rgba(74, 127, 181, 0.25)',
                  boxShadow: '0 14px 30px rgba(30, 29, 27, 0.10)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#4A7FB5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FaIcon icon="play" size={18} color="#FFFFFF" />
                </div>
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#2B4C6F',
                  }}
                >
                  Khoá học
                </div>
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                left: pivotX - 280,
                top: pivotY - 7,
                width: 560,
                height: 14,
                borderRadius: 7,
                backgroundColor: PAPER_INK,
                transform: `rotate(${beamAngle}deg)`,
                transformOrigin: 'center center',
              }}
            />

            <svg
              width={130}
              height={110}
              viewBox="0 0 130 110"
              style={{ position: 'absolute', left: pivotX - 65, top: pivotY - 4 }}
            >
              <polygon
                points="65,4 122,106 8,106"
                fill={PAPER_INK}
                stroke={PAPER_INK}
                strokeLinejoin="round"
                strokeWidth={8}
              />
            </svg>
          </div>

          {TILE_KINDS.map((kind, idx) => {
            const checkPop = easeBack(f, 3 + idx * 3, 14 + idx * 3);
            const dropT = easeIO(f, 20 + idx * 1.8, 34 + idx * 1.8);

            const startX = START_TILE_X[idx] - 47;
            const startY = 480;
            const target = PAN_OFFSETS[idx];
            const endX = pivotX + target.dx - 44;
            const endY = rightPanY + target.dy;

            const x = interpolate(dropT, [0, 1], [startX, endX]);
            const y = interpolate(dropT, [0, 1], [startY, endY]);
            const scale = interpolate(dropT, [0, 1], [1.08, 0.92]);
            const rot = interpolate(dropT, [0, 1], [0, target.rot]);

            return (
              <div
                key={kind}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  transform: `scale(${scale}) rotate(${rot}deg)`,
                }}
              >
                <ProjectTile kind={kind} size={94} checked checkProgress={checkPop} />
              </div>
            );
          })}
        </div>
      )}

      {/* ================== SUB-BEAT 2B ================== */}
      {sub2BVisible && sub2BOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: sub2BOut,
            transform: `scale(${interpolate(sub2BOut, [0, 1], [0.96, 1])})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 390,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              opacity: Math.min(1, header95Pop * 1.3),
              transform: `scale(${0.78 + header95Pop * 0.22})`,
            }}
          >
            <AiHubTile size={112} />
            <div
              style={{
                fontFamily: FONTS.frauncesItalic,
                fontSize: 138,
                fontWeight: 800,
                color: PAPER_ACCENT,
                letterSpacing: '-3px',
                lineHeight: 1,
              }}
            >
              95%
            </div>
          </div>

          {youHereIn > 0 && (
            <div
              style={{
                position: 'absolute',
                left: 550,
                top: 572,
                width: 280,
                textAlign: 'center',
                fontFamily: FONTS.inter,
                fontSize: 28,
                fontWeight: 800,
                color: PAPER_ACCENT,
                opacity: youHereIn,
                transform: `translateY(${(1 - youHereIn) * 10 - top5Blink * 4}px)`,
              }}
            >
              Bạn ở đây
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              left: 245,
              top: 625,
              width: 590,
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: '16px 14px',
            }}
          >
            {Array.from({ length: 100 }).map((_, idx) => {
              const row = Math.floor(idx / 10);
              const col = idx % 10;
              const isTop5 = row === 0 && col >= 5;

              const waveDelay = 53 + (row + col) * 0.9;
              const appear = easeOut(f, waveDelay, waveDelay + 8);
              const top5Pop = isTop5 ? easeBack(f, 76 + (col - 5) * 1.8, 88 + (col - 5) * 1.8) : 0;

              const color = isTop5 && highlightProgress > 0.3 ? PAPER_ACCENT : '#6E6A63';
              const iconOpacity = isTop5
                ? appear * (1 - (1 - highlightProgress) * 0.15)
                : appear * (1 - highlightProgress * 0.68);
              const iconScale = isTop5
                ? appear * (1 + top5Pop * 0.15 + top5Blink * 0.09)
                : appear;

              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: iconOpacity,
                    transform: `scale(${iconScale})`,
                    filter:
                      isTop5 && top5Blink > 0.1
                        ? `drop-shadow(0 0 ${Math.round(8 * top5Blink)}px rgba(200,82,40,0.45))`
                        : undefined,
                  }}
                >
                  <FaIcon icon="user" size={34} color={color} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
