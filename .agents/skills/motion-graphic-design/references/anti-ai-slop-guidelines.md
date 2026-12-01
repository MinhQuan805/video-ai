# Anti-AI Slop Guidelines for Motion Graphics & Video Direction
*(Đúc kết từ Triết lý Impeccable Design, Taste-Skill 2.5 & Apple Design Grammar)*

Tài liệu này là bộ tiêu chuẩn kiểm duyệt và loại bỏ triệt để **"AI Slop"** (thiết kế rẻ tiền, màu mè, rác thị giác, nhồi nhét chữ và emoji) trong toàn bộ quy trình thiết kế Motion Graphic và biên tập video bằng Remotion.

---

## 🚫 1. Bảng Nhận Diện & Loại Bỏ 5 Dạng "AI Slop" Kinh Điển

| Dạng AI Slop | Biểu Hiện Đặc Trưng (Cấm) | Chuẩn Mực Taste-Skill / Impeccable (Bắt Buộc) |
|---|---|---|
| **1. Text & Label Slop** | • Nhồi nhét cả câu thoại hoặc checklist vào card.<br>• Bộ 3 lặp từ ngớ ngẩn: **Eyebrow + Headline + Subtitle + Caption** cùng đọc lại 1 nội dung.<br>• Tự bịa tag rác: `HOT`, `PROMPT VIP`, `BÍ TRUYỀN`, `100% CHUẨN GU`. | • **Luật 1–3 từ khóa:** Nhãn trong graphic chỉ chứa tối đa 1–3 từ định danh (vd: `QUY TRÌNH`, `DỮ LIỆU THÔ`).<br>• **Bỏ hoàn toàn Eyebrow & Headline thừa:** Khán giả đã nghe voiceover và đọc phụ đề karaoke. Graphic chỉ hiển thị cơ chế hoặc vật thể.<br>• **Không tự bịa chữ:** Mọi chữ xuất hiện phải có mục đích cấu trúc rõ ràng. |
| **2. Emoji & Icon Slop** | • Dùng emoji làm bullet list hoặc sticker nảy (🔥, 🚀, 💡, ⏱️, 🔴).<br>• Dùng 4-5 icon khác style, bóp méo tỷ lệ, viền màu mè. | • **CẤM 100% EMOJI:** Tuyệt đối không dùng emoji trong video công nghệ / motion graphic.<br>• **Vector tối giản:** Chỉ dùng đúng 1 icon Font Awesome chính hãng (`<FaIcon icon="..." />`) hoặc logo SVG chính thức (`public/icon/`).<br>• Giữ icon đơn sắc đồng bộ màu mực hoặc màu nhấn accent. |
| **3. Fake Specifics & Stat Slop** | • Tự bịa số liệu giật gân: `+3 giờ/ngày`, `99% thành công`, `10,000+ teams`, `3x faster`, `Batch No. 047`.<br>• Vẽ thanh progress bar hoặc badge giá tiền không có trong kịch bản. | • **Chỉ dùng số liệu có thật từ Script:** Nếu kịch bản không nhắc đến con số cụ thể, tuyệt đối không tự chế ra số để "làm đẹp layout".<br>• Trình bày số liệu trung thực, gắn liền với ngữ cảnh thực tế. |
| **4. Color & Glow Slop** | • Phối màu cầu vồng (xanh lá + đỏ + vàng + tím + xanh dương cùng lúc).<br>• Gradient neon bão hòa quá mức, đổ bóng đen sì gắt gỏng, hiệu ứng phát sáng (glow) mù mịt. | • **Quy tắc 2-3 Màu Khắc Kỷ (Color Restraint):**<br>  - 1 Màu nền Canvas trung tính (`#FAF8F5` Paper hoặc `#0F172A` Dark).<br>  - 1 Màu mực chữ Carbon (`#1A1816` hoặc `#F8FAFC`).<br>  - **Tối đa 1 Màu Nhấn Accent duy nhất** (`#C6532A` cam đất hoặc `#0071E3` xanh Apple).<br>• Đổ bóng 2 tầng khuếch tán cực mềm, viền mỏng tinh tế (1–1.5px). |
| **5. Motion Jitter & Sluggish Slop** | • Lò xo nhún nhảy tưng bừng như đồ chơi trẻ em (`damping` quá thấp, tail dao động vô tận).<br>• Toàn bộ phần tử trên màn hình cùng lắc lư, bồng bềnh (`continuousFloat` trên mọi layer) gây chóng mặt. | • **Lò xo giảm xóc cao (Critically Damped Springs):** `damping: 20-24`, `mass: 0.8-1.0`, `stiffness: 140-180`.<br>• **Đường cong dứt khoát:** Dùng `appleEaseOut` hoặc `mechanicalSnap`.<br>• **Quy luật Động - Tĩnh:** Chuyển động bùng nổ ở hành động chính -> Dừng dứt khoát 100% để người xem đọc (Settled Reading Hold). |

---

## ✂️ 2. Quy Trình "Simplification Pass" (Lọc Bỏ 40% Chi Tiết Thừa Trước Khi Xuất Code)

Theo triết lý của **tasteskill 2.5** và **Dieter Rams ("Less, but better")**, thiết kế đẳng cấp không phải là thêm vào cho đến khi không thể thêm nữa, mà là **lược bỏ cho đến khi không thể bỏ được nữa**.

Trước khi hoàn tất bất kỳ component Remotion nào, bạn **BẮT BUỘC** phải tự chất vấn 5 câu hỏi:
1. **Có emoji nào trong component không?** -> Xóa ngay.
2. **Có headline/subtitle nào đang đọc lại nội dung của phụ đề karaoke không?** -> Xóa bỏ, chỉ giữ lại vật thể thị giác hoặc sơ đồ.
3. **Có badge trang trí rác nào không tham gia vào chuyển động vật lý không?** -> Xóa bỏ.
4. **Màn hình có quá 1 màu nhấn (accent color) không?** -> Đồng bộ lại về 1 mã màu accent duy nhất.
5. **Màn hình có đủ khoảng thở (Negative Space) 40–50% không?** -> Mở rộng khoảng cách, gom cụm các phần tử lại, không để tràn lan ép sát mép khung hình.

---

## 🎯 3. Phân Cấp Khung Hình (Single Focal Point Rule)

Tại bất kỳ thời điểm nào trên màn hình dọc (9:16), người xem chỉ có **1 tiêu điểm duy nhất**:
- **Nếu đang có sơ đồ/ẩn dụ chuyển động:** Sơ đồ là nhân vật chính. Bỏ toàn bộ card phụ, không đẻ thêm 3-4 hộp lồng nhau.
- **Nếu đang có văn bản then chốt:** Chỉ 1 câu hoặc 1 cụm từ đắt giá (tối đa 3 từ), cỡ chữ to rõ, tương phản cao, đứng độc lập.
- **Vùng an toàn phụ đề (Subtitle Zone):** Trục trung tâm hoặc đáy an toàn. Tuyệt đối không để đồ họa hay chữ trang trí tràn vào vùng phụ đề.
