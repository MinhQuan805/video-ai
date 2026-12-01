---
name: b-roll-short-form
description: Master system for professional B-Roll driven short-form videos (9:16 vertical, 1080x1920, 30fps) in Remotion. Covers the dual taxonomy of B-Roll (Snackable Tips vs Paper-to-B-Roll Deep Dive), dynamic multi-clip cutting vs calm looping backgrounds, RemotionUI and Paper Editorial graphics, instant-snap captions, mobile safe areas, and audio engineering.
---

# B-Roll Short-Form Video Master System

Hệ thống tiêu chuẩn sản xuất video ngắn B-Roll chuyên nghiệp (9:16 dọc, 1080x1920 @ 30fps) trong Remotion. Phân biệt rõ rệt **2 trường phái B-Roll** dựa trên bản chất thông tin, cách tiếp nhận và quy trình sản xuất:

1. **Loại 1: B-Roll Kiến Thức Nhanh (Fresh Action & Lifestyle B-Roll)** — Dựng mới độc lập từ kho footage đa cảnh.
2. **Loại 2: B-Roll Tái Sinh Từ Paper (Paper-to-B-Roll Repurposing)** — Kế thừa 100% Motion Graphics từ video Paper, gỡ bỏ mặt người nói, thay nền bằng 1 B-roll loop tĩnh.

---

## 1. Khung Phân Loại & Lựa Chọn Dạng B-Roll (Decision Matrix)

Trước khi dàn dựng, bắt buộc phải phân tích `script.md` và nguồn dự án để xác định chính xác trường phái B-Roll:

| Tiêu chí | Loại 1: B-Roll Kiến Thức Nhanh (Fresh Action B-Roll)<br>*(Điển hình: `2026-11-17`)* | Loại 2: B-Roll Tái Sinh Từ Paper (Paper-to-B-Roll)<br>*(Điển hình: `2026-11-22`)* |
| :--- | :--- | :--- |
| **Nguồn gốc & Quy trình** | **Dựng mới từ đầu (Fresh Build)**: Lựa chọn 5–8 footage B-roll đời thực, thiết kế nhãn tiêu đề và thẻ công nghệ RemotionUI. | **Tái sử dụng (Content Repurposing)**: Lấy lại toàn bộ Scenes & Motion Graphics từ project `videos/paper/<date>`, **gỡ bỏ layer mặt người nói**, thay nền bằng B-roll. |
| **Bản chất nội dung** | Lời khuyên ngắn (Listicle 3–5 tips), mẹo nhanh, thói quen, bài học thực tế dễ hiểu ngay. | Kiến thức khô khan, nghiên cứu học thuật, số liệu đối chiếu, cơ chế thuật toán, cấu trúc logic sâu. |
| **Vai trò B-Roll nền** | **Nhân vật chính thị giác**: Đa nguồn footage (Multi-source), đổi cảnh liên tục 2–4s/lần để đẩy nhịp năng lượng (pacing & retention). | **Phông nền phụ trợ**: 1 footage tĩnh hoặc loop chậm (Single calm loop) làm nền mờ nhằm triệt tiêu nhiễu thị giác. |
| **Vai trò Motion Graphics** | **Nhãn định vị (Anchor Labels)**: Thẻ kính mờ (Frosted Glass), squircle icon hoặc RemotionUI standard, xuất hiện ngắn (2.5–3.5s). | **Hệ thống giải nghĩa trung tâm (Paper Editorial)**: Giữ trọn bộ biểu đồ, tài liệu PDF, dấu mộc stamp, thước đo, sơ đồ blueprint. |
| **Khoảng thở B-Roll thuần** | **Bắt buộc có (3–5s pure B-roll)** giữa các đồ họa để người xem ngắm cảnh quay thực tế. | **Hầu như không**: Đồ họa dẫn dắt thông tin liên tục xuyên suốt theo từng luận điểm chứng minh. |

---

## 2. Chi Tiết Loại 1: B-Roll Kiến Thức Nhanh (Action & Lifestyle B-Roll)

Áp dụng cho các kịch bản dạng danh sách (listicle), mẹo nhanh, bài học thực tế, nhịp điệu dồn dập, truyền cảm hứng hành động.

