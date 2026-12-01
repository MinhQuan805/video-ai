import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { FaIcon } from '@/shared/FaIcon';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

interface Step2ScanAndReconstructProps {
  durationInFrames: number;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const Step2ScanAndReconstruct: React.FC<Step2ScanAndReconstructProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // 1. Overall Window Entrance & Exit
  const entrance = interpolate(frame, [0, 16], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitStart = Math.max(0, durationInFrames - 12);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: appleExit,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const windowTranslateY = interpolate(entrance, [0, 1], [35, 0]);
  const windowScale = interpolate(entrance, [0, 1], [0.94, 1]);
  const windowOpacity = entrance * (1 - exitProgress);

  // 2. Scan Phase (Frames 10 -> 52)
  const scanProgress = interpolate(frame, [10, 52], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanY = scanProgress * 420; // Viewport height is 420px
  const isScanning = frame >= 10 && frame <= 54;

  // 3. Cross-fade between Notion and Clean White Canvas (Frames 52 -> 64)
  const notionOpacity = interpolate(frame, [52, 64], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const canvasOpacity = interpolate(frame, [54, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // URL bar address transition
  const urlFade = interpolate(frame, [52, 64], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. Staggered Pop-Up & Fade-In of Simulated Monochromatic Cards (No Text)
  // Card 1: Top Navigation Bar
  const navPop = interpolate(frame, [62, 76], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 2: Left Sidebar
  const sidebarPop = interpolate(frame, [68, 82], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 3: Main Content / Editor Card
  const mainCardPop = interpolate(frame, [74, 88], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 4: Action Card A (Bottom Left)
  const miniCardAPop = interpolate(frame, [80, 94], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card 5: Action Card B (Bottom Right)
  const miniCardBPop = interpolate(frame, [84, 98], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Helper pop style
  const getPopStyle = (progress: number) => ({
    opacity: progress,
    transform: `translate3d(0, ${(1 - progress) * 18}px, 0) scale(${0.92 + progress * 0.08})`,
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 350,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: windowOpacity,
        transform: `translate3d(0, ${windowTranslateY}px, 0) scale(${windowScale})`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 760,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: montserratFont,
        }}
      >
        {/* macOS Browser Window Header */}
        <div
          style={{
            height: 48,
            backgroundColor: '#F5F5F7',
            borderBottom: '1px solid #E5E5EA',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 18px',
            boxSizing: 'border-box',
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, width: 60 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#FF5F56' }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#FFBD2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#27C93F' }} />
          </div>

          {/* Dynamic Centered URL Pill */}
          <div
            style={{
              position: 'relative',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E5EA',
              borderRadius: 10,
              padding: '6px 24px',
              fontSize: 18,
              fontWeight: 500,
              color: '#1D1D1F',
              minWidth: 170,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <FaIcon icon="lock" size={13} color="#86868B" />
            <span style={{ position: 'relative' }}>
              <span style={{ opacity: urlFade, transition: 'opacity 0.2s' }}>
                notion.so
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  opacity: 1 - urlFade,
                  color: '#0071E3',
                  fontWeight: 500,
                }}
              >
                localhost:3000
              </span>
            </span>
          </div>

          {/* Right Spacer for balance */}
          <div style={{ width: 60 }} />
        </div>

        {/* Viewport: Height 420px */}
        <div
          style={{
            width: '100%',
            height: 420,
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#FFFFFF',
          }}
        >
          {/* PHASE 1: Notion Screenshot with Glowing Scan Beam */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: notionOpacity,
              pointerEvents: 'none',
            }}
          >
            <Img
              src={staticFile('screenshots/notion.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top left',
              }}
            />

            {/* Glowing Laser Scan Beam */}
            {isScanning && (
              <>
                {/* Trailing Radar Beam Gradient */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: Math.max(0, scanY - 90),
                    height: Math.min(scanY, 90),
                    background:
                      'linear-gradient(to top, rgba(0, 113, 227, 0.20), rgba(0, 113, 227, 0))',
                    pointerEvents: 'none',
                  }}
                />

                {/* Leading Sharp Laser Line */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: scanY,
                    height: 3,
                    background:
                      'linear-gradient(90deg, rgba(0, 113, 227, 0) 0%, #0071E3 20%, #60A5FA 50%, #0071E3 80%, rgba(0, 113, 227, 0) 100%)',
                    boxShadow:
                      '0 0 16px rgba(0, 113, 227, 0.9), 0 0 6px #60A5FA, 0 1px 3px rgba(0, 0, 0, 0.3)',
                    pointerEvents: 'none',
                  }}
                />
              </>
            )}
          </div>

          {/* PHASE 2: Clean White Canvas & Monochromatic Pop-Up Wireframe Cards (NO TEXT) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#FAFAFC',
              opacity: canvasOpacity,
              padding: '16px 20px 20px 20px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              pointerEvents: 'none',
            }}
          >
            {/* 1. Top Navigation Bar (Pop 1) */}
            <div
              style={{
                ...getPopStyle(navPop),
                height: 40,
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                border: '1px solid #E5E5EA',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                boxSizing: 'border-box',
              }}
            >
              {/* App Brand Icon Squircle & Bar (No Text) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    backgroundColor: '#0071E3',
                  }}
                />
                <div
                  style={{
                    width: 70,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: '#E5E5EA',
                  }}
                />
              </div>

              {/* Search Pill & Action Button (No Text) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 120,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: '#F2F2F7',
                    border: '1px solid #E5E5EA',
                  }}
                />
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: '#0071E3',
                    opacity: 0.9,
                  }}
                />
              </div>
            </div>

            {/* Main App Layout: Sidebar + Content */}
            <div style={{ display: 'flex', gap: 14, flex: 1 }}>
              {/* 2. Left Sidebar Wireframe (Pop 2) */}
              <div
                style={{
                  ...getPopStyle(sidebarPop),
                  width: 170,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E5E5EA',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
                  padding: '14px 12px',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {/* Active Menu Item with Apple Blue Pill */}
                <div
                  style={{
                    height: 32,
                    backgroundColor: 'rgba(0, 113, 227, 0.10)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '0 10px',
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 4,
                      backgroundColor: '#0071E3',
                    }}
                  />
                  <div
                    style={{
                      width: 75,
                      height: 9,
                      borderRadius: 4,
                      backgroundColor: '#0071E3',
                    }}
                  />
                </div>

                {/* Inactive Menu Items */}
                {[65, 80, 55].map((w, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: 28,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '0 10px',
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 3,
                        backgroundColor: '#E5E5EA',
                      }}
                    />
                    <div
                      style={{
                        width: w,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#E5E5EA',
                      }}
                    />
                  </div>
                ))}

                <div style={{ flex: 1 }} />

                {/* Bottom Status Indicator */}
                <div
                  style={{
                    height: 18,
                    borderRadius: 6,
                    backgroundColor: '#F2F2F7',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '0 8px',
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: '#0071E3',
                    }}
                  />
                  <div
                    style={{
                      width: 45,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: '#D1D1D6',
                    }}
                  />
                </div>
              </div>

              {/* Right Column: Main Content Area */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  flex: 1,
                }}
              >
                {/* 3. Main Primary Feature Card (Pop 3) */}
                <div
                  style={{
                    ...getPopStyle(mainCardPop),
                    flex: 1,
                    backgroundColor: '#FFFFFF',
                    borderRadius: 16,
                    border: '1px solid #E5E5EA',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                    padding: '16px 18px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  {/* Header Skeleton Bar */}
                  <div>
                    <div
                      style={{
                        width: '42%',
                        height: 14,
                        borderRadius: 7,
                        backgroundColor: '#0071E3',
                        marginBottom: 10,
                      }}
                    />
                    <div
                      style={{
                        width: '68%',
                        height: 9,
                        borderRadius: 4,
                        backgroundColor: '#E5E5EA',
                        marginBottom: 16,
                      }}
                    />
                  </div>

                  {/* 3 Structured Content Rows (No Text) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { iconBg: '#0071E3', barW: '80%' },
                      { iconBg: 'rgba(0, 113, 227, 0.45)', barW: '65%' },
                      { iconBg: 'rgba(0, 113, 227, 0.25)', barW: '75%' },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '6px 10px',
                          backgroundColor: '#F8F9FA',
                          borderRadius: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: 4,
                            backgroundColor: row.iconBg,
                          }}
                        />
                        <div
                          style={{
                            width: row.barW,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#E5E5EA',
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Bottom Row: 2 Modular Secondary Cards (Pop 4 & 5) */}
                <div style={{ display: 'flex', gap: 12, height: 86 }}>
                  {/* Card A: Activity Metric Card (Pop 4) */}
                  <div
                    style={{
                      ...getPopStyle(miniCardAPop),
                      flex: 1,
                      backgroundColor: '#FFFFFF',
                      borderRadius: 14,
                      border: '1px solid #E5E5EA',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                      padding: '12px 14px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 6,
                          backgroundColor: 'rgba(0, 113, 227, 0.12)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: 2,
                            backgroundColor: '#0071E3',
                          }}
                        />
                      </div>
                      <div
                        style={{
                          width: 50,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#E5E5EA',
                        }}
                      />
                    </div>
                    {/* Micro Progress Bar */}
                    <div
                      style={{
                        width: '100%',
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: '#F2F2F7',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '70%',
                          height: '100%',
                          backgroundColor: '#0071E3',
                          borderRadius: 3,
                        }}
                      />
                    </div>
                  </div>

                  {/* Card B: Quick Action Card (Pop 5) */}
                  <div
                    style={{
                      ...getPopStyle(miniCardBPop),
                      flex: 1,
                      backgroundColor: '#FFFFFF',
                      borderRadius: 14,
                      border: '1px solid #E5E5EA',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                      padding: '12px 14px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 6,
                          backgroundColor: '#0071E3',
                        }}
                      />
                      <div
                        style={{
                          width: 55,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#E5E5EA',
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <div
                        style={{
                          width: '50%',
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: '#E5E5EA',
                        }}
                      />
                      <div
                        style={{
                          width: '35%',
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0, 113, 227, 0.3)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
