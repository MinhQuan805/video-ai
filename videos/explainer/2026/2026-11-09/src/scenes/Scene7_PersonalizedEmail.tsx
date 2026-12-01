import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { motionProgress, revealOpacity, riseIn, snapProgress, windowEntranceStyle } from '../motion';

export const Scene7_PersonalizedEmail: React.FC = () => {
  const frame = useCurrentFrame();

  const selection1 = motionProgress(frame, 36, 14);
  const selection2 = motionProgress(frame, 48, 16);
  const approvedPop = snapProgress(frame, 18, 14);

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
      <div style={{ width: 980, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            width: 980,
            ...windowEntranceStyle(frame, 0, 22, 48),
          }}
        >
          {/* Outbox Window matching Nick 4 frame 13 */}
          <MacWindow width={980} url="localhost:5555/outbox">
            <div style={{ padding: '36px 42px', display: 'flex', flexDirection: 'column', gap: 26 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, 4, 18, 14) }}>
                <div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 40, fontWeight: 900, color: '#111827' }}>
                    Outbox
                  </div>
                  <div style={{ fontFamily: FONTS.inter, fontSize: 23, color: '#6B7280', marginTop: 6, fontWeight: 600 }}>
                    Mọi email đều được kiểm tra trước khi gửi.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: '#059669',
                    color: '#FFFFFF',
                    fontFamily: FONTS.inter,
                    fontSize: 23,
                    fontWeight: 800,
                    padding: '12px 26px',
                    borderRadius: 28,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    opacity: revealOpacity(approvedPop),
                    transform: `scale(${interpolate(approvedPop, [0, 1], [0.8, 1])})`,
                  }}
                >
                  <FaIcon icon="check" size={20} color="#FFFFFF" />
                  <span>Approved</span>
                </div>
              </div>

              {/* Avatar recipients row staggered */}
              <div style={{ display: 'flex', gap: 22, alignItems: 'center', padding: '10px 0' }}>
                {[
                  { name: 'Đức', active: true },
                  { name: 'Long', active: false },
                  { name: 'Hương', active: false },
                  { name: 'Nam', active: false },
                  { name: 'Bình', active: false },
                ].map((p, idx) => (
                  <div
                    key={p.name}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 8,
                      ...riseIn(frame, 10 + idx * 4, 18, 14),
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        backgroundColor: p.active ? '#0066FF' : '#E5E7EB',
                        color: p.active ? '#FFFFFF' : '#4B5563',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONTS.inter,
                        fontSize: 24,
                        fontWeight: 800,
                        border: p.active ? '3.5px solid #BFDBFE' : 'none',
                      }}
                    >
                      {p.name[0]}
                    </div>
                    <span style={{ fontFamily: FONTS.inter, fontSize: 20, fontWeight: 700, color: p.active ? '#0066FF' : '#6B7280' }}>
                      {p.name}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ height: 1.5, backgroundColor: '#F3F4F6', width: '100%' }} />

              {/* Email 1 Card */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 22,
                  border: '1.5px solid #E5E7EB',
                  padding: '28px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                  ...riseIn(frame, 24, 24, 16),
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <FaIcon icon="envelope" size={22} color="#4B5563" />
                  <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 600, color: '#4B5563' }}>
                    Email 1 to duc.tran@brightsmile.vn
                  </span>
                </div>

                <div style={{ fontFamily: FONTS.inter, fontSize: 29, fontWeight: 800, color: '#111827' }}>
                  booking at Bright Smile Dental
                </div>

                {/* Email Body with realistic marker highlights */}
                <div
                  style={{
                    fontFamily: FONTS.inter,
                    fontSize: 25,
                    lineHeight: 1.65,
                    color: '#374151',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    ...riseIn(frame, 32, 18, 14),
                  }}
                >
                  <div>Chào anh Đức,</div>
                  <div>
                    Em thấy{' '}
                    <span
                      style={{
                        backgroundImage: 'linear-gradient(90deg, rgba(254, 240, 138, 0.95), rgba(254, 240, 138, 0.95))',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'left 82%',
                        backgroundSize: `${selection1 * 100}% 84%`,
                        color: '#111827',
                        fontWeight: 600,
                        padding: '1px 5px',
                        borderRadius: 4,
                        WebkitBoxDecorationBreak: 'clone',
                        boxDecorationBreak: 'clone',
                      }}
                    >
                      Bright Smile Dental
                    </span>{' '}
                    đang chạy chiến dịch nha khoa Quận 3 nhưng khách chỉ có thể đặt lịch{' '}
                    <span
                      style={{
                        backgroundImage: 'linear-gradient(90deg, rgba(254, 240, 138, 0.95), rgba(254, 240, 138, 0.95))',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'left 82%',
                        backgroundSize: `${selection2 * 100}% 84%`,
                        color: '#111827',
                        fontWeight: 600,
                        padding: '1px 5px',
                        borderRadius: 4,
                        WebkitBoxDecorationBreak: 'clone',
                        boxDecorationBreak: 'clone',
                      }}
                    >
                      qua hotline hoặc form chờ
                    </span>
                    . Buổi tối và cuối tuần thường bị trôi mất 30% khách hàng tiềm năng.
                  </div>
                  <div style={{ color: '#6B7280', fontSize: 22, fontWeight: 600, marginTop: 8 }}>
                    Sam, Bookwell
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

