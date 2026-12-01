---
name: ai-video-pipeline
description: >-
  End-to-end master workflow for producing programmatic AI short-form videos (vertical/horizontal)
  using Remotion and Python. Use this skill when planning, creating, or editing any automated video
  across raw intake, local transcription, source/edit timing, creative motion, physical interactions,
  asset preparation, static/audio QA, render approval, and delivery. TTS is an optional route.
---

# Master AI Video Production Pipeline

This skill serves as the foundational runbook for producing high-quality, programmatic videos from uploaded raw footage, voice/audio, or both. Every video project lives in an isolated folder under `videos/<video-name>/`. The user prioritizes creative direction: choose sourcing, existing systems, or new custom motion graphics according to the story. Prepare automatically through a reviewable approval packet; never render a final video until the user explicitly approves that project/version in chat.

For the complete intake, timeline, QA, snapshot, packaging, and folder contract, follow [the auto production system](../../../docs/auto-production-system.md).

## Routing: raw footage first

When the user supplies raw footage, follow [raw-first-workflow.md](references/raw-first-workflow.md) before the
legacy TTS steps below. Preserve the recorded voice, meaning, and useful pauses. TTS is a separate opt-in path.
Check real tool availability; a documented directory/CLI is not proof of an implemented pipeline.
For new projects, canonical `edit/timeline.json` in milliseconds owns time; legacy files below are compatibility outputs.

Use [creative-video-direction](../creative-video-direction/SKILL.md) for selection, art direction and design memory.
Cards, clean typography, evidence, speaker footage, diagrams and custom objects are equally valid by context.
Use [physical-interaction-direction](../physical-interaction-direction/SKILL.md) when relationships need motion;
use [character-and-object-design](../character-and-object-design/SKILL.md) only when a custom object/creature helps.
There is no required card/mascot/effect quota. Apply [quality-and-acceptance.md](references/quality-and-acceptance.md)
for static/audio checks, honest pending statuses, render approval and temporal QA.

> [!IMPORTANT]
> **Quy tắc B-Roll & Visual Clarity**: Tuyệt đối không làm mờ video B-roll (No B-roll blur). Video B-roll phải giữ được độ sắc nét, màu sắc tự nhiên và chi tiết nguyên bản; không áp dụng CSS blur, backdrop-filter toàn khung hình hoặc lớp phủ làm đục video. Mọi hiệu ứng đồ họa (kính mờ glassmorphism, tech card) chỉ áp dụng blur cục bộ trong diện tích thẻ, giữ nền B-roll xung quanh rõ nét.
>
> **Quy tắc RemotionUI & Tránh AI Slop**: Khi cần motion graphic minh họa, luôn ưu tiên sử dụng trực tiếp các scene và primitive chuẩn hóa từ thư viện RemotionUI (`src/motion-library/remotion-ui/`). Hạn chế tự tạo các component đồ họa tuỳ tiện để tránh visual rườm rà, quá nhiều chữ không cần thiết (AI slop). Khi muốn minh họa rõ hơn một khái niệm, lâu lâu có thể hiển thị motion graphic RemotionUI ra giữa full màn hình trên nền trắng sạch (`public/background/white-gradient-background.jpg`).

For the current motion-led paper continuation, each graphic beat records a primary action, cue, affected actors,
material/constraint response and readable end state. Reuse the previous project's motion grammar via
[paper-motion-continuity.md](../motion-graphic-design/references/paper-motion-continuity.md). A planned video
of static cards with only fades is insufficient. Design characters proactively when their actions serve the idea;
keep reading/speaker holds as deliberate phases of the overall rhythm.

---

## Architecture & Directory Conventions

Keep review grids, crops, experimental images, and intermediate stills in
`temp/<date>/<genre>/`, grouped under `review/`, `reference/`, or `stills/`.
Use the project slug when the video has no date. Put selected Remotion assets in the
project's `render-assets/` and register their URL prefix in `pipeline/render/asset-routes.json`.
Keep scene code in the project’s `src/` and approved exports in `output/`.
Check references before moving files.


