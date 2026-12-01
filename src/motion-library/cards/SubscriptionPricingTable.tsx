import React from 'react';
import { interpolate, spring, staticFile, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { RunningLedBorder } from './RunningLedBorder';

export interface SubscriptionItem {
  paidName: string;
  paidSubtitle: string;
  paidIcon: string;
  paidPrice: string;
  freeName: string;
  freeSubtitle: string;
  freeIcon: string;
  dropFrame?: number;
}

export interface SubscriptionPricingTableProps {
  title?: string;
  billingPeriod?: string;
  subscriptions?: SubscriptionItem[];
  originalTotal?: string;
  delay?: number;
  width?: number;
  height?: number;
  scale?: number;
  showRunningLed?: boolean;
  style?: React.CSSProperties;
}

export const SubscriptionPricingTable: React.FC<SubscriptionPricingTableProps> = ({
  title = 'Subscriptions',
  billingPeriod = 'billed monthly',
  originalTotal = '$125.97/mo',
  subscriptions = [
    {
      paidName: 'Adobe Creative Suite',
      paidSubtitle: 'Adobe • all apps',
      paidIcon: 'icon/adobe-creative-cloud.png',
      paidPrice: '$59.99/mo',
      freeName: 'Adobe Creative Suite',
      freeSubtitle: 'Adobe • all apps',
      freeIcon: 'icon/adobe-creative-cloud.png',
      dropFrame: 20,
    },
    {
      paidName: 'Photoshop',
      paidSubtitle: 'Adobe • single app',
      paidIcon: 'icon/adobe-photoshop.png',
      paidPrice: '$22.99/mo',
      freeName: 'Photopea',
      freeSubtitle: 'Free web alternative',
      freeIcon: 'icon/photopea.png',
      dropFrame: 28,
    },
    {
      paidName: 'Premiere Pro',
      paidSubtitle: 'Adobe • single app',
      paidIcon: 'icon/adobe-premiere-pro.png',
      paidPrice: '$22.99/mo',
      freeName: 'DaVinci Resolve',
      freeSubtitle: 'Blackmagic • free',
      freeIcon: 'icon/davinci-resolve.png',
      dropFrame: 36,
    },
    {
      paidName: 'Notion',
      paidSubtitle: 'Plus plan',
      paidIcon: 'icon/notion.png',
      paidPrice: '$10.00/mo',
      freeName: 'AppFlowy',
      freeSubtitle: 'Open-source Notion',
      freeIcon: 'icon/appflowy.png',
      dropFrame: 44,
    },
    {
      paidName: 'Calendly',
      paidSubtitle: 'Standard plan',
      paidIcon: 'icon/calendly.png',
      paidPrice: '$10.00/mo',
      freeName: 'Cal.com',
      freeSubtitle: 'Open-source scheduler',
      freeIcon: 'icon/cal-com.png',
      dropFrame: 50,
    },
  ],
  delay = 0,
  width = 620,
  height = 720,
  scale = 1,
  showRunningLed = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });

  const cardOpacity = interpolate(entrance, [0, 1], [0, 1]);
  const cardScale = interpolate(entrance, [0, 1], [0.93, 1]) * scale;
  const zeroPulse = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.1), 0 0 40px rgba(0, 102, 255, 0.08)',
        border: '1.5px solid rgba(226, 232, 240, 0.9)',
        padding: '26px 30px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {showRunningLed && (
        <RunningLedBorder
          width={width}
          height={height}
          borderRadius={28}
          color="#0066FF"
          id="pricing-table"
        />
      )}

      {/* Top-Right and Bottom-Left Accent Line matching Nick Reference */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 50,
          width: 140,
          height: 4,
          backgroundColor: '#FF6422',
          borderRadius: '0 0 2px 2px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 50,
          width: 140,
          height: 4,
          backgroundColor: '#FF6422',
          borderRadius: '2px 2px 0 0',
        }}
      />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #F1F5F9',
          paddingBottom: 16,
        }}
      >
        <span style={{ fontSize: 40, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.5px' }}>
          {title}
        </span>
        <span style={{ fontSize: 22, fontWeight: 600, color: '#64748B' }}>
          {billingPeriod}
        </span>
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {subscriptions.map((sub, idx) => {
          const dropFrame = sub.dropFrame ?? 20 + idx * 8;
          const isFreeNow = frame >= delay + dropFrame;
          const dropSpring = spring({
            frame: Math.max(0, frame - delay - dropFrame),
            fps,
            config: { damping: 14, mass: 0.5, stiffness: 220 },
          });

          const activeName = isFreeNow ? sub.freeName : sub.paidName;
          const activeSubtitle = isFreeNow ? sub.freeSubtitle : sub.paidSubtitle;
          const activeIcon = isFreeNow ? sub.freeIcon : sub.paidIcon;

          return (
            <div
              key={sub.paidName}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 4px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 19,
                    overflow: 'hidden',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <Img src={staticFile(activeIcon)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ fontSize: 30, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.5px' }}>
                    {activeName}
                  </span>
                  <span style={{ fontSize: 18, color: '#64748B', fontWeight: 600 }}>{activeSubtitle}</span>
                </div>
              </div>

              <div>
                {!isFreeNow ? (
                  <span style={{ fontSize: 32, fontWeight: 800, color: '#0F172A' }}>{sub.paidPrice}</span>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 22, fontWeight: 700, color: '#94A3B8', textDecoration: 'line-through' }}>
                      {sub.paidPrice.replace('/mo', '')}
                    </span>
                    <span
                      style={{
                        fontSize: 38,
                        fontWeight: 900,
                        color: '#0066FF',
                        transform: `scale(${interpolate(dropSpring, [0, 1], [1.3, 1])})`,
                      }}
                    >
                      $0<span style={{ fontSize: 24, fontWeight: 700 }}>/mo</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Banner */}
      <div
        style={{
          height: 92,
          backgroundColor: '#050811',
          borderRadius: 20,
          padding: '0 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 30px rgba(5, 8, 17, 0.4)',
        }}
      >
        <span style={{ fontSize: 30, fontWeight: 800, color: '#FFFFFF' }}>Total</span>
        {frame < delay + 45 ? (
          <span style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF' }}>{originalTotal}</span>
        ) : (
          <span
            style={{
              fontSize: 76,
              fontWeight: 900,
              background: 'linear-gradient(180deg, #BAE6FD 0%, #38BDF8 55%, #0284C7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.95))',
              transform: `scale(${zeroPulse})`,
            }}
          >
            $0
          </span>
        )}
      </div>
    </div>
  );
};

// Re-export with generic bill alias
export const SubscriptionBillCard = SubscriptionPricingTable;

