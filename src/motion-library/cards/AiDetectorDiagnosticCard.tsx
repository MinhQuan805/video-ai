import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../motion/gsap';

export interface AiDetectorDiagnosticCardProps {
  title?: string;
  badgeText?: string;
  modelLogo?: string;
  initialPercentage?: number;
  targetPercentage?: number;
  stampText?: string;
  stampColor?: string;
  sampleLines?: string[];
  strikeKeyword?: string;
  strikeTagText?: string;
  sourceFootnote?: string;
  surfaceMetric?: { label: string; value: string; color?: string };
  architectureMetric?: { label: string; value: string; color?: string };
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
}

export const AiDetectorDiagnosticCard: React.FC<AiDetectorDiagnosticCardProps> = ({
  title = 'StoryScope Scanner',
  badgeText = 'đoạn văn AI',
  modelLogo = 'logo/claude.png',
  initialPercentage = 95.5,
  targetPercentage = 94.6,
  stampText = 'VẪN LÀ AI',
  stampColor = '#C6532A',
  sampleLines = [
    'Viết hay không nằm ở câu chữ,',
    'mà ở cách dựng bài. Mỗi đoạn',
    'một ý, một nhịp. Người đọc nhớ',
    'cảm xúc — không nhớ dấu câu.',
  ],
  strikeKeyword = '—',
  strikeTagText = 'em dash',
  sourceFootnote = 'StoryScope, mục 4.2: trước và sau khi viết lại',
  surfaceMetric = { label: 'TỪ VỰNG BỀ MẶT', value: '-0.9%', color: '#C6532A' },
  architectureMetric = { label: 'KIẾN TRÚC TẦNG SÂU', value: '98% AI', color: '#1A1816' },
  width = 880,
  height = 540,
  delay = 0,
  scale = 1,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = Math.max(0, currentFrame - delay);

  const easeOut = getGsapEase('power3.out');
  const easeInOut = getGsapEase('power2.inOut');
  const backOut = getGsapEase('back.out(1.5)');

  // 1. Entrance (0 - 18f)
  const cardProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 2. Strike through keyword on note (25 - 55f)
  const emDashStrike = interpolate(frame, [25, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 3. Drop in percentage: initialPercentage -> targetPercentage (45 - 85f)
  const pctProgress = interpolate(frame, [45, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOut,
  });
  const currentPct = (initialPercentage - pctProgress * (initialPercentage - targetPercentage)).toFixed(1);

  // 4. Rubber Stamp Slam Down (85 - 110f)
  const stampProgress = interpolate(frame, [85, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const stampScale = interpolate(stampProgress, [0, 1], [2.4, 1]);
  const stampOpacity = interpolate(stampProgress, [0, 1], [0, 1]);

  // Recoil vibration when stamp hits
  const recoilY = frame >= 108 && frame <= 125 ? Math.sin((frame - 108) * 0.8) * 3 * Math.exp(-(frame - 108) * 0.15) : 0;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        padding: '38px 46px',
        boxSizing: 'border-box',
        border: '1.5px solid rgba(26, 24, 22, 0.08)',
        boxShadow: '0 20px 48px rgba(26, 24, 22, 0.08)',
        transform: `scale(${scale * cardProgress}) translateY(${(1 - cardProgress) * 40 + recoilY}px)`,
        opacity: cardProgress,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Header Badges */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {modelLogo && (
            <Img
              src={staticFile(modelLogo)}
              alt="Logo"
              style={{
                width: 26,
                height: 26,
                objectFit: 'contain',
              }}
            />
          )}
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 24,
              fontWeight: 700,
              color: '#7A848C',
            }}
          >
            {badgeText}
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            fontFamily: 'Inter, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: emDashStrike > 0.5 ? stampColor : '#7A848C',
            backgroundColor: emDashStrike > 0.5 ? '#FAF0EB' : '#F5F5F7',
            padding: '6px 18px',
            borderRadius: 14,
            border: emDashStrike > 0.5 ? '1px solid rgba(198, 83, 42, 0.25)' : '1px solid transparent',
            transition: 'all 0.2s ease',
          }}
        >
          {emDashStrike > 0.5 ? `Đã xoá: ${strikeKeyword} ${strikeTagText}` : `${strikeKeyword} ${strikeTagText}`}
        </div>
      </div>

      {/* Two-Column Interactive Layout: Text Evidence (Left) + Live Scanner Widget (Right) */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 28,
          padding: '10px 4px',
        }}
      >
        {/* Column 1: Sample Text with Strikethrough Animation */}
        <div
          style={{
            flex: '1 1 430px',
            fontFamily: 'Inter, sans-serif',
            fontSize: 26,
            fontWeight: 600,
            lineHeight: 1.62,
            color: '#1A1816',
            position: 'relative',
            textAlign: 'left',
          }}
        >
          {sampleLines.map((line, idx) => {
            if (line.includes(strikeKeyword)) {
              const parts = line.split(strikeKeyword);
              return (
                <p key={idx} style={{ margin: '6px 0' }}>
                  {parts[0]}
                  <span
                    style={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 6px',
                      borderRadius: 6,
                      backgroundColor: emDashStrike > 0.1 ? 'rgba(198, 83, 42, 0.12)' : 'transparent',
                    }}
                  >
                    <span
                      style={{
                        color: emDashStrike > 0.5 ? 'rgba(26, 24, 22, 0.3)' : stampColor,
                        fontWeight: 900,
                        fontSize: 28,
                      }}
                    >
                      {strikeKeyword}
                    </span>
                    {emDashStrike > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          left: 2,
                          top: '50%',
                          width: `${emDashStrike * 92}%`,
                          height: 3.5,
                          backgroundColor: stampColor,
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </span>
                  {parts[1]}
                </p>
              );
            }
            return (
              <p key={idx} style={{ margin: '6px 0' }}>
                {line}
              </p>
            );
          })}
        </div>

        {/* Column 2: Live AI Scanner / Diagnostic Widget */}
        <div
          style={{
            width: 310,
            height: 350,
            backgroundColor: '#FAF9F6',
            borderRadius: 22,
            border: '1.5px solid rgba(26, 24, 22, 0.08)',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.02)',
          }}
        >
          {/* Scanner Header with Pulse Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {modelLogo && (
                <Img
                  src={staticFile(modelLogo)}
                  alt="Claude"
                  style={{
                    width: 18,
                    height: 18,
                    objectFit: 'contain',
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#1A1816',
                  letterSpacing: '0.5px',
                }}
              >
                {title.toUpperCase()}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: stampColor,
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 800,
                  color: stampColor,
                  letterSpacing: '0.8px',
                }}
              >
                LIVE
              </span>
            </div>
          </div>

          {/* Center: Real-time Probability Score */}
          <div style={{ margin: '10px 0' }}>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                fontWeight: 700,
                color: '#7A848C',
                marginBottom: 2,
                textAlign: 'left',
              }}
            >
              Xác suất AI phát hiện
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 66,
                fontWeight: 900,
                color: '#1A1816',
                lineHeight: 1,
                letterSpacing: '-2px',
                textAlign: 'left',
              }}
            >
              {currentPct}%
            </div>
            <div
              style={{
                width: '100%',
                height: 8,
                borderRadius: 4,
                backgroundColor: 'rgba(26, 24, 22, 0.08)',
                overflow: 'hidden',
                marginTop: 10,
              }}
            >
              <div
                style={{
                  width: `${(parseFloat(currentPct) / 100) * 100}%`,
                  height: '100%',
                  backgroundColor: stampColor,
                  borderRadius: 4,
                }}
              />
            </div>
          </div>

          {/* Bottom Diagnostic Metrics */}
          <div
            style={{
              paddingTop: 12,
              borderTop: '1px dashed rgba(26, 24, 22, 0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: '#7A848C' }}>
                {surfaceMetric.label}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  fontWeight: 900,
                  color: surfaceMetric.color || stampColor,
                }}
              >
                {surfaceMetric.value}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: '#7A848C' }}>
                {architectureMetric.label}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  fontWeight: 900,
                  color: architectureMetric.color || '#1A1816',
                }}
              >
                {architectureMetric.value}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footnote */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 18,
          fontWeight: 600,
          color: 'rgba(26, 24, 22, 0.45)',
          textAlign: 'left',
        }}
      >
        {sourceFootnote}
      </div>

      {/* Heavy Rubber Stamp Overlay "VẪN LÀ AI" */}
      {frame >= 85 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotate(-12deg) scale(${stampScale})`,
            opacity: stampOpacity,
            border: `7px solid ${stampColor}`,
            borderRadius: 18,
            padding: '16px 36px',
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            boxShadow: '0 12px 36px rgba(198, 83, 42, 0.28)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 30,
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 54,
              fontWeight: 900,
              color: stampColor,
              letterSpacing: 4,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            {stampText}
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              color: stampColor,
              letterSpacing: 6,
              marginTop: 6,
              opacity: 0.85,
            }}
          >
            STORY ARCHITECTURE MATCH: 98%
          </div>
        </div>
      )}
    </div>
  );
};
