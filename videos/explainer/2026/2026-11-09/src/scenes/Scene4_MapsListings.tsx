import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';
import { MacWindow } from '../components/MacWindow';
import { motionProgress, riseIn, snapProgress, windowEntranceStyle } from '../motion';

export const Scene4_MapsListings: React.FC = () => {
  const frame = useCurrentFrame();

  const listingsZoom = motionProgress(frame, 47, 16);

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
          {/* Safari Google Maps Window matching Nick 4 frame 9 */}
          <MacWindow width={960} url="google.com/maps/search/nha+khoa+ho+chi+minh">
            <div style={{
              height: 600,
              display: 'flex',
              overflow: 'hidden',
              transformOrigin: 'left 30%',
              transform: `scale(${1 + 0.36 * listingsZoom})`,
            }}>
              {/* Left Column: Search Results List */}
              <div
                style={{
                  width: 490,
                  backgroundColor: '#FFFFFF',
                  borderRight: '1.5px solid #E5E7EB',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '20px 22px',
                  gap: 14,
                }}
              >
                {/* Search Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    backgroundColor: '#F3F4F6',
                    padding: '14px 18px',
                    borderRadius: 14,
                    border: '1px solid #E5E7EB',
                    ...riseIn(frame, 6, 16, 14),
                  }}
                >
                  <FaIcon icon="search" size={20} color="#6B7280" />
                  <span style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 700, color: '#1F2937' }}>
                    Nha khoa · TP. Hồ Chí Minh
                  </span>
                </div>

                <div style={{ fontFamily: FONTS.inter, fontSize: 20, fontWeight: 700, color: '#6B7280', ...riseIn(frame, 10, 14, 12) }}>
                  Kết quả: 267 địa điểm
                </div>

                {/* List items staggered */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { name: 'Bright Smile Dental', rating: '4.9', cat: '84A Bà Huyện Thanh Quan, Q.3' },
                    { name: 'Nha Khoa Kim', rating: '4.8', cat: '395 Nguyễn Đình Chiểu, Q.3' },
                    { name: 'Nha Khoa Paris', rating: '4.7', cat: '179 Võ Thị Sáu, Q.3' },
                  ].map((clinic, idx) => (
                    <div
                      key={clinic.name}
                      style={{
                        padding: '14px 16px',
                        borderRadius: 14,
                        backgroundColor: idx === 0 ? '#EFF6FF' : '#F9FAFB',
                        border: idx === 0 ? '1.5px solid #BFDBFE' : '1px solid #F3F4F6',
                        ...riseIn(frame, 14 + idx * 7, 20, 14),
                      }}
                    >
                      <div style={{ fontFamily: FONTS.inter, fontSize: 24, fontWeight: 800, color: '#111827' }}>
                        {clinic.name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                        <span style={{ fontSize: 19, color: '#D97706', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          {clinic.rating} <FaIcon icon="star" size={16} color="#D97706" />
                        </span>
                        <span style={{ fontSize: 18, color: '#6B7280', fontWeight: 600 }}>· {clinic.cat}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Google Maps Vector Simulation with Pins */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#E8ECE9',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                  <rect width="100%" height="100%" fill="#E5EAE4" />
                  <path d="M 0 150 Q 200 200 480 130 L 480 210 Q 200 270 0 220 Z" fill="#C4E0E5" />
                  <rect x="230" y="340" width="160" height="120" rx="12" fill="#D2E8D4" />
                  <line x1="0" y1="120" x2="480" y2="120" stroke="#FFFFFF" strokeWidth="10" />
                  <line x1="0" y1="300" x2="480" y2="300" stroke="#FFFFFF" strokeWidth="14" />
                  <line x1="110" y1="0" x2="110" y2="600" stroke="#FFFFFF" strokeWidth="10" />
                  <line x1="270" y1="0" x2="270" y2="600" stroke="#FFFFFF" strokeWidth="12" />
                  <line x1="390" y1="0" x2="390" y2="600" stroke="#FFFFFF" strokeWidth="8" />
                </svg>

                {[
                  { x: 145, y: 200, name: 'Bright Smile' },
                  { x: 280, y: 280, name: 'Nha Khoa Kim' },
                  { x: 340, y: 140, name: 'Nha Khoa Paris' },
                  { x: 200, y: 420, name: 'Đông Nam' },
                ].map((pin, i) => {
                  const scale = snapProgress(frame, 18 + i * 6, 12);
                  return (
                    <div
                      key={pin.name}
                      style={{
                        position: 'absolute',
                        left: pin.x,
                        top: pin.y,
                        transform: `translate(-50%, -100%) scale(${scale})`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 10 + i,
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: '#EA4335',
                          color: '#FFFFFF',
                          width: 38,
                          height: 38,
                          borderRadius: '50% 50% 50% 0',
                          transform: 'rotate(-45deg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            backgroundColor: '#FFFFFF',
                            transform: 'rotate(45deg)',
                          }}
                        />
                      </div>
                      <div
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.96)',
                          padding: '5px 12px',
                          borderRadius: 10,
                          fontFamily: FONTS.inter,
                          fontSize: 18,
                          fontWeight: 800,
                          color: '#1F2937',
                          marginTop: 6,
                          border: '1px solid #D1D5DB',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {pin.name}
                      </div>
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

