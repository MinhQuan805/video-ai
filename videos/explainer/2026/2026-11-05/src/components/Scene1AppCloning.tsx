import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../../../../../../src/visual-systems/tech-explainer/theme';
import { RunningLedBorder } from './RunningLedBorder';
import { FaIcon } from '../../../../../../src/shared/FaIcon';

export const Scene1AppCloning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSubscriptionPhase = frame >= 85;

  // App pairs data
  const appPairs = [
    {
      paid: { name: 'Photoshop', icon: 'icon/adobe-photoshop.png', needWhiteBg: false },
      free: { name: 'Photopea', icon: 'icon/photopea.png', needWhiteBg: false },
    },
    {
      paid: { name: 'Premiere Pro', icon: 'icon/adobe-premiere-pro.png', needWhiteBg: false },
      free: { name: 'DaVinci Resolve', icon: 'icon/davinci-resolve.png', needWhiteBg: false },
    },
    {
      paid: { name: 'Notion', icon: 'icon/notion.png', needWhiteBg: true },
      free: { name: 'AppFlowy', icon: 'icon/appflowy.png', needWhiteBg: true },
    },
    {
      paid: { name: 'Calendly', icon: 'icon/calendly.png', needWhiteBg: true },
      free: { name: 'Cal.com', icon: 'icon/cal-com.png', needWhiteBg: false },
    },
  ];

  // Subscriptions list matching Nick reference: original paid apps & prices, then morph to free clones & $0
  const subscriptions = [
    {
      paidName: 'Adobe Creative Suite',
      paidSubtitle: 'Adobe • all apps',
      paidIcon: 'icon/adobe-creative-cloud.png',
      paidNeedWhiteBg: false,
      paidPrice: '$59.99/mo',
      freeName: 'Adobe Creative Suite',
      freeSubtitle: 'Adobe • all apps',
      freeIcon: 'icon/adobe-creative-cloud.png',
      freeNeedWhiteBg: false,
      dropFrame: 110,
    },
    {
      paidName: 'Photoshop',
      paidSubtitle: 'Adobe • single app',
      paidIcon: 'icon/adobe-photoshop.png',
      paidNeedWhiteBg: false,
      paidPrice: '$22.99/mo',
      freeName: 'Photopea',
      freeSubtitle: 'Free web alternative',
      freeIcon: 'icon/photopea.png',
      freeNeedWhiteBg: false,
      dropFrame: 118,
    },
    {
      paidName: 'Premiere Pro',
      paidSubtitle: 'Adobe • single app',
      paidIcon: 'icon/adobe-premiere-pro.png',
      paidNeedWhiteBg: false,
      paidPrice: '$22.99/mo',
      freeName: 'DaVinci Resolve',
      freeSubtitle: 'Blackmagic • free',
      freeIcon: 'icon/davinci-resolve.png',
      freeNeedWhiteBg: false,
      dropFrame: 126,
    },
    {
      paidName: 'Notion',
      paidSubtitle: 'Plus plan',
      paidIcon: 'icon/notion.png',
      paidNeedWhiteBg: true,
      paidPrice: '$10.00/mo',
      freeName: 'AppFlowy',
      freeSubtitle: 'Open-source Notion',
      freeIcon: 'icon/appflowy.png',
      freeNeedWhiteBg: true,
      dropFrame: 134,
    },
    {
      paidName: 'Calendly',
      paidSubtitle: 'Standard plan',
      paidIcon: 'icon/calendly.png',
      paidNeedWhiteBg: true,
      paidPrice: '$10.00/mo',
      freeName: 'Cal.com',
      freeSubtitle: 'Open-source scheduler',
      freeIcon: 'icon/cal-com.png',
      freeNeedWhiteBg: false,
      dropFrame: 138,
    },
  ];

  // Helper for App Pairs Icons (Enlarged 96px for bold mobile readability)
  const renderAppIcon = (
    app: { name: string; icon: string; needWhiteBg: boolean },
    isFree = false
  ) => {
    const size = 96;
    const radius = 24;

    if (app.needWhiteBg) {
      return (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Img
            src={staticFile(app.icon)}
            style={{ width: 72, height: 72, objectFit: 'contain' }}
          />
        </div>
      );
    }

    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: isFree
            ? '0 8px 24px rgba(0, 102, 255, 0.22)'
            : '0 8px 24px rgba(0, 0, 0, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(app.icon)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  };

  // Helper for Subscriptions Rows Icons (Enlarged 64x64 for bold mobile visibility)
  const renderSubIcon = (sub: { icon: string; needWhiteBg: boolean }) => {
    const size = 72;
    const radius = 19;

    if (sub.needWhiteBg) {
      return (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Img
            src={staticFile(sub.icon)}
            style={{ width: 54, height: 54, objectFit: 'contain' }}
          />
        </div>
      );
    }

    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(sub.icon)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  };

  // ----------------------------------------------------
  // PHASE 2: Subscriptions Card (Centered on screen, no talking head)
  // ----------------------------------------------------
  if (isSubscriptionPhase) {
    const subCardEntrance = spring({
      frame: Math.max(0, frame - 86),
      fps,
      config: { damping: 18, mass: 0.8, stiffness: 150 },
    });

    const cardOpacity = interpolate(subCardEntrance, [0, 1], [0, 1]);
    const cardScale = interpolate(subCardEntrance, [0, 1], [0.93, 1]);

    // Breathing pulse for giant $0 neon glow
    const zeroGlowPulse = 1 + Math.sin(frame * 0.15) * 0.03;

    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 15,
          transform: 'translateY(-40px) scale(1.15)',
          transformOrigin: 'center center',
        }}
      >
        {/* Compact Subscriptions Card (Matching Nick Image 2: width 620, zero empty gaps) */}
        <div
          style={{
            position: 'relative',
            width: 620,
            height: 720,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            boxShadow:
              '0 24px 60px rgba(0, 0, 0, 0.1), 0 0 40px rgba(0, 102, 255, 0.08)',
            border: '1.5px solid rgba(226, 232, 240, 0.9)',
            padding: '26px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            overflow: 'hidden',
          }}
        >
          {/* Running LED Border in Vibrant Blue (matching Nick Image 2) */}
          <RunningLedBorder
            width={620}
            height={720}
            borderRadius={28}
            color="#0066FF"
            id="sub-blue"
          />

          {/* 1. Header: Subscriptions + billed monthly */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #F1F5F9',
              paddingBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '-0.5px',
              }}
            >
              Subscriptions
            </span>
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: '#64748B',
              }}
            >
              billed monthly
            </span>
          </div>

          {/* 2. Compact List Rows: Morph from paid apps & original prices to free clones & $0 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {subscriptions.map((sub, idx) => {
              const rowSpring = spring({
                frame: Math.max(0, frame - 88 - idx * 3),
                fps,
                config: { damping: 16, mass: 0.6, stiffness: 180 },
              });

              // Transition to Free App + $0
              const isFreeNow = frame >= sub.dropFrame;
              const dropSpring = spring({
                frame: Math.max(0, frame - sub.dropFrame),
                fps,
                config: { damping: 14, mass: 0.5, stiffness: 220 },
              });

              const activeName = isFreeNow ? sub.freeName : sub.paidName;
              const activeSubtitle = isFreeNow ? sub.freeSubtitle : sub.paidSubtitle;
              const activeIcon = isFreeNow ? sub.freeIcon : sub.paidIcon;
              const activeWhiteBg = isFreeNow ? sub.freeNeedWhiteBg : sub.paidNeedWhiteBg;

              return (
                <div
                  key={sub.paidName}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 4px',
                    opacity: rowSpring,
                    transform: `translateY(${interpolate(rowSpring, [0, 1], [10, 0])}px)`,
                  }}
                >
                  {/* Left: Icon + Name (morphing) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <div
                      style={{
                        transform: isFreeNow ? `scale(${interpolate(dropSpring, [0, 1], [0.85, 1])})` : 'scale(1)',
                        transition: 'transform 0.15s ease',
                      }}
                    >
                      {renderSubIcon({ icon: activeIcon, needWhiteBg: activeWhiteBg })}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <span
                        style={{
                          fontSize: 30,
                          fontWeight: 900,
                          color: isFreeNow ? '#0F172A' : '#1E293B',
                          letterSpacing: '-0.5px',
                        }}
                      >
                        {activeName}
                      </span>
                      <span style={{ fontSize: 18, color: '#64748B', fontWeight: 600 }}>
                        {activeSubtitle}
                      </span>
                    </div>
                  </div>

                  {/* Right: Price Morph (Original -> Strikethrough/Drop to $0) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {!isFreeNow ? (
                      <span
                        style={{
                          fontSize: 32,
                          fontWeight: 800,
                          color: '#0F172A',
                          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          letterSpacing: '-0.5px',
                        }}
                      >
                        {sub.paidPrice}
                      </span>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            fontSize: 22,
                            fontWeight: 700,
                            color: '#94A3B8',
                            textDecoration: 'line-through',
                            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          }}
                        >
                          {sub.paidPrice.replace('/mo', '')}
                        </span>
                        <span
                          style={{
                            fontSize: 38,
                            fontWeight: 900,
                            color: '#0066FF',
                            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                            letterSpacing: '-0.5px',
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

          {/* 3. Bottom Total Banner with GIANT GLOWING $0 (Matching Nick Image 2) */}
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
              boxSizing: 'border-box',
            }}
          >
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.3px',
              }}
            >
              Total
            </span>
            {frame < 128 ? (
              <span
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '-1px',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                $125.97<span style={{ fontSize: 28, fontWeight: 700, color: '#94A3B8' }}>/mo</span>
              </span>
            ) : (
              <span
                style={{
                  fontSize: 76,
                  fontWeight: 900,
                  background: 'linear-gradient(180deg, #BAE6FD 0%, #38BDF8 55%, #0284C7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-2px',
                  filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.95))',
                  transform: `scale(${zeroGlowPulse})`,
                  transformOrigin: 'right center',
                }}
              >
                $0
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // PHASE 1: App Pairs Card (Top Stage with Speaker in Bottom Half)
  // ----------------------------------------------------
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 150 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 45,
        left: 0,
        width: 1080,
        height: 820,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: '0 20px',
        boxSizing: 'border-box',
        zIndex: 10,
        opacity: cardEntrance,
        transform: `scale(${interpolate(cardEntrance, [0, 1], [0.93, 1]) * 1.12})`,
        transformOrigin: 'center center',
      }}
    >
      {/* 1. Floating Header: "Clone Any App With [Claude Code]" */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span
          style={{
            fontFamily: theme.fonts.inter,
            fontSize: 34,
            fontWeight: 900,
            color: '#0F172A',
            letterSpacing: '-0.5px',
          }}
        >
          Clone Any App With
        </span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#0066FF',
            padding: '4px 24px',
            borderRadius: 12,
            boxShadow: '0 4px 16px rgba(0, 102, 255, 0.35)',
          }}
        >
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.3px',
            }}
          >
            Claude Code
          </span>
        </div>
      </div>

      {/* 2. Main Card with Running LED Border in Orange */}
      <div
        style={{
          position: 'relative',
          width: 860,
          height: 520,
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          boxShadow: '0 16px 45px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          padding: '24px 28px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <RunningLedBorder width={860} height={520} borderRadius={24} />

        {/* 4 Columns with Paid Apps on Top, Arrows down, Free Clones on Bottom */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          {appPairs.map((pair, idx) => {
            const topDelay = 8 + idx * 8;
            const topSpring = spring({
              frame: Math.max(0, frame - topDelay),
              fps,
              config: { damping: 14, mass: 0.6, stiffness: 220 },
            });
            const topScale = interpolate(topSpring, [0, 1], [0.5, 1]);
            const topOpacity = interpolate(topSpring, [0, 1], [0, 1]);

            const bottomDelay = 42 + idx * 8;
            const bottomSpring = spring({
              frame: Math.max(0, frame - bottomDelay),
              fps,
              config: { damping: 15, mass: 0.7, stiffness: 200 },
            });
            const bottomTranslateY = interpolate(bottomSpring, [0, 1], [-45, 0]);
            const bottomScale = interpolate(bottomSpring, [0, 1], [0.65, 1]);
            const bottomOpacity = interpolate(bottomSpring, [0, 1], [0, 1]);

            const arrowOpacity = interpolate(bottomSpring, [0, 1], [0, 1]);
            const arrowTranslateY = interpolate(bottomSpring, [0, 1], [-15, 0]);

            return (
              <div
                key={pair.paid.name}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                }}
              >
                {/* Paid App Top */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    opacity: topOpacity,
                    transform: `scale(${topScale})`,
                  }}
                >
                  {renderAppIcon(pair.paid, false)}
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#1E293B',
                      textAlign: 'center',
                      letterSpacing: '-0.3px',
                    }}
                  >
                    {pair.paid.name}
                  </span>
                </div>

                {/* Down Arrow */}
                <div
                  style={{
                    height: 24,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: arrowOpacity,
                    transform: `translateY(${arrowTranslateY}px)`,
                  }}
                >
                  <FaIcon icon="arrow-down" size={18} color="#94A3B8" />
                </div>

                {/* Free Alternative Bottom: Drops down from top icon */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    opacity: bottomOpacity,
                    transform: `translateY(${bottomTranslateY}px) scale(${bottomScale})`,
                  }}
                >
                  {renderAppIcon(pair.free, true)}
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: '#0066FF',
                      textAlign: 'center',
                      letterSpacing: '-0.3px',
                    }}
                  >
                    {pair.free.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

