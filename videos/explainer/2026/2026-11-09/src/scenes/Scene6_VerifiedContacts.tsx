import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import { MacWindow } from '../components/MacWindow';
import { revealOpacity, riseIn, snapProgress, windowEntranceStyle } from '../motion';

const CONTACTS = [
  {
    initials: 'TĐ',
    name: 'Trần Minh Đức',
    company: 'Bright Smile Dental',
    email: 'duc.tran@brightsmile.vn',
    verifyFrame: 38,
  },
  {
    initials: 'NL',
    name: 'Nguyễn Hoàng Long',
    company: 'Nha Khoa Kim',
    email: 'long.nguyen@nhakhoakim.com',
    verifyFrame: 48,
  },
  {
    initials: 'LH',
    name: 'Lê Thanh Hương',
    company: 'Nha Khoa Paris',
    email: 'huong.le@nhakhoaparis.vn',
    verifyFrame: 58,
  },
  {
    initials: 'ĐN',
    name: 'Đoàn Ngọc Nam',
    company: 'Nha Khoa Đông Nam',
    email: 'nam.doan@nhakhoadongnam.com',
    verifyFrame: 68,
  },
];

export const Scene6_VerifiedContacts: React.FC = () => {
  const frame = useCurrentFrame();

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
          {/* Clean Hairline Contacts Window matching Nick 4 Image 2 */}
          <MacWindow width={980} url="localhost:5555/#contacts">
            <div style={{ padding: '32px 42px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={riseIn(frame, 4, 18, 14)}>
                <div style={{ fontFamily: FONTS.inter, fontSize: 44, fontWeight: 900, color: '#111827', letterSpacing: '-1px' }}>
                  Contacts
                </div>
                <div style={{ fontFamily: FONTS.inter, fontSize: 22, color: '#6B7280', marginTop: 4, fontWeight: 500 }}>
                  Danh sách chủ doanh nghiệp Harvey đã tìm thấy và xác thực email.
                </div>
              </div>

              {/* Clean Hairline Table Rows */}
              <div style={{ borderTop: '1.5px solid #E5E7EB', display: 'flex', flexDirection: 'column' }}>
                {CONTACTS.map((c, idx) => {
                  const verifyP = snapProgress(frame, c.verifyFrame, 12);
                  const isVerified = frame >= c.verifyFrame;
                  const spinnerAngle = ((frame + idx * 7) * 14) % 360;
                  const rowAnim = riseIn(frame, 8 + idx * 6, 20, 14);

                  return (
                    <div
                      key={c.email}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '22px 6px',
                        borderBottom: idx < CONTACTS.length - 1 ? '1.5px solid #F1F5F9' : 'none',
                        ...rowAnim,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                        {/* Neutral clean gray circular avatar matching Image 2 */}
                        <div
                          style={{
                            width: 66,
                            height: 66,
                            borderRadius: '50%',
                            backgroundColor: '#F3F4F6',
                            color: '#4B5563',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: FONTS.inter,
                            fontWeight: 700,
                            fontSize: 23,
                            flexShrink: 0,
                          }}
                        >
                          {c.initials}
                        </div>
                        <div>
                          <div style={{ fontFamily: FONTS.inter, fontSize: 28, fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
                            {c.name}
                          </div>
                          <div style={{ fontFamily: FONTS.inter, fontSize: 22, marginTop: 3 }}>
                            <span style={{ fontWeight: 700, color: '#374151' }}>Owner</span>{' '}
                            <span style={{ fontWeight: 500, color: '#6B7280' }}>· {c.company}</span>
                          </div>
                          <div style={{ fontFamily: FONTS.inter, fontSize: 22, color: '#1F2937', marginTop: 5, fontWeight: 500 }}>
                            {c.email}
                          </div>
                        </div>
                      </div>

                      {/* Right Status: Checking -> Verified */}
                      {!isVerified ? (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 10,
                            fontFamily: FONTS.inter,
                            fontSize: 21,
                            fontWeight: 600,
                            color: '#9CA3AF',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              border: '2.5px solid #D1D5DB',
                              borderTopColor: '#9CA3AF',
                              display: 'inline-block',
                              transform: `rotate(${spinnerAngle}deg)`,
                            }}
                          />
                          <span>Checking</span>
                        </div>
                      ) : (
                        <span
                          style={{
                            fontFamily: FONTS.inter,
                            fontSize: 21,
                            fontWeight: 800,
                            color: '#059669',
                            backgroundColor: '#ECFDF5',
                            padding: '8px 18px',
                            borderRadius: 16,
                            border: '1.5px solid #A7F3D0',
                            opacity: revealOpacity(verifyP),
                            transform: `scale(${interpolate(verifyP, [0, 1], [0.84, 1])})`,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          • Verified
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </div>
  );
};

