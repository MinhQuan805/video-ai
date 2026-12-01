import React from 'react';
import { Stage } from './Stage';
import { Props, Track } from './lib/core';
import trackData from './sample-5s-track.json';

const SAMPLE_TRACK = trackData as unknown as Track;
const BASE_DIR = 'talking-head/sample-5s';
const CARDS = Array.from({ length: 10 }, (_, i) => `talking-head/sample-5s/thumbs/${String(i).padStart(2, '0')}.jpg`);

export interface EffectDemoProps {
  fx: string;
  options?: Record<string, unknown>;
  start?: number;
  end?: number;
}

export const SampleEffectStage: React.FC<EffectDemoProps> = ({
  fx,
  options = {},
  start = 0.3,
  end = 4.7,
}) => {
  const props: Props = {
    track: SAMPLE_TRACK,
    hasRoom: true,
    baseDir: BASE_DIR,
    cards: CARDS,
    effects: [
      {
        fx,
        start,
        end,
        ...options,
      },
    ],
  };

  return <Stage {...props} />;
};

// -------------------------------------------------------------
// 51 Visual Effects Showcase (Sample 5s Video)
// -------------------------------------------------------------

// 01. The Noise (Reels pile up behind your head)
export const Fx01NoiseShowcase: React.FC = () => (
  <SampleEffectStage fx="noise" />
);

// 02. The Lineup (Numbered tiles fan out in an arc above head)
export const Fx02LineupShowcase: React.FC = () => (
  <SampleEffectStage fx="lineup" options={{ count: 5 }} />
);

// 03. Locked On (Face tracking corner brackets snap on)
export const Fx03LockedOnShowcase: React.FC = () => (
  <SampleEffectStage fx="locked-on" options={{ text: 'LOCKED ON', zoom: 1.25 }} />
);

// 04. Orbit (Reels circle head in 3D orbit)
export const Fx04OrbitShowcase: React.FC = () => (
  <SampleEffectStage fx="orbit" options={{ count: 6 }} />
);

// 05. Lean-In (Hard punch-in on one word with motion blur)
export const Fx05LeanInShowcase: React.FC = () => (
  <SampleEffectStage fx="lean-in" options={{ zoom: 1.35, dof: 8 }} />
);

// 06. Backdrop Word (Giant typography drops in behind head)
export const Fx06BackdropWordShowcase: React.FC = () => (
  <SampleEffectStage fx="backdrop-word" options={{ text: 'CREATOR', color: '#f4e9d8' }} />
);

// 07. Spotlight (Darkens room, warm rim light, glowing word)
export const Fx07SpotlightShowcase: React.FC = () => (
  <SampleEffectStage fx="spotlight" options={{ text: 'SPOTLIGHT', color: '#ffaa44' }} />
);

// 08. The Bill (Receipt prints out instructions from ceiling slot)
export const Fx08TheBillShowcase: React.FC = () => (
  <SampleEffectStage
    fx="the-bill"
    options={{ text: 'ORDER #1024|1x locked-on|1x spotlight|1x lean-in|TOTAL: 1 PROMPT' }}
  />
);

// 09. Moody (Cinematic dark teal shadow color grading)
export const Fx09MoodyShowcase: React.FC = () => (
  <SampleEffectStage fx="grade" options={{ grade: 'moody' }} />
);

// 10. Swipe (Before/After LOG to Rec709 light beam wipe)
export const Fx10SwipeShowcase: React.FC = () => (
  <SampleEffectStage fx="color-grade" />
);

// 11. The To-Do (Checklist card beside head ticking off)
export const Fx11TodoShowcase: React.FC = () => (
  <SampleEffectStage
    fx="todo"
    options={{ text: 'Auto Script|Motion Graphics|Final 4K Render' }}
  />
);

// 12. The Tap (Follow button pops up and flips to Following)
export const Fx12TapShowcase: React.FC = () => (
  <SampleEffectStage fx="tap" options={{ name: 'Minh Quân', handle: '@minhquan' }} />
);

// 13. Pause & Point (Frame freezes, B&W tint, hand-drawn arrow)
export const Fx13PausePointShowcase: React.FC = () => (
  <SampleEffectStage fx="pause-point" options={{ text: 'Quan sát chi tiết này' }} />
);

