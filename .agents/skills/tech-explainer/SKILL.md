---
name: tech-explainer
description: >-
  Master system for Nick Saraev-style Tech Explainer short-form videos (9:16 vertical, 1080x1920) in Remotion.
  Covers end-to-end automated production: topic extraction from raw speech, autonomous web research,
  capturing screenshots/recordings in MOBILE viewport, 3-layout staging rhythm (50/50 split, full UI motion, full speaker solo),
  smooth Apple-grade motion, and minimalist high-legibility tech storytelling.
---

# Tech Explainer & UI Motion Master System (Phong cách Nick Saraev)

Quy chuẩn thiết kế và sản xuất video ngắn dạng **Tech Explainer / Software Breakdown** (9:16 dọc, 1080x1920, 30fps) lấy cảm hứng từ phong cách của các Creator công nghệ hàng đầu như **Nick Saraev**.

Hệ thống tối ưu hóa cho mục đích: **giải thích công cụ, phần mềm, quy trình code, AI agent một cách trực quan, mạch lạc, thẩm mỹ cao và không lạm dụng hiệu ứng thừa.**

---

## 🎯 1. Phân Tích Bản Sắc Từ Video Mẫu (Nick Saraev DNA)

### A. Nhịp Điệu Chuyển Đổi 3 Bố Cục (The 3-Layout Rhythm)
Tuyệt đối **không giữ một bố cục 50/50 xuyên suốt 30 giây**. Luôn luân phiên 3 trạng thái khung hình:

1. **`split-50-50` (Tỷ lệ 50/50 mở rộng)**:
   - **Nửa trên (`topStageHeight: 1080px`)**: Hiển thị linh kiện UI Motion (logo mascot, GitHub Stars/Forks, bảng so sánh tính năng, danh sách lead scraper, AI coding icons).
   - **Khoảng đệm an toàn**: Card motion graphic phải to rõ, bản rộng từ `840px - 920px`, viền và chân thẻ luôn được hiển thị trọn vẹn, không bao giờ bị cắt lở dở hay tràn đè lên người nói.
   - **Nửa dưới**: Gương mặt người nói (**Speaker / Facecam**) nằm gọn gàng trong khung bo góc mềm mại (`borderRadius: 44px`, viền mỏng và đổ bóng nhẹ).
2. **`ui-full` (Toàn màn hình UI Motion)**:
   - Dùng khi demo ứng dụng web thực tế, cuộn mã nguồn Python hay hiển thị dữ liệu JSON có cấu trúc.
   - Nền tối `#0B0F17` với luồng sáng neon ngang (Ambient glow beam) tạo chiều sâu điện ảnh.
   - Con trỏ chuột vector (`InteractiveCursor`) trượt mượt mà và thực hiện thao tác click nhún nảy (recoil + ripple).
3. **`speaker-full` (Hạn chế tối đa / Không dùng)**:
   - Theo định hướng tinh chỉnh: Tránh cắt sang toàn màn hình mặt người nói vì gây đứt đoạn mạch nội dung kỹ thuật. Ưu tiên giữ bố cục `split-50-50` ổn định.
   - Khi cần nhấn mạnh đồ họa hoặc luồng dữ liệu phức tạp, chuyển sang `ui-full` / `motion-full` với đồ họa nằm cố định ngay giữa màn hình (`justifyContent: 'center'`).

---

## 🔤 2. Hệ Thống Typography Chuẩn Dự Án

Để đảm bảo đồng bộ hoàn hảo với các video trong hệ sinh thái và hỗ trợ 100% dấu tiếng Việt không bị lỗi glyph:

- **Nguồn font**: Kế thừa trực tiếp từ `src/paper-engine/tokens.ts` (`FONTS`):
  - **Tiêu đề chính & Punchlines**: Dùng `FONTS.frauncesNormal` (Fraunces Normal weight 700/800). Đứng thẳng, uy quyền, tinh tế, không dùng font nghiêng gắt hoặc font ngoại lai thiếu dấu.
  - **Phụ đề (Captions) & Nội dung thẻ**: Dùng `FONTS.inter` (Inter weight 600/700/800/900). Cực kỳ sắc nét và dễ đọc trên màn hình điện thoại.
  - **Code & Terminal**: Dùng `FONTS.mono` (`'Fira Code', 'JetBrains Mono', Consolas, monospace`).