### 2.1. Nguyên tắc Thời lượng & Nhịp độ B-Roll (Clip Duration & Pacing)
Thời lượng của từng đoạn B-roll được tính toán chính xác theo mục đích truyền tải trên dòng thời gian:
* **Phủ trên Voiceover / Lời thoại (Overlaying Narration):**
  * Kéo dài **3 đến 5 giây mỗi clip**.
  * Mục đích: Minh họa trực quan luận điểm của người nói mà không làm người xem bị phân tâm khỏi mạch nội dung chính.
* **Đoạn dựng nhanh / Năng lượng cao (Upbeat Montages - Giữa các phân đoạn):**
  * Kéo dài **1.5 đến 2.5 giây mỗi clip**.
  * Mục đích: Tạo tiết tấu dồn dập, chuyển cảnh sắc nét, giữ retention cao và chống cảm giác hình ảnh bị trôi chậm chạp.
* **Đoạn chiêm nghiệm / Thư giãn (Slow, Reflective or Atmospheric Montages):**
  * Kéo dài **4 đến 6 giây mỗi clip**.
  * Mục đích: Tạo khoảng thở tự nhiên (breathing room) sau các phân đoạn dày thông tin hoặc khi chuyển giao giữa các luận điểm lớn.

### 2.2. Tuyển chọn & Đa dạng hóa Footage (Zero Duplication & Sequencing)
* **100% Không lặp lại clip (Zero Duplication Rule):**
  * Tuyệt đối không tái sử dụng cùng một file video B-roll nhiều lần trong một video ngắn (< 60s). Cần chuẩn bị từ 5 đến 8+ footage khác nhau.
  * Mỗi chuyển cảnh phải mang đến một góc máy, bối cảnh, hành động hoặc chi tiết hoàn toàn mới.
* **Khớp ngữ cảnh hành động với sắc thái lời thoại (Semantic Context Mapping):**
  * *Hành động tập trung / Thực thi chi tiết:* Sử dụng góc Cận cảnh (Macro/Detail) — bàn tay thao tác gõ phím, màn hình hiển thị code/công cụ, bàn làm việc.
  * *Tư duy / Phân tích / Chiến lược:* Sử dụng góc Trung cảnh (Medium) — nhân vật ngồi suy ngẫm, đọc sách, quan sát, đối chiếu thông tin.
  * *Không gian mở / Thư giãn / Đột phá:* Sử dụng góc Toàn cảnh (Wide) — không gian ngoài trời, ban công, cây xanh, uống nước giải lao, ngắm cảnh.
  * *Tiến về phía trước / Về đích / Kết bài:* Sử dụng chuyển động tiến tới (Forward Motion) — đi bộ ngoài đường, chạy bộ bứt tốc, di chuyển dứt khoát.
* **Quy tắc Chuyển góc máy (Cut Match & Camera Grammar):**
  * **Hard Cut làm chuẩn:** Mặc định chuyển cảnh B-roll là Hard Cut (cắt dứt khoát), không dùng hiệu ứng chuyển cảnh lòe loẹt (spin, wipe, glitch) làm mất đi vẻ chân thực, điện ảnh.
  * **Đổi cỡ cảnh liên tục:** Luân chuyển linh hoạt giữa Toàn cảnh ➔ Cận cảnh ➔ Trung cảnh. Tránh đặt 2 clip có cùng góc máy và cùng trang phục cạnh nhau để tránh hiện tượng Jump Cut thô thiển.
* **Chuyển động máy quay giả lập (Subtle Push-in / Ken Burns):**
  * Với các clip B-roll tĩnh, áp dụng hiệu ứng zoom rất nhẹ từ `scale: 1.0` ➔ `1.03 - 1.04` bằng `interpolate(frame, ...)` để khung hình luôn có hơi thở điện ảnh sống động.
* **Timeline liền mạch 100% (Zero Black Gap):** Các `Sequence` B-roll kế tiếp nhau phải liên tục từng frame (`from` của clip sau nối tiếp ngay lập tức với `from + duration` của clip trước), tuyệt đối không để hở khoảng trống đen.