// 14. Uninstall (Glitchy uninstall progress bar breaks frame)
export const Fx14UninstallShowcase: React.FC = () => (
  <SampleEffectStage fx="uninstall" options={{ text: 'Gỡ cài đặt quy trình cũ...' }} />
);

// 15. Reel Frame (Video shrinks into sleek Instagram reel card)
export const Fx15ReelFrameShowcase: React.FC = () => (
  <SampleEffectStage fx="reel-frame" options={{ title: 'AI Motion Studio' }} />
);

// 16. Shortcut Rain (Realistic 3D keycaps raining down behind head)
export const Fx16ShortcutRainShowcase: React.FC = () => (
  <SampleEffectStage fx="shortcut-rain" />
);

// 17. Reject Stamp (Grunge red stamp slams down with camera impact)
export const Fx17RejectStampShowcase: React.FC = () => (
  <SampleEffectStage fx="reject-stamp" options={{ text: 'REJECTED' }} />
);

// 18. Countdown Flip (Retro 3-2-1 flip clock folding in 3D)
export const Fx18CountdownFlipShowcase: React.FC = () => (
  <SampleEffectStage fx="countdown-flip" />
);

// 19. Rabbit Hole (Infinite recursive rotating video tunnel)
export const Fx19RabbitHoleShowcase: React.FC = () => (
  <SampleEffectStage fx="rabbit-hole" />
);

// 20. Cover Star (Magazine cover layout with title behind head)
export const Fx20CoverStarShowcase: React.FC = () => (
  <SampleEffectStage fx="cover-star" options={{ title: 'CREATOR', issue: 'ISSUE NO. 01' }} />
);

// 21. Scribble (Hand-drawn marker doodles and circle around face)
export const Fx21ScribbleShowcase: React.FC = () => (
  <SampleEffectStage fx="scribble" />
);

// 22. Red Collage (B&W person, giant red poster word behind, kinetic quote)
export const Fx22RedCollageShowcase: React.FC = () => (
  <SampleEffectStage fx="red-collage" options={{ word: 'IMPACT', quote: 'Làm chủ Motion AI' }} />
);

// 23. Split Headline (Clean headline card slides down, pushes subject down)
export const Fx23SplitHeadlineShowcase: React.FC = () => (
  <SampleEffectStage fx="split-headline" options={{ line1: 'CÔNG THỨC MỚI', line2: 'TỐI ƯU HIỆU SUẤT' }} />
);

// 24. Pastel Word (Soft lavender gradient, giant word behind, profile card)
export const Fx24PastelWordShowcase: React.FC = () => (
  <SampleEffectStage fx="pastel-word" options={{ text: 'MINIMAL', name: 'Minh Quân', handle: '@minhquan' }} />
);

// 25. Check Pills (Grid-paper room, pinned reels, clickable blue pills)
export const Fx25CheckPillsShowcase: React.FC = () => (
  <SampleEffectStage fx="check-pills" />
);

// 26. Headline Box (Punch-in with clean two-line headline, boxed line)
export const Fx26HeadlineBoxShowcase: React.FC = () => (
  <SampleEffectStage fx="headline-box" options={{ line1: 'QUY TRÌNH MỚI', line2: 'ĐỘT PHÁ 2026' }} />
);

// 27. Profile Wall (Profile grid fills wall behind, follower stat counts)
export const Fx27ProfileWallShowcase: React.FC = () => (
  <SampleEffectStage fx="profile-wall" options={{ name: 'Minh Quân', count: '100K' }} />
);

// 28. Tier List (Interactive S-D tier board drops in, item ranks to S)
export const Fx28TierListShowcase: React.FC = () => (
  <SampleEffectStage
    fx="tier-list"
    options={{
      text: 'Top AI Tools',
      S: 'Remotion|React',
      A: 'Whisper|FFmpeg',
      B: 'MediaPipe',
    }}
  />
);

// 29. B-Roll Split (50/50 horizontal split: B-roll on top, speaker below)
export const Fx29BrollSplitShowcase: React.FC = () => (
  <SampleEffectStage fx="broll-split" options={{ label: 'B-ROLL ARCHIVE' }} />
);

