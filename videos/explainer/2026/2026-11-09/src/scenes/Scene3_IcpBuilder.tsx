import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { motionProgress, riseIn, typedSlice, windowEntranceStyle } from '../motion';

export const Scene3_IcpBuilder: React.FC = () => {
  const frame = useCurrentFrame();

  const switchFrame = 98;
  const swap = motionProgress(frame, switchFrame, 16);
  const cursorBlink = Math.floor(frame / 5) % 2 === 0;

  // Sequential typing commands across Part 1 (frames 0..98)
  const cmdSetup = typedSlice('set up Harvey for me', frame, 6, 20);
  const cmdClone = typedSlice('Bash(git clone ethanplusai/harvey)', frame, 21, 35);
  const cmdPip = typedSlice('Bash(pip install -e .)', frame, 38, 49);
  const cmdAnswer = typedSlice('Phần mềm đặt lịch tự động cho nha khoa & phòng khám', frame, 57, 88);

  const terminalIn = windowEntranceStyle(frame, 0, 20, 52);
  const icpIn = windowEntranceStyle(frame, switchFrame, 20, 56);

  return (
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
        zIndex: 20,
      }}
    >
      <div style={{ width: 980, height: '100%', display: 'grid', alignItems: 'center' }}>
        {/* PART 1: macOS Dark Terminal Window with sequential typing */}
        {swap < 1 && (
          <div
            style={{
              width: 980,
              gridArea: '1 / 1',
              opacity: (terminalIn.opacity as number) * (1 - swap),
              transform: `${terminalIn.transform} translateY(${-76 * swap}px) scale(${1 - 0.04 * swap})`,
            }}
          >
            <MacWindow width={980} dark title="claude -- ~/harvey">
              <div
                style={{
                  padding: '36px 42px',
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  lineHeight: 1.65,
                  color: '#F3F4F6',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                {/* Header using icon from public/icon */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6, ...riseIn(frame, 2, 16, 12) }}>
                  <Img src={staticFile('icon/claude.png')} style={{ width: 32, height: 32, objectFit: 'contain' }} />
                  <span style={{ fontWeight: 800, fontSize: 30, color: '#FFFFFF' }}>Claude Code</span>
                  <span style={{ color: '#9CA3AF', fontSize: 23 }}>~/harvey</span>
                </div>

                {/* Typed Prompt 1 */}
                <div style={{ color: '#E5E7EB', fontSize: 26, ...riseIn(frame, 5, 12, 10) }}>
                  &gt; {cmdSetup.visible}
                  {cmdSetup.active && cursorBlink && <span style={{ color: '#60A5FA' }}>▌</span>}
                </div>

                {/* Typed Bash 1 */}
                {cmdClone.started && (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#D97706' }} />
                      <span style={{ color: '#D1D5DB', fontSize: 25 }}>
                        {cmdClone.visible}
                        {cmdClone.active && cursorBlink && <span style={{ color: '#60A5FA' }}>▌</span>}
                      </span>
                    </div>
                    <div style={{ paddingLeft: 26, color: '#10B981', fontSize: 24, ...riseIn(frame, 35, 12, 10) }}>
                      ↳ Cloning into &apos;harvey&apos;... done · 100%
                    </div>
                  </>
                )}

                {/* Typed Bash 2 */}
                {cmdPip.started && (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#D97706' }} />
                      <span style={{ color: '#D1D5DB', fontSize: 25 }}>
                        {cmdPip.visible}
                        {cmdPip.active && cursorBlink && <span style={{ color: '#60A5FA' }}>▌</span>}
                      </span>
                    </div>
                    <div style={{ paddingLeft: 26, color: '#10B981', fontSize: 24, ...riseIn(frame, 49, 12, 10) }}>
                      ↳ Successfully installed harvey-0.3.0
                    </div>
                  </>
                )}

                {/* Claude Interactive Question + Live Typed Business Answer */}
                {frame >= 51 && (
                  <>
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12, color: '#FCD34D', ...riseIn(frame, 51, 14, 10) }}>
                      <span>●</span>
                      <span style={{ fontWeight: 700, fontSize: 27 }}>Doanh nghiệp của bạn làm gì?</span>
                    </div>

                    <div style={{ paddingLeft: 24, color: '#60A5FA', fontWeight: 600, fontSize: 25, ...riseIn(frame, 56, 10, 8) }}>
                      &gt; {cmdAnswer.visible}
                      {frame >= 57 && cursorBlink && <span style={{ color: '#FFFFFF' }}>▌</span>}
                    </div>

                    {frame >= 88 && (
                      <div style={{ paddingLeft: 24, color: '#34D399', fontSize: 23, ...riseIn(frame, 88, 10, 8) }}>
                        ↳ Đang khởi tạo Chân dung Khách hàng (ICP)...
                      </div>
                    )}
                  </>
                )}
              </div>
            </MacWindow>
          </div>
        )}

        {/* PART 2: Ideal Customer Profile Card with 5 Sections matching Image 1 */}
        {frame >= switchFrame && (
          <div
            style={{
              width: 980,
              gridArea: '1 / 1',
              ...icpIn,
            }}
          >
            <div
              style={{
                width: 980,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '2px solid #2785f5',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Royal Blue App Header Banner matching Image 1 */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #1D64EC 0%, #2B7BFF 100%)',
                  padding: '18px 34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: '#FFFFFF',
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 32, fontWeight: 900, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
                    Harvey
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 500, opacity: 0.88, marginTop: 2 }}>
                    Always Be Closing
                  </div>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    backgroundColor: 'rgba(255, 255, 255, 0.16)',
                    border: '1.5px solid rgba(255, 255, 255, 0.35)',
                    padding: '10px 22px',
                    borderRadius: 24,
                    fontFamily: FONTS.inter,
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  <FaIcon icon="building" size={18} color="#FFFFFF" />
                  <span>Bookwell</span>
                </div>
              </div>

              {/* ICP Body with 5 Fade-in Section Cards */}
              <div style={{ padding: '26px 34px 30px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Header Row: Title + Outer-Ring ICP Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, switchFrame + 2, 18, 14) }}>
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 40, fontWeight: 900, color: '#111827', letterSpacing: '-0.8px' }}>
                      Ideal customer profile
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.inter, fontSize: 20, color: '#6B7280', marginTop: 4, fontWeight: 600 }}>
                      <FaIcon icon="building" size={18} color="#9CA3AF" />
                      <span>Bookwell · Đặt lịch hẹn online cho nha khoa &amp; phòng khám</span>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: 5,
                      borderRadius: 28,
                      border: '4px solid #2563EB',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#F97316',
                        color: '#FFFFFF',
                        fontFamily: FONTS.inter,
                        fontSize: 24,
                        fontWeight: 900,
                        padding: '8px 22px',
                        borderRadius: 22,
                      }}
                    >
                      ICP
                    </div>
                  </div>
                </div>

                {/* Card 1: Lĩnh vực (Industries) */}
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderRadius: 20,
                    border: '1.5px solid #F1F5F9',
                    padding: '15px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    ...riseIn(frame, switchFrame + 8, 20, 14),
                  }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: '#FFEDD5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaIcon icon="tooth" size={26} color="#EA580C" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#64748B' }}>
                      Lĩnh vực (Industries)
                    </span>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      {[
                        { label: '• Nha Khoa', bg: '#FFEDD5', color: '#C2410C' },
                        { label: '• Thẩm Mỹ Viện', bg: '#E0F2FE', color: '#0369A1' },
                        { label: '• Phòng Khám', bg: '#F3E8FF', color: '#7E22CE' },
                      ].map((item) => (
                        <span
                          key={item.label}
                          style={{
                            backgroundColor: item.bg,
                            color: item.color,
                            fontFamily: FONTS.inter,
                            fontSize: 22,
                            fontWeight: 700,
                            padding: '7px 18px',
                            borderRadius: 12,
                          }}
                        >
                          {item.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 2: Thành phố (Cities) */}
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderRadius: 20,
                    border: '1.5px solid #F1F5F9',
                    padding: '15px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    ...riseIn(frame, switchFrame + 16, 20, 14),
                  }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: '#DBEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaIcon icon="location-dot" size={26} color="#2563EB" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#64748B' }}>
                      Thành phố (Cities)
                    </span>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      {['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng'].map((city) => (
                        <span
                          key={city}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: '#FFFFFF',
                            color: '#1E293B',
                            fontFamily: FONTS.inter,
                            fontSize: 22,
                            fontWeight: 700,
                            padding: '7px 18px',
                            borderRadius: 12,
                            border: '1.5px solid #E2E8F0',
                          }}
                        >
                          <FaIcon icon="location-dot" size={18} color="#2563EB" />
                          <span>{city}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 3: Quy mô (Company size) */}
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderRadius: 20,
                    border: '1.5px solid #F1F5F9',
                    padding: '15px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    ...riseIn(frame, switchFrame + 24, 20, 14),
                  }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaIcon icon="users" size={26} color="#7C3AED" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#64748B' }}>
                      Quy mô (Company size)
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                      <span
                        style={{
                          backgroundColor: '#F3E8FF',
                          color: '#6D28D9',
                          fontFamily: FONTS.inter,
                          fontSize: 22,
                          fontWeight: 800,
                          padding: '7px 18px',
                          borderRadius: 12,
                        }}
                      >
                        5–50 nhân sự
                      </span>
                      {/* 5 Ascending Signal Bars matching Image 1 */}
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 34 }}>
                        {[12, 18, 25, 30, 34].map((h, i) => {
                          const barReveal = interpolate(frame, [switchFrame + 26 + i * 2, switchFrame + 32 + i * 2], [0.2, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp',
                          });
                          return (
                            <div
                              key={i}
                              style={{
                                width: 16,
                                height: h * barReveal,
                                borderRadius: 4,
                                backgroundColor: i < 3 ? (i === 2 ? '#6D28D9' : '#8B5CF6') : '#E2E8F0',
                              }}
                            />
                          );
                        })}
                      </div>
                      <span style={{ fontFamily: FONTS.inter, fontSize: 19, fontWeight: 600, color: '#64748B' }}>
                        đội ngũ nhỏ, địa phương
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 4: Người ra quyết định (Decision maker) */}
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderRadius: 20,
                    border: '1.5px solid #F1F5F9',
                    padding: '15px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    ...riseIn(frame, switchFrame + 32, 20, 14),
                  }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaIcon icon="user-tie" size={26} color="#059669" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#64748B' }}>
                      Người ra quyết định (Decision maker)
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {[
                          { text: 'TĐ', bg: '#E0E7FF', color: '#3730A3' },
                          { text: 'NL', bg: '#FFEDD5', color: '#C2410C' },
                          { text: 'LH', bg: '#DCFCE7', color: '#166534' },
                        ].map((av) => (
                          <div
                            key={av.text}
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: '50%',
                              backgroundColor: av.bg,
                              color: av.color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: FONTS.inter,
                              fontSize: 16,
                              fontWeight: 800,
                            }}
                          >
                            {av.text}
                          </div>
                        ))}
                      </div>
                      <span
                        style={{
                          backgroundColor: '#ECFDF5',
                          color: '#047857',
                          fontFamily: FONTS.inter,
                          fontSize: 22,
                          fontWeight: 800,
                          padding: '7px 18px',
                          borderRadius: 12,
                        }}
                      >
                        Chủ phòng khám (Owner)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 5: Tín hiệu mua hàng (Buying signals) */}
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderRadius: 20,
                    border: '1.5px solid #F1F5F9',
                    padding: '15px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    ...riseIn(frame, switchFrame + 40, 20, 14),
                  }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaIcon icon="bolt" size={26} color="#D97706" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#64748B' }}>
                      Tín hiệu mua hàng (Buying signals)
                    </span>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                          backgroundColor: '#ECFDF5',
                          color: '#065F46',
                          fontFamily: FONTS.inter,
                          fontSize: 22,
                          fontWeight: 800,
                          padding: '8px 18px',
                          borderRadius: 12,
                        }}
                      >
                        <FaIcon icon="check" size={18} color="#059669" />
                        <span>Chưa có đặt hẹn online</span>
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                          backgroundColor: '#ECFDF5',
                          color: '#065F46',
                          fontFamily: FONTS.inter,
                          fontSize: 22,
                          fontWeight: 800,
                          padding: '8px 18px',
                          borderRadius: 12,
                        }}
                      >
                        <FaIcon icon="check" size={18} color="#059669" />
                        <span>Đang chạy quảng cáo</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

