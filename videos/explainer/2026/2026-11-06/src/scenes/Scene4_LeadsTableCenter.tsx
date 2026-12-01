import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

const LEADS = [
  {
    name: 'Bright Smile Dental',
    phone: '(028) 7308 6899',
    email: 'hi@brightsmile.vn',
    website: 'brightsmile.vn',
    address: '84A Bà Huyện Thanh Quan, Q.3',
  },
  {
    name: 'Nha Khoa Kim',
    phone: '(028) 7300 0088',
    email: 'contact@nhakhoakim.com',
    website: 'nhakhoakim.com',
    address: '395 Nguyễn Đình Chiểu, Q.3',
  },
  {
    name: 'Nha Khoa I-Dent',
    phone: '094 1818 618',
    email: 'info@nhakhoaident.com',
    website: 'nhakhoaident.com',
    address: '19U Nguyễn Hữu Cảnh, Bình Thạnh',
  },
  {
    name: 'Nha Khoa Paris',
    phone: '0943 776 699',
    email: 'cskh@nhakhoaparis.vn',
    website: 'nhakhoaparis.vn',
    address: '179 Võ Thị Sáu, Q.3',
  },
  {
    name: 'Nha Khoa Đông Nam',
    phone: '(028) 7307 7141',
    email: 'dongnam@nhakhoadongnam.com',
    website: 'nhakhoadongnam.com',
    address: '411 Nguyễn Kiệm, Phú Nhuận',
  },
  {
    name: 'Peace Dentistry',
    phone: '1900 2102',
    email: 'cskh@peacedentistry.com',
    website: 'peacedentistry.com',
    address: '563 Trần Hưng Đạo, Q.1',
  },
  {
    name: 'Nha Khoa Flora',
    phone: '(028) 7305 8999',
    email: 'front@nhakhoaflora.com',
    website: 'nhakhoaflora.com',
    address: '326 Nguyễn Thị Minh Khai, Q.3',
  },
  {
    name: 'Parkway Dental Co',
    phone: '1900 8059',
    email: 'care@nhakhoaparkway.com',
    website: 'nhakhoaparkway.com',
    address: '215 Nam Kỳ Khởi Nghĩa, Q.3',
  },
];

