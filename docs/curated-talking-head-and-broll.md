# Hướng Dẫn Kỹ Thuật: Talking Head Curated & Multi-Cam B-Roll Curated

Tài liệu này chuẩn hóa 2 thể loại video tinh gọn mới (được trích xuất và phân tích trực tiếp từ 2 video mẫu), giúp loại bỏ hoàn toàn gánh nặng dựng motion vẽ tay 17 scenes quá nặng của hệ paper cũ.

---

## 1. So Sánh Với Hệ Paper Truyền Thống

| Tiêu chí | Hệ Paper Cũ | Talking Head Curated (Sample 2) | Multi-Cam B-Roll Curated (Sample 1) |
| :--- | :--- | :--- | :--- |
| **Góc nhìn / Nền** | Mặt phẳng bàn mô phỏng giấy vẽ | Video camera người nói trực diện (Full/Crop) | Chuỗi clips B-roll nhiều góc máy thay đổi liên tục |
| **Mật độ đồ họa** | Rất dày, chuyển động liên tục từng câu | **Tinh gọn, chọn lọc**: Chỉ xuất hiện tại ý chính | **Tinh tế**: Card nổi trung tâm xuất hiện khi có thực thể |
| **Vị trí Motion** | Toàn màn hình | **Vùng ngực/bụng (Lower-Chest)**, không che mặt | **Trung tâm màn hình (Center Float)** |
| **Phụ đề** | Dynamic karaoke / typewriter | Pill mờ thanh lịch, font serif trang nhã | **Chữ trắng fade-in từng từ/cụm**, keyword màu vàng |
| **Độ tự động hóa** | Cần code vẽ tay từng scene | Tự động sinh badge / tag từ transcript | **Tự động match B-roll theo voice + auto asset** |

---

## 2. Thể Loại 1: Talking Head Curated (Hệ Video 2)

### A. Triết lý thiết kế
- Khuôn mặt và biểu cảm của người nói là **trọng tâm thị giác cao nhất**.
- Tuyệt đối **không đặt motion graphics lên mặt hoặc đầu**.
- Khu vực hiển thị an toàn: **Vùng ngực và bụng (`y: 1080px -> 1560px`)**.
- Phong cách: Frosted glass (kính mờ), thẻ bo góc bo tròn mềm mại (squircle / pill), icon FontAwesome nhỏ (ngôi sao, checkmark), typography serif/sans cao cấp.

### B. Các Component Remotion (`src/visual-systems/talking-head-curated/`)
1. `<TalkingHeadLayout videoSrc="...">`:
   - Lớp nền là video camera người nói.
   - Thêm dải gradient vignette nhẹ ở 1/3 dưới để tăng tương phản chữ mà không làm tối mặt.
2. `<LowerChestCard>`:
   - **Mode `dual-tag`**: Thẻ kính mờ lớn, bên trái là ảnh thumbnail vuông bo tròn (sản phẩm, nhân vật) có badge icon nổi, bên phải là 2 thẻ tag bo tròn xếp dọc (như frame Labubu).
   - **Mode `single-pill`**: Thẻ viên thuốc đơn giản có icon checkmark tròn bên trái (như frame "Không cần sản phẩm mới").
3. `<NumberedListCard>`:
   - Xuất hiện khi cần liệt kê 1, 2, 3 (như frame "1. Hồi hộp", "2. Sưu tập").
   - Các dòng card mờ xếp tầng với số đếm tròn bo viền nổi bật.
4. `<SubtleCaption>`:
   - Dòng phụ đề mờ nhẹ nhàng đặt ở phía trên thẻ card, chữ thanh mảnh tinh tế.

---

## 3. Thể Loại 2: Multi-Cam B-Roll Curated (Hệ Video 1)

### A. Triết lý thiết kế
- Tránh góc máy đơn điệu hoặc lặp lại (loop) 1 clip duy nhất.
- Luân phiên thay đổi giữa các góc máy:
  - **Làm việc / Tập trung (`working`)**: Ngồi trước laptop, góc nghiêng qua vai, cận cảnh bàn tay gõ phím.
  - **Di chuyển (`walking`)**: Đi bộ, dạo phố, góc quay chân thực.
  - **Năng động / Thể thao (`running`, `sports`)**: Vận động ngoài trời, rèn luyện thể chất.
  - **Trò chuyện (`talking`)**: Thảo luận, trao đổi, kết nối.
- Mỗi shot kéo dài **2.5s - 4.8s** kết hợp chuyển động camera điện ảnh nhẹ (Ken Burns slow zoom/pan).
- Thẻ minh họa trung tâm (**Center Float Card**): Bo góc 24px, đổ bóng sâu 60px để tách hẳn khỏi nền video B-roll, hiển thị ảnh chụp màn hình, biểu đồ hoặc tài liệu tham khảo.

### B. Phong cách Phụ đề Fade-In (`<FadeInCaptions>`)
- Vị trí: Vùng an toàn mạng xã hội (`top: 1480px`).
- Màu sắc: Chữ trắng tinh khôi (`#FFFFFF`), font Inter/SF Pro đậm nét.
- Hiệu ứng: Fade-in mượt mà theo từng từ khi giọng nói vang lên (`opacity: 0 -> 1` trong 3 frames).
- Điểm nhấn: Từ khóa chính / tên riêng / số liệu chuyển sang màu vàng tươi rực rỡ (`#FFE135`).

---

## 4. Hệ Thống Tự Động Hóa (Auto-Pipeline)

Khi người dùng cung cấp file **Voice/Audio**:
1. `pipeline/creative/broll_matcher.py`:
   - Phân tích transcript thành các semantic cues (`working`, `walking`, `running`, `talking`, `close_up`).
   - Tự động quét kho video B-roll trong `videos/<name>/input/broll/`.
   - Sinh chuỗi `BrollShot[]` được cắt ghép đa góc máy khớp nhịp thoại và cảm xúc.
2. `pipeline/creative/reference_sourcer.py`:
   - Tự động nhận diện thực thể/thuật ngữ trong bài nói (kênh YouTube, cuốn sách, khái niệm toán học, sản phẩm).
   - Tự động định vị và tạo kế hoạch tải ảnh/tư liệu web tương ứng.
3. Lệnh chuẩn bị:
   ```bash
   python -m pipeline.cli prepare --project videos/<name> --visual-system broll-curated
   # hoặc
   python -m pipeline.cli prepare --project videos/<name> --visual-system talking-head-curated
   ```