### 2.3. Motion Graphics Chuẩn RemotionUI (Theme Trắng Sáng & Kính Mờ)
* **Ngôn ngữ thiết kế RemotionUI:**
  * **Theme màu trắng sáng làm chủ đạo (`#FFFFFF`)**: Sử dụng các card/panel màu trắng tinh khiết hoặc xám nhạt (`#F8FAFC`).
  * **Thẻ Kính Mờ (Frosted Glass Card):** `backgroundColor: 'rgba(255, 255, 255, 0.85)'`, `backdropFilter: 'blur(20px)'`, viền sáng thanh mảnh `border: '1px solid rgba(255, 255, 255, 0.4)'`.
  * **Bo góc Squircle mượt mà:** Bán kính bo góc chuẩn (`borderRadius: 24px - 32px`).
  * **Bóng đổ nổi khối (Soft Elevation Drop-Shadow):**
    ```css
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28), 0 4px 12px rgba(0, 0, 0, 0.12);
    ```
    tách bạch rõ ràng đồ họa với cảnh nền B-roll nhiều chi tiết phía sau.
  * **Vật lý Spring mượt mà:** Dùng `spring({ fps, config: { damping: 14, stiffness: 120, mass: 0.8 } })` cho mọi chuyển động vào/ra, tránh giật lag hoặc quá nhanh.
* **Quy tắc Bắt buộc về Icon (Icon Sourcing Rule):**
  * **100% ICON LẤY TỪ THƯ MỤC `/public/icon/` HOẶC FONT AWESOME (`<FaIcon icon="..." />`):** Tuyệt đối không tự vẽ SVG thủ công trong code component.
  * Thư mục `/public/icon/` là kho tài sản thương hiệu trung tâm của toàn dự án. Mọi icon thương hiệu, công cụ hay công nghệ mới cần được tải file PNG độ nét cao vào `/public/icon/` trước khi import.
* **Thẻ Icon Trang trí (Decorative White Icon Cards):**
  * Khi âm thanh nhắc đến các công nghệ/thương hiệu cụ thể: hiển thị thẻ icon tương ứng.
  * Bọc icon trong **card trắng bo tròn (White Squircle Card)**: kích thước ~80x80px đến 88x88px, nền trắng `#FFFFFF`, bo góc 24px, đổ bóng nổi.
  * **Thuần icon trang trí (không kèm chữ):** Chỉ hiển thị hình ảnh icon chuẩn từ `/public/icon/`, không kèm chữ rườm rà gây xung đột thị giác với caption và tiêu đề.
* **Tỷ lệ hiển thị & Khoảng thở thị giác (Visual Pacing):**
  * Motion graphic chỉ xuất hiện ngắn gọn từ **2.5s đến 3.5s** (vừa đủ để truyền tải ý niệm thị giác).
  * **Luôn có từ 3 đến 5 giây B-roll thuần khiết (Pure Uncut B-Roll)** tiếp nối sau mỗi đồ họa để video có khoảng thở, không bị nhồi nhét đồ họa liên tục.

---

## 3. Chi Tiết Loại 2: B-Roll Tái Sinh Từ Paper (Paper-to-B-Roll Repurposing)

Áp dụng khi tái chế (repurpose) nội dung từ video Paper có sẵn (`videos/paper/<date>`) thành một phiên bản B-roll hoàn chỉnh không lộ mặt người nói.

### 3.1. Quy Trình Chuyển Đổi Kế Thừa (Repurposing Pipeline)
1. **Loại bỏ hoàn toàn layer khuôn mặt (Strip Facecam/Speaker):**
   * Trong component video (ví dụ `BRollVideo1122.tsx`), bỏ các thẻ `<OffthreadVideo>` chứa mặt người nói.
   * Toàn bộ các cảnh có logic ẩn/hiện người nói (`isSpeakerVisible`) được chuẩn hóa về hiển thị 100% Motion Graphics ở trung tâm màn hình.
