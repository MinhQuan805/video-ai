import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { faLink } from '@fortawesome/free-solid-svg-icons';
import {
  easeBack,
  easeExpo,
  easeIO,
  FaIcon,
  FONTS,
  PAPER_ACCENT,
  CARD_INK,
  PAPER_INK,
  ProjectTile,
  ProjectTileKind,
} from './common';

const PROMPT_CARDS: Array<{ num: string; kind: ProjectTileKind; angle: number; dx: number; dy: number }> = [
  { num: '01', kind: 'dashboard', angle: -18, dx: -195, dy: 28 },
  { num: '02', kind: 'folder', angle: -9, dx: -98, dy: 8 },
  { num: '03', kind: 'checklist', angle: 0, dx: 0, dy: 0 },
  { num: '04', kind: 'brand', angle: 9, dx: 98, dy: 8 },
  { num: '05', kind: 'books', angle: 18, dx: 195, dy: 28 },
];

/**
 * Scene 08 — Outro CTA: Prompt ở bio (1610 -> 1731 frames | 53.66s -> 57.701s, FULLSCREEN)
 * - Headline "Prompt ở / bio"
 * - 5 Prompt cards (01..05) fan out in an arc
 * - Terracotta Link-in-Bio badge with "5" notification pops in front
 * - Creator pill (@minhkwan.com) + Follow button click -> "Đã follow"
 */
export const Scene08Outro: React.FC = () => {
  const f = useCurrentFrame(); // 0..121 (global 1610..1731)

  const titleIn = easeExpo(f, 0, 14);
  const bioWordIn = easeExpo(f, 52, 66);
  const fanSpread = easeExpo(f, 10, 34);
  const bioBadgePop = easeBack(f, 56, 70);
  const badgeBounce = f >= 72 && f <= 90 ? 1 + 0.05 * Math.sin(((f - 72) / 10) * Math.PI) : 1;

  const followBarIn = easeExpo(f, 78, 92);
  // Click pulse on Follow button at f98..106 -> morphs to "Đã follow"
  const isFollowed = f >= 103;
  const followClickScale =
    f >= 97 && f <= 106 ? 1 - 0.1 * Math.sin(((f - 97) / 9) * Math.PI) : 1;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Title: "Prompt ở / bio" */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 325,
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 16}px)`,
        }}
      >
        <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 74, fontWeight: 800, color: PAPER_INK, lineHeight: 1.05 }}>
          Prompt ở
        </div>
        {bioWordIn > 0 && (
          <div
            style={{
              fontFamily: FONTS.frauncesItalic,
              fontSize: 76,
              fontWeight: 700,
              color: PAPER_ACCENT,
              lineHeight: 1.08,
              opacity: bioWordIn,
              transform: `translateY(${(1 - bioWordIn) * 16}px)`,
            }}
          >
            bio
          </div>
        )}
      </div>

      {/* 5 Fanned Prompt Cards (01..05) */}
      <div style={{ position: 'absolute', left: 540, top: 555 }}>
        {PROMPT_CARDS.map((card, idx) => {
          const pop = easeBack(f, 4 + idx * 3, 18 + idx * 3);
          const x = card.dx * fanSpread - 92;
          const y = card.dy * fanSpread;
          const rot = card.angle * fanSpread;

          return (
            <div
              key={card.num}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 184,
                height: 236,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(30,29,27,0.09)',
                boxShadow: '0 14px 32px rgba(30,29,27,0.10)',
                padding: '20px 18px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: Math.min(1, pop * 1.4),
                transform: `rotate(${rot}deg) scale(${pop})`,
                transformOrigin: 'center bottom',
                zIndex: idx + 1,
              }}
            >
              <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 28, fontWeight: 800, color: PAPER_ACCENT }}>
                {card.num}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ProjectTile kind={card.kind} size={74} style={{ boxShadow: 'none', border: '1px solid rgba(30,29,27,0.06)' }} />
              </div>
              <div style={{ fontFamily: FONTS.inter, fontSize: 21, fontWeight: 700, color: CARD_INK }}>
                Prompt
              </div>
            </div>
          );
        })}

        {/* Terracotta Bio Link Badge with "5" Counter */}
        {f >= 56 && (
          <div
            style={{
              position: 'absolute',
              left: -120,
              top: 52,
              width: 240,
              height: 146,
              borderRadius: 34,
              backgroundColor: PAPER_ACCENT,
              boxShadow: '0 20px 44px rgba(200,82,40,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              opacity: Math.min(1, bioBadgePop * 1.4),
              transform: `scale(${bioBadgePop * badgeBounce})`,
              zIndex: 20,
            }}
          >
            <FaIcon icon={faLink} size={42} color="#FFFFFF" />
            <span style={{ fontFamily: FONTS.frauncesItalic, fontSize: 44, fontWeight: 800, color: '#FFFFFF' }}>
              Bio
            </span>

            {/* Counter "5" */}
            <div
              style={{
                position: 'absolute',
                top: -14,
                right: -12,
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: PAPER_INK,
                border: '3px solid #FAF8F5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.inter,
                fontSize: 24,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              5
            </div>
          </div>
        )}
      </div>

      {/* Follow Creator Pill (@minhkwan.com + Follow -> Đã follow) */}
      {f >= 78 && (
        <div
          style={{
            position: 'absolute',
            left: 230,
            top: 880,
            width: 620,
            height: 86,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: '1.5px solid rgba(30,29,27,0.08)',
            boxShadow: '0 14px 36px rgba(30,29,27,0.10)',
            padding: '0 16px 0 20px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: followBarIn,
            transform: `translateY(${(1 - followBarIn) * 20}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                backgroundColor: PAPER_INK,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.frauncesItalic,
                fontSize: 28,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              m
            </div>
            <span style={{ fontFamily: FONTS.inter, fontSize: 26, fontWeight: 700, color: CARD_INK }}>
              @minhkwan.com
            </span>
          </div>

          <div
            style={{
              padding: '12px 28px',
              borderRadius: 999,
              backgroundColor: isFollowed ? '#F1EDE6' : PAPER_ACCENT,
              fontFamily: FONTS.inter,
              fontSize: 24,
              fontWeight: 800,
              color: isFollowed ? 'rgba(30,29,27,0.65)' : '#FFFFFF',
              transform: `scale(${followClickScale})`,
            }}
          >
            {isFollowed ? 'Đã follow' : 'Follow'}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
