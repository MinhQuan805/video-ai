---
name: talking-head-motion-effects
description: Master system for professional talking-head and facecam video effects in Remotion and Python. Unifies Facecammaxxing and Claude Video Effects into a single 48-effect taxonomy for creator vertical videos (9:16 portrait). Covers person cutout matting, YuNet face tracking, typography behind head, 3D GLB props, floating glass widgets, and editorial proof cards without covering the speaker's face.
---

# Talking-Head Motion Effects (Unified System)

Hệ thống hiệu ứng chuyên nghiệp chuẩn đạo diễn dành riêng cho video **Talking-Head / Facecam / Selfie** định dạng dọc (1080x1920 @ 30fps). Hợp nhất toàn diện từ **Facecammaxxing** (Remotion + Three.js + 3D GLB Props) và **Claude Video Effects** (45 hiệu ứng sáng tạo).

---

## 1. Kiến trúc phân tầng 6 lớp (6-Layer Depth Stack)

Mọi hiệu ứng talking-head tuân thủ phân lớp chiều sâu frame-deterministic trong Remotion:

```
[Layer 6: HUD & Camera]        -> Lean-in, Locked-on face follow, REC timecode, LUT Grade
[Layer 5: Foreground & Props]  -> 3D GLB Props, Glass Widgets dưới cằm, Over-the-shoulder cards, Toggles
[Layer 4: Speaker (You)]       -> `person.webm` (video đã tách nền alpha qua matting)
[Layer 3: Sticker & Halo]      -> Viền sticker trắng, outline phát sáng, silhouette khi freeze-frame
[Layer 2: Behind Head]         -> Text-behind, Backdrop-word, Vòng xoay Orbit, Cột số Kallaway Skyline
[Layer 1: Room / Background]   -> Phông nền phòng, giấy kẻ caro, spotlight tối nền, mờ sâu (bokeh blur)
```

> [!IMPORTANT]
> **Nguyên tắc bất di bất dịch của Talking-Head**:
> 1. **Tuyệt đối không che mặt người nói**: Mọi vật thể, thẻ card, chữ đều nằm ở Layer 2 (sau đầu), Layer 5 (dưới cằm / hai bên vai) hoặc di chuyển tránh vùng mặt.
> 2. **Vùng an toàn UI TikTok/Reels**: Không đặt nội dung quan trọng ở Top 180px (thanh tìm kiếm/live) và Bottom 360px (caption, username, âm thanh).
> 3. **Nhịp điệu đạo diễn (Beat Pacing)**: Mỗi câu nói quan trọng chỉ mang **1 hiệu ứng duy nhất**. Hiệu ứng xuất hiện trước từ khóa trọng tâm khoảng **2 frames**. Thời lượng lý tưởng mỗi hiệu ứng từ **1.5s đến 3.5s**.
> 4. **Tuyệt đối không làm mờ video B-Roll (No B-Roll Blur)**: Khi sử dụng video B-roll làm nền hoặc chuyển cảnh, video B-roll phải luôn rõ nét, nguyên bản, sinh động (không dùng CSS blur, backdrop-filter toàn màn hình, hay overlay làm mất chi tiết B-roll). Nếu dùng motion graphic kính mờ (glass motion), chỉ áp blur cục bộ bên trong thẻ/card/widget kính mờ nhỏ, giữ nền video B-roll xung quanh luôn sắc nét 100%.

---

## 2. Bảng phân loại 48 hiệu ứng hợp nhất (Unified Taxonomy)

Các hiệu ứng trùng lặp giữa hai thư viện đã được gộp chung thành một quy chuẩn duy nhất:

### Nhóm A: Camera, Ánh sáng & Tiêu điểm (Camera, Light & Focus)
1. **`lean-in`**: Camera zoom nhanh dứt khoát vào mặt (1.35x - 1.5x) kèm motion blur nhẹ khi nhấn mạnh luận điểm.
2. **`slow-push`**: Camera đẩy từ từ, êm ái tiến gần khuôn mặt trong khi hậu cảnh mờ dần (bokeh depth of field).
3. **`locked-on`**: Khung ngắm tracking bám theo khuôn mặt khi người nói chuyển động, khóa góc nhìn.
4. **`spotlight`**: Toàn bộ hậu cảnh tối lại (dim lights), ánh đèn rọi tập trung vào người nói, có chữ dạ quang phát sáng sau đầu.
5. **`glitter-spotlight`**: Biến thể cao cấp của spotlight với tia sáng vàng kim tỏa ra sau đầu và hiệu ứng lấp lánh (sparkles).
6. **`freeze-frame` / `pause-point`**: Đóng băng khung hình, nền chuyển xám, viền sticker trắng nổi quanh người kèm nhãn ghi chú hoặc mũi tên vẽ tay.
7. **`rabbit-hole`**: Hiệu ứng đường hầm đệ quy xoay tròn hút thị giác khi nói về việc chìm sâu vào nghiên cứu.

### Nhóm B: Chữ & Tuyên bố sau đầu (Behind-the-Head Typography)
8. **`text-behind` / `backdrop-word`**: Chữ in đậm khổ lớn khổng lồ trồi lên từ phía sau đầu người nói, font đậm (Anton/Space Mono/Cinzel).
9. **`split-headline`**: Thẻ tiêu đề trượt xuống từ mép trên, đẩy video người nói xuống nửa dưới khung hình.
10. **`headline-wall`**: Hàng loạt dòng tít, bình luận hoặc bài đăng xếp chồng lớp lớp sau đầu, tổng kết con số ấn tượng ở phía trước.
11. **`led-sign`**: Bảng đèn LED ma trận nhấp nháy phát sáng gõ từng chữ phía sau lưng trong bóng tối.
12. **`red-collage`**: Chuyển người nói sang đen trắng (B&W), chữ đỏ rực cực lớn va đập phía sau kèm 3 vạch gạch ngang.
13. **`pastel-word`**: Phông nền màu phấn dịu mắt, chữ lớn sau đầu, thẻ profile bay vào với nút Follow.
14. **`cover-star`**: Biến người nói thành bìa tạp chí danh tiếng (Vogue/Forbes), tên tạp chí nằm sau đầu, tít bài hai bên vai.
15. **`kinetic-caption`**: Phụ đề động từng từ (karaoke highlight), các từ ở đỉnh đầu tự động luồn ra sau gáy.

### Nhóm C: Giao diện, Thẻ Widget & Bằng chứng (UI, Widgets & Proof)
16. **`glass-widgets`**: Bộ 3 thẻ kính mờ (frosted glass) phát sáng nhẹ bay lơ lửng quanh vai và cằm, hiển thị avatar, số liệu và status.
17. **`liquid-glass-graph` / `bento`**: Bảng kính mờ dưới cằm với đồ thị xanh lá leo dốc và bộ đếm số nhảy số liên tục.
18. **`apple-toggles`**: Thẻ cài đặt phong cách iOS đặt dưới cằm hoặc trên đầu, các cần gạt xanh tự động bật lần lượt kèm tiếng click.
19. **`checklist` / `todo`**: Danh sách việc cần làm (task list) nằm bên vai, các ô tròn xoay nhẹ rồi đánh dấu tick xanh lần lượt.
20. **`messages`**: Các bong bóng tin nhắn iMessage kính mờ nảy lên liên tiếp từ góc dưới và xếp chồng ngay ngắn.
21. **`comment-box`**: Thanh nhập bình luận Instagram hoặc YouTube tự động gõ chữ và bấm gửi.
22. **`the-bill` / `receipt`**: Giấy in hóa đơn / sớ chỉ thị dài tuôn ra như máy in nhiệt gắn trên tường sau đầu.
23. **`tap` / `follow-button`**: Nút bấm Follow tròn bật lên bên vai, trỏ chuột ấn vào và đổi trạng thái sang "Following".

