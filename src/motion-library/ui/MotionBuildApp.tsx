import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FaIcon } from '@/shared/FaIcon';

export interface MotionBuildAppProps {
  durationInFrames?: number;
  url?: string;
  themeColor?: string;
  backgroundColor?: string;
  scale?: number;
  showScanEffect?: boolean;
}

const appleEaseOut = Easing.bezier(0.16, 1, 0.3, 1);
const appleExit = Easing.bezier(0.7, 0, 0.84, 0);

export const MotionBuildApp: React.FC<MotionBuildAppProps> = ({
  durationInFrames = 120,
  url = 'localhost:3000',
  themeColor = '#0071E3',
  backgroundColor = '#FFFFFF',
  scale = 1,
  showScanEffect = false,
}) => {
  const frame = useCurrentFrame();

  // Entrance & Exit animation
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

  const windowTranslateY = interpolate(entrance, [0, 1], [30, 0]);
  const windowScale = interpolate(entrance, [0, 1], [0.94, 1]) * scale;
  const windowOpacity = entrance * (1 - exitProgress);

  // Staggered pop-up animations for wireframe UI blocks
  const navPop = interpolate(frame, [6, 20], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sidebarPop = interpolate(frame, [12, 26], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mainCardPop = interpolate(frame, [18, 32], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const miniCardAPop = interpolate(frame, [24, 38], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const miniCardBPop = interpolate(frame, [30, 44], [0, 1], {
    easing: appleEaseOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const getPopStyle = (progress: number): React.CSSProperties => ({
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [14, 0])}px) scale(${interpolate(
      progress,
      [0, 1],
      [0.96, 1]
    )})`,
  });

  return (
    <div
      style={{
        width: 680,
        backgroundColor,
        borderRadius: 22,
        boxShadow:
          '0 32px 80px rgba(0, 0, 0, 0.28), 0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        opacity: windowOpacity,
        transform: `translateY(${windowTranslateY}px) scale(${windowScale})`,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. Browser Chrome Header */}
      <div
        style={{
          height: 48,
          backgroundColor: '#F7F7F8',
          borderBottom: '1px solid #E5E5EA',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          position: 'relative',
        }}
      >
        {/* macOS Traffic Lights */}
        <div style={{ display: 'flex', gap: 7, zIndex: 2 }}>
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
        </div>

        {/* URL Pill Bar (Centered) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            height: 28,
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E5EA',
            borderRadius: 7,
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            padding: '0 18px',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
          }}
        >
          <FaIcon icon="lock" style={{ fontSize: 11, color: '#8E8E93' }} />
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#0071E3',
              letterSpacing: '-0.2px',
            }}
          >
            {url}
          </span>
        </div>
      </div>

      {/* 2. App Viewport / Canvas */}
      <div
        style={{
          padding: 16,
          backgroundColor: '#FAFAFC',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          minHeight: 390,
          boxSizing: 'border-box',
        }}
      >
        {/* Top Wireframe Navigation Bar */}
        <div
          style={{
            ...getPopStyle(navPop),
            height: 44,
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            border: '1px solid #E5E5EA',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                backgroundColor: themeColor,
              }}
            />
            <div
              style={{
                width: 68,
                height: 9,
                borderRadius: 4,
                backgroundColor: '#E5E5EA',
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 115,
                height: 20,
                borderRadius: 6,
                backgroundColor: '#F2F2F7',
              }}
            />
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: themeColor,
              }}
            />
          </div>
        </div>

        {/* Main Body: 2-Column Dashboard Layout */}
        <div style={{ display: 'flex', gap: 12, flex: 1 }}>
          {/* Left Sidebar */}
          <div
            style={{
              ...getPopStyle(sidebarPop),
              width: 155,
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid #E5E5EA',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
              padding: '14px 12px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {/* Active Navigation Pill */}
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
                  backgroundColor: themeColor,
                }}
              />
              <div
                style={{
                  width: 72,
                  height: 9,
                  borderRadius: 4,
                  backgroundColor: themeColor,
                }}
              />
            </div>

            {/* Inactive Nav Items */}
            {[62, 76, 52].map((w, idx) => (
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

            {/* Bottom Status Pill */}
            <div
              style={{
                height: 20,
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
                  backgroundColor: themeColor,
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

          {/* Right Column: Main App Canvas */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              flex: 1,
            }}
          >
            {/* Primary Feature Card */}
            <div
              style={{
                ...getPopStyle(mainCardPop),
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid #E5E5EA',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                padding: '16px 18px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '42%',
                    height: 14,
                    borderRadius: 7,
                    backgroundColor: themeColor,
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

              {/* Structured List Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { iconBg: themeColor, barW: '80%' },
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

            {/* Bottom Row: 2 Secondary Metric / Action Cards */}
            <div style={{ display: 'flex', gap: 12, height: 86 }}>
              {/* Card A: Activity Metric Card */}
              <div
                style={{
                  ...getPopStyle(miniCardAPop),
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  border: '1px solid #E5E5EA',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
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
                        backgroundColor: themeColor,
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
                <div
                  style={{
                    height: 5,
                    borderRadius: 3,
                    backgroundColor: '#F2F2F7',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '60%',
                      height: '100%',
                      borderRadius: 3,
                      backgroundColor: themeColor,
                    }}
                  />
                </div>
              </div>

              {/* Card B: Quick Action Card */}
              <div
                style={{
                  ...getPopStyle(miniCardBPop),
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  border: '1px solid #E5E5EA',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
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
                      width: 20,
                      height: 20,
                      borderRadius: 6,
                      backgroundColor: themeColor,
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
                      flex: 1,
                      height: 7,
                      borderRadius: 3,
                      backgroundColor: '#E5E5EA',
                    }}
                  />
                  <div
                    style={{
                      flex: 1,
                      height: 7,
                      borderRadius: 3,
                      backgroundColor: 'rgba(0, 113, 227, 0.35)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