```typescript
// Cấu hình theme.fonts chuẩn
import { FONTS } from "../../paper-engine/tokens";

export const theme = {
  fonts: {
    inter: FONTS.inter,
    frauncesNormal: FONTS.frauncesNormal,
    frauncesItalic: FONTS.frauncesItalic,
    caption: FONTS.inter,
  },
};
```

---

## 🇻🇳 2.1. Quy Chuẩn Bản Địa Hóa Tiếng Việt & Địa Điểm Việt Nam (Localization Rule)

Nhằm đảm bảo video gần gũi, dễ hiểu và chuyên nghiệp đối với khán giả Việt Nam:

1. **Ưu tiên tiếng Việt 100% cho giao diện và nội dung hiển thị**:
   - Tất cả tiêu đề (`h1`, `h2`), mô tả, nhãn thẻ (Pill badges), nút bấm thao tác, nhãn cột dữ liệu, trạng thái hoạt động ("Đang mở", "Công khai", "Tìm thấy..."), commit message và thời gian ("3 tháng trước") đều phải hiển thị bằng tiếng Việt chuẩn ngữ pháp, tự nhiên.
2. **Ngoại lệ cho thuật ngữ tiếng Anh phổ biến**:
   - Chỉ giữ nguyên tiếng Anh cho các thuật ngữ chuyên ngành đã trở thành quy ước quốc tế không cần dịch (ví dụ: `lead`, `marketing`, `Docker`, `API`, `Code`, `README.md`, `setup`) và tên riêng thương hiệu công nghệ (`Claude Code`, `Google Maps`, `HubSpot`, `Python`).
3. **Địa điểm, thành phố & dữ liệu mẫu 100% tại Việt Nam**:
   - Mọi dữ liệu demo, ví dụ tìm kiếm (query prompt), tên doanh nghiệp, địa chỉ đường/quận/phường, số điện thoại đều phải là các địa điểm thực tế tại Việt Nam (ví dụ: TP. Hồ Chí Minh, Hà Nội, Đà Nẵng). Tuyệt đối không dùng địa danh nước ngoài (Austin, Texas, San Francisco...) khi video phục vụ người xem Việt Nam.
4. **Bảo toàn bố cục & canh lề an toàn (Safe Margin >= 180px)**:
   - Khi chuyển sang tiếng Việt (chuỗi ký tự thường dài hơn tiếng Anh), phải căn chỉnh `fontSize`, `lineHeight` và `letterSpacing` sao cho không làm vỡ bố cục, không tràn dòng bất hợp lý, và luôn đảm bảo margin hai bên viền trái/phải tối thiểu **180px** trên khung hình dọc 9:16 để tránh bị cắt lẹm trên các dòng điện thoại khác nhau.

---

## 📐 3. Quy Chuẩn Kích Thước Thẻ (Card Sizing & Zero-Clipping Rule)

1. **Độ lớn ưu tiên**:
   - Card motion graphic phải to rõ, chiếm từ **80% - 85% chiều ngang màn hình** (thường rộng `860px - 920px`).
   - Tuyệt đối không để card quá nhỏ, lọt thỏm giữa màn hình gây khó đọc trên thiết bị di động.
2. **Quy tắc không cắt lở dở (Zero-Clipping)**:
   - Toàn bộ card từ phần header, thân nội dung đến đường viền đáy (bottom border) và padding chân thẻ (`paddingBottom: 24px - 28px`) **phải nằm gọn trong vùng hiển thị**.
   - Không được để hàng cuối cùng của bảng bị cắt ngang lưng chừng. Nếu ảnh screenshot có chi tiết thừa ở dưới chân, dùng script cắt tỉa chính xác tại đường kẻ viền đáy trước khi render.

---

