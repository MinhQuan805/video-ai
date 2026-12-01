import React from 'react';
import { useCurrentFrame } from 'remotion';
import { GoogleSearchPillBar } from '@/motion-library/inputs/GoogleSearchPillBar';
import { getGsapEase } from '@/motion/gsap';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ACCENT_SOFT, ease, INK } from './common';
import { PaperSeoHook } from './PaperSeoHook';
import {
  SearchPillRank,
  SearchPillRead,
  SearchToAnswer,
  RankAndPresence,
  SearchAndAI,
  BrandSourceMap,
  AnswerLens,
} from './DiversePaperBody';

const BACK = getGsapEase('back.out(1.5)');
const SHADOW = '0 10px 26px rgba(26, 24, 22, 0.16)';

/** Crisp mobile-readable AI Synthesis scene (replaces frozen tiny AiAnswerSources card). */
export const PaperSynthesis: React.FC = () => {
  const f = useCurrentFrame();
  const sources = [
    { icon: 'globe', label: 'Website' },
    { icon: 'file-lines', label: 'Tài liệu' },
    { icon: 'quote-left', label: 'Trích dẫn' },
  ];
  const answerPop = ease(f, 52, 68);
  const badgeScale = ease(f, 58, 72);

  return (
    <>
      {/* Left: 3 converging source pills */}
      {sources.map((src, i) => {
        const p = ease(f, i * 6, i * 6 + 14);
        const converge = ease(f, 22 + i * 5, 48 + i * 5, true);
        const y = 115 + i * 130;
        return (
          <React.Fragment key={src.label}>
            <div
              style={{
                position: 'absolute',
                left: 110 + converge * 40,
                top: y,
                width: 280,
                height: 78,
                borderRadius: 22,
                background: '#FFFFFF',
                boxShadow: SHADOW,
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: p,
                transform: `translateX(${(1 - p) * -26}px)`,
              }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 14, background: ACCENT_SOFT, display: 'grid', placeItems: 'center' }}>
                <FaIcon icon={src.icon} size={22} color={ACCENT} />
              </div>
              <span style={{ fontSize: 27, fontWeight: 800, color: INK }}>{src.label}</span>
            </div>

            <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <path
                d={`M 435 ${y + 39} C 520 ${y + 39}, 540 284, 610 284`}
                fill="none"
                stroke={ACCENT}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.75 * converge}
              />
            </svg>
          </React.Fragment>
        );
      })}

      {/* Center AI Core Ring */}
      <div
        style={{
          position: 'absolute',
          left: 590,
          top: 214,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: '#FFFFFF',
          boxShadow: '0 14px 32px rgba(216, 118, 85, 0.3)',
          display: 'grid',
          placeItems: 'center',
          opacity: ease(f, 18, 30),
        }}
      >
        <svg width={140} height={140} style={{ position: 'absolute', inset: 0, transform: `rotate(${f * 2.5}deg)` }}>
          <circle cx={70} cy={70} r={62} fill="none" stroke={ACCENT_SOFT} strokeWidth={5} />
          <circle cx={70} cy={70} r={62} fill="none" stroke={ACCENT} strokeWidth={5} strokeDasharray="95 300" strokeLinecap="round" />
        </svg>
        <FaIcon icon="microchip" size={50} color={ACCENT} />
      </div>

      {/* Right: Unified AI Synthesis Answer Card */}
      <div
        style={{
          position: 'absolute',
          left: 790,
          top: 155,
          width: 390,
          height: 260,
          borderRadius: 28,
          background: '#FFFFFF',
          border: `3px solid ${ACCENT}`,
          boxShadow: '0 16px 36px rgba(216, 118, 85, 0.25)',
          padding: 26,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: answerPop,
          transform: `translateX(${(1 - answerPop) * 30}px) scale(${0.92 + badgeScale * 0.08})`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: ACCENT, display: 'grid', placeItems: 'center' }}>
            <FaIcon icon="sparkles" size={20} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 28, fontWeight: 800, color: INK }}>Tổng hợp AI</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ height: 12, width: '92%', borderRadius: 6, background: INK, opacity: 0.2 }} />
          <div style={{ height: 12, width: '76%', borderRadius: 6, background: ACCENT, opacity: 0.45 }} />
          <div style={{ height: 12, width: '84%', borderRadius: 6, background: INK, opacity: 0.16 }} />
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            padding: '8px 20px',
            borderRadius: 14,
            background: ACCENT,
            color: '#FFFFFF',
            fontSize: 24,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <FaIcon icon="star" size={18} color="#FFFFFF" />
          Đề xuất
        </div>
      </div>
    </>
  );
};

