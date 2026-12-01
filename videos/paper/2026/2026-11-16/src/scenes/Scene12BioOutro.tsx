import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../../../../../src/motion/gsap';

export const Scene12BioOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const backOut = getGsapEase('back.out(1.4)');
  const springPill = getGsapEase('back.out(1.7)');
  const easeInOut = getGsapEase('power2.inOut');

  // ================= PART A: Skill Doc Card (0 - 45f) =================
  const docEntrance = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const docScale = interpolate(docEntrance, [0, 1], [0.6, 1]);
  const docExit = interpolate(frame, [40, 50], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });

  // ================= PART B: Author Bio Card (45 - 91f) =================
  const bioEntrance = interpolate(frame, [45, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const bioScale = interpolate(bioEntrance, [0, 1], [0.55, 1]);
  const bioOpacity = interpolate(bioEntrance, [0, 1], [0, 1]);

  // Floating sub-badge "lấy ở link bio" (58 - 75f)
  const subBadgeProg = interpolate(frame, [58, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: springPill,
  });
  const subBadgeScale = interpolate(subBadgeProg, [0, 1], [0.4, 1]);

  // Subtle breathing idle on Bio Button
  const buttonPulse = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* ================= PART A: SKILL DOCUMENT CARD ================= */}
      {docExit > 0 && (
        <div
          style={{
            position: 'absolute',
            width: 780,
            height: 480,
            backgroundColor: '#FFFFFF',
            borderRadius: 32,
            border: '1.5px solid rgba(26, 24, 22, 0.08)',
            boxShadow:
              '0 28px 74px rgba(26, 24, 22, 0.12), 0 6px 20px rgba(26, 24, 22, 0.04)',
            padding: '40px 48px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `scale(${docScale})`,
            opacity: docExit,
            zIndex: 10,
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace, sans-serif',
                fontSize: 18,
                color: '#94A3B8',
                letterSpacing: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{ width: 20, height: 20, objectFit: 'contain' }}
              />
              <span>emotion/SKILL.md</span>
            </div>
            <div
              style={{
                backgroundColor: '#FDF2EE',
                borderRadius: 16,
                padding: '6px 20px',
                border: '1.2px solid rgba(198, 83, 42, 0.35)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 24,
                fontWeight: 900,
                color: '#C6532A',
              }}
            >
              /emotion
            </div>
          </div>

          {/* Title Row with Claude Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 24,
                backgroundColor: '#FDF2EE',
                border: '1.5px solid rgba(198, 83, 42, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('logo/claude.png')}
                alt="Claude"
                style={{ width: 50, height: 50, objectFit: 'contain' }}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#1A1816',
                  letterSpacing: -0.5,
                }}
              >
                skill /emotion
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#64748B',
                  marginTop: 2,
                }}
              >
                viết như người, cho Claude
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: '100%', height: 1.5, backgroundColor: '#F1F5F9' }} />

          {/* Feature Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#C6532A',
                }}
              />
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#1E293B',
                }}
              >
                Sửa cách bài viết được dựng
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#C6532A',
                }}
              />
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#1E293B',
                }}
              >
                Không chỉ sửa câu chữ bên ngoài
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#C6532A',
                }}
              />
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#1E293B',
                }}
              >
                Gõ /emotion trước câu lệnh
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= PART B: AUTHOR BIO OUTRO CARD ================= */}
      {frame >= 42 && (
        <div
          style={{
            position: 'absolute',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 12,
          }}
        >
          {/* Main Bio Card */}
          <div
            style={{
              width: 680,
              height: 510,
              backgroundColor: '#FFFFFF',
              borderRadius: 36,
              border: '1.5px solid rgba(26, 24, 22, 0.08)',
              boxShadow:
                '0 32px 84px rgba(26, 24, 22, 0.14), 0 6px 20px rgba(26, 24, 22, 0.05)',
              padding: '44px 36px 36px 36px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${bioScale})`,
              opacity: bioOpacity,
            }}
          >
            {/* Round Avatar of Author */}
            <div
              style={{
                width: 140,
                height: 140,
                borderRadius: 70,
                overflow: 'hidden',
                border: '4px solid #FFFFFF',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.14)',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('general/Me.jpg')}
                alt="Minh Kwan"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Author Information */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#1A1816',
                  letterSpacing: -0.5,
                }}
              >
                Minh Kwan
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#64748B',
                  marginTop: 4,
                }}
              >
                @minhkwan.com
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#94A3B8',
                  marginTop: 6,
                }}
              >
                AI · startup · productivity
              </div>
            </div>

            {/* Orange Link in Bio Button */}
            <div
              style={{
                width: 460,
                height: 68,
                borderRadius: 34,
                backgroundColor: '#C6532A',
                boxShadow: '0 6px 18px rgba(26, 24, 22, 0.12), 0 2px 6px rgba(26, 24, 22, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                fontFamily: 'Inter, sans-serif',
                fontSize: 26,
                fontWeight: 800,
                color: '#FFFFFF',
                transform: `scale(${buttonPulse})`,
                cursor: 'pointer',
              }}
            >
              {/* Link icon */}
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              link trong bio
            </div>
          </div>

          {/* Floating Pill Below Bio Card: "skill /emotion lấy ở link bio" */}
          <div
            style={{
              marginTop: 24,
              backgroundColor: '#FFFFFF',
              borderRadius: 26,
              padding: '12px 28px',
              border: '1.5px solid rgba(26, 24, 22, 0.08)',
              boxShadow: '0 8px 24px rgba(26, 24, 22, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              transform: `scale(${subBadgeScale})`,
              opacity: subBadgeProg,
            }}
          >
            {/* Claude Asterisk Mini */}
            <Img
              src={staticFile('logo/claude.png')}
              alt="Claude"
              style={{ width: 28, height: 28, objectFit: 'contain' }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 24,
                fontWeight: 800,
                color: '#C6532A',
              }}
            >
              skill /emotion
            </span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 22,
                fontWeight: 600,
                color: '#64748B',
              }}
            >
              lấy ở link bio
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