## 🌐 4. Quy Trình Tự Động Thu Thập Asset & Code Mạng (Autonomous Web Sourcing)

Tuyệt đối **KHÔNG tự code lại giao diện bằng CSS thô sơ** khi có thể lấy asset thật từ website, tài liệu hoặc GitHub.

### Bước 1: Trích xuất thực thể & công cụ được nhắc tới
Bóc tách từ kịch bản:
- Tên công cụ / framework (ví dụ: `ScrapeGraphAI`, `Claude Code`, `Gemini`).
- Kho mã nguồn GitHub (README, Star history, bảng tính năng).
- Trang tài liệu hướng dẫn (Cookbook, Code examples, API reference).

### Bước 2: Chụp màn hình Mobile Retina qua Playwright
Sử dụng script Playwright với Microsoft Edge headless:
- Viewport chuẩn Mobile: `430x932` (iPhone Retina), `device_scale_factor: 2` hoặc `3`.
- Giao diện Dark mode: `color_scheme: "dark"`.
- Chụp đúng phần tử cần thiết (`clip` hoặc `selector`) để giữ trọn vẹn chất lượng cao nhất.

### Bước 3: Đóng gói Code & Output tài liệu
Khi hiển thị đoạn code thực tế từ trang doc:
- Đặt ảnh chụp code retina vào khung **cửa sổ trình duyệt macOS tối giản** (`width: 880px`, `height: 1180px`, bo góc `24px`).
- Header bar cao 48px với 3 nút điều khiển (đỏ, vàng, xanh) và đường link URL thanh thoát (ví dụ: `docs.scrapegraphai.com/examples`).
- Áp dụng hiệu ứng cuộn mượt mà (`translateY` từ 0px xuống -280px) ăn khớp với lời thoại thuyết minh (từ đoạn code đầu vào sang kết quả JSON gọn gàng).


### Bước 4: Quy Trình Yêu Cầu Người Dùng Chụp Ảnh Reference / Screenshot
Khi một cảnh quay đòi hỏi giao diện thực tế đặc thù, dashboard nội bộ, màn hình ứng dụng có đăng nhập hoặc bằng chứng trực quan mà công cụ tự động không thể chụp được:
- **Nguyên tắc**: Báo danh sách chi tiết cho người dùng chụp giúp ngay từ giai đoạn lập kế hoạch (Stage 1 / Kế hoạch trước duyệt).
- **Yêu cầu kỹ thuật khi báo người dùng**:
  + Tên phân cảnh cần ảnh.
  + Khu vực cần chụp (Full màn hình, Card cụ thể, Viewport Mobile Retina hay Desktop).
  + Chế độ hiển thị (Dark Mode hay Light Mode).
  + Thư mục lưu: `videos/tech-explainer/<video-name>/assets/`.

### Bước 5: Quản Lý Logo Tại Thư Mục `public/icon/` & Quy Trình Báo Thiếu Logo
- Toàn bộ logo vector / PNG chính thức của các công cụ, nền tảng, mạng xã hội được quản lý tập trung tại `public/icon/`.
- **Rà soát logo ngay tại Stage 1**:
  + Bóc tách toàn bộ thương hiệu được nhắc trong kịch bản (ví dụ: Google Maps, Claude, TikTok, Instagram, Facebook, LinkedIn, X/Twitter, YouTube...).
  + Kiểm tra sự tồn tại trong `public/icon/`.
  + Nếu thiếu bất kỳ logo nào: Lập bảng thông báo rõ ràng cho người dùng để người dùng tải về thả vào `public/icon/` (hoặc AI tự dùng Font Awesome / tìm kiếm nguồn SVG chính thức khi có thể).

---

## ⚡ 5. Các Mẫu Chuyển Động Tương Tác Đặc Trưng (Interaction Patterns)

1. **Hiệu ứng gõ phím URL (Typewriter URL Input)**:
   - Dòng URL (ví dụ: `https://competitor.com`) được gõ tuần tự từng ký tự qua `interpolate` từ frame 2 đến frame 22.
   - Nút bấm action (ví dụ: `SCRAPING...`) chuyển sang màu tím nổi bật ngay khi gõ xong.
