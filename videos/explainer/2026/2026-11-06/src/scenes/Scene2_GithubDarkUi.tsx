import React from 'react';
import { interpolate, staticFile, useCurrentFrame, Img } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

interface FileRowData {
  name: string;
  type: 'dir' | 'file';
  commit: string;
  age: string;
}

const FILE_ROWS: FileRowData[] = [
  { name: '.claude', type: 'dir', commit: 'Bộ cào Google Maps – điều khiển bởi Claude', age: '3 tháng trước' },
  { name: 'assets', type: 'dir', commit: 'Bộ cào Google Maps – điều khiển bởi Claude', age: '3 tháng trước' },
  { name: 'examples', type: 'dir', commit: 'tính năng: tự động trích xuất mạng xã hội', age: '3 tháng trước' },
  { name: 'scripts', type: 'dir', commit: 'tính năng: tự động lấy email mặc định', age: '2 tháng trước' },
  { name: '.env.example', type: 'file', commit: 'Bộ cào Google Maps – điều khiển bởi Claude', age: '3 tháng trước' },
  { name: 'CLAUDE.md', type: 'file', commit: 'Bộ cào Google Maps – điều khiển bởi Claude', age: '3 tháng trước' },
  { name: 'README.md', type: 'file', commit: 'Cập nhật tài liệu hướng dẫn', age: '2 tháng trước' },
  { name: 'docker-compose.yml', type: 'file', commit: 'Bộ cào Google Maps – điều khiển bởi Claude', age: '3 tháng trước' },
];

