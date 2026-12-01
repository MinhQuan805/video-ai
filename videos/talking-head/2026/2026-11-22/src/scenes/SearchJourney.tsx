import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { SearchReveal } from '@/components/remocn/search-reveal';
import { SimulatedCursor } from '@/components/remocn/simulated-cursor';
import { ACCENT, ease, INK, Line, Symbol } from './common';

export const SearchJourney: React.FC = () => {
  const f = useCurrentFrame();
  const select = 90; // Body 7.40s: "bấm".
  const page = ease(f, select + 1, select + 23, true);
  return <>
    <Sequence width={1280} height={720} trimBefore={18} style={{ top: -190 }} name="remocn SearchReveal">
      <SearchReveal text="Từ khóa" fieldWidth={640} fontSize={54} framesPerCharacter={2} showPanel={false} showGuides={false} backgroundColor="transparent" fieldColor="transparent" color={INK} ringColor={INK} accentColor={ACCENT} speed={1.6} />
    </Sequence>
    <div style={{ position: 'absolute', left: 320, top: 204, width: 640, height: 1.5, background: INK, opacity: ease(f, 0, 12) * 0.5 }} />
    <div style={{ position: 'absolute', left: 130, top: 255, width: 1000, height: 270, opacity: 1 - page, transform: `translateX(${-page * 140}px)` }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, height: 80, opacity: ease(f, 48 + i * 6, 62 + i * 6) * (i === 0 ? 1 : 0.45) }}><Symbol icon="globe" size={38} /><div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}><Line width={730 - i * 105} height={12} opacity={0.9} /><Line width={560 - i * 70} height={7} /></div></div>)}
    </div>
    <div style={{ position: 'absolute', left: 119, top: 248, width: 1030, height: 82, borderLeft: `3px solid ${ACCENT}`, opacity: ease(f, 82, 90) * (1 - page), transformOrigin: 'left', transform: `scaleX(${ease(f, 81, 90)})` }} />
    <Sequence from={select - 24} durationInFrames={53} width={1280} height={560} name="remocn search result click"><SimulatedCursor points={[{ x: 1050, y: 420 }, { x: 670, y: 285, click: true, hold: 28 }]} size={44} color={ACCENT} /></Sequence>
    <div style={{ position: 'absolute', left: 195, top: 250, width: 870, opacity: page, transform: `translateX(${(1 - page) * 100}px)` }}>
      <div style={{ display: 'flex', gap: 30, alignItems: 'center', marginBottom: 28 }}><Symbol icon="file" size={55} color={ACCENT} /><span style={{ fontSize: 54, fontWeight: 600 }}>Câu trả lời</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}><Line width={840} height={10} /><Line width={740} height={10} /><Line width={590} height={10} /></div>
    </div>
  </>;
};