export const Scene4_LeadsTableCenter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tableSpring = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 180 },
  });

  const countVal = Math.floor(
    interpolate(frame, [10, 50], [0, 267], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      {/* Centered Table Container */}
      <div
        style={{
          position: 'absolute',
          top: 760,
          left: '50%',
          width: 920,
          transform: `translate(-50%, -50%) translateY(${interpolate(tableSpring, [0, 1], [30, 0])}px) scale(${interpolate(tableSpring, [0, 1], [0.95, 1])})`,
          opacity: interpolate(tableSpring, [0, 0.2], [0, 1]),
          zIndex: 10,
        }}
      >
        {/* Header Title with Sun Icon (Chữ to, rõ nét) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginBottom: 24,
          }}
        >
          <span style={{ color: '#D97706', fontSize: 36 }}>✹</span>
          <h2
            style={{
              fontFamily: FONTS.inter,
              fontSize: 42,
              fontWeight: 800,
              color: '#1C1C1E',
              margin: 0,
              letterSpacing: '-0.8px',
            }}
          >
            Tìm thấy <span style={{ color: '#C85228' }}>{countVal} lead</span> tại TP. Hồ Chí Minh
          </h2>
        </div>

        {/* Big White Data Table Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 26,
            border: '1.5px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 24px 56px rgba(0, 0, 0, 0.09), 0 4px 14px rgba(0, 0, 0, 0.03)',
            padding: '24px 26px 18px 26px',
            overflow: 'hidden',
          }}
        >
          {/* 5 Column Header Pills aligned with columns below */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2.6fr 1.6fr 2.6fr',
              gap: 16,
              paddingBottom: 16,
              borderBottom: '1.5px solid #F2F2F7',
            }}
          >
            {/* Cột 1: Doanh nghiệp & Email */}
            <div style={{ display: 'flex', gap: 8 }}>
              <div
                style={{
                  flex: 1.1,
                  backgroundColor: '#F4F4F6',
                  color: '#636366',
                  fontFamily: FONTS.inter,
                  fontSize: 14.5,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '7px 8px',
                  borderRadius: 9,
                  textAlign: 'center',
                }}
              >
                DOANH NGHIỆP
              </div>
              <div
                style={{
                  flex: 0.9,
                  backgroundColor: '#F4F4F6',
                  color: '#636366',
                  fontFamily: FONTS.inter,
                  fontSize: 14.5,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '7px 8px',
                  borderRadius: 9,
                  textAlign: 'center',
                }}
              >
                EMAIL
              </div>
            </div>

            {/* Cột 2: Website */}
            <div
              style={{
                backgroundColor: '#F4F4F6',
                color: '#636366',
                fontFamily: FONTS.inter,
                fontSize: 14.5,
                fontWeight: 800,
                letterSpacing: '0.4px',
                padding: '7px 8px',
                borderRadius: 9,
                textAlign: 'center',
              }}
            >
              WEBSITE
            </div>

            {/* Cột 3: Số ĐT & Địa chỉ */}
            <div style={{ display: 'flex', gap: 8 }}>
              <div
                style={{
                  flex: 0.9,
                  backgroundColor: '#F4F4F6',
                  color: '#636366',
                  fontFamily: FONTS.inter,
                  fontSize: 14.5,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '7px 8px',
                  borderRadius: 9,
                  textAlign: 'center',
                }}
              >
                SỐ ĐT
              </div>
              <div
                style={{
                  flex: 1.1,
                  backgroundColor: '#F4F4F6',
                  color: '#636366',
                  fontFamily: FONTS.inter,
                  fontSize: 14.5,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '7px 8px',
                  borderRadius: 9,
                  textAlign: 'center',
                }}
              >
                ĐỊA CHỈ
              </div>
            </div>
          </div>

          {/* 8 Staggered Rows with large, high-legibility typography */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {LEADS.map((lead, idx) => {
              const rowSpring = spring({
                frame: Math.max(0, frame - 8 - idx * 4),
                fps,
                config: { damping: 18, mass: 0.6, stiffness: 220 },
              });

              return (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2.6fr 1.6fr 2.6fr',
                    gap: 16,
                    alignItems: 'center',
                    padding: '13px 4px',
                    borderBottom: idx < LEADS.length - 1 ? '1px solid #F2F2F7' : 'none',
                    opacity: interpolate(rowSpring, [0, 0.2], [0, 1]),
                    transform: `translateY(${interpolate(rowSpring, [0, 1], [14, 0])}px)`,
                  }}
                >
                  {/* Left Column: Name + Email (To, rõ) */}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 21,
                        fontWeight: 800,
                        color: '#1C1C1E',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        letterSpacing: '-0.3px',
                      }}
                    >
                      {lead.name}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 15,
                        color: '#6E6E73',
                        marginTop: 3,
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {lead.email}
                    </div>
                  </div>

                  {/* Middle Column: Website */}
                  <div
                    style={{
                      fontFamily: FONTS.inter,
                      fontSize: 16.5,
                      color: '#374151',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      textAlign: 'center',
                    }}
                  >
                    {lead.website}
                  </div>

                  {/* Right Column: Phone + Address */}
                  <div style={{ textAlign: 'right', minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#1C1C1E',
                        letterSpacing: '-0.3px',
                      }}
                    >
                      {lead.phone}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.inter,
                        fontSize: 15,
                        color: '#6E6E73',
                        marginTop: 3,
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {lead.address}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Black Pill Badge below table (To, nổi bật) */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
          <div
            style={{
              backgroundColor: '#1C1C1E',
              color: '#FFFFFF',
              fontFamily: FONTS.inter,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '1px',
              padding: '12px 30px',
              borderRadius: 32,
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.22)',
            }}
          >
            {countVal} LEADS FOUND
          </div>
        </div>
      </div>
    </div>
  );
};

