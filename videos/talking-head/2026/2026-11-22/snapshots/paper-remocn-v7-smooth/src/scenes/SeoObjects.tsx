import React from 'react';
import { useCurrentFrame } from 'remotion';
import { MessageBubble } from '@/components/remocn/message-bubble';
import { useMessageBubbleTransition } from '@/components/remocn/use-message-bubble-transition';
import { Popover } from '@/components/remocn/popover';
import { FaIcon } from '@/shared/FaIcon';
import { ACCENT, ease, INK, Line, Symbol } from './common';

const TRANSPARENT_THEME = { muted: 'transparent', foreground: INK, popover: 'transparent', popoverForeground: INK, border: 'rgba(255,255,255,0.32)', radius: 18 };

/** The orange word is part of the generated answer, rather than an unrelated headline. */
export const BrandMention: React.FC<{ progress?: number; size?: number; question?: boolean }> = ({ progress = 1, size = 46, question = false }) =>
  <span style={{ display: 'inline-flex', position: 'relative', fontSize: size, fontWeight: 650, whiteSpace: 'nowrap', lineHeight: 1.35, padding: '0 3px', color: question ? INK : ACCENT }}>
    {question ? 'Thương hiệu?' : 'Thương hiệu'}
    <span style={{ position: 'absolute', left: 0, right: 0, bottom: -2, height: 3, background: ACCENT, transformOrigin: 'left', transform: `scaleX(${progress})` }} />
  </span>;

export const SourceDocument: React.FC<{ active?: number; width?: number; label?: string }> = ({ active = 0, width = 170, label = '' }) =>
  <div style={{ position: 'relative', width, height: width * 1.1, border: '2px solid rgba(255,255,255,0.55)', borderRadius: 6, padding: width * 0.15, boxSizing: 'border-box' }}>
    <Symbol icon="globe" size={width * 0.24} color={active > 0.4 ? ACCENT : INK} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: width * 0.09, marginTop: width * 0.15 }}><Line width={width * 0.68} height={4} opacity={0.7} /><Line width={width * 0.5} height={4} opacity={0.5} /><Line width={width * 0.6} height={4} opacity={0.4} color={active > 0.4 ? ACCENT : INK} /></div>
    {label && <div style={{ position: 'absolute', left: -15, right: -15, top: width * 1.18, textAlign: 'center', fontSize: 34, fontWeight: 500 }}>{label}</div>}
  </div>;

export const AiResponse: React.FC<{ width?: number; at?: number; highlightAt?: number; mode?: 'mention' | 'question' | 'recommend'; source?: boolean }> = ({ width = 540, at = 0, highlightAt = at + 20, mode = 'mention', source = true }) => {
  const f = useCurrentFrame();
  const bubble = useMessageBubbleTransition([{ at, state: 'visible', duration: 16 }]);
  const highlight = ease(f, highlightAt, highlightAt + 18);
  const cite = ease(f, highlightAt + 15, highlightAt + 28);
  return <div style={{ width, position: 'relative' }}>
    <MessageBubble style={bubble} maxWidth="100%" theme={TRANSPARENT_THEME}>
      <div style={{ width: width - 30, boxSizing: 'border-box', padding: '6px 4px 6px 24px', borderLeft: '2px solid rgba(255,255,255,0.6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24 }}><FaIcon icon="comment" size={37} /><span style={{ fontSize: 40, fontWeight: 550 }}>AI</span></div>
        <Line width={width - 100} height={7} opacity={0.38} />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', margin: '22px 0' }}>
          {mode === 'recommend' && <FaIcon icon="check" size={30} color={ACCENT} />}
          <BrandMention progress={highlight} question={mode === 'question'} size={width < 500 ? 39 : 47} />
          {mode !== 'question' && <span style={{ color: ACCENT, fontSize: 28, alignSelf: 'flex-start', opacity: cite }}>[1]</span>}
        </div>
        <Line width={width - 145} height={7} opacity={0.38} />
        {mode === 'recommend' && <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 27, paddingLeft: 44 }}><Line width={width - 210} height={7} opacity={0.25} /><Line width={width - 270} height={7} opacity={0.2} /></div>}
      </div>
    </MessageBubble>
    {source && mode !== 'question' && <div style={{ marginLeft: 38, marginTop: 15, opacity: cite, transform: `translateY(${(1 - cite) * 8}px)` }}>
      <Popover state="opened" width={width - 76} theme={{ ...TRANSPARENT_THEME, border: `${ACCENT}99` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 31, color: INK }}><span style={{ color: ACCENT, fontSize: 25 }}>[1]</span><FaIcon icon="globe" size={26} />Website</div>
      </Popover>
    </div>}
  </div>;
};

/** The same brand token is now shown inside an answer, linked to a source, then selected. */
export const MentionEvidence: React.FC = () => {
  const f = useCurrentFrame();
  const named = ease(f, 130, 141);
  const cited = ease(f, 150, 161);
  const chosen = ease(f, 173, 184);
  return <>
    <div style={{ position: 'absolute', left: 20, top: 35, width: 380, height: 400 }}>
      <div style={{ opacity: 0.45 + 0.55 * named, borderLeft: `2px solid ${named > 0 ? ACCENT : INK}`, padding: '30px 22px', marginTop: 60 }}><Symbol icon="comment" size={47} /><div style={{ marginTop: 30 }}><Line width={300} height={7} /><div style={{ margin: '20px 0' }}><BrandMention size={40} progress={named} /></div><Line width={245} height={7} /></div></div>
      <div style={{ position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontSize: 48, color: named > 0 ? ACCENT : INK }}>Nhắc tên</div>
    </div>
    <div style={{ position: 'absolute', left: 450, top: 35, width: 380, height: 400, opacity: 0.45 + 0.55 * cited }}>
      <div style={{ position: 'absolute', left: 24, top: 75, color: ACCENT, fontSize: 89, fontWeight: 600 }}>[1]</div>
      <svg width={380} height={350} style={{ position: 'absolute', inset: 0 }}><path d="M124 177 C124 250 245 250 245 192" fill="none" stroke={ACCENT} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cited} /></svg>
      <div style={{ position: 'absolute', left: 215, top: 67, transform: `translateY(${(1 - cited) * 10}px)` }}><SourceDocument width={126} active={cited} label="Nguồn" /></div>
      <div style={{ position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontSize: 48, color: cited > 0 ? ACCENT : INK }}>Trích dẫn</div>
    </div>
    <div style={{ position: 'absolute', left: 880, top: 35, width: 380, height: 400, opacity: 0.45 + 0.55 * chosen }}>
      <div style={{ padding: '25px 14px', marginTop: 65 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 35, transform: `translateY(${(1 - chosen) * 28}px)` }}><FaIcon icon="check" size={28} color={ACCENT} /><BrandMention size={36} progress={chosen} /></div>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', opacity: 0.5 }}><span style={{ fontSize: 27 }}>2</span><Line width={230} height={8} /></div>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginTop: 27, opacity: 0.4 }}><span style={{ fontSize: 27 }}>3</span><Line width={190} height={8} /></div>
      </div>
      <div style={{ position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontSize: 48, color: chosen > 0 ? ACCENT : INK }}>Gợi ý</div>
    </div>
  </>;
};