export const Scene2_GithubDarkUi: React.FC = () => {
  const frame = useCurrentFrame();

  // Staggered smooth fade-in animations
  // 1. Title fade-in (frame 0 -> 16)
  const titleOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleTranslateY = interpolate(frame, [0, 16], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Banner fade-in (frame 10 -> 26)
  const bannerOpacity = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bannerTranslateY = interpolate(frame, [10, 26], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Description text fade-in (frame 22 -> 38)
  const descOpacity = interpolate(frame, [22, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const descTranslateY = interpolate(frame, [22, 38], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. Repo header bar & buttons fade-in (frame 34 -> 50)
  const repoBarOpacity = interpolate(frame, [34, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const repoBarTranslateY = interpolate(frame, [34, 50], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5. File Tree box header fade-in (frame 46 -> 62)
  const tableOpacity = interpolate(frame, [46, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tableTranslateY = interpolate(frame, [46, 62], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1540, // Vùng hiển thị toàn màn hình trước dải caption (top: 1540)
        backgroundColor: 'transparent', // Không sử dụng background riêng, dùng nền chung của video (#F5F3EF)
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center', // Căn giữa toàn màn hình
        zIndex: 10,
      }}
    >
      {/* Motion Graphic Wrapper (rộng 960px, căn chính giữa) */}
      <div
        style={{
          width: 960,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 1. Page Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
            marginBottom: 16,
          }}
        >
          <h1
            style={{
              fontFamily: FONTS.inter,
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: '-1.2px',
              color: '#1C1C1E',
              margin: 0,
            }}
          >
            Google Maps Scraper Kit
          </h1>
        </div>

        {/* 2. Hero Dark Banner Card */}
        <div
          style={{
            opacity: bannerOpacity,
            transform: `translateY(${bannerTranslateY}px)`,
            borderRadius: 14,
            overflow: 'hidden',
            border: '1.5px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.10)',
            marginBottom: 18,
            width: 960,
            backgroundColor: '#050B14',
          }}
        >
          <Img
            src={staticFile('tech-explainer/2026-11-6/assets/github_dark_banner.png')}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>

        {/* 3. Description Paragraph */}
        <div
          style={{
            opacity: descOpacity,
            transform: `translateY(${descTranslateY}px)`,
            fontFamily: FONTS.inter,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: 1.45,
            color: '#374151',
            marginBottom: 20,
          }}
        >
          Bộ công cụ mã nguồn mở miễn phí cào dữ liệu Google Maps ngay trên máy tính của bạn,
          kết hợp Claude tự động hóa hoàn toàn – chỉ cần nhập thành phố và ngành nghề kinh doanh,
          nhận ngay danh sách lead khách hàng tiềm năng sạch sẽ.
        </div>

        {/* 4. GitHub Repo Header Bar & Action Buttons */}
        <div
          style={{
            opacity: repoBarOpacity,
            transform: `translateY(${repoBarTranslateY}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            marginBottom: 16,
          }}
        >
          {/* Repo title line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: '50%',
                backgroundColor: '#24292F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              M
            </div>
            <span
              style={{
                fontFamily: FONTS.inter,
                fontSize: 22,
                color: '#57606A',
                fontWeight: 600,
              }}
            >
              Mahanaicoach
            </span>
            <span style={{ color: '#8C959F', fontSize: 20 }}>/</span>
            <span
              style={{
                fontFamily: FONTS.inter,
                fontSize: 22,
                fontWeight: 700,
                color: '#0969DA',
              }}
            >
              google-maps-scraper-kit
            </span>
            <span
              style={{
                padding: '2px 9px',
                borderRadius: 20,
                border: '1px solid #D0D7DE',
                backgroundColor: '#F6F8FA',
                fontSize: 13,
                color: '#57606A',
                fontWeight: 600,
                marginLeft: 4,
              }}
            >
              Public
            </span>
          </div>

          {/* Action buttons row: Notifications, Fork, Star */}
          <div style={{ display: 'flex', gap: 10 }}>
            {/* Notifications */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #D0D7DE',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 600,
                color: '#24292F',
                fontFamily: FONTS.inter,
                boxShadow: '0 1px 0 rgba(27, 31, 36, 0.04)',
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="#57606A">
                <path d="M8 16a2 2 0 0 0 1.985-1.75c.001-.082.015-.164.015-.25H6c0 .086.014.168.015.25A2 2 0 0 0 8 16zm.104-14.5a.75.75 0 0 0-.75.75v.27c-2.316.48-4 2.53-4 4.98v3.25l-.83 1.66A.75.75 0 0 0 3.195 13.5h9.61a.75.75 0 0 0 .67-1.09l-.83-1.66V7.5c0-2.45-1.684-4.5-4-4.98v-.27a.75.75 0 0 0-.541-.75z" />
              </svg>
              Notifications
            </div>

            {/* Fork */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #D0D7DE',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 600,
                color: '#24292F',
                fontFamily: FONTS.inter,
                boxShadow: '0 1px 0 rgba(27, 31, 36, 0.04)',
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="#57606A">
                <path d="M5 3.25a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0zm6 0a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0zM8 12.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5z" />
              </svg>
              Fork <span style={{ color: '#57606A', fontWeight: 500 }}>60</span>
            </div>

            {/* Star */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #D0D7DE',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 600,
                color: '#24292F',
                fontFamily: FONTS.inter,
                boxShadow: '0 1px 0 rgba(27, 31, 36, 0.04)',
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="#E3B341">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z" />
              </svg>
              Star <span style={{ color: '#57606A', fontWeight: 500 }}>0</span>
            </div>
          </div>

          {/* GitHub Tabs Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              borderBottom: '1px solid #D0D7DE',
              paddingBottom: 8,
              fontFamily: FONTS.inter,
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                color: '#1F2328',
                fontWeight: 700,
                position: 'relative',
                paddingBottom: 8,
              }}
            >
              <span>&lt;&gt;</span> Code
              <div
                style={{
                  position: 'absolute',
                  bottom: -9,
                  left: 0,
                  right: 0,
                  height: 2.5,
                  backgroundColor: '#FD8C73',
                  borderRadius: 2,
                }}
              />
            </div>
            <div style={{ color: '#57606A', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>⊙</span> Issues
            </div>
            <div style={{ color: '#57606A', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>⑂</span> Pull requests
            </div>
            <div style={{ color: '#57606A', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>▷</span> Actions
            </div>
            <div style={{ color: '#57606A', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>⊞</span> Projects
            </div>
          </div>
        </div>

        {/* 5. GitHub File Tree Table Card */}
        <div
          style={{
            opacity: tableOpacity,
            transform: `translateY(${tableTranslateY}px)`,
            borderRadius: 10,
            border: '1.5px solid #D0D7DE',
            backgroundColor: '#FFFFFF',
            overflow: 'hidden',
            width: 960,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Table header bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 16px',
              backgroundColor: '#F6F8FA',
              borderBottom: '1px solid #D0D7DE',
            }}
          >
            {/* Branch selector */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #D0D7DE',
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 600,
                color: '#24292F',
                fontFamily: FONTS.inter,
              }}
            >
              <span>⑂</span> master <span style={{ fontSize: 10 }}>▼</span>
            </div>

            {/* Right actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#24292F',
                  fontFamily: FONTS.inter,
                }}
              >
                Go to file
              </span>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 14px',
                  backgroundColor: '#1F883D',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  fontFamily: FONTS.inter,
                }}
              >
                &lt;&gt; Code <span style={{ fontSize: 10 }}>▼</span>
              </div>
            </div>
          </div>

          {/* File Rows with Staggered Fade-in */}
          <div>
            {FILE_ROWS.map((row, idx) => {
              // Stagger fade-in for each row (frame 52 + idx * 3)
              const rowStartFrame = 52 + idx * 3;
              const rowOpacity = interpolate(
                frame,
                [rowStartFrame, rowStartFrame + 10],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <div
                  key={row.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '9px 16px',
                    borderTop: idx > 0 ? '1px solid #EAEEF2' : 'none',
                    fontSize: 15,
                    fontFamily: FONTS.inter,
                    opacity: rowOpacity,
                    backgroundColor: idx % 2 === 1 ? '#FBFBFC' : '#FFFFFF',
                  }}
                >
                  {/* File Icon + Name */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: 210,
                      flexShrink: 0,
                    }}
                  >
                    {row.type === 'dir' ? (
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="#54AEFF">
                        <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="#656D76">
                        <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25V1.75z" />
                      </svg>
                    )}
                    <span
                      style={{
                        color: '#1F2328',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.name}
                    </span>
                  </div>

                  {/* Commit message */}
                  <div
                    style={{
                      flex: 1,
                      color: '#656D76',
                      fontSize: 14,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      paddingRight: 16,
                    }}
                  >
                    {row.commit}
                  </div>

                  {/* Age */}
                  <div
                    style={{
                      color: '#656D76',
                      fontSize: 14,
                      width: 100,
                      textAlign: 'right',
                      flexShrink: 0,
                    }}
                  >
                    {row.age}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