2. **Danh sách dòng trượt tuần tự (Staggered Data Rows)**:
   - Các dòng kết quả xuất hiện so le (mỗi dòng cách nhau 7 frames).
   - Chỉ số nhảy đếm từ 0 lên giá trị mục tiêu (ví dụ: `184.2K`, `$8.4K`, `342`).
3. **Ô tích chọn nảy trễ (Delayed Checkbox Tick)**:
   - Checkbox tròn màu tím chứa dấu tick trắng `✓` chỉ xuất hiện và nảy lên (`scale` spring) **sau khi số đếm đã dừng khoảng 8 - 10 frames**, tạo cảm giác dữ liệu vừa được hệ thống xác nhận thành công.
4. **Vẽ vệt Highlight cam san hô (Highlighter Brush Overlay)**:
   - Khi cần nhấn mạnh cụm từ trên tài liệu/bảng so sánh (ví dụ: `Open Source vs Managed API`):
   - Tính toán tọa độ chính xác: `left = pad_left + orig_x * scale`, `top = pad_top + orig_y * scale`.
   - Lớp phủ màu cam san hô `#E26543`, `opacity: 0.85`, `borderRadius: 8px`, `mixBlendMode: "screen"`, `boxShadow: "0 0 20px rgba(226, 101, 67, 0.6)"`.
   - Hiệu ứng quét ngang từ trái sang phải bằng `transform: scaleX(progress)` với `transformOrigin: "left center"`.

---

## 🔍 6. Quy Trình Kiểm Duyệt Tĩnh (Static Review Sheet Checklist)

- **Quy tắc bắt buộc**: Mỗi lần cập nhật code hoặc căn chỉnh giao diện, luôn kết xuất bảng ảnh lưới kiểm duyệt:
  ```powershell
  node pipeline/qa/render_tech_explainer_review.mjs
  python videos/tech-explainer/<video-name>/stitch_review.py
  ```
- **Rà soát trên `output/review.png`**:
  1. Card có to rõ không?
  2. Chân card có bị cắt cụt hay chạm người nói không?
  3. Thanh highlight có nằm chuẩn xác trên dòng chữ không?
  4. Font chữ có đúng bộ `Fraunces Normal` & `Inter` đồng bộ không?
  5. Có bất kỳ chữ nào bị lỗi font tiếng Việt không?
- **Quy tắc an toàn**: **Tuyệt đối không render video hoàn chỉnh** cho đến khi người dùng duyệt rõ ràng project/version trong chat.

---

## 🎨 7. Quy Chuẩn Đồ Họa Tinh Chỉnh (Refined Aesthetics & Layout Rules)

Dựa trên thực tế tối ưu từ phản hồi người dùng:

1. **Loại bỏ hoàn toàn Caption trùng lặp (Zero Redundant Captions)**:
   - Không lặp lại câu văn phụ đề bên trong thẻ motion graphic.
   - Lời nói thuộc về phụ đề dưới ngực người nói. Khu vực motion graphic chỉ hiển thị icon, tên định danh cốt lõi (1–3 từ như `MÃ NGUỒN MỞ`, `CÀO DỮ LIỆU`, `TÌM KHÁCH`) hoặc số liệu thực tế (`30.000 sao`).
2. **Đổ bóng mờ dịu, không đậm đen (Subtle Diffused Shadow)**:
   - Tránh bóng đổ đen kịt hoặc quá lớn làm dơ khung hình.
   - Chuẩn bóng đổ mềm mại, tự nhiên: `boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.03)'`.
3. **Bố cục Thẻ Rời cho Nhóm Công Cụ (Individual Cards Staggering)**:
   - Khi giới thiệu danh sách công cụ/mô hình (ví dụ: Claude, Gemini, ChatGPT), **tuyệt đối không nhét chung vào một hộp dài**.
   - Mỗi công cụ nằm trong một thẻ card trắng bo góc độc lập.
   - **Nhịp xuất hiện**: Công cụ chính (Hero / Claude) nằm ở giữa xuất hiện đầu tiên, sau đó 2 công cụ hai bên lần lượt nảy vào (`stagger: 4-6 frames`).