// 30. Phone Fan (Reels fan out like a hand of smartphones in front)
export const Fx30PhoneFanShowcase: React.FC = () => (
  <SampleEffectStage fx="phone-fan" options={{ line1: 'HỆ THỐNG', line2: 'ĐA NỀN TẢNG' }} />
);

// 31. Dot Reveal (Shot builds out of glowing dots, then snaps into view)
export const Fx31DotRevealShowcase: React.FC = () => (
  <SampleEffectStage fx="dot-reveal" />
);

// 32. Headline Wall (Wall of reel headlines piles up, total views pops)
export const Fx32HeadlineWallShowcase: React.FC = () => (
  <SampleEffectStage fx="headline-wall" options={{ views: '2.5M VIEWS' }} />
);

// 33. Checklist (Task list builds under chin, items spin & check green)
export const Fx33ChecklistShowcase: React.FC = () => (
  <SampleEffectStage
    fx="checklist"
    options={{ text: 'Tạo kịch bản|Ghép Timeline|Xuất bản Video' }}
  />
);

// 34. Glass Widgets (Apple frosted glass widgets, metric, graph, follow card)
export const Fx34GlassWidgetsShowcase: React.FC = () => (
  <SampleEffectStage
    fx="glass-widgets"
    options={{ text: '197K', name: 'Minh Quân', handle: '@minhquan' }}
  />
);

// 35. Timeline (NLE video editing timeline, REC dot, timecode & playhead)
export const Fx35TimelineShowcase: React.FC = () => (
  <SampleEffectStage fx="timeline" options={{ timecode: '00:01:24:12' }} />
);

// 36. Comment Box (Social comments card typing keyword, heart & reply)
export const Fx36CommentBoxShowcase: React.FC = () => (
  <SampleEffectStage
    fx="comment-box"
    options={{ text: 'Video này đỉnh quá!|Cảm ơn bạn nhiều ❤️' }}
  />
);

// 37. Liquid Glass Graph (Frosted glass card with climbing graph & count)
export const Fx37LiquidGlassGraphShowcase: React.FC = () => (
  <SampleEffectStage
    fx="glass-graph"
    options={{ from: '1,200', to: '450K', text: 'TĂNG TRƯỞNG' }}
  />
);

// 38. Carousel Spin (3D reel ring carousel spins around subject)
export const Fx38CarouselSpinShowcase: React.FC = () => (
  <SampleEffectStage fx="carousel-spin" options={{ count: 8 }} />
);

// 39. Match Cut (News articles flashing on key words behind head)
export const Fx39MatchCutShowcase: React.FC = () => (
  <SampleEffectStage
    fx="match-cut"
    options={{ text: 'BÙNG NỔ NỘI DUNG|CHIẾN LƯỢC VIDEO|XU HƯỚNG 2026' }}
  />
);

// 40. Apple Toggles (iOS Settings card under chin with animated switches)
export const Fx40AppleTogglesShowcase: React.FC = () => (
  <SampleEffectStage
    fx="apple-toggles"
    options={{ text: 'Tự động cắt ghép|Đồng bộ âm thanh|Tối ưu độ trễ' }}
  />
);

// 41. LED Sign (Lights drop, glowing neon LED matrix sign types out)
export const Fx41LedSignShowcase: React.FC = () => (
  <SampleEffectStage fx="led-sign" options={{ text: 'AI MOTION STUDIO' }} />
);

// 42. Slow Push (Slow cinematic camera push-in, room melts out of focus)
export const Fx42SlowPushShowcase: React.FC = () => (
  <SampleEffectStage fx="slow-push" options={{ zoom: 1.4, blur: 8 }} />
);

// 43. Over The Shoulder (Dual proof cards push into camera corners)
export const Fx43OverTheShoulderShowcase: React.FC = () => (
  <SampleEffectStage
    fx="over-the-shoulder"
    options={{ before: '1,200', after: '412K' }}
  />
);

// 44. Messages (iMessage frosted bubbles stacking upwards above chin)
export const Fx44MessagesShowcase: React.FC = () => (
  <SampleEffectStage
    fx="messages"
    options={{ text: 'Video đã hoàn tất!|Xem bản dựng mới nhất|Sẵn sàng đăng tải 🚀' }}
  />
);

// 45. Place In Grid (Subject shrinks into 3x3 profile grid, 8 reels pop in)
export const Fx45PlaceInGridShowcase: React.FC = () => (
  <SampleEffectStage fx="place-in-grid" />
);

