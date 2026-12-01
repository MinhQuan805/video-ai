import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { revealOpacity, riseIn, snapProgress, windowEntranceStyle } from '../motion';

export const Scene9_AutoFollowUp: React.FC = () => {
  const frame = useCurrentFrame();

  const followUpProgress = snapProgress(frame, 44, 16);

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
          {/* Follow-up Window matching Nick 4 frame 15 */}
          <MacWindow width={960} url="localhost:5555/conversations">
            <div style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, 5, 16, 14) }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: '50%',
                      backgroundColor: '#FEF3C7',
                      color: '#92400E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.inter,
                      fontSize: 21,
                      fontWeight: 900,
                    }}
                  >
                    NL
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 900, color: '#111827' }}>
                      Nguyễn Hoàng Long
                    </div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 21, color: '#6B7280', fontWeight: 600 }}>
                      Nha Khoa Kim
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    backgroundColor: '#EFF6FF',
                    color: '#2563EB',
                    fontFamily: FONTS.inter,
                    fontSize: 20,
                    fontWeight: 800,
                    padding: '8px 16px',
                    borderRadius: 16,
                    border: '1.5px solid #BFDBFE',
                  }}
                >
                  • Contacted
                </span>
              </div>

              <div style={{ height: 1.5, backgroundColor: '#F3F4F6', width: '100%' }} />

              <div style={{ textAlign: 'center', fontFamily: FONTS.inter, fontSize: 19, fontWeight: 600, color: '#9CA3AF', ...riseIn(frame, 9, 12, 12) }}>
                Oct 9 · 9:02 AM
              </div>

              {/* Chat Thread */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '90%',
                    backgroundColor: '#0066FF',
                    borderRadius: '20px 20px 6px 20px',
                    padding: '18px 24px',
                    fontFamily: FONTS.inter,
                    fontSize: 25,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.5,
                    ...riseIn(frame, 14, 24, 16),
                  }}
                >
                  Chào anh Long, em thấy Nha Khoa Kim đang chạy ads nhưng khách chỉ có thể đặt lịch qua hotline hoặc form chờ.
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0', ...riseIn(frame, 28, 18, 14) }}>
                  <span
                    style={{
                      backgroundColor: '#F3F4F6',
                      color: '#4B5563',
                      fontFamily: FONTS.inter,
                      fontSize: 21,
                      fontWeight: 700,
                      padding: '10px 24px',
                      borderRadius: 24,
                      border: '1.5px solid #E5E7EB',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <FaIcon icon="clock" size={20} color="#4B5563" />
                    <span>No reply · 2 days</span>
                  </span>
                </div>

                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '90%',
                    backgroundColor: '#0066FF',
                    borderRadius: '20px 20px 6px 20px',
                    padding: '18px 24px',
                    fontFamily: FONTS.inter,
                    fontSize: 25,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.5,
                    transform: `translateY(${interpolate(followUpProgress, [0, 1], [24, 0])}px) scale(${interpolate(followUpProgress, [0, 1], [0.88, 1])})`,
                    opacity: revealOpacity(followUpProgress),
                  }}
                >
                  Em chào anh Long, khoảng 35% lượt đặt khám thường vào buổi tối từ 18h đến 22h. Anh có tiện xem thử demo 15 phút không ạ?
                </div>
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </div>
  );
};