### Nhóm D: Vòng xoay thẻ, Media & Mạng xã hội (Card Rings & Feeds)
24. **`orbit`**: Vòng tròn các video ngắn/ảnh xoay quanh đầu: bay phía trước ở dưới cằm và luồn ra sau ở đỉnh đầu (Three.js 3D depth).
25. **`carousel-spin`**: Băng chuyền 3D xoay tít các bài đăng vòng quanh người rồi từ từ hãm phanh tại bài viết tiêu biểu.
26. **`phone-fan`**: Bộ 3 hoặc 5 chiếc smartphone xòe ra như nan quạt dưới cằm hiển thị các sản phẩm/giao diện khác nhau.
27. **`profile-wall`**: Toàn bộ lưới 9 ô video trang cá nhân dàn thành bức tường phía sau, bộ đếm follower tăng vọt.
28. **`place-in-grid`**: Video người nói tự thu nhỏ vào ô trung tâm của lưới 3x3 trên nền kính mờ, 8 ô xung quanh nảy ra view count.
29. **`window-cards`**: Các cửa sổ ứng dụng phong cách retro desktop trôi nổi, con trỏ chuột bấm chọn từng cửa sổ.
30. **`lineup-fan`**: Các thẻ bài đánh số xòe vòng cung trên đỉnh đầu.
31. **`broll-split`**: Màn hình chia đôi: Nửa trên phát B-roll minh họa có gắn tem nhãn, nửa dưới là người nói.

### Nhóm E: Vật thể 3D & Tương tác vật lý (3D Props & Physical Assets)
32. **`prop-3d` (Trophy)**: Chiếc cúp vô địch mạ vàng 3D xoay chậm bên vai phản chiếu ánh sáng phòng.
33. **`prop-3d` (Clock)**: Chiếc đồng hồ cổ kim trôi lướt nhanh quanh các mốc giờ minh họa cho thời gian tiết kiệm được.
34. **`prop-3d` (Coin)**: Đồng xu vàng xoay lật 3D rơi xuống nảy bật đàn hồi.
35. **`prop-3d` (Phone)**: Điện thoại 3D nghiêng góc perspective chiếu màn hình ứng dụng thật.
36. **`prop-3d` (Check & X)**: Huy hiệu dấu tick xanh và dấu X đỏ nổi khối 3D đập mạnh vào vị trí khẳng định / phủ định.
37. **`reject-stamp`**: Con dấu mực đỏ khổng lồ giáng sập xuống màn hình đóng dấu `TỪ CHỐI` hoặc `DUYỆT`.
38. **`shortcut-rain`**: Các phím bấm bàn phím máy tính cơ học rơi lả tả như mưa phía sau lưng.

### Nhóm F: Bố cục biên tập & Màu sắc điện ảnh (Editorial & Color Grade)
39. **`kallaway-split`**: Video người nói thu vào một thẻ nằm trên nền giấy lưới kỹ thuật; cột số liệu tăng trưởng mọc vút lên cao sau đầu như đường chân trời thành phố.
40. **`over-the-shoulder`**: Camera lia góc chéo qua vai trái rồi vai phải, mở ra các thẻ chứng minh Trước (Before) và Sau (After).
41. **`color-grade-swipe`**: Thanh trượt so sánh quét ngang qua người nói: Nửa bên trái ảnh gốc nhạt màu (LOG/Flat), nửa bên phải lên màu điện ảnh rực rỡ.
42. **`timeline`**: Tone màu phòng dựng tối có đường timeline Premiere/CapCut chạy dưới đáy và đèn đỏ REC nhấp nháy.
43. **`moody`**: Phủ màu phim điện ảnh (Teal & Orange, B&W high-contrast, Warm Gold).
44. **`dot-reveal`**: Khung hình hình thành từ ma trận các điểm chấm LED phát sáng rồi ghép lại thành người thật.
45. **`tier-list`**: Bảng xếp hạng S-A-B-C-D trượt vào dưới cằm, một thẻ giải pháp bay thẳng vào bậc S-Tier.
46. **`match-cut`**: Cắt nhanh các bài báo trên cùng một từ khóa nằm trong khung đỏ sau đầu.
47. **`scribble`**: Các nét vẽ nguệch ngoạc bằng phấn/bút dạ tự vẽ sinh động xung quanh cử chỉ tay người nói.
48. **`bottom-fade`**: Phần chân của video người nói mờ dần vào nền đen hoặc nền giấy, tạo cảm giác lơ lửng liền mạch.