// 46. Tape Label (Yellow textured caution tape with bold text on chest)
export const Fx46TapeLabelShowcase: React.FC = () => (
  <SampleEffectStage fx="tape-label" options={{ text: 'BÍ QUYẾT TĂNG TỐC' }} />
);

// 47. Select Resize (Blue bounding box with handles and cursor dragging bigger)
export const Fx47SelectResizeShowcase: React.FC = () => (
  <SampleEffectStage fx="select-resize" options={{ metric: '10x' }} />
);

// 48. Wave Trim (Audio waveform visualizer with dead air trimmed away)
export const Fx48WaveTrimShowcase: React.FC = () => (
  <SampleEffectStage fx="wave-trim" />
);

// 49. Huge Strike (Giant Didone serif word with animated red strikethrough)
export const Fx49HugeStrikeShowcase: React.FC = () => (
  <SampleEffectStage fx="huge-strike" options={{ word: 'TRUYỀN THỐNG' }} />
);

// 50. Crayon Write (Hand-drawn red crayon typography with underline)
export const Fx50CrayonWriteShowcase: React.FC = () => (
  <SampleEffectStage fx="crayon-write" options={{ text: 'SÁNG TẠO' }} />
);

// 51. Fan Build (Reel covers deal into a fan behind head like cards)
export const Fx51FanBuildShowcase: React.FC = () => (
  <SampleEffectStage fx="fan-build" />
);

// -------------------------------------------------------------
// Backward compatibility aliases
// -------------------------------------------------------------
export const FxLockedOnShowcase = Fx03LockedOnShowcase;
export const FxLeanInShowcase = Fx05LeanInShowcase;
export const FxSlowPushShowcase = Fx42SlowPushShowcase;
export const FxSpotlightShowcase = Fx07SpotlightShowcase;
export const FxBackdropWordShowcase = Fx06BackdropWordShowcase;
export const FxCarouselSpinShowcase = Fx38CarouselSpinShowcase;
export const FxOrbitShowcase = Fx04OrbitShowcase;
export const FxGlassWidgetsShowcase = Fx34GlassWidgetsShowcase;
export const FxGlassGraphShowcase = Fx37LiquidGlassGraphShowcase;
export const FxGradeShowcase = Fx09MoodyShowcase;
export const FxOverTheShoulderShowcase = Fx43OverTheShoulderShowcase;
export const FxTierListShowcase = Fx28TierListShowcase;
export const FxColorGradeShowcase = Fx10SwipeShowcase;

// Additional unique helpers from reels/guide/etc.
export const FxKineticCaptionShowcase: React.FC = () => (
  <SampleEffectStage
    fx="kinetic-caption"
    options={{ text: 'Bí quyết tăng trưởng / _kênh triệu view_' }}
  />
);
export const FxWindowCardsShowcase: React.FC = () => (
  <SampleEffectStage
    fx="window-cards"
    options={{ title: 'System Architecture', text: 'Pipeline v2.0' }}
  />
);
export const FxNameTagShowcase: React.FC = () => (
  <SampleEffectStage
    fx="name-tag"
    options={{ name: 'Minh Quân', role: 'AI Video Creator' }}
  />
);
export const FxSilhouetteIntroShowcase: React.FC = () => (
  <SampleEffectStage fx="silhouette-intro" />
);
export const FxBottomFadeShowcase: React.FC = () => (
  <SampleEffectStage fx="bottom-fade" />
);
export const FxProp3DShowcase: React.FC = () => (
  <SampleEffectStage fx="prop-3d" options={{ model: 'trophy' }} />
);
export const FxSkylineSplitShowcase: React.FC = () => (
  <SampleEffectStage
    fx="kallaway-split"
    options={{ value: '1.2M', label: 'Impressions' }}
  />
);
export const FxKallawaySplitShowcase = FxSkylineSplitShowcase;
export const FxFreezeFrameShowcase: React.FC = () => (
  <SampleEffectStage
    fx="freeze-frame"
    options={{ name: 'Minh Quân', role: 'AI Creator' }}
  />
);
export const FxTextBehindShowcase: React.FC = () => (
  <SampleEffectStage fx="text-behind" options={{ text: 'VIRAL', y: 0.18 }} />
);