Project data belongs under `videos/<video-name>/`. The tree below is the legacy compatibility layout;
new projects use the canonical input/analysis/edit/src structure in the production document. Keep existing
consumers working without moving episode source or opening restricted files as a side effect:

```text
output/                      # Centralized final render deliverables: output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4
videos/<video-name>/
├── script.md            # Raw voiceover script, verified source links, word count
├── voice.wav            # Generated audio file
├── sentences.json       # Sentence-level timestamps (start, end)
├── words.json           # Word-level timestamps from Whisper forced alignment
├── timing.txt           # Natural phrase clusters (2-4 words) mapped to frame numbers
├── scenes.json          # Scene configuration, visual_system selector, keyframe events
├── image-sources.md     # Attribution for downloaded standalone assets; excludes research screenshots/frames
├── assets/              # Processed cutouts and illustration assets
└── output/              # Project static review sheets (review.png)
```

---

## 7-Stage Production Runbook

### Stage 1: Preserve Raw, Audit User References or Draft an Authorized Script
0. **Mandatory User Reference & Screenshot Audit (Rà soát ảnh & tham chiếu người dùng)**:
   - Khi người dùng gửi kèm ảnh chụp màn hình, ảnh reference, link tài liệu hoặc file mẫu trong chat/thư mục: **bắt buộc dùng `read_file` mở và phân tích chi tiết trước khi code**.
   - Bóc tách chính xác: bảng màu, viền LED (chạy viền cam/xanh), kiểu bo góc, cấu trúc thẻ, kích thước icon, font chữ và các thành phần nổi bật (highlight, badge, progress lines).
   - Tuyệt đối không tự suy diễn hoặc dựng lại giao diện giả lập sơ sài ("AI slop") khi đã có ảnh tham chiếu thực tế từ người dùng.
1. **Source Verification**:
   - Verify factual claims that need evidence using primary/authoritative sources; cross-check disputed or consequential claims.
   - Do not demand sources for the creator's personal experience or invent evidence for uncertain claims.
   - Record all source URLs at the very top of `videos/<video-name>/script.md` prefixed with `#`.
2. **Script Formatting & Timing Budget**:
   - Write one sentence per line.
   - Use timing budgets only for a newly requested script; raw delivery determines timing for creator footage.
   - For a newly authored 30-second Vietnamese voiceover, 110–120 syllables is a rough planning estimate, not a raw-edit constraint.
   - **Opening**: Use a truthful point of interest already in the content; preserve meaning and useful context.
   - **Ending**: Deliver the promised takeaway. Add a question or CTA only when appropriate to the brief.
3. **Tone Validation**: Read aloud or verify conversationally—strip out stiff written phrasing in favor of natural storytelling.

---

### Stage 2: Raw Voice Analysis, or Opt-In Voice Synthesis
For raw, use the permitted source, ASR uncertainty and source/edit mapping in the raw-first reference.
The following synthesis steps apply only to authorized TTS work. ASR timestamps plus text reconciliation are
not a guarantee of exact forced alignment; record approximations and use a verified aligner if needed and available.
1. **TTS Audio Generation**:
   - Synthesize speech per line with a consistent pause (e.g., 0.28s) between sentences to maintain natural cadence.
   - Save output as `videos/<video-name>/voice.wav` and record sentence boundary timestamps in `sentences.json`.
2. **ASR Timestamps and Text Reconciliation**:
   - Transcribe the authorized voice source using an available local Faster-Whisper model appropriate to the language/hardware.
   - Reconcile Whisper's recognized tokens with the ground-truth text from `script.md`.
   - Never replace the script's exact wording; use Whisper solely to anchor starting second (`s`) and ending second (`e`) for each word.
   - For limited recognition discrepancies, interpolate between reliable anchors only as an approximation; flag uncertain spans and never present guessed timing as measured alignment.
   - Enforce sentence boundaries using `sentences.json` so words never cross sentence boundaries.
   - Save output to `videos/<video-name>/words.json`.
