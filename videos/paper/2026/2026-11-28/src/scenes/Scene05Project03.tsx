import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  faCheck,
  faMagnifyingGlass,
  faMoon,
  faRobot,
  faWrench,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import {
  easeBack,
  easeExpo,
  easeIO,
  easeOut,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
} from './common';

const GOOD_ITEMS = [
  { text: 'Hoàn thành đề xuất', at: 92 },
  { text: 'Gửi báo giá', at: 102 },
  { text: 'Đọc sách', at: 112 },
];

const BAD_ITEMS = [
  { text: 'Dọn email', at: 118 },
  { text: 'Ngủ sớm', at: 128 },
];

const WEEK_BARS = [
  { day: 'T2', h: 125, cap: 42 },
  { day: 'T3', h: 148, cap: 55 },
  { day: 'T4', h: 162, cap: 82 }, // Target issue day!
  { day: 'T5', h: 112, cap: 46 },
  { day: 'T6', h: 122, cap: 34 },
  { day: 'T7', h: 138, cap: 48 },
  { day: 'CN', h: 118, cap: 32 },
];

/**
 * Scene 05 — Project 03: Trợ lý tổng kết (794 -> 1007 frames | 26.46s -> 33.56s)
 * Layout follows sample.mp4 1:1:
 * - 5A Title Card + 5B 21:00 Moon & Dual Check-in Cards (local f0..146, FULLSCREEN)
 * - 5C Weekly Bar Chart + Sweeping Magnifying Glass locking onto T4 (local f146..213, SPLIT)
 */