4. **Đường Dẫn & Điểm Neo Thẳng Đều (Continuous Conduits)**:
   - Các dây dẫn cơ học hoặc đường chỉ treo (như con nhện mascot) phải kéo dài liền mạch hết chiều ngang (`width: 100%`).
   - Căn hạ độ cao nằm cân đối ở giữa khoảng trống của nửa trên (giữa mép trên màn hình và ranh giới phụ đề/mặt người nói), icon to rõ, giữ nhãn định danh tinh gọn.


---

## 📐 8. Quy Tắc Chống "Khoảng Trống Thừa" & Kích Thước To Rõ (Compaction & Visual Density Rules)

1. **Tuyệt đối không để các thành phần nằm quá xa nhau (Proximity & Cohesion)**:
   - Khi thiết kế card/danh sách (như Subscriptions, Pricing, Feature breakdown), **tuyệt đối không ép rộng 860px rồi dùng `justify-content: space-between`** tạo ra hố trống 400px vô nghĩa giữa icon/tên và giá tiền.
   - Chiều rộng card phải ôm sát trọng số thị giác (chuẩn `580px - 620px` cho card dạng danh sách).
   - Icon, tên và giá tiền phải nằm gần gũi, tạo thành một khối thông tin thống nhất, mắt lướt qua nắm bắt được ngay.
2. **Kích thước to rõ trên màn hình điện thoại (Mobile Scale Primacy)**:
   - Icon ứng dụng tối thiểu từ `56px - 64px`, bo góc squircle chuẩn.
   - Con số payoff kết quả (ví dụ: `$0`, `11`, `100%`) phải cực to (font size `54px - 92px`), font weight `900`, có hiệu ứng phát sáng neon (`drop-shadow(0 0 16px rgba(56, 189, 248, 0.8))`).
   - **Lược bỏ chi tiết chữ rườm rà**: Bỏ bớt các dòng chú thích nhỏ (như `Adobe • all apps`, `plus plan`) để dồn diện tích cho icon to, tên nổi bật và giá ấn tượng.
3. **Căn giữa màn hình khi tập trung đồ họa (`ui-full` / `motion-full`)**:
   - Khi phân cảnh tập trung cao độ vào đồ họa so sánh (như bảng chi phí Subscriptions $0/mo), card phải được đặt **ngay giữa màn hình** (`top: 50%, transform: translateY(-50%)` hoặc y: 500-1100), ẩn mặt người nói ở nửa dưới để tập trung tối đa sự chú ý của người xem.

4. **Quy tắc luân phiên nhịp điệu (Staging Alternation Rule - Lâu lâu cho scene nằm giữa)**:
   - Tuyệt đối không để liên tục toàn bộ video bị đóng khung ở nửa trên (split-50-50 với mặt người nói ở nửa dưới).
   - Luân phiên xen kẽ: Cứ sau 1–2 cảnh split thì có một cảnh Motion Graphic được đưa ra **chính giữa màn hình** (CenterMotionStage / ui-full), ẩn mặt người nói bên dưới và đẩy phụ đề xuống vùng an toàn đáy (	op: 1540).
   - Các phân cảnh ưu tiên đưa ra giữa màn hình:
     + Cảnh chi phí / payoff số liệu gây shock (ví dụ: Subscriptions /mo).
     + Cảnh sơ đồ luồng hệ thống hoặc kiến trúc nhiều màn hình (ví dụ: Screen flow diagram).
     + Cảnh demo tái tạo sản phẩm chi tiết (ví dụ: 3 điện thoại quét laser rebuild UI).
     + Cảnh biến đổi nhận diện thương hiệu hoàn chỉnh (ví dụ: Brand packaging Slotted).
   - Nhịp điệu luân phiên này tạo khoảng thở thị giác (visual breathing room), ngắt nhịp đơn điệu (pattern interrupt) và tối ưu khả năng giữ chân người xem (audience retention) chuẩn Nick Saraev.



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