export const PaperComparisonHook = PaperSeoHook;

/** Hook 2: Google Search + web list -> strike-through -> Crisp AI Question Brand Check. */
export const PaperQuestionHook: React.FC = () => {
  const f = useCurrentFrame();
  const strike = ease(f, 28, 40);
  const googleFade = 1 - ease(f, 42, 50);
  const aiFade = ease(f, 46, 56);
  const qScale = ease(f, 56, 72);

  return (
    <>
      {/* Phase 1: Google Search + Web List + Strike-through */}
      <div style={{ position: 'absolute', inset: 0, opacity: googleFade }}>
        <div style={{ position: 'absolute', left: 290, top: 35 }}>
          <GoogleSearchPillBar
            searchText="dịch vụ của tôi"
            width={700}
            height={78}
            delay={0}
            typeSpeed={1.5}
            style={{ fontFamily: 'VideoInter', filter: 'drop-shadow(0 10px 22px rgba(26,24,22,0.16))' }}
          />
        </div>

        <div style={{ position: 'absolute', left: 260, top: 165, width: 760, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                height: 76,
                borderRadius: 20,
                background: '#FFFFFF',
                boxShadow: SHADOW,
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: ease(f, 6 + i * 4, 16 + i * 4),
              }}
            >
              <FaIcon icon="globe" size={24} color={i === 0 ? ACCENT : INK} />
              <div style={{ width: `${65 - i * 12}%`, height: 10, borderRadius: 5, background: INK, opacity: 0.25 }} />
            </div>
          ))}
        </div>

        <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <path
            d="M 220 420 L 1060 150"
            fill="none"
            stroke={ACCENT}
            strokeWidth={10}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - strike}
          />
        </svg>
      </div>

      {/* Phase 2: Crisp AI Chat Prompt -> Brand Mention? (Zero freeze, mobile-sized) */}
      <div style={{ position: 'absolute', inset: 0, opacity: aiFade }}>
        <div
          style={{
            position: 'absolute',
            left: 200,
            top: 90,
            width: 880,
            height: 92,
            borderRadius: 99,
            background: '#FFFFFF',
            boxShadow: SHADOW,
            padding: '0 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: ACCENT, display: 'grid', placeItems: 'center' }}>
            <FaIcon icon="sparkles" size={24} color="#FFFFFF" />
          </div>
          <span style={{ fontSize: 32, fontWeight: 800, color: INK }}>Hỏi ChatGPT...</span>
        </div>

        {/* AI Response Card asking if Brand is mentioned */}
        <div
          style={{
            position: 'absolute',
            left: 230,
            top: 220,
            width: 820,
            height: 270,
            borderRadius: 28,
            background: '#FFFFFF',
            boxShadow: '0 18px 40px rgba(216, 118, 85, 0.24)',
            border: `3px solid ${ACCENT}`,
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `scale(${0.92 + qScale * 0.08})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: ACCENT_SOFT, display: 'grid', placeItems: 'center' }}>
                <FaIcon icon="star" size={24} color={ACCENT} />
              </div>
              <span style={{ fontSize: 34, fontWeight: 800, color: INK }}>Thương hiệu?</span>
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: ACCENT,
                color: '#FFFFFF',
                fontSize: 40,
                fontWeight: 900,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              ?
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ height: 12, width: '90%', borderRadius: 6, background: INK, opacity: 0.22 }} />
            <div style={{ height: 12, width: '72%', borderRadius: 6, background: ACCENT, opacity: 0.42 }} />
            <div style={{ height: 12, width: '60%', borderRadius: 6, background: INK, opacity: 0.16 }} />
          </div>
        </div>
      </div>
    </>
  );
};

export const PaperGraphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'compare':
      return <PaperComparisonHook />;
    case 'question':
      return <PaperQuestionHook />;
    case 'ranking':
      return <SearchPillRank />;
    case 'search':
      return <SearchPillRead />;
    case 'shift':
      return <SearchToAnswer />;
    case 'synthesis':
      return <PaperSynthesis />;
    case 'mentions':
      return <BrandSourceMap />;
    case 'measurement':
      return <RankAndPresence />;
    case 'audit':
      return <AnswerLens />;
    case 'outro':
      return <SearchAndAI />;
    default:
      return null;
  }
};