3. **Natural Phrase Chunking**:
   - Cluster words into 2 to 4 words per group following natural linguistic pause points.
   - Project milliseconds to frames at configured fps: $\text{frame} = \lfloor (ms / 1000) \times fps \rfloor$.
   - Export `timing.txt` in the format required by the actual consumer. Existing projects may use phrase rows or scene ranges; do not overwrite one format with the other.

---

### Stage 3: Scene Decomposition & Timing Architecture
1. **Define `scenes.json`**:
   - Divide the video by idea and delivery, leaving enough time to read setup and payoff. Do not impose a minimum scene duration on every beat.
   - Prefer meaningful phrase/idea boundaries; gestures and evidence can motivate other cuts without cutting words or changing meaning.
   - For creator-led/raw footage, optionally set each scene's `coverage` to `speaker-full`, `split`, `graphic-center`, or a story-specific mode, and note the transition anchor (speech, gesture, sound, shape, or color). Select modes by meaning; do not force all modes into every video.
   - Declare the visual system at the root level:
     ```json
     {
       "visual_system": "paper",
       "scenes": []
     }
     ```
2. **Keyframe Mapping**:
   - Use semantic anchors and milliseconds in the canonical timeline; derive `from` and `to` frames for existing consumers at configured fps.
   - Mark words intended for typographic accenting between asterisks (`*từ nhấn*`).
   - List keyframe events matching exact speech milestones.

---

### Stage 4: Visual System Selection & Asset Processing
Honor explicit user/project direction first. For this user's requested continuation, use the previous paper
profile and motion grammar unless they select another direction. For an unrelated brief, choose by content;
the options below do not impose a universal style:
* **`paper` (Paper Minimal Editorial)**:
  - Full-canvas motion graphics with tactile paper materiality (`#FAF8F5`, `#1A1816`, `#C6532A`) when it fits the story.
  - Spring-driven physical motion, reactive recoil micro-interactions, 3D card unfolds, and dynamic bezier conduits.
  - Official brand vector logos from `public/icon/` and Font Awesome vectors.
  - Refer to the master skill: [`visual-paper-editorial`](../visual-paper-editorial/SKILL.md).
* **`ranking` (Tier List & Commentary Style)**:
  - S/A/B/C/F tier boards with floating rank cards, talking-head webcam framing, and contextual hero motion graphics. Refer to [`tier-list-ranking-video`](../tier-list-ranking-video/SKILL.md).
* **`cutout-collage` (Vox Cutout Style - Secondary / Historical)**:
  - Investigative, documentary, historical collage with halftone screen printing and torn edges. Refer to [`visual-vox-collage`](../visual-vox-collage/SKILL.md).

For creator-led/raw-footage shorts, plan a flexible shot grammar where it fits: full-frame speaker, split composition
with relevant evidence, and centered graphic beats. Time changes to speech, gesture, and idea; do not force every
mode into every video or add motion to a strong direct-to-camera moment. Follow [`creative-video-direction`](../creative-video-direction/SKILL.md).

For assets & Autonomous Tooling:
- **Autonomous Asset Sourcing & Zero-Touch Sourcing**:
  - Tự động tải ảnh làm asset độc lập và ghi license: `python pipeline/assets/fetch_media.py commons|search|direct`.
  - Tự động trích xuất vector Font Awesome: `python pipeline/assets/fetch_fa_icon.py <name>`.
  - Tự động chụp web screenshot (High-DPI Retina 2x): `python pipeline/research/web_capture.py screenshot --url "..."`.
  - Screenshot/frame nghiên cứu không cần kiểm tra license hay ghi vào bảng nguồn; ưu tiên liên quan trực tiếp tới người xem.
  - Tự động quay video màn hình (30fps MP4 zero-touch): `python pipeline/research/web_capture.py record --url "..."`.
  - Tham khảo chi tiết tại [`autonomous-skill-and-asset-evolution`](../autonomous-skill-and-asset-evolution/SKILL.md).