2. **Lồng lớp B-Roll nền tĩnh lặp lại (Calm Looping Background):**
   * Sử dụng đúng **1 footage video B-roll trung tính** (bàn làm việc, góc máy tĩnh, ánh sáng dịu) lặp lại (`Loop`) xuyên suốt từ frame 0 đến hết video:
     ```tsx
     <AbsoluteFill style={{ overflow: 'hidden' }}>
       <Loop durationInFrames={165}>
         <OffthreadVideo
           src={staticFile('videos/b-roll/<video-name>/b-roll.mp4')}
           muted
           style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
       </Loop>
     </AbsoluteFill>
     ```
   * *Mục đích:* Khán giả đang tiếp thu kiến thức học thuật khô khan, nền tĩnh lặp chậm giúp loại bỏ mọi xao nhãng thị giác (minimize cognitive load).
3. **Kế thừa 100% Motion Graphics của Paper Editorial:**
   * Giữ nguyên các component `Scene01`, `Scene02`, ... đã được đầu tư thiết kế tỉ mỉ từ video Paper gốc.
   * Bọc layer Motion Graphics trong `AbsoluteFill` có hiệu ứng nổi khối nhẹ:
     ```tsx
     <AbsoluteFill
       style={{
         filter: 'drop-shadow(0 14px 34px rgba(0, 0, 0, 0.35))',
         pointerEvents: 'none',
       }}
     >
       {/* Các Sequence chứa Scene01Hook, Scene02DeepMindPaper, v.v. */}
     </AbsoluteFill>
     ```

### 3.2. Bộ Linh Kiện Giải Nghĩa Trung Tâm Được Kế Thừa
* **Tài liệu & Báo cáo học thuật:** Tờ giấy PDF abstract, hiệu ứng zoom đoạn văn bản trích dẫn, con dấu đóng mộc đỏ (`93% CHUẨN XÁC`).
* **Số liệu thống kê & So sánh:** Biểu đồ cột kép (Dual Bar Chart) có nảy lò xo damped, bộ đếm số tăng tốc (`Counter 0 -> 61.000`).
* **Phân tích nhịp điệu & Cấu trúc:** Thanh nhịp điệu (Rhythm Pills: câu dài lan man vs. câu ngắn súc tích), sơ đồ cây (Tree Mindmap / Blueprint) thể hiện tư duy dàn bài gốc.
* **Nguyên tắc Tối giản chữ (Zero-Text-Clutter):** Dù nội dung khô khan, các thẻ đồ họa kế thừa vẫn phải tuân thủ quy tắc 1–3 từ khóa/nhãn, dùng chuyển động và hình khối để trực quan hóa khái niệm.

---

## 4. Vùng An Toàn & Bố Cục Di Động (Mobile Safe Areas)

Áp dụng tuyệt đối cho cả 2 loại B-Roll trên khung hình 1080x1920:

* **Top Margin (≥ 320px):** Tránh thanh trạng thái điện thoại (pin, sóng, giờ), camera đục lỗ/tai thỏ, nút Live, thanh tìm kiếm.
* **Bottom Margin (≥ 480px):** Tránh thanh thông tin `@username`, caption mô tả, tên bài hát và thanh điều hướng dưới cùng.
* **Right Margin (≥ 130px – 150px):** **CỰC KỲ QUAN TRỌNG:** Tránh toàn bộ cột nút tương tác cố định của TikTok/Instagram: Avatar follow, nút Tim/Like + số đếm, nút Bình luận, Bookmark, Share và đĩa nhạc xoay tròn.
* **Left Margin (≥ 120px):** Giữ cân đối thị giác đối xứng hai bên với lề phải.
* **Cột Nội Dung An Toàn (Central Safe Column):** Chiều rộng tối đa cho mọi card đồ họa/tiêu đề/phụ đề là **800px – 840px** (căn giữa trục ngang $X = 540px$).

---

## 5. Tiêu Đề Phân Đoạn & Phụ Đề Chuẩn B-Roll

