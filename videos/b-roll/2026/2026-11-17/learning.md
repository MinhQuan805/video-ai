# Learning & Production Notes: 2026-11-17 B-Roll

## 1. Xử Lý Âm Thanh & Cắt Lọc Khoảng Lặng (Dead Air & Filler Trimming)
- **File gốc**: `uploaded_media_1794913680749.m4a` (63.55s).
- **Phân tích nhịp điệu & khoảng chết**:
  - Đoạn đầu: 1.50s im lặng trước khi bắt đầu nói ("Đây là...").
  - Giữa Lời khuyên 3 và 4: Xuất hiện khoảng chết dài 2.85s (từ 36.50s đến 39.35s) có tiếng thở mạnh và tạp âm micro.
  - Đoạn cuối: 2.20s im lặng sau khi kết thúc câu ("...khắc nghiệt hiện nay.").
- **Giải pháp xử lý**:
  - Tỉa sạch khoảng lặng đầu/cuối, thu gọn khoảng ngắt giữa Tip 3 & 4 về 0.40s tự nhiên chuẩn nhịp short-form hiện đại.
  - Xuất file sạch `user_voice.wav` chuẩn 57.00s (đúng 1710 frames @ 30fps).
  - Giữ nguyên file gốc bất biến tại `assets/original_uploaded.m4a`.

## 2. B-Roll Curation & Chuyển Nguồn Đa Dạng (Multi-Source B-Roll)
- Sử dụng phối hợp liên tục 6 nguồn B-roll khác nhau từ kho lưu trữ:
  - `Hook/Hook 2.mp4`: Cảnh intro tạo năng lượng mở đầu (Scene 1).
  - `Working/Working 1.mp4`: Cảnh bàn làm việc, gõ phím góc rộng (Scene 2 & Scene 4 cuối).
  - `Emotion/DayDreaming To Work.mp4`: Cảnh suy nghĩ logic chuyển sang làm việc (Scene 3 & Scene 5).
  - `Working/Working 2.mp4`: Cảnh tập trung làm việc trên laptop (Scene 3 cuối & Scene 4 đầu).
  - `Health/Walking.mp4`: Cảnh bước đi tự tin ra ngoài kết nối cơ hội (Scene 6).
  - `Health/Running.mp4`: Cảnh bứt tốc về đích, tăng tốc tìm việc (Scene 6 cuối).
- **Lưu ý chất lượng B-Roll**: Giữ video B-roll sắc nét 100%, không áp bộ lọc CSS làm mờ (no blur), màu sắc trung thực, sống động.

## 3. Motion Graphic Kính Mờ (Glass Motion) & White-Background
- Thiết kế thẻ kính mờ (Frosted Glass Card) tinh tế với viền sáng thanh mảnh, hiệu ứng trôi nổi nhẹ nhàng, không lạm dụng quá nhiều chuyển động gây rối mắt.
- Ở Scene 4 (Hạ tầng hệ thống), minh họa trực quan kiến trúc AWS/Docker/Database trên phông nền sáng tối giản `white-gradient-background.jpg` ở giữa màn hình giúp người xem nắm trọn ý chính một cách rõ ràng.

## 4. Phụ Đề Staggered-Fade-Up Màu Trắng Bóng Mờ Nhẹ
- Phụ đề chữ trắng tinh khôi (`#FFFFFF`), cỡ chữ 56px, khoảng cách chữ tinh tế.
- Đổ bóng nhẹ (`0 3px 12px rgba(0,0,0,0.7)`), hiệu ứng xuất hiện staggered-fade-up nâng nhẹ từ dưới lên mượt mà theo từng từ phát âm.
