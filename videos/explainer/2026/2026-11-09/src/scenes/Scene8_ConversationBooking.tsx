import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import { MacWindow } from '../components/MacWindow';
import { revealOpacity, riseIn, snapProgress, windowEntranceStyle } from '../motion';

export const Scene8_ConversationBooking: React.FC = () => {
  const frame = useCurrentFrame();

  const calProgress = snapProgress(frame, 88, 14);
  const isBooked = frame >= 88;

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
            ...windowEntranceStyle(frame, 0, 22, 48),
          }}
        >
          {/* Clean Conversation Window matching Nick 4 Image 2 */}
          <MacWindow width={960} url="localhost:5555/#conversations">
            <div style={{ padding: '24px 34px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, 4, 16, 14) }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: '50%',
                      backgroundColor: '#F3F4F6',
                      color: '#4B5563',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.inter,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    TĐ
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 29, fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
                      Trần Minh Đức
                    </div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 21, color: '#6B7280', fontWeight: 500, marginTop: 2 }}>
                      Bright Smile Dental
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    backgroundColor: isBooked ? '#F3E8FF' : '#F3F4F6',
                    color: isBooked ? '#7E22CE' : '#4B5563',
                    fontFamily: FONTS.inter,
                    fontSize: 20,
                    fontWeight: 700,
                    padding: '8px 18px',
                    borderRadius: 20,
                  }}
                >
                  {isBooked ? '• Ready to meet' : '• Engaged'}
                </span>
              </div>

              <div style={{ height: 1.5, backgroundColor: '#F1F5F9', width: '100%' }} />

              {/* Chat Thread */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Message 1 from Lead with mini avatar */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, ...riseIn(frame, 12, 20, 14) }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: '#F3F4F6',
                      color: '#4B5563',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.inter,
                      fontSize: 15,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    TĐ
                  </div>
                  <div
                    style={{
                      maxWidth: '82%',
                      backgroundColor: '#F3F4F6',
                      borderRadius: '18px 18px 18px 4px',
                      padding: '14px 22px',
                      fontFamily: FONTS.inter,
                      fontSize: 23,
                      fontWeight: 500,
                      color: '#1F2937',
                      lineHeight: 1.45,
                    }}
                  >
                    Bên mình đang bị quá tải tin nhắn, giải pháp này cài mất bao lâu?
                  </div>
                </div>

                {/* Message 2 from AI Sales + Delivered */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, ...riseIn(frame, 36, 20, 14) }}>
                  <div
                    style={{
                      maxWidth: '82%',
                      backgroundColor: '#007AFF',
                      borderRadius: '18px 18px 4px 18px',
                      padding: '15px 22px',
                      fontFamily: FONTS.inter,
                      fontSize: 23,
                      fontWeight: 500,
                      color: '#FFFFFF',
                      lineHeight: 1.45,
                    }}
                  >
                    Dạ chỉ 15 phút! Khách tự chọn lịch khám online 24/7. Sáng mai trao đổi nhanh 15 phút được không anh?
                  </div>
                  <span style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 500, color: '#9CA3AF', paddingRight: 4 }}>
                    Delivered
                  </span>
                </div>

                {/* Message 3 from Lead with mini avatar */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, ...riseIn(frame, 66, 20, 14) }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: '#F3F4F6',
                      color: '#4B5563',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.inter,
                      fontSize: 15,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    TĐ
                  </div>
                  <div
                    style={{
                      maxWidth: '82%',
                      backgroundColor: '#F3F4F6',
                      borderRadius: '18px 18px 18px 4px',
                      padding: '14px 22px',
                      fontFamily: FONTS.inter,
                      fontSize: 23,
                      fontWeight: 500,
                      color: '#1F2937',
                      lineHeight: 1.45,
                    }}
                  >
                    Được em, 10h sáng mai nhé.
                  </div>
                </div>
              </div>

              {/* Centered Booking Event Section with Google Calendar Icon from public/icon */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                  marginTop: 4,
                  transform: `translateY(${interpolate(calProgress, [0, 1], [22, 0])}px) scale(${interpolate(calProgress, [0, 1], [0.88, 1])})`,
                  opacity: revealOpacity(calProgress),
                }}
              >
                <span style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#9CA3AF' }}>
                  Đức booked a call
                </span>

                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 18,
                    border: '1.5px solid #E5E7EB',
                    padding: '16px 28px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 18,
                  }}
                >
                  <Img
                    src={staticFile('icon/google-calendar.png')}
                    style={{ width: 52, height: 52, objectFit: 'contain' }}
                  />
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 25, fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
                      Call booked · 15 min
                    </div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 20, color: '#6B7280', fontWeight: 500, marginTop: 3 }}>
                      Thu, Oct 30 · 10:00 AM · Trần Minh Đức
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </div>
  );
};

