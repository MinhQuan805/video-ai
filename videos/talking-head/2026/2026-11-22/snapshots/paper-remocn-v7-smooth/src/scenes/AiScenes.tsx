import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Input } from '@/components/remocn/input';
import { useInputTransition } from '@/components/remocn/use-input-transition';
import { Progress } from '@/components/remocn/progress';
import { useProgressTransition } from '@/components/remocn/use-progress-transition';
import { ScanReveal } from '../remocn/scan-reveal';
import { AiResponse, MentionEvidence, SourceDocument } from './SeoObjects';
import { ACCENT, ease, FlowPath, INK, Label, Line, RankRows, Symbol } from './common';

export const BehaviorShift: React.FC = () => {
  const f = useCurrentFrame();
  const flow = ease(f, 8, 43, true);
  return <>
    <div style={{ position: 'absolute', left: 120, top: 115, width: 260, opacity: 1 - 0.6 * flow }}><Symbol icon="search" size={100} /><Label y={158} size={55}>Tìm kiếm</Label></div>
    <FlowPath d="M410 168 C560 168 660 168 820 168" progress={flow} color={ACCENT} />
    <div style={{ position: 'absolute', left: 410 + flow * 410, top: 161, width: 14, height: 14, borderRadius: '50%', background: ACCENT, opacity: Math.sin(Math.PI * flow) }} />
    <div style={{ position: 'absolute', left: 870, top: 115, width: 260, opacity: ease(f, 20, 40) }}><Symbol icon="comment" size={100} color={ACCENT} /><Label y={158} size={55}>Hỏi AI</Label></div>
  </>;
};

const tools = [{ title: 'ChatGPT', icon: 'comment', x: 190, at: 27 }, { title: 'Gemini', icon: 'asterisk', x: 640, at: 59 }, { title: 'Google AI', icon: 'google', x: 1090, at: 81 }];
export const AnswerSynthesis: React.FC = () => {
  const f = useCurrentFrame();
  const connect = ease(f, 113, 143, true);
  return <>
    {tools.map((tool) => <div key={tool.title} style={{ position: 'absolute', left: tool.x - 175, top: 15, width: 350, opacity: ease(f, tool.at, tool.at + 12), transform: `translateY(${(1 - ease(f, tool.at, tool.at + 14)) * 14}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}><Symbol icon={tool.icon} size={40} /><span style={{ fontSize: 45, fontWeight: 550 }}>{tool.title}</span></div>)}
    <div style={{ position: 'absolute', left: 30, right: 30, top: 101, height: 1, background: INK, opacity: 0.2 * ease(f, 85, 95) }} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 45 + i * 78, top: 205 + i * 34, opacity: ease(f, 96 + i * 4, 112 + i * 4), transform: `rotate(${-10 + i * 8}deg) translateY(${(1 - ease(f, 96 + i * 4, 112 + i * 4)) * 20}px)` }}><SourceDocument width={154} active={connect} /></div>)}
    <FlowPath d="M365 340 C410 340 425 340 470 340" progress={connect} color={ACCENT} />
    <div style={{ position: 'absolute', left: 490, top: 285, width: 115, height: 115, border: `2px solid ${ACCENT}`, borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 57, fontWeight: 650, color: ACCENT, opacity: ease(f, 109, 121) }}>AI</div>
    <FlowPath d="M622 340 C656 340 670 340 704 340" progress={ease(f, 133, 148, true)} color={ACCENT} />
    <div style={{ position: 'absolute', left: 724, top: 158 }}><AiResponse width={520} at={139} highlightAt={155} source={false} /></div>
  </>;
};

export const MentionSteps: React.FC = () => <MentionEvidence />;

export const RankingMeasurement: React.FC = () => {
  const f = useCurrentFrame();
  const progress = useProgressTransition([{ at: 0, value: 0 }, { at: 78, value: 100, duration: 28 }]);
  return <>
    <div style={{ position: 'absolute', left: 160, top: 20, width: 940, opacity: ease(f, 0, 12) }}><Label size={57}>Thứ hạng</Label></div>
    <div style={{ position: 'absolute', left: 160, top: 132, width: 940 }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ height: 86, display: 'flex', alignItems: 'center', gap: 28, opacity: ease(f, i * 4, i * 4 + 14) * (i === 0 ? 1 : 0.35), borderBottom: '1px solid rgba(255,255,255,0.28)' }}>
        <Symbol icon="search" size={35} />{i === 0 ? <span style={{ fontSize: 51, fontWeight: 550 }}>Từ khóa</span> : <Line width={430 - i * 60} height={8} opacity={0.7} />}
        <span style={{ marginLeft: 'auto', fontSize: i === 0 ? 67 : 40, fontWeight: 600, color: i === 0 ? ACCENT : INK }}>{i === 0 ? '#1' : '—'}</span>
      </div>)}
    </div>
    <div style={{ position: 'absolute', left: 160, top: 440, width: 940, opacity: ease(f, 38, 52) }}>
      <Progress width={940} style={progress} theme={{ primary: ACCENT, muted: 'rgba(255,255,255,0.14)' }} />
    </div>
  </>;
};

const FIELD_THEME = { background: 'rgba(0,0,0,0)', foreground: INK, input: '#ffffff66', ring: ACCENT, muted: '#ffffff22', mutedForeground: '#ffffff88', radius: 12 };
export const PresenceAudit: React.FC = () => {
  const f = useCurrentFrame();
  const input = useInputTransition([{ at: 0, state: 'active', duration: 1 }, { at: 3, state: 'typing', duration: 30 }, { at: 50, state: 'blur', duration: 10 }], { theme: FIELD_THEME });
  const shrink = ease(f, 58, 78, true);
  return <>
    <div style={{ position: 'absolute', left: 160, top: 20, width: 320, height: 48, transform: `scale(${3 - shrink * 0.7})`, transformOrigin: 'top left', opacity: 1 - shrink * 0.35 }}><Input value="Lĩnh vực" placeholder="" size="lg" fullWidth theme={FIELD_THEME} style={{ ...input, background: 'transparent', ringWidth: 0 }} /></div>
    <div style={{ position: 'absolute', left: 1040, top: 25, opacity: ease(f, 42, 55) }}><Symbol icon="comment" size={86} color={ACCENT} /></div>
    <FlowPath d="M1005 83 C1130 83 1145 110 1145 165" progress={ease(f, 52, 72, true)} color={ACCENT} />
    <div style={{ position: 'absolute', left: 180, top: 177 }}><AiResponse width={920} at={70} highlightAt={91} /></div>
  </>;
};

export const FinalPayoff: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = ease(f, 74, 90);
  return <>
    <div style={{ position: 'absolute', left: 45, top: 30, width: 500, height: 510 }}><Symbol icon="google" size={61} /><div style={{ position: 'absolute', left: 0, top: 118 }}><RankRows width={500} compact frame={f + 85} /></div><Label y={440} size={55}>Lên top</Label></div>
    <div style={{ position: 'absolute', left: 603, top: 222, opacity: reveal, fontSize: 76, fontWeight: 350 }}>+</div>
    <div style={{ position: 'absolute', left: 698, top: 27, width: 540, height: 510, opacity: reveal }}>
      <AiResponse width={540} at={74} highlightAt={88} mode="recommend" source={false} />
      <Sequence from={74} width={540} height={360} style={{ top: 320 }} name="remocn recommendation scan"><ScanReveal title="Đề xuất" subtitle="" scan={22} guides={false} accent={ACCENT} ink={INK} background="transparent" fontFamily="VideoInter" grain={false} speed={1.4} theme="dark" /></Sequence>
    </div>
  </>;
};
