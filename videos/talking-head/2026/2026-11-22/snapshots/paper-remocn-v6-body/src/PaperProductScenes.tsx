import React from 'react';
import { Freeze, interpolate, useCurrentFrame } from 'remotion';
import { ChatGpt } from '../remocn-products/chat-gpt';
import { AiAnswerSources } from '../remocn-products/ai-answer-sources';
import { ACCENT, ease, INK } from './common';
import { PaperSeoHook } from './PaperSeoHook';
import { PaperSearchRank, PaperSearchRead, PaperBehaviorShift, PaperBrandCitation, PaperVisibilityMeasure, PaperAnswerAudit, PaperConnectedGoals } from './CustomPaperBody';

const BRAND = { theme: 'light' as const, accent: ACCENT, ink: INK, background: 'transparent', fontFamily: 'VideoInter' };
const SOURCES = [
  { site: 'Website', title: 'Thương hiệu', snippet: 'Nội dung', color: ACCENT },
  { site: 'Tài liệu', title: 'Nguồn tham khảo', snippet: 'Trích dẫn', color: INK },
  { site: 'Nội dung', title: 'Thông tin', color: ACCENT },
];

/** Retimes a complete prebuilt scene through explicit semantic poses.
 * All source layout, cursor interaction and object motion remain from remocn. */
const ProductClock: React.FC<{ input: number[]; output: number[]; children: React.ReactNode }> = ({ input, output, children }) => {
  const f = useCurrentFrame();
  const frame = interpolate(f, input, output, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <Freeze frame={Math.max(0, Math.round(frame))}>{children}</Freeze>;
};

const SourcesProduct: React.FC<{ mode?: 'synthesis' | 'brand' }> = ({ mode = 'brand' }) =>
  <AiAnswerSources {...BRAND} query="Lĩnh vực" brand="AI" placeholder="Hỏi AI" followUpPlaceholder="Hỏi tiếp" searchLabel="Tìm nguồn" sources={SOURCES} answer={mode === 'brand' ? [{ type: 'p', text: '**Thương hiệu**[0]' }, { type: 'ul', items: ['Gợi ý[0,1]'] }] : [{ type: 'p', text: '**Tổng hợp**[0,1]' }]} related={[]} />;

export const PaperComparisonHook = PaperSeoHook;

export const PaperQuestionHook: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <ChatGpt greeting="ChatGPT" placeholder="Lĩnh vực" prompt="Lĩnh vực" accentColor={ACCENT} speed={1.2} />
    <div style={{ position: 'absolute', left: 430, top: 510, width: 420, fontFamily: 'VideoPaperSerif', fontStyle: 'italic', fontSize: 55, textAlign: 'center', color: ACCENT, opacity: ease(f, 80, 95), transform: `translateY(${(1 - ease(f, 80, 95)) * 12}px)` }}>Thương hiệu?</div>
  </>;
};

export const PaperSynthesis: React.FC = () => <ProductClock input={[0, 30, 80, 120, 160, 181]} output={[0, 54, 97, 130, 180, 228]}><SourcesProduct mode="synthesis" /></ProductClock>;

export const PaperGraphic: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'compare': return <PaperComparisonHook />;
    case 'question': return <PaperQuestionHook />;
    case 'ranking': return <PaperSearchRank />;
    case 'search': return <PaperSearchRead />;
    case 'shift': return <PaperBehaviorShift />;
    case 'synthesis': return <PaperSynthesis />;
    case 'mentions': return <PaperBrandCitation />;
    case 'measurement': return <PaperVisibilityMeasure />;
    case 'audit': return <PaperAnswerAudit />;
    case 'outro': return <PaperConnectedGoals />;
    default: return null;
  }
};