---

## 🍏 9. Nguyên Tắc Apple Design Cho Tech Explainer (Emil Kowalski & Dick Wu System)

Nhằm nâng cấp chất lượng thẩm mỹ từ video công nghệ thông thường lên chuẩn cao cấp của Apple (theo triết lý của Emil Kowalski và Dick Wu), toàn bộ các cảnh trong video phải tuân thủ nghiêm ngặt 5 nguyên tắc sau:

1. **Toán học Bo góc Lồng nhau (Nested Border Radii Rule)**:
   - Góc bo của phần tử bên trong **bắt buộc** phải tuân theo công thức:
     $$r_{\text{inner}} = \max(0, r_{\text{outer}} - \text{padding})$$
   - Tuyệt đối không để card ngoài bo 24px, padding 16px mà các pill hoặc ảnh con bên trong cũng bo 24px (sẽ làm góc bị lệch tâm thị giác).

2. **Chất liệu Frosted Glass & Ánh sáng Specular Highlight**:
   - Thẻ kính mờ áp dụng: `backdrop-filter: blur(20px) saturate(180%)`.
   - Viền thẻ tinh tế: `border: 1px solid rgba(226, 232, 240, 0.8)` hoặc `border: 1px solid rgba(255, 255, 255, 0.12)`.
   - Đổ bóng 2 tầng kèm specular inset: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 20px 50px rgba(0, 0, 0, 0.08)`.

3. **Vật lý Lò xo Giảm xóc Chuẩn Apple (Critically Damped Springs - No Clown Jitter)**:
   - Tuyệt đối không để animation có dao động đuôi kéo dài, rung lắc kiểu đồ chơi.
   - Mọi entrance spring dùng tham số: `{ damping: 20, mass: 0.8, stiffness: 140 }` hoặc `{ damping: 24, mass: 0.7, stiffness: 220 }`.
   - Xuất hiện (Enter): Luôn giảm tốc mượt mà (**Decelerate**). Biến mất (Exit): Luôn tăng tốc lao ra (**Accelerate**).

4. **Phân cấp Typography & Tương phản Màu sắc (SF Pro / Inter Hierarchy)**:
   - Chữ chính (Primary): `#1D1D1F` (Light) hoặc `#F5F5F7` (Dark), trọng lượng 800/900, `letter-spacing: -0.02em`.
   - Chữ phụ (Secondary / Subtitles): `#86868B`, trọng lượng 600.
   - Metadata / Timestamps: `#A1A1A6`, font monospace hoặc tabular numbers (`fontVariantNumeric: 'tabular-nums'`).

5. **Nhịp điệu Thác nước So le (Waterfall Stagger)**:
   - Các danh sách (hàng thư mục, danh sách lệnh, các dòng tính năng) xuất hiện so le từ 2–3 frame (60–90ms).
   - Biên độ dịch chuyển ngắn (`translateY: 15px -> 0px` hoặc `translateX: -20px -> 0px`), kết hợp `scale: 0.96 -> 1.0` tạo cảm giác lắp ghép tinh xảo như phần cứng Apple.


---

## 🧩 10. Ưu Tiên Đổi Mới & Tái Sử Dụng Thông Minh (Creativity-First with Smart Reuse)

- **Nguyên tắc cốt lõi: Luôn ưu tiên sự đổi mới và concept sáng tạo**. Mỗi video cần có linh hồn và ẩn dụ thị giác riêng biệt. Hoàn toàn khuyến khích tự do thiết kế, tạo mới và code các visual components độc đáo theo sát nhịp kể của kịch bản.
- **Tái sử dụng thông minh (Smart Reuse)**: Cái nào đã làm tốt và phù hợp thì tận dụng lại. Đối với các thành phần cơ bản hoặc lặp lại (như Code Terminal, Quét màn hình điện thoại, Hóa đơn gạch giá, Thanh Spotlight, Cửa sổ Finder...), hãy import trực tiếp từ `src/motion-library/` và tùy biến qua `props` để tiết kiệm thời gian và đảm bảo độ mượt mà.
- **Vòng lặp tiến hóa thư viện**: Sau khi sáng tạo xong một linh kiện mới mẻ, nếu thấy có thể tái sử dụng cho các video tương lai, hãy trích xuất và tham số hóa để đưa vào `src/motion-library/`, giúp thư viện ngày càng phong phú.

