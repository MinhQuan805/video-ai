import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { motionProgress, riseIn, snapProgress, windowEntranceStyle } from '../motion';

const COHORT_FILTERS = [
  { label: 'Chưa có đặt hẹn online', count: 15 },
  { label: 'Đang chạy Meta Ads', count: 5 },
  { label: 'Đã có website riêng', count: 9 },
  { label: 'Đánh giá > 4.5 sao', count: 11 },
];

const COHORT_CLINICS = [
  { name: 'Bright Smile Dental', cat: 'Nha Khoa · TP. Hồ Chí Minh', keepAtFinal: true },
  { name: 'Nha Khoa Kim', cat: 'Nha Khoa · TP. Hồ Chí Minh', keepAtFinal: true },
  { name: 'Peace Dentistry', cat: 'Nha Khoa · TP. Hồ Chí Minh', keepAtFinal: false },
  { name: 'Nha Khoa Paris', cat: 'Nha Khoa · Hà Nội', keepAtFinal: true },
  { name: 'Nha Khoa Flora', cat: 'Nha Khoa · TP. Hồ Chí Minh', keepAtFinal: false },
  { name: 'Nha Khoa Đông Nam', cat: 'Nha Khoa · Đà Nẵng', keepAtFinal: true },
];

export const Scene5_CohortQualification: React.FC = () => {
  const frame = useCurrentFrame();

  const switchFrame = 149;
  const swap = motionProgress(frame, switchFrame, 16);

  // Cursor click timeline inside Part 2
  const click1Frame = switchFrame + 24; // 173
  const click2Frame = switchFrame + 54; // 203

  const firstFilter = snapProgress(frame, click1Frame, 10);
  const secondFilter = snapProgress(frame, click2Frame, 10);
  const matches = Math.round(24 - 9 * firstFilter - 11 * secondFilter);

  // Cursor movement: enters to Card 1 -> clicks -> glides to Card 2 -> clicks
  const moveTo1 = motionProgress(frame, switchFrame + 8, 15);
  const moveTo2 = motionProgress(frame, click1Frame + 8, 18);
  const cursorX =
    frame < click1Frame + 8
      ? interpolate(moveTo1, [0, 1], [520, 260])
      : interpolate(moveTo2, [0, 1], [260, 715]);
  const cursorY =
    frame < click1Frame + 8
      ? interpolate(moveTo1, [0, 1], [430, 250])
      : interpolate(moveTo2, [0, 1], [250, 250]);

  const press1 = Math.sin(motionProgress(frame, click1Frame - 2, 7) * Math.PI);
  const press2 = Math.sin(motionProgress(frame, click2Frame - 2, 7) * Math.PI);
  const cursorScale = 1 - 0.18 * Math.max(press1, press2);

  const ripple1 = motionProgress(frame, click1Frame, 16);
  const ripple2 = motionProgress(frame, click2Frame, 16);

  const adWindowIn = windowEntranceStyle(frame, 0, 22, 52);
  const cohortWindowIn = windowEntranceStyle(frame, switchFrame, 20, 56);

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
        {/* PART 1: Meta Ad Library Window (matching Nick 4 Image 2) */}
        {swap < 1 && (
          <div
            style={{
              width: 980,
              gridArea: '1 / 1',
              opacity: (adWindowIn.opacity as number) * (1 - swap),
              transform: `${adWindowIn.transform} translateX(${-36 * swap}px) scale(${1 - 0.04 * swap})`,
            }}
          >
            <MacWindow width={980} url="facebook.com/ads/library">
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Meta Ad Header Block */}
                <div style={{ padding: '24px 34px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, 4, 14, 12) }}>
                    <span
                      style={{
                        backgroundColor: '#ECFDF5',
                        color: '#065F46',
                        fontFamily: FONTS.inter,
                        fontSize: 21,
                        fontWeight: 800,
                        padding: '6px 16px',
                        borderRadius: 20,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <FaIcon icon="circle-check" size={20} color="#059669" />
                      <span>Active</span>
                    </span>
                    <FaIcon icon="ellipsis" size={24} color="#4B5563" />
                  </div>

                  <div style={{ fontFamily: FONTS.inter, fontSize: 20, color: '#374151', fontWeight: 500, ...riseIn(frame, 8, 12, 12) }}>
                    Library ID: 1282171592339303
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 20, color: '#374151', fontWeight: 500, ...riseIn(frame, 10, 12, 12) }}>
                    Started running on Oct 12, 2026
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONTS.inter, fontSize: 20, color: '#374151', fontWeight: 500, ...riseIn(frame, 12, 12, 12) }}>
                    <span>Platforms</span>
                    <Img src={staticFile('icon/Facebook_Logo_Primary.png')} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                    <Img src={staticFile('icon/instagram.png')} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                  </div>

                  {/* Full-width See ad details button */}
                  <div
                    style={{
                      marginTop: 6,
                      backgroundColor: '#F3F4F6',
                      borderRadius: 12,
                      padding: '14px 0',
                      textAlign: 'center',
                      fontFamily: FONTS.inter,
                      fontSize: 22,
                      fontWeight: 700,
                      color: '#1F2937',
                      ...riseIn(frame, 15, 14, 12),
                    }}
                  >
                    See ad details
                  </div>
                </div>

                <div style={{ height: 1.5, backgroundColor: '#E5E7EB', width: '100%' }} />

                {/* Ad Post Header & Copy */}
                <div style={{ padding: '20px 34px', display: 'flex', flexDirection: 'column', gap: 14, ...riseIn(frame, 18, 18, 14) }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: '50%',
                        backgroundColor: '#F8FAFC',
                        border: '1.5px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FaIcon icon="tooth" size={24} color="#0284C7" />
                    </div>
                    <div>
                      <div style={{ fontFamily: FONTS.inter, fontSize: 25, fontWeight: 800, color: '#111827' }}>
                        Bright Smile Dental
                      </div>
                      <div style={{ fontFamily: FONTS.inter, fontSize: 20, color: '#6B7280', fontWeight: 600 }}>
                        Sponsored
                      </div>
                    </div>
                  </div>

                  <div style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 500, color: '#1F2937', lineHeight: 1.45 }}>
                    Bright Smile Dental chuyên bọc răng sứ &amp; cấy ghép Implant chuẩn quốc tế tại Quận 3. Khám tư vấn 1-1 cùng bác sĩ chuyên khoa.
                  </div>
                </div>

                {/* Edge-to-edge Meta Ad Creative Stage displaying real dental ad creative */}
                <div
                  style={{
                    backgroundColor: '#EBEDF0',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    ...riseIn(frame, 24, 20, 14),
                  }}
                >
                  <Img
                    src={staticFile('tech-explainer/2026-11-9/bright_smile_ad.jpg')}
                    style={{
                      width: 310,
                      height: 310,
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>

                {/* Bottom Footer Bar with highlighted URL box + Contact us CTA matching Image 2 */}
                <div
                  style={{
                    backgroundColor: '#F3F4F6',
                    padding: '16px 28px',
                    borderTop: '1.5px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    ...riseIn(frame, 30, 16, 14),
                  }}
                >
                  <div
                    style={{
                      border: '3px solid #2563EB',
                      borderRadius: 12,
                      padding: '8px 16px',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.14)',
                    }}
                  >
                    <div style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 700, color: '#6B7280', letterSpacing: '0.4px' }}>
                      BRIGHTSMILE.VN
                    </div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 800, color: '#111827' }}>
                      Bright Smile Dental
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#E5E7EB',
                      color: '#111827',
                      fontFamily: FONTS.inter,
                      fontSize: 22,
                      fontWeight: 800,
                      padding: '14px 26px',
                      borderRadius: 12,
                    }}
                  >
                    Contact us
                  </div>
                </div>
              </div>
            </MacWindow>
          </div>
        )}

        {/* PART 2: Clean Cohort Builder Window (matching Nick 4 Image 2 + animated cursor clicks) */}
        {frame >= switchFrame && (
          <div
            style={{
              width: 980,
              gridArea: '1 / 1',
              ...cohortWindowIn,
            }}
          >
            <MacWindow width={980} revealAt={switchFrame} url="localhost:5555/#signals">
              <div style={{ position: 'relative', padding: '32px 42px 34px', display: 'flex', flexDirection: 'column', gap: 22 }}>
                {/* Clean Typography Header */}
                <div style={riseIn(frame, switchFrame + 2, 18, 14)}>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 44, fontWeight: 900, color: '#111827', letterSpacing: '-1px' }}>
                    Cohort builder
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 22, color: '#6B7280', marginTop: 4, fontWeight: 500 }}>
                    Chọn các tín hiệu mà khách hàng tiềm năng bắt buộc phải có.
                  </div>
                </div>

                {/* Must have 2x2 Checkboxes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 21, fontWeight: 800, color: '#111827', ...riseIn(frame, switchFrame + 6, 14, 12) }}>
                    Must have
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {COHORT_FILTERS.map((filter, index) => {
                      const checkedProgress = index === 0 ? firstFilter : index === 1 ? secondFilter : 0;
                      const isChecked = checkedProgress > 0.5;
                      const clickScale = index === 0 ? 1 - 0.03 * press1 : index === 1 ? 1 - 0.03 * press2 : 1;

                      return (
                        <div
                          key={filter.label}
                          style={{
                            backgroundColor: isChecked ? '#EFF6FF' : '#FFFFFF',
                            padding: '17px 20px',
                            borderRadius: 14,
                            border: isChecked ? '1.5px solid #93C5FD' : '1.5px solid #E5E7EB',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            transform: `scale(${clickScale})`,
                            ...riseIn(frame, switchFrame + 8 + index * 4, 16, 12),
                          }}
                        >
                          <span style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 700, color: '#111827', display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                            {isChecked ? (
                              <FaIcon icon="square-check" size={24} color="#1D4ED8" />
                            ) : (
                              <span
                                style={{
                                  width: 22,
                                  height: 22,
                                  borderRadius: 5,
                                  border: '2px solid #CBD5E1',
                                  backgroundColor: '#FFFFFF',
                                  display: 'inline-block',
                                  boxSizing: 'border-box',
                                }}
                              />
                            )}
                            <span>{filter.label}</span>
                          </span>
                          <span
                            style={{
                              fontFamily: FONTS.inter,
                              fontSize: 20,
                              fontWeight: 600,
                              color: '#9CA3AF',
                            }}
                          >
                            {filter.count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Large Bare Match Counter matching Image 2 */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    padding: '6px 0',
                    ...riseIn(frame, switchFrame + 16, 18, 14),
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.inter,
                      fontSize: 84,
                      fontWeight: 900,
                      color: '#111827',
                      letterSpacing: '-3px',
                      lineHeight: 0.95,
                      minWidth: 100,
                    }}
                  >
                    {matches}
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 23, color: '#6B7280', fontWeight: 500, lineHeight: 1.35 }}>
                    doanh nghiệp phù hợp với
                    <br />
                    bộ tiêu chí ngay lúc này
                  </div>
                </div>

                {/* Clean Flat Hairline Table matching Image 2 */}
                <div style={{ borderTop: '1.5px solid #E5E7EB', display: 'flex', flexDirection: 'column' }}>
                  {COHORT_CLINICS.map((item, index) => {
                    const fadeOut = !item.keepAtFinal ? 1 - secondFilter : 1;
                    if (fadeOut <= 0.02) return null;
                    return (
                      <div
                        key={item.name}
                        style={{
                          ...riseIn(frame, switchFrame + 20 + index * 3, 16, 12),
                          opacity: (riseIn(frame, switchFrame + 20 + index * 3, 16, 12).opacity as number) * fadeOut,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '15px 4px',
                          borderBottom: '1px solid #F1F5F9',
                        }}
                      >
                        <span style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 700, color: '#111827' }}>
                          {item.name}
                        </span>
                        <span style={{ fontFamily: FONTS.inter, fontSize: 21, fontWeight: 500, color: '#9CA3AF' }}>
                          {item.cat}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Animated Mouse Cursor + Click Ripple Rings */}
                {frame >= switchFrame + 8 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: cursorX,
                      top: cursorY,
                      pointerEvents: 'none',
                      zIndex: 50,
                      transform: `scale(${cursorScale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    {/* Click 1 ripple */}
                    {ripple1 > 0 && ripple1 < 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: -24,
                          top: -24,
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          border: '3px solid #2563EB',
                          backgroundColor: 'rgba(37, 99, 235, 0.15)',
                          transform: `scale(${0.4 + ripple1 * 1.4})`,
                          opacity: 1 - ripple1,
                        }}
                      />
                    )}
                    {/* Click 2 ripple */}
                    {ripple2 > 0 && ripple2 < 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: -24,
                          top: -24,
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          border: '3px solid #2563EB',
                          backgroundColor: 'rgba(37, 99, 235, 0.15)',
                          transform: `scale(${0.4 + ripple2 * 1.4})`,
                          opacity: 1 - ripple2,
                        }}
                      />
                    )}
                    <div style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.32))' }}>
                      <FaIcon icon="cursor" size={38} color="#111827" />
                    </div>
                  </div>
                )}
              </div>
            </MacWindow>
          </div>
        )}
      </div>
    </div>
  );
};