### 5.1. Tiêu Đề Phân Đoạn (Step / Section Title)
* **Font chữ:** Montserrat (Black 900), màu trắng tinh khiết (`#FFFFFF`).
* **Đổ bóng 3 lớp chống chìm chữ (Anti-Washout Drop Shadow):** Để chữ trắng không bị chìm/cháy khi nền B-roll là bầu trời sáng, ánh nắng chói hoặc tường trắng:
  ```css
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85), 0 6px 24px rgba(0, 0, 0, 0.70), 0 0 18px rgba(0, 0, 0, 0.60);
  ```
* **Vị trí & Cỡ chữ:** Cỡ **80px – 84px**, `maxWidth: 840px`, đặt ở 1/3 phía trên màn hình (`top: ~340px`), Sentence Case (không ALL CAPS thô cứng).
* **Thời lượng:** Xuất hiện dứt khoát đầu phân đoạn, tồn tại 2.0s – 2.5s rồi biến mất mượt mà.

### 5.2. Phụ Đề Tức Thì (Instant-Snap Captions)
* **Độ dài chunk:** Giới hạn **2 đến 3 từ mỗi chunk** (tối đa 4 từ khi ngắt câu bắt buộc).
* **Hiệu ứng Instant Snap:** Cả cụm từ xuất hiện cùng lúc, **tuyệt đối không dùng fade-in từng chữ hay karaoke nhảy chữ** vì gây rối mắt trên nền B-roll.
* **Vị trí & Typography:** Đặt tại `top: 1280px` (`bottom: 640px`), cỡ chữ `64px – 70px`, font Montserrat hoặc Inter đậm 900.
* **Đổ bóng chữ đậm:**
  ```css
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.95), 0 2px 6px #000000, 0 0 16px rgba(0, 0, 0, 0.9);
  ```

---

## 6. Thiết Kế Âm Thanh & Xử Lý Tiếng Nói (SFX & Audio Engineering)

* **Nguyên tắc Mặc định (Clean Audio First):** Mặc định video B-roll ưu tiên voiceover thuần khiết, trong trẻo, không chèn âm thanh nền hay SFX nếu người dùng không yêu cầu.
* **Khi được yêu cầu chèn SFX (Optional SFX):**
  * Chỉ chèn âm thanh tại các điểm nhấn cấu trúc quan trọng (khoảng 4 - 6 hiệu ứng cho toàn video 60s), không chèn liên tục gây chói tai.
  * Âm lượng chuẩn nghe rõ: `volume = 0.50 – 0.65` (-6dB so với voiceover).
  * Tiêu đề phân đoạn xuất hiện: `public/sfx/ui/mouse-click.wav` (`volume = 0.65`, duration 15f) hoặc tiếng chuông ding. Tránh tiếng gió whoosh.
  * Thẻ icon nảy lên: `public/sfx/pops/pop-bubble.wav` (`volume = 0.50`, duration 20f).
  * Điểm nhấn thành tựu: `public/sfx/alerts/success-ting.wav` (`volume = 0.50`, duration 45f).
* **Cắt Lọc Khoảng Lặng Thừa (Dead Air Trimming):**
  * Tự động cắt khoảng lặng mở đầu (> 0.5s) và kết thúc (> 1s).
  * Thu gọn các khoảng ngập ngừng hoặc thở dài giữa các đoạn (khoảng ngắt > 1.5s rút gọn về 0.4s – 0.5s tự nhiên).
* **Forced Re-alignment:** Luôn tính toán lại offset và căn chỉnh lại timestamps trong `captions.json` và `timing.txt` sau khi cắt tỉa audio.

---

## 7. Quy Trình Kiểm Định & Xuất Bản (QA & Delivery)

1. **Kiểm tra Timeline:** Đảm bảo 0 frame đen giữa các sequence B-roll (chạy `tools/check_timeline.py`).
2. **Ảnh Review Grid 9 Khung Hình:** Tạo và xem lại `output/review.png` một lần sau mỗi lần dựng để đánh giá tổng thể bố cục, safe area và typography.
3. **Phê Duyệt Trong Chat:** Tuyệt đối chỉ xuất video `.mp4` khi người dùng duyệt rõ ràng trong chat.
4. **Quy ước xuất file:** Render tập trung vào thư mục `output/<YYYY-MM>/ai-final/<YYYY-MM-DD>.mp4`.
