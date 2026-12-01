import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../core/tokens';
import { continuousFloat } from '../core/physics';
import { GSAP_EASES, interpolateGsap } from '../core/gsap';
import { FaIcon } from '../../shared/FaIcon';

export interface FolderCardItem {
  id?: string;
  tag?: string;
  metric?: string;
  subtext?: string;
  logoUrl?: string;
  avatarUrl?: string;
  customContent?: React.ReactNode;
}

export interface IsometricFolderProps {
  delay?: number;
  openDelay?: number;
  isOpen?: boolean;
  folderColor?: string;
  borderColor?: string;
  width?: number;
  height?: number;
  scale?: number;
  cards?: FolderCardItem[];
  style?: React.CSSProperties;
}

/**
 * IsometricFolder: Powered by GSAP easing curves ('back.out', 'power3.out').
 * - Closed state: Tilted 3D perspective with tab on top-left, white document inside.
 * - Open state: Front flap swings open with GSAP back.out overshoot, bursting 3 mobile cards
 *   with juicy momentum and settling physics.
 */
export const IsometricFolder: React.FC<IsometricFolderProps> = ({
  delay = 0,
  openDelay = 20,
  isOpen,
  folderColor = '#52A5FF',
  borderColor = '#1C7CD6',
  width = 520,
  height = 370,
  scale = 1,
  cards,
  style,
}) => {
  const frame = useCurrentFrame();

  // 1. GSAP-driven Entrance of the Folder
  const folderY = interpolateGsap(frame, [delay, delay + 20], [45, 0], GSAP_EASES.backOut);
  const folderScale = interpolateGsap(frame, [delay, delay + 20], [0.92, 1], GSAP_EASES.backOut);
  const folderOpacity = interpolateGsap(frame, [delay, delay + 12], [0, 1], GSAP_EASES.power2Out);

  // 2. GSAP-driven Flap Opening (with juicy backHeavy overshoot)
  const isCurrentlyOpen = isOpen !== undefined ? isOpen : frame >= openDelay;
  const flapAngle = isCurrentlyOpen
    ? interpolateGsap(frame, [openDelay, openDelay + 22], [0, -48], GSAP_EASES.backHeavy)
    : 0;

  // 3. GSAP-driven Staggered Card Pop-outs (back.out overshoot curves)
  const card1Y = interpolateGsap(frame, [openDelay + 2, openDelay + 22], [140, -45], GSAP_EASES.backHeavy);
  const card1X = interpolateGsap(frame, [openDelay + 2, openDelay + 22], [25, -35], GSAP_EASES.power3Out);
  const card1Rot = interpolateGsap(frame, [openDelay + 2, openDelay + 22], [0, -8], GSAP_EASES.backOut);
  const card1Scale = interpolateGsap(frame, [openDelay + 2, openDelay + 22], [0.75, 1], GSAP_EASES.backOut);
  const card1Op = interpolateGsap(frame, [openDelay + 2, openDelay + 14], [0, 1], GSAP_EASES.power2Out);

  const card2Y = interpolateGsap(frame, [openDelay + 6, openDelay + 26], [140, -75], 'back.out(2.8)');
  const card2Scale = interpolateGsap(frame, [openDelay + 6, openDelay + 26], [0.75, 1.05], 'back.out(2.5)');
  const card2Op = interpolateGsap(frame, [openDelay + 6, openDelay + 18], [0, 1], GSAP_EASES.power2Out);

  const card3Y = interpolateGsap(frame, [openDelay + 10, openDelay + 30], [140, -45], GSAP_EASES.backHeavy);
  const card3X = interpolateGsap(frame, [openDelay + 10, openDelay + 30], [-25, 35], GSAP_EASES.power3Out);
  const card3Rot = interpolateGsap(frame, [openDelay + 10, openDelay + 30], [0, 8], GSAP_EASES.backOut);
  const card3Scale = interpolateGsap(frame, [openDelay + 10, openDelay + 30], [0.75, 1], GSAP_EASES.backOut);
  const card3Op = interpolateGsap(frame, [openDelay + 10, openDelay + 22], [0, 1], GSAP_EASES.power2Out);

  // Default cards matching reference image with real logos & speaker avatar
  const defaultCards: FolderCardItem[] = [
    {
      id: '1',
      tag: 'Tài khoản đã prompt',
      metric: '67',
      subtext: '48 người / 91 min',
      logoUrl: 'icon/chatgpt.png',
    },
    {
      id: '2',
      tag: 'ĐÃ TỐI ƯU DOANH THU',
      metric: '~1,6 tỷ',
      subtext: 'Chốt thành công',
      logoUrl: 'icon/hubspot.png',
      avatarUrl: 'icon/speaker_avatar.png',
    },
    {
      id: '3',
      tag: 'TỰ ĐỘNG HÓA VIDEO',
      metric: '100%',
      subtext: 'Remotion Engine',
      logoUrl: 'icon/zalo.png',
      avatarUrl: 'icon/speaker_avatar.png',
    },
  ];

  const cardList = cards && cards.length >= 3 ? cards : defaultCards;

  // Subtle continuous breathing idle
  const idleY = continuousFloat(frame, 0.05, 3.5);
  const idleRotate = continuousFloat(frame, 0.04, 0.4);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        perspective: 1200,
        transformStyle: 'preserve-3d',
        transform: `translateY(${folderY + idleY}px) scale(${folderScale * scale}) rotate(${idleRotate}deg)`,
        opacity: folderOpacity,
        ...style,
      }}
    >
      {/* 3D Isometric View Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-12deg) rotateX(8deg) rotateZ(1.5deg)',
        }}
      >
        {/* Soft realistic drop shadow under folder */}
        <div
          style={{
            position: 'absolute',
            bottom: -20,
            left: 30,
            right: 30,
            height: 40,
            borderRadius: '50%',
            backgroundColor: 'rgba(28, 124, 214, 0.22)',
            filter: 'blur(20px)',
            transform: 'translateZ(-40px)',
          }}
        />

        {/* 1. BACK FOLDER COVER WITH TAB AT TOP-LEFT (Smooth tab silhouette) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '24px 24px 20px 20px',
            backgroundColor: folderColor,
            backgroundImage: 'linear-gradient(145deg, #70B6F7 0%, #4D9EF6 55%, #348AF2 100%)',
            border: `3.5px solid ${borderColor}`,
            boxSizing: 'border-box',
            boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.5), inset 0 -6px 16px rgba(10, 60, 150, 0.2)',
            transform: 'translateZ(-25px)',
          }}
        >
          {/* Top-Left Folder Tab with smooth curved shoulder */}
          <div
            style={{
              position: 'absolute',
              top: -30,
              left: 14,
              width: 175,
              height: 34,
              backgroundColor: folderColor,
              backgroundImage: 'linear-gradient(145deg, #70B6F7 0%, #52A2F6 100%)',
              borderRadius: '16px 20px 0 0',
              borderTop: `3.5px solid ${borderColor}`,
              borderLeft: `3.5px solid ${borderColor}`,
              borderRight: `3.5px solid ${borderColor}`,
              boxSizing: 'border-box',
              boxShadow: 'inset 0 2px 3px rgba(255, 255, 255, 0.6)',
            }}
          />
        </div>

        {/* 2. WHITE INTERIOR DOCUMENT SHEET (Peeks out in closed state, Image 1) */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 20,
            right: 20,
            bottom: 24,
            backgroundColor: '#FFFFFF',
            borderRadius: 14,
            border: '2px solid #CBD5E1',
            boxSizing: 'border-box',
            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
            transform: 'translateZ(-12px)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Inset border box (as seen in Image 1 inside white paper) */}
          <div
            style={{
              width: '100%',
              height: 60,
              borderRadius: 8,
              border: '1.5px solid #E2E8F0',
              backgroundColor: '#F8FAFC',
            }}
          />
        </div>

        {/* 3. THREE POP-OUT MOBILE CARDS (Burst up when flap opens with GSAP curves) */}
        {isCurrentlyOpen && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              transformStyle: 'preserve-3d',
              zIndex: 10,
            }}
          >
            {/* Card 1: Left Card (-8deg tilt) */}
            <div
              style={{
                position: 'absolute',
                top: -90,
                left: 40,
                width: 140,
                height: 235,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: '16px 14px',
                boxSizing: 'border-box',
                border: '1.5px solid rgba(0,0,0,0.08)',
                boxShadow: '0 18px 40px rgba(0, 0, 0, 0.16), 0 4px 10px rgba(0, 0, 0, 0.05)',
                transform: `translateY(${card1Y}px) translateX(${card1X}px) rotate(${card1Rot}deg) scale(${card1Scale}) translateZ(25px)`,
                opacity: card1Op,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {cardList[0].customContent ? (
                cardList[0].customContent
              ) : (
                <>
                  <div style={{ fontSize: 9, fontFamily: FONTS.inter, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    {cardList[0].tag}
                  </div>
                  <div style={{ fontSize: 32, fontFamily: FONTS.inter, fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
                    {cardList[0].metric}
                  </div>
                  {/* Progress Line */}
                  <div style={{ width: '100%', height: 4, backgroundColor: '#0F172A', borderRadius: 2, margin: '2px 0' }} />
                  {/* 4 Indicator Dots */}
                  <div style={{ display: 'flex', gap: 6 }}>
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: i === 0 ? '#0F172A' : '#CBD5E1' }} />
                    ))}
                  </div>
                  {/* Bottom Text */}
                  <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {cardList[0].logoUrl && (
                      <Img src={staticFile(cardList[0].logoUrl)} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                    )}
                    <span style={{ fontSize: 9, fontFamily: FONTS.inter, fontWeight: 600, color: '#64748B' }}>
                      {cardList[0].subtext}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Card 2: Center Card (Standing upright 0deg, elevated highest with GSAP overshoot) */}
            <div
              style={{
                position: 'absolute',
                top: -130,
                left: 180,
                width: 155,
                height: 250,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: '16px 14px',
                boxSizing: 'border-box',
                border: '2px solid rgba(28, 124, 214, 0.35)',
                boxShadow: '0 26px 52px rgba(0, 0, 0, 0.22), 0 6px 14px rgba(0, 0, 0, 0.08)',
                transform: `translateY(${card2Y}px) scale(${card2Scale}) translateZ(45px)`,
                opacity: card2Op,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                zIndex: 12,
              }}
            >
              {cardList[1].customContent ? (
                cardList[1].customContent
              ) : (
                <>
                  {/* Top Tag Box: ~1,6 tỷ */}
                  <div
                    style={{
                      border: '1.5px solid #0F172A',
                      borderRadius: 8,
                      padding: '4px 10px',
                      fontFamily: FONTS.inter,
                      fontSize: 16,
                      fontWeight: 900,
                      color: '#0F172A',
                      width: '100%',
                      textAlign: 'center',
                      boxSizing: 'border-box',
                    }}
                  >
                    {cardList[1].metric}
                  </div>

                  {/* Official Logo from public/icon (HubSpot) */}
                  {cardList[1].logoUrl && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '2px 0' }}>
                      <Img src={staticFile(cardList[1].logoUrl)} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                      <span style={{ fontSize: 10, fontFamily: FONTS.inter, fontWeight: 800, color: '#334155' }}>
                        HubSpot
                      </span>
                    </div>
                  )}

                  {/* Speaker Avatar Photo (Real portrait with glasses) */}
                  {cardList[1].avatarUrl && (
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 14,
                        overflow: 'hidden',
                        backgroundColor: '#F1F5F9',
                        border: '1.5px solid #CBD5E1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Img
                        src={staticFile(cardList[1].avatarUrl)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}

                  {/* Bottom Verification Label */}
                  <div
                    style={{
                      marginTop: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      backgroundColor: '#ECFDF5',
                      padding: '4px 8px',
                      borderRadius: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <FaIcon icon="check" size={8} color={COLORS.green} />
                      <span style={{ fontSize: 8, fontFamily: FONTS.inter, fontWeight: 800, color: COLORS.green }}>
                        {cardList[1].subtext}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Card 3: Right Card (+8deg tilt with GSAP overshoot) */}
            <div
              style={{
                position: 'absolute',
                top: -90,
                right: 40,
                width: 140,
                height: 235,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: '16px 14px',
                boxSizing: 'border-box',
                border: '1.5px solid rgba(0,0,0,0.08)',
                boxShadow: '0 18px 40px rgba(0, 0, 0, 0.16), 0 4px 10px rgba(0, 0, 0, 0.05)',
                transform: `translateY(${card3Y}px) translateX(${card3X}px) rotate(${card3Rot}deg) scale(${card3Scale}) translateZ(25px)`,
                opacity: card3Op,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {cardList[2].customContent ? (
                cardList[2].customContent
              ) : (
                <>
                  {/* Header text skeleton lines */}
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <div style={{ width: '80%', height: 6, backgroundColor: '#CBD5E1', borderRadius: 3 }} />
                    <div style={{ width: '60%', height: 4, backgroundColor: '#E2E8F0', borderRadius: 2 }} />
                  </div>

                  {/* Logo from public/icon (Zalo) */}
                  {cardList[2].logoUrl && (
                    <div style={{ margin: '4px 0' }}>
                      <Img src={staticFile(cardList[2].logoUrl)} style={{ width: 24, height: 24, objectFit: 'contain' }} />
                    </div>
                  )}

                  {/* Speaker Avatar Photo */}
                  {cardList[2].avatarUrl && (
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 14,
                        overflow: 'hidden',
                        backgroundColor: '#F1F5F9',
                        border: '1.5px solid #CBD5E1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Img
                        src={staticFile(cardList[2].avatarUrl)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}

                  <div style={{ marginTop: 'auto', fontSize: 9, fontFamily: FONTS.inter, fontWeight: 700, color: '#64748B' }}>
                    {cardList[2].subtext}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* 4. FRONT FOLDER FLAP (NO TEXT - Just cyan-blue craft finish & debossed lines) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '76%',
            backgroundColor: folderColor,
            backgroundImage: 'linear-gradient(160deg, #74BAF8 0%, #4E9EF6 60%, #358AF2 100%)',
            borderRadius: '0 0 20px 20px',
            border: `3.5px solid ${borderColor}`,
            boxSizing: 'border-box',
            boxShadow: '0 16px 32px rgba(10, 60, 150, 0.16), inset 0 2px 4px rgba(255,255,255,0.6)',
            transformOrigin: 'bottom center',
            transform: `rotateX(${flapAngle}deg) translateZ(10px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '20px 28px',
            zIndex: 20,
          }}
        >
          {/* Two subtle debossed horizontal stripe lines at bottom (as in Image 1 & 2) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: '100%', marginBottom: 4 }}>
            <div
              style={{
                width: '100%',
                height: 2.5,
                backgroundColor: 'rgba(28, 124, 214, 0.55)',
                boxShadow: '0 1px 1px rgba(255, 255, 255, 0.45)',
                borderRadius: 2,
              }}
            />
            <div
              style={{
                width: '100%',
                height: 2.5,
                backgroundColor: 'rgba(28, 124, 214, 0.45)',
                boxShadow: '0 1px 1px rgba(255, 255, 255, 0.45)',
                borderRadius: 2,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
