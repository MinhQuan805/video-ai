import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { BRollCaptions } from './BRollCaptions';
import { StepTitle } from './StepTitle';
import { HookBadge } from './HookBadge';
import { Step1PaperDraft } from './Step1PaperDraft';
import { Step2ScanAndReconstruct } from './Step2ScanAndReconstruct';
import { Step3AiCards } from './Step3AiCards';
import { Step4KanbanCard } from './Step4KanbanCard';
import { Step5GrowthGraphCard } from './Step5GrowthGraphCard';

// Self-contained localized components (formerly RemotionUI)
import { ClaudeCode } from './components/remotionui/claude-code';
import { NotificationStack } from './components/remotionui/notification-stack';

const { fontFamily: montserratFont } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

/**
 * SeamlessBrollClip: Direct native OffthreadVideo playback.
 * Eliminates frame stutter by avoiding Loop resets and subpixel continuous scaling transforms.
 */
const SeamlessBrollClip: React.FC<{ src: string }> = ({ src }) => {
  return (
    <OffthreadVideo
      src={src}
      muted
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );
};

export const BRollVideo1119: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden', fontFamily: montserratFont }}>
      <style>{`
        * {
          font-family: ${montserratFont}, sans-serif !important;
        }
        /* Clean non-bold Apple typography for motion graphics */
        .motion-graphic-layer * {
          font-weight: 500 !important;
        }
      `}</style>
      {/* ========================================================================= */}
      {/* 1. DYNAMIC B-ROLL SEQUENCE (Multi-source Working B-Roll, Hard Cuts, No Gaps) */}
      {/* ========================================================================= */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        {/* HOOK: 0 -> 127 (Drink 1 - Starting desk / calm start) */}
        <Sequence from={0} durationInFrames={127} name="B-Roll: Drink 1 Desk Start">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/drink-1.mp4')} />
        </Sequence>

        {/* STEP 1: 127 -> 334 (Daydreaming Work -> Working 3.2 Office) */}
        <Sequence from={127} durationInFrames={105} name="B-Roll: Daydreaming Work">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/daydreaming-work.mp4')} />
        </Sequence>

        <Sequence from={232} durationInFrames={102} name="B-Roll: Working 3.2 Office Desk">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-3-2.mp4')} />
        </Sequence>

        {/* STEP 2: 334 -> 580 (Normal Working 2.2 -> Working 2 Park Bench) */}
        <Sequence from={334} durationInFrames={110} name="B-Roll: Normal Working 2.2 Screen">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/normal-working-2-2.mp4')} />
        </Sequence>

        <Sequence from={444} durationInFrames={136} name="B-Roll: Working 2 Outdoor Laptop">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-2.mp4')} />
        </Sequence>

        {/* STEP 3: 580 -> 779 (Typing 1 Close-up -> Working 5.2 Trees) */}
        <Sequence from={580} durationInFrames={110} name="B-Roll: Typing 1 Macro Keyboard">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/typing-1.mp4')} />
        </Sequence>

        <Sequence from={690} durationInFrames={89} name="B-Roll: Working 5.2 Focus Trees">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-5-2.mp4')} />
        </Sequence>

        {/* STEP 4: 779 -> 1014 (Working 5.1 Trees -> Working 1 Coding Lab) */}
        <Sequence from={779} durationInFrames={118} name="B-Roll: Working 5.1 Trees Laptop">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-5-1.mp4')} />
        </Sequence>

        <Sequence from={897} durationInFrames={117} name="B-Roll: Working 1 Coding Lab">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-1.mp4')} />
        </Sequence>

        {/* STEP 5: 1014 -> 1225 (Working 4.2 Review Code -> Working 4.1 Screen) */}
        <Sequence from={1014} durationInFrames={105} name="B-Roll: Working 4.2 Review Code">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-4-2.mp4')} />
        </Sequence>

        <Sequence from={1119} durationInFrames={106} name="B-Roll: Working 4.1 Lab Screen">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/working-4-1.mp4')} />
        </Sequence>

        {/* OUTRO: 1225 -> 1451 (Chill 2 Balcony -> Drink 2 Complete) */}
        <Sequence from={1225} durationInFrames={110} name="B-Roll: Chill 2 Balcony Horizon">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/chill-2.mp4')} />
        </Sequence>

        <Sequence from={1335} durationInFrames={116} name="B-Roll: Drink 2 Relax Break">
          <SeamlessBrollClip src={staticFile('videos/b-roll/2026-11-19/drink-2.mp4')} />
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* 2. STEP INTRO TITLES (White Text, 3-Layer Drop Shadow, Top Margin >= 320)  */}
      {/* ========================================================================= */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {/* Hook Badge */}
        <Sequence from={15} durationInFrames={105} name="Title: Hook Badge">
          <HookBadge durationInFrames={105} />
        </Sequence>

        {/* Step 1 Title */}
        <Sequence from={127} durationInFrames={68} name="Title: Step 1">
          <StepTitle title="1. Chọn vấn đề đủ nhỏ" durationInFrames={68} />
        </Sequence>

        {/* Step 2 Title */}
        <Sequence from={334} durationInFrames={71} name="Title: Step 2">
          <StepTitle title="2. Tham khảo sản phẩm có sẵn" durationInFrames={71} />
        </Sequence>

        {/* Step 3 Title (Lifted slightly to give breathing room for center AI Cards) */}
        <Sequence from={580} durationInFrames={70} name="Title: Step 3">
          <StepTitle title="3. Nhập yêu cầu cho AI" durationInFrames={70} top={240} />
        </Sequence>

        {/* Step 4 Title */}
        <Sequence from={779} durationInFrames={71} name="Title: Step 4">
          <StepTitle title="4. Dùng thử và sửa từng lỗi" durationInFrames={71} />
        </Sequence>

        {/* Step 5 Title */}
        <Sequence from={1014} durationInFrames={71} name="Title: Step 5">
          <StepTitle title="5. Nâng cấp mỗi lần một tính năng" durationInFrames={71} />
        </Sequence>

        {/* Outro Title */}
        <Sequence from={1225} durationInFrames={90} name="Title: Outro">
          <StepTitle title="Lưu lại video để bắt đầu!" durationInFrames={90} />
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* 3. APPLE-GRADE MINIMAL MOTION GRAPHICS (RemotionUI + Approved Steps 2 & 5) */}
      {/* ========================================================================= */}
      <AbsoluteFill className="motion-graphic-layer" style={{ pointerEvents: 'none' }}>
        {/* Step 1: Tactile Paper Drafting with Animated Pencil (200 -> 288, holds 1s after lines finish) */}
        <Sequence from={200} durationInFrames={88} name="Step 1: Paper Drafting">
          <Step1PaperDraft durationInFrames={88} />
        </Sequence>

        {/* Step 2: Scan Notion & Reconstruct Minimal App Interface (400 -> 535, holds 1.2s after cards pop) */}
        <Sequence from={400} durationInFrames={135} name="Step 2: Notion Scan & Wireframe App">
          <Step2ScanAndReconstruct durationInFrames={135} />
        </Sequence>

        {/* Step 3A: Codex & Claude Code Big Center Cards (580 -> 650, holds 1s then hands off to prompt) */}
        <Sequence from={580} durationInFrames={70} name="Step 3: Codex & Claude Code Cards">
          <Step3AiCards durationInFrames={70} />
        </Sequence>

        {/* Step 3B: RemotionUI ClaudeCode Terminal (650 -> 750, types prompt then holds ~1.5s) */}
        <Sequence from={650} durationInFrames={100} name="RemotionUI: ClaudeCode AI Prompt">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: 'translateY(-340px) scale(0.78)',
              transformOrigin: 'center 42%',
              filter: 'drop-shadow(0 24px 50px rgba(0, 0, 0, 0.35))',
            }}
          >
            <ClaudeCode
              title="AI Generator"
              userName="Dev"
              model="Claude 3.7"
              cwd="~/my-app"
              prompt="Tạo app ghi chú đơn giản"
              theme="light"
              backgroundColor="transparent"
              accentColor="#D97706"
              speed={1.4}
            />
          </div>
        </Sequence>

        {/* Step 4: Apple Kanban Board (855 -> 940, holds 1.2s after card lands in Done) */}
        <Sequence from={855} durationInFrames={85} name="Step 4: Kanban Board">
          <Step4KanbanCard durationInFrames={85} />
        </Sequence>

        {/* Step 5: Growth Graph (1085 -> 1175, holds 1.2s after graph peaks) */}
        <Sequence from={1085} durationInFrames={90} name="Step 5: Growth Graph">
          <Step5GrowthGraphCard durationInFrames={90} />
        </Sequence>

        {/* Outro: RemotionUI NotificationStack (Lifted into Open Sky) (1320 -> 1445) */}
        <Sequence from={1320} durationInFrames={125} name="RemotionUI: NotificationStack Outro">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: 'translateY(-340px) scale(0.88)',
              transformOrigin: 'center 42%',
              filter: 'drop-shadow(0 24px 50px rgba(0, 0, 0, 0.40))',
            }}
          >
            <NotificationStack
              align="center"
              toasts={[
                {
                  title: 'Bắt đầu ngay',
                  body: 'Chọn 1 việc nhỏ',
                  tone: 'success',
                  meta: 'hôm nay',
                },
                {
                  title: 'Lưu video',
                  body: '5 Bước làm app',
                  tone: 'info',
                  meta: 'nhắc nhở',
                },
              ]}
              theme="light"
              accentColor="#0071E3"
              startAtSeconds={0.2}
              staggerSeconds={0.6}
              lifeSeconds={3.5}
              speed={1.3}
            />
          </div>
        </Sequence>
      </AbsoluteFill>

      {/* ========================================================================= */}
      {/* 4. CLEAN TRIMMED VOICE AUDIO (Dead Air Removed)                           */}
      {/* ========================================================================= */}
      <Audio src={staticFile('videos/b-roll/2026-11-19/user_voice_trimmed.wav')} />

      {/* ========================================================================= */}
      {/* 5. INSTANT-SNAP CAPTIONS ANCHORED AT BOTTOM (SAFE AREA >= 480px)          */}
      {/* ========================================================================= */}
      <BRollCaptions />
    </AbsoluteFill>
  );
};