- **Brand & Tech Logos**: Luôn kiểm tra `public/icon/` trước cho các official SVG (Claude, ChatGPT, Notion, Gmail, Google, GitHub...).
- **System Icons**: Mặc định dùng Font Awesome (`<FaIcon icon="..." />`).
- **Cutout Images**: Cắt tỉa ảnh người/vật qua `pipeline/assets/cutout.py`. Tham khảo [`cutout-image-processing`](../cutout-image-processing/SKILL.md).
- **Shared Skills & Dependencies**: AI tự động cài package cần thiết 1 lần và tự động cập nhật cải tiến vào `.agents/skills/` dùng chung cho toàn bộ dự án.
- Đưa asset hoàn thiện vào `render-assets/` của project và nạp qua route Remotion bằng `staticFile()`.

---

### Stage 5: Programmatic Remotion Animation
1. **Motion Rules & Creativity-First Direction**:
   - **Creativity-First Motion & The Anti-Slop Directive**:
     - *Thẩm mỹ cao cấp & Tỷ lệ chuẩn*: Đồ họa chính chiếm 75%–85% active canvas (width 780–880px trên 1080px), không được vẽ quá bé tạo cảm giác lọt thỏm, không chèn sát viền (lề an toàn >= 80px hai bên, >= 140px lề phải tránh nút TikTok).
     - *Tối giản chữ tuyệt đối (Zero Text Clutter)*: Motion graphic KHÔNG PHẢI slide thuyết trình. Cấm đưa câu văn hoàn chỉnh, đoạn văn, hay checklist vào graphic. Chỉ dùng nhãn từ **1 đến 3 từ khóa định danh** (ví dụ: `QUY TRÌNH`, `BÀI MẪU`, `TÀI LIỆU`, `CHỦ ĐỀ`, `Ý THÔ`). Mọi văn bản dài phải chuyển hóa thành guide rules / vạch mực hoặc icon trực quan.
     - *Tối giản tinh tế (Stripped-Down Silhouette)*: Loại bỏ tem rác, con dấu phụ giả tạo ("BÍ TRUYỀN", "VIP"), card lồng card dày đặc. Giữ lại vật thể cốt lõi phục vụ chuyển động.
     - *Zero-Repetition Staging (Cấm Lặp Lại Component)*: Không lặp lại cùng một kiểu layout card quá 1-2 lần trong cùng video. Mỗi scene phải có một cơ chế vật thể vật lý riêng biệt (rương báu, trục in giấy, kéo thả chat box + bút tracking, khe cắm cartridge, bàn mixer fader/dial/switch, phễu nén khí, bánh lái bánh răng, cầu dao công nghiệp).
     - *Cố định bố cục phân cảnh & Luân phiên nhịp điệu (Scene Stability & Staging Alternation)*:
        + Trong từng phân cảnh: Giữ cố định layout suốt cảnh, cấm dịch chuyển trượt giữa chừng (`centerShift`).
        + **Luân phiên nhịp điệu toàn video (Lâu lâu có cảnh nằm giữa)**: Tuyệt đối không giữ duy nhất một bố cục split 50/50 xuyên suốt 30-45 giây. Cứ sau 1–2 cảnh split (motion nửa trên, người nói nửa dưới) thì **phải có 1 cảnh Motion Graphic đưa ra chính giữa màn hình** (`CenterMotionStage` / `ui-full`), ẩn mặt người nói, và đưa phụ đề xuống vùng an toàn đáy (`top: 1540`).
      - *Quy tắc mật độ thị giác & Chống khoảng trống thừa (Compaction & Visual Density)*:
        + **Gắn kết khoảng cách (Proximity)**: Với card danh sách (subscriptions, pricing, features), card phải ôm sát nội dung (width `580px - 620px`). Tuyệt đối không ép rộng 860px với `space-between` tạo khoảng trống 400px vô nghĩa giữa icon/tên và số liệu.
        + **Kích thước to rõ trên điện thoại**: Icon lớn từ 64px - 88px, số liệu payoff ($0, 11, 100%) font size 54px - 92px có hiệu ứng neon rực sáng, lược bỏ dòng chú thích phụ rườm rà.
     - *Tương tác vật lý nhân quả (Action-Reaction Physics)*: Mọi element luôn có chuyển động sống (`continuousFloat`), va đập thụt lún (`dropRecoil`), nảy đàn hồi tắt dần (`dampedOscillation`), bút bám đầu dòng mực theo thời gian thực (`WritingPencil`), và bánh răng xoay ngược chiều ăn khớp.
   - **No CSS animations and no `setTimeout`**. Every transformation must derive mathematically from `useCurrentFrame()`.
   - **GSAP Easing & Timelines as Primary Motion Standard (Tiêu chuẩn chuyển động GSAP)**:
     - Toàn bộ animation trong pipeline từ nay **ưu tiên sử dụng GSAP** qua module `src/motion/gsap.ts` (`getGsapEase`, `useGsapTimeline`) để đạt độ mượt mà cao nhất, loại bỏ triệt để hiện tượng giật, rung li ti hoặc bồng bềnh lề mề của spring tự do.
     - Sử dụng `interpolate` kết hợp GSAP easing:
       `interpolate(frame, [start, end], [from, to], { easing: getGsapEase('power3.out'), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })`.
     - Dùng `useGsapTimeline(...)` khi điều phối chuỗi hoạt họa nhiều phần tử, đồng bộ chuẩn xác theo `frame / fps` (zero-drift).
     - Bộ easing GSAP tiêu chuẩn: `power3.out` (card trượt/panel), `back.out(1.7)` (icon nảy pop-in), `expo.out` (lướt nhanh phanh đầm kiểu Apple), `elastic.out(1, 0.3)` (va chạm nảy đàn hồi).
   - Dùng `spring({ frame, fps, config })` chỉ khi thực sự cần vật lý dao động tắt dần tự nhiên, ưu tiên các bộ thông số đã kiểm định (`SPRING_SNAPPY`, `SPRING_STATELY`).
   - Share interaction events, contact anchors and end states across actors; do not assign unrelated delays for the same contact.
