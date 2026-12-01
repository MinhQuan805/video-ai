import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { faEnvelope, faSun } from '@fortawesome/free-solid-svg-icons';
import {
  AiHubTile,
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
  ProjectTile,
} from './common';

const APPS = [
  { name: 'Calendar', icon: 'icon/google-calendar.png', x: 255, startFrame: 72 },
  { name: 'Gmail', icon: 'icon/Gmail.png', x: 540, startFrame: 94 },
  { name: 'Notion', icon: 'icon/notion.png', x: 825, startFrame: 110 },
];

const TODOS = [
  { label: 'Chạy bộ', checkAt: 175 },
  { label: 'Gửi báo giá', checkAt: 189 },
  { label: 'Đọc sách', checkAt: 203 },
];

/**
 * Scene 03 — Project 01: Bảng điều khiển cuộc sống (232 -> 472 frames | 7.72s -> 15.74s, SPLIT)
 */
export const Scene03Project01: React.FC = () => {
  const f = useCurrentFrame(); // 0..240 (global 232..472)

  // === 3A: Title Card (f0..56) ===
  const titleIn = easeBack(f, 0, 14);
  const titleText1 = easeExpo(f, 10, 24);
  const titleText2 = easeExpo(f, 18, 32);
  const titleOut = 1 - easeIO(f, 46, 56);

  // === 3B: App Connectors -> AI Hub (f52..135) ===
  const hubIn = easeBack(f, 52, 66);
  const hubOut = 1 - easeIO(f, 126, 135);

  // === 3C: 7:00 Summary Card (f132..240) ===
  const summaryIn = easeExpo(f, 132, 146);
  const cardUnfold = easeExpo(f, 152, 170);
  const summaryOut = 1 - easeIO(f, 230, 240);
  const sunRotate = (f - 132) * 1.4;
  const redDotPulse =
    f >= 165 ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(((f - 165) / 8) * Math.PI)) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== SUB-BEAT 3A: TITLE CARD ================== */}
      {f < 57 && titleOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 265,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: titleOut,
            transform: `scale(${interpolate(titleOut, [0, 1], [0.94, 1])})`,
          }}
        >

          <div style={{ transform: `scale(${titleIn})` }}>
            <ProjectTile kind="dashboard" size={184} />
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: 'center',
              fontFamily: FONTS.frauncesNormal,
              fontSize: 66,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
              lineHeight: 1.08,
              opacity: titleText1,
              transform: `translateY(${(1 - titleText1) * 18}px)`,
            }}
          >
            Bảng điều khiển
          </div>
          <div
            style={{
              textAlign: 'center',
              fontFamily: FONTS.frauncesItalic,
              fontSize: 66,
              fontWeight: 700,
              color: PAPER_ACCENT,
              letterSpacing: '-1px',
              lineHeight: 1.12,
              opacity: titleText2,
              transform: `translateY(${(1 - titleText2) * 18}px)`,
            }}
          >
            cuộc sống
          </div>
        </div>
      )}

      {/* ================== SUB-BEAT 3B: CONNECTORS ================== */}
      {f >= 52 && f < 136 && hubOut > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, opacity: hubOut }}>
          <svg width={1080} height={820} viewBox="0 0 1080 820" style={{ position: 'absolute', top: 0, left: 0 }}>
            {APPS.map((app, idx) => {
              const wireDraw = easeExpo(f, app.startFrame + 3, app.startFrame + 18);
              const startY = 435;
              const endX = 540;
              const endY = 642;
              const ctrlY = 550;
              const d = `M ${app.x} ${startY} Q ${app.x} ${ctrlY}, ${endX} ${endY}`;
              const pathLen = 420;
              const dashOffset = (1 - wireDraw) * pathLen;

              // Pulsing blinking dot flowing down into AI Hub
              const cycle = f >= app.startFrame + 10 ? ((f - app.startFrame - 10 - idx * 3) % 20) / 20 : -1;
              const u = Math.max(0, Math.min(1, cycle));
              const showDot = cycle >= 0 && wireDraw > 0.65;
              const dotX = (1 - u) * (1 - u) * app.x + 2 * (1 - u) * u * app.x + u * u * endX;
              const dotY = (1 - u) * (1 - u) * startY + 2 * (1 - u) * u * ctrlY + u * u * endY;
              const dotOp = showDot ? Math.sin(u * Math.PI) : 0;

              return (
                <g key={app.name}>
                  <path
                    d={d}
                    fill="none"
                    stroke={PAPER_ACCENT}
                    strokeWidth={3.5}
                    strokeDasharray="7 8"
                    strokeLinecap="round"
                    strokeOpacity={0.78}
                    strokeDashoffset={dashOffset}
                  />
                  {dotOp > 0.02 && (
                    <>
                      <circle cx={dotX} cy={dotY} r={11} fill={PAPER_ACCENT} opacity={dotOp * 0.24} />
                      <circle cx={dotX} cy={dotY} r={5.5} fill={PAPER_ACCENT} opacity={dotOp} />
                    </>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 3 App Tiles */}
          {APPS.map((app) => {
            const pop = easeBack(f, app.startFrame, app.startFrame + 14);
            return (
              <div
                key={app.name}
                style={{
                  position: 'absolute',
                  left: app.x - 56,
                  top: 325,
                  width: 112,
                  height: 112,
                  borderRadius: 26,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(30,29,27,0.08)',
                  boxShadow: '0 12px 28px rgba(30,29,27,0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: Math.min(1, pop * 1.4),
                  transform: `scale(${pop}) translateY(${(1 - Math.min(1, pop)) * 16}px)`,
                }}
              >
                <Img
                  src={staticFile(app.icon)}
                  style={{ width: 64, height: 64, objectFit: 'contain' }}
                />
              </div>
            );
          })}

          {/* Central AI Hub */}
          <div
            style={{
              position: 'absolute',
              left: 540 - 54,
              top: 640,
              transform: `scale(${hubIn})`,
              opacity: Math.min(1, hubIn * 1.4),
            }}
          >
            <AiHubTile size={108} />
          </div>
        </div>
      )}

      {/* ================== SUB-BEAT 3C: 7:00 MORNING SUMMARY ================== */}
      {f >= 132 && summaryOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: summaryOut,
            transform: `scale(${interpolate(summaryOut, [0, 1], [0.96, 1])})`,
          }}
        >
          {/* Header: [AI Tile] + Sun + 7:00 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 245,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              opacity: summaryIn,
              transform: `translateY(${(1 - summaryIn) * 16}px)`,
            }}
          >
            <AiHubTile size={76} />
            <div style={{ transform: `rotate(${sunRotate}deg)` }}>
              <FaIcon icon={faSun} size={46} color={PAPER_ACCENT} />
            </div>
            <div
              style={{
                fontFamily: FONTS.frauncesItalic,
                fontSize: 82,
                fontWeight: 800,
                color: PAPER_ACCENT,
                letterSpacing: '-2px',
                lineHeight: 1,
              }}
            >
              7:00
            </div>
          </div>

          {/* Unfolding Paper Summary Card */}
          <div
            style={{
              position: 'absolute',
              left: 165,
              top: 380,
              width: 750,
              borderRadius: 28,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(30,29,27,0.09)',
              boxShadow: '0 18px 42px rgba(30,29,27,0.10)',
              padding: '28px 34px',
              boxSizing: 'border-box',
              transformOrigin: 'top center',
              transform: `scaleY(${cardUnfold})`,
              opacity: Math.min(1, cardUnfold * 1.5),
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 4 }}>
              <FaIcon icon={faSun} size={26} color={PAPER_ACCENT} />
              <span
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 30,
                  fontWeight: 800,
                  color: CARD_INK,
                }}
              >
                Chào buổi sáng
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.inter,
                fontSize: 22,
                fontWeight: 600,
                color: 'rgba(30,29,27,0.45)',
                marginLeft: 40,
                marginBottom: 20,
              }}
            >
              Thứ Bảy, 28/11
            </div>

            <div style={{ height: 1.5, backgroundColor: 'rgba(30,29,27,0.08)', marginBottom: 20 }} />

            {/* 2 Columns: Todos & Calendar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 28, marginBottom: 22 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                {TODOS.map((item) => {
                  const checked = easeBack(f, item.checkAt, item.checkAt + 11);
                  return (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          border: checked > 0.4 ? 'none' : '2px solid rgba(30,29,27,0.22)',
                          backgroundColor: checked > 0.4 ? '#10B981' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transform: `scale(${0.92 + checked * 0.08})`,
                        }}
                      >
                        {checked > 0.4 && <FaIcon icon="check" size={16} color="#FFFFFF" />}
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.inter,
                          fontSize: 25,
                          fontWeight: 600,
                          color: CARD_INK,
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 250 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 800, color: PAPER_ACCENT }}>
                    09:00
                  </span>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 600, color: CARD_INK }}>
                    Họp nhóm
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 800, color: PAPER_ACCENT }}>
                    14:30
                  </span>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 600, color: CARD_INK }}>
                    Nha sĩ
                  </span>
                </div>
              </div>
            </div>

            <div style={{ height: 1.5, backgroundColor: 'rgba(30,29,27,0.08)', marginBottom: 18 }} />

            {/* Bottom Email Row with Blinking Red Dot */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <FaIcon icon={faEnvelope} size={24} color="rgba(30,29,27,0.55)" />
                <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 600, color: CARD_INK }}>
                  Anh Minh: chốt hợp đồng
                </span>
              </div>
              <div style={{ position: 'relative', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div
                  style={{
                    position: 'absolute',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: '#DC2626',
                    opacity: redDotPulse * 0.28,
                    transform: `scale(${0.8 + redDotPulse * 0.6})`,
                  }}
                />
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: '#DC2626',
                    opacity: 0.4 + redDotPulse * 0.6,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