| Phân Cảnh / Ý Đồ Kịch Bản | Linh Kiện Thư Viện Chuẩn (`src/motion-library/`) | Props Tuỳ Biến Chính |
| :--- | :--- | :--- |
| **Gõ lệnh CLI / Code Terminal** | `TerminalSimulator` (từ `code-terminal`) | `commands`, `theme="dark"`, `font`, `glow` |
| **Review / So sánh Diff mã nguồn** | `CodeDiffWipe`, `CodeReveal`, `CodeAccordion` | `beforeCode`, `afterCode`, `language="typescript"` |
| **Cấu trúc Thư mục Kho Code** | `FileTreeReveal`, `GithubRepositoryTree` | `files`, `repoName`, `author`, `lastUpdated` |
| **Quét / Tái tạo Màn hình Mobile** | `ScreenScanPhone` | `phoneScreens`, `scanColor="#0066FF"`, `laserProgress` |
| **Bảng Giá / Gói Đăng Ký App** | `SubscriptionPricingTable` | `planName="Pro"`, `price="$0"`, `features=[]` |
| **Bảng Hóa Đơn Chi Phí (Gạch bỏ)** | `SubscriptionBillCard` | `items=[]`, `totalAmount="$0/mo"`, `isStrikethrough=true` |
| **Danh Mục Kỹ Năng / Plugins** | `ElevenSkillsCard`, `ConnectorCatalogPanel` | `skills=[]`, `connectors=[]`, `activeSkillIndex` |
| **Tìm Kiếm / Spotlight Pill** | `GoogleSearchPillBar`, `PromptInputBar` | `queryText`, `icon="google"`, `badge="Yours"` |
| **Chat Nhập Lệnh Prompt** | `ClaudeChatInputBar` | `inputText`, `attachment="prompt.txt"`, `isTyping=true` |
| **Sơ Đồ Luồng / System Flow** | `ScreenFlowDiagramCard` | `stages=[]`, `activeNodeIndex`, `arrowColor` |
| **Đóng Gói / Nhận Diện Thương Hiệu** | `UiBrandCard` (`motion-ui-brand`) | `brandName`, `brandTagline`, `primaryColor`, `logoUrl` |
| **Thông Báo / Rung Chấn Điện Thoại** | `PhoneNotificationBezel` | `notifications=[]`, `shakeIntensity`, `dynamicIslandText` |
| **Hồ Sơ Dữ Liệu / Phân Mảnh** | `CustomerDossier`, `StackedQueryCards` | `questions=[]`, `badgeText`, `staggerDelay=6` |

> [!IMPORTANT]
> **Quy tắc Generic Props**: Mọi component trong thư viện được thiết kế dùng chung vĩnh viễn cho tương lai. Tuyệt đối không hardcode các từ khoá gắn với một video cụ thể (như `Replica`, `11-skills`, `Claude Code`) vào component của thư viện; tất cả đều truyền từ `props` của scene.

---

## 🏷️ 11. Chuẩn Hóa Đặt Tên Composition & Thư Mục Remotion Studio

Để thanh điều hướng Remotion Studio luôn ngăn nắp, phân cấp khoa học và nhất quán:

1. **Quy ước Định danh (Composition ID)**:
   - Cú pháp bắt buộc: **`<dạng-video>-YYYY-MM-DD`** (sử dụng 2 chữ số cho tháng và ngày có số 0 đứng trước).
   - Ví dụ:
     + `tech-explainer-2026-11-5`
     + `paper-2026-11-04`
     + `ranking-2026-10-25`
     + `vox-2026-10-24-cutout`
