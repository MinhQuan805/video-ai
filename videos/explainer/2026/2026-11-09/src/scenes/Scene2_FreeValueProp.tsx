import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { SalesHookBanner } from '../components/SalesHookBanner';
import { riseIn, snapProgress, windowEntranceStyle } from '../motion';

const SCENE2_CONTACTS = [
  {
    initials: 'PB',
    name: 'Phạm Quốc Bảo',
    role: 'Giám đốc · Nha Khoa Elite',
    bgColor: '#DBEAFE',
    textColor: '#1E40AF',
    startFrame: 4,
    loadingFrame: 14,
    verifiedFrame: 34,
  },
  {
    initials: 'VA',
    name: 'Võ Thị Minh Anh',
    role: 'Founder · Nha Khoa I-Dent',
    bgColor: '#DCFCE7',
    textColor: '#166534',
    startFrame: 9,
    loadingFrame: 22,
    verifiedFrame: 44,
  },
  {
    initials: 'TĐ',
    name: 'Trần Minh Đức',
    role: 'Chủ sáng lập · Bright Smile Dental',
    bgColor: '#E0E7FF',
    textColor: '#3730A3',
    startFrame: 14,
    loadingFrame: 32,
    verifiedFrame: 56,
  },
  {
    initials: 'NL',
    name: 'Nguyễn Hoàng Long',
    role: 'CEO · Nha Khoa Kim',
    bgColor: '#FEF3C7',
    textColor: '#92400E',
    startFrame: 19,
    loadingFrame: 44,
    verifiedFrame: 68,
  },
  {
    initials: 'LH',
    name: 'Lê Thanh Hương',
    role: 'Marketing · Nha Khoa Paris',
    bgColor: '#FCE7F3',
    textColor: '#9D174D',
    startFrame: 24,
    loadingFrame: 56,
    verifiedFrame: 80,
  },
];

export const Scene2_FreeValueProp: React.FC = () => {
  const frame = useCurrentFrame();

  const verifiedCount = SCENE2_CONTACTS.filter((c) => frame >= c.verifiedFrame).length;
  const allVerified = verifiedCount === SCENE2_CONTACTS.length;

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
      {/* Keep full Scene 2 in upper half (0..900px) with normal split-screen speaker below */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 0,
          width: 1080,
          height: 880,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 960,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <SalesHookBanner style={{ marginBottom: 18 }} />

          {/* White macOS App Window with 5 contacts + Unverified -> Loading -> Verified states */}
          <div
            style={{
              width: 960,
              ...windowEntranceStyle(frame, 0, 20, 44),
            }}
          >
            <MacWindow width={960}>
              <div style={{ padding: '16px 28px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...riseIn(frame, 2, -16, 14) }}>
                  <div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 30, fontWeight: 900, color: '#111827' }}>
                      Khách hàng tiềm năng
                    </div>
                    <div style={{ fontFamily: FONTS.inter, fontSize: 19, fontWeight: 600, color: '#6B7280', marginTop: 2 }}>
                      Harvey · chủ doanh nghiệp có email xác thực
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '8px 18px',
                      borderRadius: 24,
                      backgroundColor: allVerified ? '#ECFDF5' : '#0066FF',
                      border: allVerified ? '1.5px solid #A7F3D0' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.inter,
                      fontWeight: 900,
                      fontSize: 22,
                      color: allVerified ? '#059669' : '#FFFFFF',
                    }}
                  >
                    {`${verifiedCount} / ${SCENE2_CONTACTS.length}`}
                  </div>
                </div>

                <div style={{ height: 1.5, backgroundColor: '#F3F4F6', width: '100%' }} />

                {SCENE2_CONTACTS.map((c, idx) => {
                  const rowAnim = riseIn(frame, c.startFrame, -20, 14);
                  const isVerified = frame >= c.verifiedFrame;
                  const isLoading = frame >= c.loadingFrame && !isVerified;
                  const spinnerAngle = ((frame - c.loadingFrame + idx * 5) * 16) % 360;
                  const verifyPop = snapProgress(frame, c.verifiedFrame, 10);

                  return (
                    <div
                      key={c.name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: '#F9FAFB',
                        padding: '10px 18px',
                        borderRadius: 14,
                        border: '1.5px solid #E5E7EB',
                        ...rowAnim,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: '50%',
                            backgroundColor: c.bgColor,
                            color: c.textColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: FONTS.inter,
                            fontWeight: 900,
                            fontSize: 18,
                            flexShrink: 0,
                          }}
                        >
                          {c.initials}
                        </div>
                        <div>
                          <div style={{ fontFamily: FONTS.inter, fontSize: 23, fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
                            {c.name}
                          </div>
                          <div style={{ fontFamily: FONTS.inter, fontSize: 18, fontWeight: 600, color: '#6B7280', lineHeight: 1.25 }}>
                            {c.role}
                          </div>
                        </div>
                      </div>

                      {isVerified ? (
                        <span
                          style={{
                            fontFamily: FONTS.inter,
                            fontSize: 18,
                            fontWeight: 800,
                            color: '#059669',
                            backgroundColor: '#ECFDF5',
                            padding: '7px 14px',
                            borderRadius: 12,
                            border: '1.5px solid #A7F3D0',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 7,
                            minWidth: 138,
                            justifyContent: 'center',
                            transform: `scale(${interpolate(verifyPop, [0, 1], [0.88, 1])})`,
                          }}
                        >
                          <FaIcon icon="check" size={14} color="#059669" />
                          <span>Verified</span>
                        </span>
                      ) : isLoading ? (
                        <span
                          style={{
                            fontFamily: FONTS.inter,
                            fontSize: 18,
                            fontWeight: 700,
                            color: '#2563EB',
                            backgroundColor: '#EFF6FF',
                            padding: '7px 14px',
                            borderRadius: 12,
                            border: '1.5px solid #BFDBFE',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            minWidth: 138,
                            justifyContent: 'center',
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-flex',
                              transform: `rotate(${spinnerAngle}deg)`,
                            }}
                          >
                            <FaIcon icon="rotate" size={15} color="#2563EB" />
                          </span>
                          <span>Checking</span>
                        </span>
                      ) : (
                        <span
                          style={{
                            fontFamily: FONTS.inter,
                            fontSize: 18,
                            fontWeight: 700,
                            color: '#6B7280',
                            backgroundColor: '#F3F4F6',
                            padding: '7px 14px',
                            borderRadius: 12,
                            border: '1.5px solid #E5E7EB',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 7,
                            minWidth: 138,
                            justifyContent: 'center',
                          }}
                        >
                          <FaIcon icon="clock" size={14} color="#9CA3AF" />
                          <span>Pending</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </MacWindow>
          </div>
        </div>
      </div>
    </div>
  );
};