### Nhóm G: Cắt dán & Tương tác thực tế mới bổ sung (Cutout, Tape & Handcraft)
49. **`tape-label`**: Miếng băng dính vàng dán nhãn đè lên tiêu đề với hiệu ứng dán đập dứt khoát.
50. **`select-resize`**: Khung viền chọn đối tượng thu nhỏ hoặc phóng to theo con trỏ chuột.
51. **`wave-trim`**: Dạng sóng âm thanh chuyển động cắt tỉa theo giọng đọc.
52. **`huge-strike`**: Nét gạch mực đỏ rực khổng lồ vạch ngang qua từ ngữ sai để đè chữ đúng lên.
53. **`crayon-write`**: Nét sáp màu / phấn màu nghệ thuật tự vẽ sinh động theo cử chỉ.
54. **`fan-build`**: Xòe bài / ảnh như nan quạt từ tâm người nói xếp tầng lên cao.

---

## 3. Kho tài nguyên tích hợp sẵn trong project

- **Mô hình 3D GLB**: Đặt tại [`public/models/talking-head/`](file:///d:/Work/Project%20Work/video-ai/public/models/talking-head/):
  - `trophy.glb`, `clock.glb`, `coin.glb`, `phone.glb`, `check.glb`, `x.glb`.
- **Bộ Font chữ đồ họa**: Đặt tại [`fonts/`](file:///d:/Work/Project%20Work/video-ai/fonts/) gồm 17 font chuẩn (`Inter`, `Montserrat`, `SpaceMono`, `Anton`, `ArchivoBlack`, `InstrumentSerif`, `PlayfairDisplay`, `PermanentMarker`).
- **Linh kiện Remotion**: Đặt tại [`src/motion-library/talking-head/`](file:///d:/Work/Project%20Work/video-ai/src/motion-library/talking-head/):
  - `CardRing.tsx` (Vòng xoay bài viết Orbit/Carousel), `GlassWidgets.tsx` (Bảng kính mờ), `Prop3D.tsx` (Render GLB Three.js), `kallaway.tsx` (Biểu đồ skyline), `reels.tsx` (Lưới feed), `Stage.tsx` (Điều phối 6 layer), `ChatRender.tsx` (Hook mở đầu giả lập gõ lệnh).
- **Công cụ Python AI Tracking & Dựng Offline**: Đặt tại [`pipeline/talking-head/`](file:///d:/Work/Project%20Work/video-ai/pipeline/talking-head/):
  - `track.py` (YuNet face tracking & alpha matting tách nền).
  - `fx.py` (Script dựng 54 hiệu ứng tự động qua OpenCV/PIL).
  - `blender/` (Tự động dựng 3D Props headless qua Blender).
  - `models/yunet.onnx`, `models/selfie_segmenter.tflite`, `models/rvm_mobilenetv3_fp32.onnx`.

---

## 4. Hướng dẫn áp dụng vào video Remotion

Khi dựng video có nhân vật người nói (`UserTalkingHead`):
```tsx
import { CardRing, GlassWidgets, Prop3D } from '../../../../motion-library/talking-head';

// 1. Chữ sau đầu (Layer 2)
<div style={{ position: 'absolute', zIndex: 2 }}>
  <TextBehindHead text="AI SKILLS" frame={frame} />
</div>

// 2. Người nói (Layer 4)
<div style={{ position: 'absolute', zIndex: 4 }}>
  <OffthreadVideo src={staticFile('videos/paper/29-10-26/user_nobg.webm')} />
</div>

// 3. Đồ họa kính mờ hoặc 3D Prop phía trước (Layer 5)
<div style={{ position: 'absolute', zIndex: 5, bottom: 380 }}>
  <GlassWidgets data={metrics} frame={frame} />
</div>
```

---

## 5. Quy chuẩn Render Không Giật Hình (Zero-Stutter) & Chuẩn Màu WYSIWYG

> [!CAUTION]
> **LỖI PHỔ BIẾN**: Khi render Remotion, video người nói (`user_nobg.webm`) hay bị giật khung hình (stutter/jitter), đơ mặt hoặc lệch màu so với editor. Phải tuân thủ nghiêm ngặt 3 bước sau:

### 1. Bắt buộc Encode Video Tách Nền All-Intra (GOP=1) & Bẫy Giải Mã Alpha FFmpeg
Khi Puppeteer điều khiển Chromium render frame-by-frame (ideo.currentTime = f / fps), nếu file WebM dùng nén liên khung (GOP > 1, chỉ có 1 keyframe mỗi 30-60 frames), Chromium sẽ gặp độ trễ giải mã và trả về khung hình cũ/đơ hình.

> [!CAUTION]
> **BẪY GIẢI MÃ ALPHA FFMPEG (CỰC KỲ NGUY HIỂM)**:
> FFmpeg có bộ giải mã VP9 mặc định (p9) **tự động loại bỏ kênh alpha** và biến viền matte despill màu xanh/đen thành pixel đặc (lpha: 255), tạo ra một khung chữ nhật đen/xanh nhớt che kín toàn bộ nền người nói khi render.
> **BẮT BUỘC** phải chỉ định cờ giải mã -vcodec libvpx-vp9 **TRƯỚC** -i khi đọc file WebM alpha:

- **Lệnh chuẩn hóa WebM Alpha All-Intra chuẩn 100%**:
  `ash
  ffmpeg -vcodec libvpx-vp9 -i user_nobg.webm -c:v libvpx-vp9 -pix_fmt yuva420p -g 1 -keyint_min 1 -deadline realtime -cpu-used 8 -crf 15 -b:v 18M -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -y user_nobg_allintra.webm
  `
  *(Mọi frame đều là Keyframe 1, kênh alpha giữ nguyên 100% trong suốt, tìm kiếm tức thì < 1ms, mượt không giật).*

### 2. Giữ nguyên màu sắc chuẩn Editor (Không chói, không tối)
- Thiết lập color tags `bt709` chuẩn truyền hình và không áp filter CSS tương phản/độ sáng nhân tạo lên thẻ `<Video>`.
- Remotion render giữ `colorSpace: 'default'`, `crf: 18`, `pixelFormat: 'yuv420p'` để đảm bảo màu nền giấy `#F4EFE6` và da mặt khớp hoàn toàn giao diện Remotion Studio.

### 3. Dùng <OffthreadVideo transparent /> thay vì <Video /> (Khóa chống giật frame)
> [!IMPORTANT]
> Thẻ <Video /> HTML5 trong Chromium khi render qua Puppeteer thường bị trễ giải mã bất đồng bộ, dẫn đến hiện tượng bỏ rơi frame (bị đơ cứng 3–10 frame liên tiếp).
> **BẮT BUỘC**: Luôn sử dụng <OffthreadVideo transparent ... /> từ 
emotion. Thư viện sẽ tự động kích hoạt delayRender, ép Chromium phải chờ FFmpeg giải mã xong và vẽ đủ từng khung hình lên canvas rồi mới chụp render.

### 4. Tham số Render Remotion an toàn Remotion an toàn
- **Concurrency**: Đặt `concurrency: 2` (tối đa 4). Tránh concurrency quá cao làm nhiều instance Chromium tranh chấp giải mã video trên ổ đĩa.
- **Temp Cache**: Luôn chuyển biến môi trường `TMP`/`TEMP` sang phân vùng ổ đĩa có dung lượng lớn (`.remotion_temp`) tránh lỗi tràn đĩa C.

---

## 6. Quy chuẩn Above-Head Stage & Chống lỗi cơ bản (Cập nhật 2026-11-24)

1. **Vùng đặt Above-Head & Khoảng cách an toàn viền TikTok**:
   - Đặt `STAGE` gọn trên đầu người nói và giữ lề ngang an toàn TikTok tối thiểu **`>= 60px`** mỗi bên (`x: 60, width: 960` trên `1080px`); **không phóng `Stage` bằng `scale > 1.0`** làm tràn mép ngang khi render cảnh 2 bên hoặc cảnh rộng.
   - Đồ họa chính bên trong canvas chuẩn nên chiếm `75%–80%` bề ngang để rõ nét trên điện thoại mà vẫn cách mép an toàn.
2. **Bảng màu & Typography (Sentence-case, Không Pill Bé)**:
   - Dùng cam nhạt **`#D87655`** + tint **`#FDF2EE`** + trắng **`#FFFFFF`** làm chủ đạo, chỉ chèn đen **`#1A1816`** làm điểm nhấn tương phản.
   - Viết hoa chữ cái đầu (**Sentence case**), tuyệt đối tránh `ALL CAPS` ở nhãn graphic.
   - Nhãn chữ trên stage `1280px` phải đạt **`30–32px`**, `fontWeight: 800`, bo góc `16–18px`, padding rộng (`10px 26px`); không làm pill tròn nhỏ (`24px`) gây khó đọc.
3. **Tránh Card Tĩnh & Ưu tiên Cơ chế Động**:
   - Không đóng 3 thẻ vuông tĩnh cạnh nhau — thay bằng **Target Hub phát tia nối cơ chế** (nam châm hút, kéo cắt nhiều vùng điều hướng, vòng lặp xoay, lookbook xòe quạt, đường ray kéo nén rút ngắn).
   - Ở cảnh đối chiếu 2 phía cuối Hook, giữ nguyên hình thái 2 bên đã lắp sẵn (`animateParts={false}`), không lặp lại pop-up từng component.
4. **Kỹ thuật Chống Lệch Tọa độ, Đè Chữ & Icon Fallback**:
   - **Element bay giữa 2 khung**: Bắt buộc đặt ô nguồn & ô đích bằng **tọa độ tuyệt đối** (`position: absolute` với `x, y, w, h` tính sẵn) thay vì `flex` tự căn, đảm bảo `fly=0` khớp nguồn và `fly=1` khớp đích từng pixel.
   - **Đường nối SVG**: Luôn tính `lineStartX = boxLeft + boxWidth + gap` và `lineEndX = targetLeft - gap` để mũi tên không đâm đè lên chữ.
   - **Icon Font Awesome**: Kiểm tra `src/shared/FaIcon.tsx` trước khi dùng tên icon; bổ sung vào `ICON_MAP` ngay nếu thiếu, không để rơi về icon `(i)` mặc định.
   - **Caption 1–4 từ**: Chia cụm tự nhiên trên **1 dòng**, bảo vệ nguyên cụm từ khóa (ví dụ `Landing Page`, `Landing Page Commerce`) không bị tách đôi giữa 2 caption.
   - **Vị trí Caption Talking-Head (1080×1920)**: Tuyệt đối không đặt caption ngay miệng/cằm người nói. Với khung talking-head toàn màn hình, đặt caption thấp xuống vùng ngực/áo ở `top: 1460` (thay vì `1280` như B-Roll) để không che miệng khi nói.
   - **Motion Graphic trên đầu & Tách màu chữ Talking-Head**:
     - Nâng gọn khối motion graphic lên khoảng trống phía trên đỉnh đầu (`translateY(-115px) scale(0.78)`, `transformOrigin: '540px 260px'`) để không che tóc/trán.
     - Chữ **không có nền** (trực tiếp trên nền phòng) dùng màu trắng `#FFFFFF` (`--paper-ink: #FFFFFF`) kèm `drop-shadow`; chữ **bên trong card/pill sáng** bắt buộc giữ màu đen `#1E1D1B` (`CARD_INK`), tuyệt đối không dùng chung 1 biến màu cho cả hai.
     - Không render thanh tiến độ `01..05` (`ProgressPillBar`) hoặc nhãn `Project 01..05` trên Talking-Head — bỏ trực tiếp ở component composition thay vì ẩn gián tiếp bằng CSS variable.
   - **Remotion Studio 404 khi thêm route mới**: `asset-routes.json` chỉ nạp lúc khởi động Studio — nếu Studio đang mở sẵn, cần hardlink/copy file mới vào `temp/_system/remotion/public-*` đang chạy hoặc reload lại Studio.
