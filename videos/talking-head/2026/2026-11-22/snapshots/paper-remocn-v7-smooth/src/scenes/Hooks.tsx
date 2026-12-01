import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Typewriter } from '../remocn/typewriter';
import { AiResponse } from './SeoObjects';
import { ACCENT, ease, FlowPath, INK, Label, RankRows, Symbol } from './common';

export const ComparisonHook: React.FC = () => {
  const f = useCurrentFrame();
  const right = ease(f, 84, 98);
  return <>
    <div style={{ position: 'absolute', left: 45, top: 38, width: 535, height: 480 }}>
      <div style={{ opacity: ease(f, 0, 14) }}><Symbol icon="google" size={62} /></div>
      <div style={{ position: 'absolute', left: 0, top: 100 }}><RankRows width={535} compact climbAt={27} /></div>
      <Label y={425} size={56}>Lên top</Label>
    </div>
    <div style={{ position: 'absolute', left: 704, top: 38, width: 535, height: 480, opacity: right, transform: `translateY(${(1 - right) * 20}px)` }}>
      <div style={{ position: 'absolute', top: 0, left: -5 }}><AiResponse width={535} at={84} highlightAt={114} mode="recommend" source={false} /></div>
      <Label y={425} size={56} color={ACCENT}>AI đề xuất</Label>
    </div>
    <div style={{ position: 'absolute', left: 637, top: 80, height: 302, width: 1.5, background: INK, opacity: right * 0.25 }} />
  </>;
};

export const QuestionHook: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <div style={{ position: 'absolute', left: 30, top: 100, width: 420, height: 330, opacity: ease(f, 0, 10) }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', justifyContent: 'center' }}><Symbol icon="comment" size={58} /><span style={{ fontSize: 52, fontWeight: 600 }}>ChatGPT</span></div>
      <div style={{ position: 'absolute', left: 0, top: 130, width: 420, height: 110, borderBottom: `2px solid ${ACCENT}` }}><Sequence from={8} width={420} height={110}><Typewriter text="Lĩnh vực" cursor color={INK} cursorColor={ACCENT} fontSize={54} charsPerSecond={13} /></Sequence></div>
    </div>
    <FlowPath d="M490 270 C570 270 585 270 660 270" progress={ease(f, 34, 60, true)} color={ACCENT} />
    <div style={{ position: 'absolute', left: 680, top: 92, width: 570, height: 430 }}>
      <AiResponse width={570} at={47} highlightAt={80} mode="question" source={false} />
    </div>
  </>;
};