2. **Caption Placement**:
   - Position captions in the lower third ($y \approx 1400 - 1500$ on 1080x1920 canvas).
   - Display full phrases with real-time active spoken word color changes.
   - Keep captions on the highest z-index layer (`z-index: 9999`) with safety margins ($> 40\text{px}$ from horizontal edges).

---

### Stage 6: Quality Assurance & Review Grid
1. **Before render approval**:
   - Run structural, timeline, asset, caption-geometry, and audio-signal checks without rendering a video.
   - Record pixel-level visual checks as pending until an approved render exists.
2. **After an approved render, Multi-Frame Filmstrips**:
   - When developing a complex component, extract 5 representative frames (spaced 3–5 frames apart around entrance) and stitch horizontally into a filmstrip PNG.
   - Inspect physical motion: check initial scale, lean angle, overshoot, and settling.
3. **After an approved render, Full Review Grid (`temp/<ngay>/<the-loai>/review/review.png`)**:
   - Extract one still near the end of every scene (where all text and graphic elements are in their final resting positions).
   - Composite into a unified horizontal review grid labeled with scene numbers.
   - **Self-Inspection Checklist**:
     - [ ] Are any text lines overflowing the canvas borders?
     - [ ] Do any background graphics or paper cards collide with or obscure the lower third captions?
     - [ ] Is contrast sharp and compliant with the color palette?
     - [ ] Are Vietnamese diacritics rendered without glyph corruption?

---