export const Scene05Project03: React.FC = () => {
  const f = useCurrentFrame(); // 0..213 (global 794..1007)

  // === 5A: Title Card (f0..42, FULLSCREEN) ===
  const titleIn = easeBack(f, 0, 14);
  const titleT1 = easeExpo(f, 8, 22);
  const titleT2 = easeExpo(f, 15, 29);
  const titleOut = 1 - easeIO(f, 34, 43);

  // === 5B: 21:00 Check-in (f38..146, FULLSCREEN) ===
  const s5BIn = easeExpo(f, 38, 52);
  const s5BOut = 1 - easeIO(f, 136, 146);
  const bubblePop = easeBack(f, 52, 64);
  const bubbleExpanded = easeExpo(f, 68, 80);
  const cardsUnfold = easeExpo(f, 78, 92);

  // === 5C: Weekly Chart + Magnifying Glass (f144..213, SPLIT) ===
  const s5CIn = easeExpo(f, 144, 156);
  const s5COut = 1 - easeIO(f, 204, 213);
  // Magnifying glass sweeps across T7/CN -> settles onto T4 (index 2)
  const scanMove = easeIO(f, 160, 184);
  const glassX = interpolate(scanMove, [0, 0.45, 1], [690, 560, 395]);
  const t4Locked = easeOut(f, 180, 190);
  const pillPop = easeBack(f, 184, 196);
  const t4Flash = f >= 184 && f <= 204 ? 0.5 + 0.5 * Math.sin(((f - 184) / 8) * Math.PI) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* ================== 5A: TITLE CARD (FULLSCREEN) ================== */}
      {f < 44 && titleOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 430,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: titleOut,
            transform: `scale(${interpolate(titleOut, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 184,
              height: 184,
              borderRadius: 44,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(30,29,27,0.09)',
              boxShadow: '0 14px 32px rgba(30,29,27,0.10)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${titleIn})`,
            }}
          >
            <FaIcon icon={faRobot} size={102} color={PAPER_INK} />
            <div
              style={{
                position: 'absolute',
                right: 16,
                bottom: 16,
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                border: '3px solid #FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon={faCheck} size={17} color="#FFFFFF" />
            </div>
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONTS.frauncesNormal,
              fontSize: 70,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
              lineHeight: 1.08,
              opacity: titleT1,
              transform: `translateY(${(1 - titleT1) * 18}px)`,
            }}
          >
            Trợ lý
          </div>
          <div
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 70,
              fontWeight: 700,
              color: PAPER_ACCENT,
              letterSpacing: '-1px',
              lineHeight: 1.12,
              opacity: titleT2,
              transform: `translateY(${(1 - titleT2) * 18}px)`,
            }}
          >
            tổng kết
          </div>
        </div>
      )}

      {/* ================== 5B: 21:00 CHECK-IN & DUAL CARDS (FULLSCREEN) ================== */}
      {f >= 38 && f < 147 && s5BOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s5BIn * s5BOut,
            transform: `scale(${interpolate(s5BOut, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Compact Top Badge + Moon 21:00 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 260,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.09)',
                boxShadow: '0 8px 20px rgba(30,29,27,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 14,
              }}
            >
              <FaIcon icon={faRobot} size={38} color={PAPER_INK} />
            </div>
            <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 40, fontWeight: 800, color: PAPER_INK, lineHeight: 1.06 }}>
              Trợ lý
            </div>
            <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 40, fontWeight: 700, color: PAPER_ACCENT, lineHeight: 1.06 }}>
              tổng kết
            </div>

            <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
              <FaIcon icon={faMoon} size={58} color="#F59E0B" />
              <span
                style={{
                  fontFamily: FONTS.frauncesItalic,
                  fontSize: 88,
                  fontWeight: 800,
                  color: PAPER_ACCENT,
                  letterSpacing: '-2px',
                  lineHeight: 1,
                }}
              >
                21:00
              </span>
            </div>
          </div>

          {/* Robot Avatar + Blinking "..." -> "Hôm nay ra sao?" */}
          <div
            style={{
              position: 'absolute',
              left: 165,
              top: 580,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: Math.min(1, bubblePop * 1.4),
              transform: `scale(${bubblePop})`,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                backgroundColor: PAPER_INK,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon={faRobot} size={26} color="#FFFFFF" />
            </div>

            <div
              style={{
                padding: '14px 26px',
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.1)',
                boxShadow: '0 8px 20px rgba(30,29,27,0.07)',
                fontFamily: FONTS.inter,
                fontSize: 28,
                fontWeight: 700,
                color: PAPER_INK,
                minWidth: interpolate(bubbleExpanded, [0, 1], [100, 270]),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {bubbleExpanded < 0.45 ? (
                <div style={{ display: 'flex', gap: 8 }}>
                  {[0, 1, 2].map((i) => {
                    const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((f - i * 3) * 0.45));
                    return (
                      <div
                        key={i}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: PAPER_INK,
                          opacity: wave,
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <span>Hôm nay ra sao?</span>
              )}
            </div>
          </div>

          {/* Dual Cards: Trôi chảy vs Chưa ổn */}
          {f >= 78 && (
            <div
              style={{
                position: 'absolute',
                left: 155,
                top: 685,
                width: 770,
                display: 'flex',
                gap: 24,
                opacity: cardsUnfold,
                transform: `translateY(${(1 - cardsUnfold) * 24}px)`,
              }}
            >
              {/* Left Card: Trôi chảy */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 26,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(30,29,27,0.09)',
                  boxShadow: '0 16px 36px rgba(30,29,27,0.08)',
                  padding: '24px 24px 28px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: '#10B981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FaIcon icon={faCheck} size={18} color="#FFFFFF" />
                  </div>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 800, color: CARD_INK }}>
                    Trôi chảy
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {GOOD_ITEMS.map((item) => {
                    const p = easeBack(f, item.at, item.at + 12);
                    return (
                      <div
                        key={item.text}
                        style={{
                          padding: '12px 16px',
                          borderRadius: 14,
                          backgroundColor: '#ECFDF5',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          fontFamily: FONTS.inter,
                          fontSize: 23,
                          fontWeight: 700,
                          color: '#065F46',
                          opacity: Math.min(1, p * 1.4),
                          transform: `scale(${0.9 + p * 0.1})`,
                        }}
                      >
                        <FaIcon icon={faCheck} size={16} color="#10B981" />
                        <span>{item.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Card: Chưa ổn */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 26,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(30,29,27,0.09)',
                  boxShadow: '0 16px 36px rgba(30,29,27,0.08)',
                  padding: '24px 24px 28px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: PAPER_ACCENT,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FaIcon icon={faXmark} size={18} color="#FFFFFF" />
                  </div>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 800, color: CARD_INK }}>
                    Chưa ổn
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {BAD_ITEMS.map((item) => {
                    const p = easeBack(f, item.at, item.at + 12);
                    return (
                      <div
                        key={item.text}
                        style={{
                          padding: '12px 16px',
                          borderRadius: 14,
                          backgroundColor: '#FEF2F2',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          fontFamily: FONTS.inter,
                          fontSize: 23,
                          fontWeight: 700,
                          color: '#991B1B',
                          opacity: Math.min(1, p * 1.4),
                          transform: `scale(${0.9 + p * 0.1})`,
                        }}
                      >
                        <FaIcon icon={faXmark} size={16} color="#DC2626" />
                        <span>{item.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================== 5C: WEEKLY BAR CHART + MAGNIFYING GLASS (SPLIT) ================== */}
      {f >= 144 && s5COut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s5CIn * s5COut,
            transform: `scale(${interpolate(s5COut, [0, 1], [0.96, 1])})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 225,
              textAlign: 'center',
              fontFamily: FONTS.frauncesNormal,
              fontSize: 64,
              fontWeight: 800,
              color: PAPER_INK,
              letterSpacing: '-1.5px',
            }}
          >
            Tuần này
          </div>

          {/* 7 Bars */}
          <div
            style={{
              position: 'absolute',
              left: 190,
              top: 345,
              width: 700,
              height: 230,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              paddingBottom: 38,
            }}
          >
            {WEEK_BARS.map((bar, idx) => {
              const rise = easeExpo(f, 146 + idx * 1.5, 158 + idx * 1.5);
              const isT4 = bar.day === 'T4';
              const dimAmt = isT4 ? 0 : t4Locked * 0.65;
              const barScale = isT4 ? 1 + t4Flash * 0.05 : 1;

              return (
                <div
                  key={bar.day}
                  style={{
                    width: 68,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: 1 - dimAmt,
                    transform: `scale(${barScale})`,
                  }}
                >
                  <div
                    style={{
                      width: 62,
                      height: bar.h * rise,
                      borderRadius: '12px 12px 6px 6px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/* Top terracotta overload cap */}
                    <div
                      style={{
                        height: bar.cap,
                        backgroundColor: isT4 && t4Locked > 0.3 ? PAPER_ACCENT : '#E6B8A2',
                      }}
                    />
                    {/* Lower carbon block */}
                    <div
                      style={{
                        flex: 1,
                        backgroundColor: isT4 && t4Locked > 0.3 ? PAPER_ACCENT : PAPER_INK,
                        opacity: isT4 && t4Locked > 0.3 ? 0.85 : 1,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.inter,
                      fontSize: 22,
                      fontWeight: isT4 ? 800 : 700,
                      color: isT4 && t4Locked > 0.3 ? PAPER_ACCENT : PAPER_INK,
                    }}
                  >
                    {bar.day}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sweeping Magnifying Glass */}
          <div
            style={{
              position: 'absolute',
              left: glassX,
              top: 355,
              transform: 'rotate(-8deg)',
              filter: 'drop-shadow(0 10px 18px rgba(30,29,27,0.22))',
            }}
          >
            <FaIcon icon={faMagnifyingGlass} size={118} color={PAPER_ACCENT} />
          </div>

          {/* Callout Pill under T4 */}
          {f >= 184 && (
            <div
              style={{
                position: 'absolute',
                left: 315,
                top: 645,
                width: 450,
                padding: '16px 26px',
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${PAPER_ACCENT}`,
                boxShadow: '0 14px 32px rgba(200,82,40,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                opacity: Math.min(1, pillPop * 1.4),
                transform: `scale(${pillPop})`,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: PAPER_ACCENT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FaIcon icon={faWrench} size={20} color="#FFFFFF" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 700, color: PAPER_ACCENT }}>
                  Tuần sau
                </div>
                <div style={{ fontFamily: FONTS.inter, fontSize: 26, fontWeight: 800, color: CARD_INK }}>
                  Bớt họp T4
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
