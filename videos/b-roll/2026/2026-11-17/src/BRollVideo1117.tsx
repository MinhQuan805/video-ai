import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Loop,
  OffthreadVideo,
  Sequence,
  staticFile,
} from 'remotion';
import { BRollCaptions } from './BRollCaptions';
import { StepTitle } from './StepTitle';
import { TechCards } from './TechCards';

// Self-contained localized components (formerly RemotionUI)
import { ClaudeCode } from './components/remotionui/claude-code';
import { FileTreeReveal } from './components/remotionui/file-tree-reveal';
import { TerminalSimulator } from './components/remotionui/terminal-simulator';
import { KanbanMove } from './components/remotionui/kanban-move';
import { NotificationStack } from './components/remotionui/notification-stack';

export const BRollVideo1117: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      {/* ========================================================================= */}
      {/* 1. DYNAMIC B-ROLL SEQUENCE (Health & Working ONLY, Snappy 2-3s Random Cuts)*/}
      {/* ========================================================================= */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        {/* HOOK: 0 -> 142 (Working 1 Desk - Classic Coding Intro) */}
        <Sequence from={0} durationInFrames={142} name="Hook: Working 1 Desk">
          <Loop durationInFrames={300}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        {/* TIP 1: 142 -> 370 (Working 3.2 Office -> Typing 1 Macro Close-up) */}
        <Sequence from={142} durationInFrames={114} name="B-Roll: Working 3.2 Office Desk">
          <Loop durationInFrames={230}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-3-2.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={256} durationInFrames={114} name="B-Roll: Typing 1 Macro Keyboard">
          <Loop durationInFrames={151}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/typing-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        {/* TIP 2: 370 -> 718 (Normal Working 2.1 Thinking -> Working 4.1 Lab -> Working 4.2 Code Screen) */}
        <Sequence from={370} durationInFrames={110} name="B-Roll: Normal Working 2.1 Thinking">
          <Loop durationInFrames={117}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/normal-working-2-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={480} durationInFrames={120} name="B-Roll: Working 4.1 Lab Computer">
          <Loop durationInFrames={159}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-4-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={600} durationInFrames={118} name="B-Roll: Working 4.2 Reading Code">
          <Loop durationInFrames={158}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-4-2.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        {/* TIP 3: 718 -> 1067 (Working 2 Bench -> Working 5.1 Trees -> Chill 1 Bench) */}
        <Sequence from={718} durationInFrames={122} name="B-Roll: Working 2 Park Bench">
          <Loop durationInFrames={165}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-2.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={840} durationInFrames={120} name="B-Roll: Working 5.1 Trees Laptop">
          <Loop durationInFrames={145}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-5-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={960} durationInFrames={107} name="B-Roll: Chill 1 Stone Bench">
          <Loop durationInFrames={128}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/chill-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        {/* TIP 4: 1067 -> 1351 (Working 3.1 Desk Laptop -> Drink 1 Water Break) */}
        <Sequence from={1067} durationInFrames={143} name="B-Roll: Working 3.1 Laptop Desk">
          <Loop durationInFrames={67}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-3-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={1210} durationInFrames={141} name="B-Roll: Drink 1 Water Break">
          <Loop durationInFrames={172}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/drink-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        {/* TIP 5: 1351 -> 1737 (Normal Walking 1 -> Working 5.2 Trees -> Chill 2 Balcony -> Running Sprint) */}
        <Sequence from={1351} durationInFrames={109} name="B-Roll: Normal Walking 1 Hallway">
          <Loop durationInFrames={123}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/normal-walking-1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={1460} durationInFrames={100} name="B-Roll: Working 5.2 Focus Trees">
          <Loop durationInFrames={150}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/working-5-2.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={1560} durationInFrames={90} name="B-Roll: Chill 2 Balcony Horizon">
          <Loop durationInFrames={171}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/chill-2.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>

        <Sequence from={1650} durationInFrames={87} name="B-Roll: Running Sprint Outdoors">
          <Loop durationInFrames={62}>
            <OffthreadVideo
              src={staticFile('videos/b-roll/2026-11-17/running.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Loop>
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 2. STEP INTRO TITLES (Exact Voice Alignment: 1, 2, 3, 4, 5, Sentence Case) */}
      {/* ========================================================================= */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <Sequence from={142} durationInFrames={70} name="Title: Step 1">
          <StepTitle title="Học code cùng AI" durationInFrames={70} />
        </Sequence>
        <Sequence from={370} durationInFrames={70} name="Title: Step 2">
          <StepTitle title="Đọc hiểu source code" durationInFrames={70} />
        </Sequence>
        <Sequence from={718} durationInFrames={75} name="Title: Step 3">
          <StepTitle title="Hạ tầng hệ thống" durationInFrames={75} />
        </Sequence>
        <Sequence from={1067} durationInFrames={70} name="Title: Step 4">
          <StepTitle title="Tự xây dựng dự án" durationInFrames={70} />
        </Sequence>
        <Sequence from={1351} durationInFrames={75} name="Title: Step 5">
          <StepTitle title="Tìm kiếm thực tập" durationInFrames={75} />
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* 3. REMOTIONUI MOTION GRAPHICS (Paced -> Pure B-Roll Follows Each Graphic)  */}
      {/* ========================================================================= */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {/* Tip 1: Claude Code CLI (Appears right after Title 1: 212 -> 302) */}
        <Sequence from={212} durationInFrames={90} name="RemotionUI: Claude Code">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 50% 32%, rgba(0, 0, 0, 0.4), transparent 75%)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '100%', transform: 'translateY(-120px) scale(0.86)', transformOrigin: 'center center', filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.35))' }}>
            <ClaudeCode
              title="Claude Code CLI"
              prompt="code with AI: fast, clean, don't depend"
              theme="light"
              backgroundColor="transparent"
              speed={1.2}
            />
          </div>
        </Sequence>

        {/* Tip 2: File Tree Reveal (Appears right after Title 2: 440 -> 545) */}
        <Sequence from={440} durationInFrames={105} name="RemotionUI: File Tree Reveal">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 50% 32%, rgba(0, 0, 0, 0.4), transparent 75%)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '100%', transform: 'translateY(-120px) scale(0.86)', transformOrigin: 'center center', filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.35))' }}>
            <FileTreeReveal
              title="new-codebase-project"
              nodes={[
                {
                  name: 'src',
                  children: [
                    { name: 'core', children: [{ name: 'runtime.ts' }, { name: 'dispatcher.ts' }] },
                    { name: 'systems', children: [{ name: 'pipeline.ts' }, { name: 'engine.ts' }] },
                  ],
                },
                { name: 'architecture.md' },
                { name: 'package.json' },
              ]}
              selectedPath="src/core/runtime.ts"
              theme="light"
              backgroundColor="transparent"
              accentColor="#2563EB"
              speed={1.2}
            />
          </div>
        </Sequence>

        {/* Tip 3: Terminal Simulator (Appears after Title 3: 793 -> 903) */}
        <Sequence from={793} durationInFrames={110} name="RemotionUI: Terminal Simulator">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 50% 32%, rgba(0, 0, 0, 0.48), transparent 75%)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '100%', transform: 'translateY(-120px) scale(0.86)', transformOrigin: 'center center', filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.35))' }}>
            <TerminalSimulator
              title="terminal — docker & aws infra"
              prompt="~/infra"
              command="docker compose up -d && aws deploy"
              steps={[
                { text: 'Container postgres:16 healthy', tone: 'success', duration: '90ms', work: 0.15 },
                { text: 'Container redis:alpine running', tone: 'success', duration: '55ms', work: 0.15 },
                { text: 'AWS ECS Cluster scaled to 3 instances', tone: 'success', duration: '240ms', work: 0.25 },
              ]}
              summary="Infrastructure healthy · 3 services active"
              theme="light"
              backgroundColor="transparent"
              accentColor="#059669"
              speed={1.2}
            />
          </div>
        </Sequence>

        {/* Tip 3: AWS & Docker White Icon Cards (Decorations popping when spoken: 844 -> 903) */}
        <Sequence from={844} durationInFrames={60} name="TechCards: AWS & Docker">
          <TechCards durationInFrames={60} />
        </Sequence>

        {/* Tip 4: Kanban Move task board (Appears right after Title 4: 1137 -> 1247) */}
        <Sequence from={1137} durationInFrames={110} name="RemotionUI: Kanban Move">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 50% 32%, rgba(0, 0, 0, 0.48), transparent 75%)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '100%', transform: 'translateY(-120px) scale(0.86)', transformOrigin: 'center center', filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.35))' }}>
            <KanbanMove
              columns={['Problem', 'Building', 'Shipped 🚀']}
              cards={[
                {
                  title: 'Bug Tracking',
                  meta: '#101',
                  tag: { label: 'Issue', bg: '#FEE2E2', color: '#DC2626' },
                  column: 0,
                  tint: '#EF4444',
                },
                {
                  title: 'MVP Logic',
                  meta: '#102',
                  tag: { label: 'Design', bg: '#FEF3C7', color: '#D97706' },
                  column: 0,
                  tint: '#F59E0B',
                  moveTo: 1,
                  moveAtSeconds: 0.6,
                },
                {
                  title: 'Auth & DB',
                  meta: '#103',
                  tag: { label: 'Backend', bg: '#DBEAFE', color: '#2563EB' },
                  column: 1,
                  tint: '#3B82F6',
                },
                {
                  title: 'React UI',
                  meta: '#104',
                  tag: { label: 'Frontend', bg: '#EDE9FE', color: '#7C3AED' },
                  column: 1,
                  tint: '#8B5CF6',
                  moveTo: 2,
                  moveAtSeconds: 1.3,
                },
                {
                  title: 'AI Pipeline',
                  meta: 'v1.0',
                  tag: { label: 'Live', bg: '#DCFCE7', color: '#16A34A' },
                  column: 2,
                  tint: '#10B981',
                },
                {
                  title: 'Full App',
                  meta: 'v1.1',
                  tag: { label: 'Done', bg: '#D1FAE5', color: '#059669' },
                  column: 2,
                  tint: '#059669',
                },
              ]}
              theme="light"
              backgroundColor="transparent"
              accentColor="#2563EB"
              speed={1.2}
            />
          </div>
        </Sequence>

        {/* Tip 5: Notification Stack (Dead Center in screen: 1426 -> 1556) */}
        <Sequence from={1426} durationInFrames={130} name="RemotionUI: Notification Stack">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, rgba(0, 0, 0, 0.45), transparent 75%)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '100%', filter: 'drop-shadow(0 20px 45px rgba(0, 0, 0, 0.45))' }}>
            <NotificationStack
              align="center"
              toasts={[
                { title: 'Founder DM', body: 'Hey! Loved your project. Let’s talk internship!', tone: 'success', meta: 'now' },
                { title: 'Hackathon 2026', body: '1st Place Winner · AI Tooling', tone: 'info', meta: '1h ago' },
                { title: 'Internship Offer', body: 'Software Engineer Intern · Accepted', tone: 'success', meta: 'yesterday' },
              ]}
              theme="light"
              accentColor="#4F46E5"
              startAtSeconds={0.2}
              staggerSeconds={0.5}
              lifeSeconds={2.8}
              speed={1.2}
            />
          </div>
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* 3. CLEAN TRIMMED VOICE AUDIO (Dead Air Removed)                           */}
      {/* ========================================================================= */}
      <Audio src={staticFile('videos/b-roll/2026-11-17/user_voice_trimmed.wav')} />

      {/* ========================================================================= */}
      {/* 4. CAPTIONS ANCHORED AT BOTTOM (SAFE AREA)                                */}
      {/* ========================================================================= */}
      <BRollCaptions />
    </AbsoluteFill>
  );
};