### Stage 7: Approval-Gated Rendering & Sync Verification
1. **Approval packet**:
   - Summarize creative direction, scenes/timing, licenses for downloaded standalone assets, static and audio QA, unresolved items, and expected render settings. Research screenshots/frames need no license report or attribution log.
   - Stop at `READY_FOR_APPROVAL`. A user must explicitly approve rendering for this project/version in chat.
   - Do not interpret “continue”, “show me”, or approval of script/concept as render approval.
2. **After approval, Command Execution**:
   - Ensure cache directories point to high-capacity storage (`process.env.TEMP`).
   - Run the verified media renderer once with approved canvas/fps/audio settings (H.264, 1080x1920, 30fps is one profile, not a mandatory setting for every raw).
   - Use an isolated port (e.g., `port: 3030` or `3058`) if Remotion Studio is active on 3000.
   - **Centralized Render Target**: Render trực tiếp hoặc xuất thành phẩm cuối cùng vào thư mục tập trung theo năm-tháng: `output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4` (ví dụ `output/2026-11/ai-final/2026-11-25.mp4`), KHÔNG chia theo thể loại/format và KHÔNG xuất vào thư mục con của từng dự án làm người dùng phải mở nhiều cấp.
3. **Audio-Video Sync Check via `ffprobe`**:
   - Use the actual authorized source/derived audio and rendered output paths recorded in the manifest;
     the commands below illustrate the legacy TTS route only. Raw edits compare against canonical edited duration,
     not untrimmed source length. Check segment mapping and audio/caption/cue sync as well as mux duration.
   ```bash
   ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 videos/<video-name>/voice.wav
   ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4
   ```
   - Ensure the final video duration matches the audio file within $\pm 0.05$ seconds.
4. **Delivery**: perform pixel-level QA, inspect `videos/<video-name>/output/review.png` once, then deliver the final video in `output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4`.



### TIÊU CHUẨN HIỆU ỨNG CAPTION CHÍNH (MASTER CAPTION SPECIFICATION - BẮT BUỘC)
Theo quy chuẩn giao diện chính thức từ User:
1. **Kích thước & Trọng lượng chữ**:
   - `fontSize`: **64px - 68px** (cực kỳ rõ ràng, dễ đọc trên thiết bị di động).
   - `fontWeight`: **900** (Heavy / Black), font Inter hoặc hệ sans-serif đậm nét, `letterSpacing`: `-1.5px`.
2. **Hiệu ứng xuất hiện (Transition In)**:
   - **Từng chữ một xuất hiện** theo đúng timestamp `word.start_frame` từ Whisper forced alignment.
   - **Mờ hiện rõ dần (Fade-in + subtle translate)**:
     - Trước `word.start_frame`: từ đó hoàn toàn ẩn (`opacity: 0`).
     - Trong 4–5 frame từ `word.start_frame`: `opacity` mượt mà từ `0 -> 1`, kết hợp `translateY` nhẹ từ `6px -> 0px`.
     - Tuyệt đối không hiện sẵn toàn bộ câu rồi đổi màu như karaoke cổ điển.
3. **Màu sắc & Phân cấp Keyword**:
   - **Từ khóa quan trọng (Keywords / Brand / Số lượng / Điểm nhấn)**: Được highlight bằng **màu cam rực rỡ** (`#C85228` hoặc `#E26543`), có `textShadow` ấm nhẹ (`0 4px 18px rgba(200, 82, 40, 0.22)`).
   - **Các từ thông thường**: Màu than đen đậm (`#2E2D2B` hoặc `#1A1A1A`), `textShadow` nhẹ (`0 2px 10px rgba(0,0,0,0.08)`).
4. **Vị trí theo Staging**:
   - Khi có người nói (`split`): Nằm nổi bật ở khoảng giữa Motion Graphic và Speaker (`top: 915px - 925px`).
   - Khi UI toàn màn hình (`ui-full`): Nằm ở vùng an toàn dưới đáy (`top: 1540px`).