2. **Gom Nhóm Vào Thư Mục `<Folder>` trong `src/Root.tsx`**:
   - Mọi composition phải nằm trong thẻ `<Folder name="...">` theo thể loại:
     + `<Folder name="Tech-Explainer">`: Chứa các video Tech Explainer & UI Motion.
     + `<Folder name="Paper-Editorial">`: Chứa các video phong cách Paper Minimal Editorial.
     + `<Folder name="Ranking">`: Chứa các video Tier List / CRM Ranking.
     + `<Folder name="Vox-Cutout">`: Chứa các video dạng tài liệu cắt dán báo chí.
     + `<Folder name="Motion-Library">`: Chứa các showcase components dùng chung.
3. **Đồng bộ Registry**: Khai báo composition vào `src/videos/registry.ts` để các tool/pipeline render tự động nhận diện.

---

## 🎙️ 12. Kiểm Soát Chính Tả & Khớp Khẩu Hình Tuyệt Đối (Lip-Sync & Spelling Quality Gate)

Tránh hoàn toàn các lỗi sai sót trước khi xuất video:

1. **Rà Soát & Khử Lỗi Chính Tả 100% (Spelling Audit)**:
   - Transcription từ Whisper thường bị nhầm lẫn từ đồng âm hoặc sai dấu tiếng Việt (ví dụ: *nhân bản* thành *phiên bản*, *kho mã nguồn* thành *kho ứng dụng*, *dịch ngược* thành *dịch chuyển*).
   - **Bắt buộc**: Trước khi dựng scene hoặc render, phải mở `captions.json` và đối chiếu từng từ với văn bản gốc tại `script.md`. Nếu phát hiện sai lệch, sửa trực tiếp vào `captions.json` để phụ đề hiển thị chuẩn xác không tì vết.
2. **Đồng Bộ Khẩu Hình Chuẩn Xác (Zero-Stutter Lip-Sync)**:
   - Frame rate video luôn khóa cứng ở **30fps**.
   - Mặt người nói (talking head) phải khớp từng mili-giây với âm thanh thuyết minh, không bao giờ được nhanh hơn hoặc chậm hơn tiếng nói.
   - Khi tách phông nền (`rembg` / AI matting), xuất ra chuỗi video mờ/trong suốt chất lượng cao, **xóa sạch phông nền cũ, không để sót viền halo hay phông nền sót lại**.
   - Render với codec All-Intra / H.264 CRF 18, concurrency = 2 để không bị gián đoạn hay rớt khung hình (drop frames).

---

## 🎨 13. Chuẩn Độ Trung Thực Màu Sắc Xuất Video (Color Space Fidelity)

Để video xuất ra có màu sắc sống động, trùng khớp 100% với những gì hiển thị trên Remotion Studio localhost:

- **Bắt buộc cấu hình tham số Render**:
  - `colorSpace`: `'bt709'` (chuẩn màu truyền hình & mobile màn hình Retina).
  - `pixelFormat`: `'yuv420p'`.
  - `crf`: `18` (chất lượng hình ảnh thị giác không suy hao).
- Tuyệt đối không render ở chế độ mặc định làm sạm màu, trôi màu hoặc lệch dải tương phản (washed out colors).

---

## ⚡ 14. Quy Trình One-Shot "Import Source Là Ra Thành Quả"

Khi có một video mới, quy trình diễn ra tự động qua 6 bước khép kín:

```mermaid
flowchart TD
    A["📥 1. Intake Source
(script.md + voice.wav/raw.mp4)"] --> B["🎙️ 2. Alignment & Spelling QA
(Whisper forced alignment + fix spelling)"]
    B --> C["📐 3. Scene Breakdown & Layout Rhythm
(3-layout alternation: split-50-50, ui-full centered)"]
    C --> D["🧩 4. Wire Motion Library
(Map scenes with Terminal, PhoneScan, Subscriptions via props)"]
    D --> E["🍏 5. Apply Apple Design & Staging
(Nested radius, frosted glass, SF Pro hierarchy, damped spring)"]
    E --> F["🖼️ 6. Static QA & Render Approval
(Review review.png, lock BT.709 sRGB, export final.mp4)"]
```