### TIÊU CHUẨN XUẤT VIDEO & QUY ƯỚC HỆ THỐNG MỚI

5. **Quy Trình Phối Hợp Asset Cùng Người Dùng (Reference Screenshot & Logo Protocol)**:
   - **Ảnh Reference / Giao diện đặc thù**: Khi phân cảnh cần screenshot thật của app/web mà AI không tự chụp được, lập bảng đề xuất yêu cầu người dùng chụp gửi vào `videos/<video-name>/assets/`.
   - **Kho Logo `public/icon/`**: Mọi logo ứng dụng, mạng xã hội dùng chung lưu tại `public/icon/`. Rà soát ngay khi đọc kịch bản; nếu thiếu logo nào, lập danh sách báo người dùng tải về hoặc sử dụng vector Font Awesome dự phòng.
 (MASTER PIPELINE CONVENTIONS)
0. **Triết Lý Đổi Mới & Tái Sử Dụng Thông Minh (Creativity-First & Smart Reuse)**:
   - **Ưu tiên đổi mới hàng đầu**: Luôn ưu tiên sáng tạo concept, ẩn dụ vật lý và phong cách đồ họa mới theo nội dung câu chuyện, không bị bó hẹp trong các mẫu cũ.
   - **Tái sử dụng thông minh**: Cái nào đã có sẵn trong `src/motion-library/` mà phù hợp hoàn hảo với kịch bản (terminal, bảng giá, mockup điện thoại, thanh tìm kiếm...) thì tái sử dụng qua `props` để đẩy nhanh tiến độ; cái nào cần đột phá thì tự tin code mới từ đầu.
   - **Tiến hóa liên tục**: Sau khi tạo linh kiện mới, trích xuất vào `src/motion-library/` để tái sử dụng cho các lần sau.
1. **Quy chuẩn Đặt tên Composition & Thư mục Remotion Studio**:
   - Format ID bắt buộc: `<loại-video>-YYYY-MM-DD` (ví dụ: `tech-explainer-2026-11-5`, `paper-2026-11-04`, `ranking-2026-10-25`).
   - Mọi video phải được gom vào thẻ `<Folder name="...">` tương ứng trong `src/Root.tsx` (`Tech-Explainer`, `Paper-Editorial`, `Ranking`, `Vox-Cutout`, `Motion-Library`).
2. **Quy chuẩn Xuất Video Tập Trung (Centralized Deliverables Output)**:
   - Toàn bộ video thành phẩm render cuối cùng (`.mp4`) bắt buộc lưu tại thư mục gốc chia theo năm-tháng: `output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4` (ví dụ `output/2026-11/ai-final/2026-11-25.mp4`, `output/2026-11/ai-final/2026-11-16.mp4`). Không chia theo thể loại/format video.
   - Thư mục `videos/<video-name>/output/` chỉ giữ lại các bảng tĩnh QA (`review.png`), không xuất file `.mp4` vào đó để người dùng không phải click qua nhiều cấp thư mục.
3. **Kiểm duyệt Chính Tả Whisper (Zero Spelling Errors)**:
   - Luôn đối chiếu `captions.json` với kịch bản gốc `script.md` từng chữ một trước khi kết xuất, chủ động sửa dấu tiếng Việt và từ vựng bị nhận diện sai.
3. **Trung thực Màu Sắc BT.709 sRGB**:
   - Khi render qua `@remotion/renderer`, bắt buộc truyền tham số `colorSpace: 'bt709'`, `pixelFormat: 'yuv420p'`, `crf: 18` để chất lượng màu sắc trùng khớp 100% với localhost Remotion Studio.
4. **Khẩu Hình Đồng Bộ Tuyệt Đối (Lip-Sync Precision)**:
   - Khóa cứng tốc độ 30fps cho cả timeline và video source, tách phông người nói sạch bóng, không để lệch nhịp giữa cử động môi và tiếng nói.
