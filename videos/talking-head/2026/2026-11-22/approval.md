# paper-system-design-v9

Project: talking-head/2026/2026-11-22. Both variants share this body. Studio: http://localhost:3100

Đã nâng cấp toàn diện ngôn ngữ thiết kế theo phong cách **Paper System Design** (kiến trúc hệ thống dạng giấy cao cấp của Remocn):
1. **Loại bỏ hoàn toàn các chi tiết sơ sài, trống trải**:
   - Khắc phục triệt để lỗi 3 thanh chữ nhật rỗng và chữ "Hỏi AI" đơn độc: Thay thế bằng cụm kiến trúc chuyển dịch (Paradigm Shift) gồm khối Search thu nhỏ chuyển luồng qua cổng định tuyến đến khối AI trực tiếp (ChatGPT, Gemini, AI Overview).
   - Khắc phục card đọc bài rỗng: Thay bằng cấu trúc Webpage Document hoàn chỉnh (Chrome bar, URL bài viết, headline chuyên sâu, vạch quét đọc nội dung thời gian thực và huy hiệu xác thực).
2. **Chuẩn hóa kiến trúc Node & Conduit**:
   - Tất cả các cảnh đều được đóng gói trong System Node Card với header bar, đèn trạng thái (status dot), tag phân loại (eyebrow pill) và đổ bóng giấy đa tầng mềm mại.
   - Các dây dẫn SVG uốn cong có vạch đứt hướng dẫn và hạt năng lượng chạy theo luồng nhân quả.
3. **Độ sắc nét & tương phản tối ưu trên màn hình dọc 9:16**:
   - Typography được phóng lớn theo tỷ lệ vàng mobile: Tiêu đề 36-38px, nhãn 18-22px, icon 28-48px.
   - Bảng màu giấy đồng bộ tuyệt đối: Nền giấy `#FAF8F5`, viền giấy `#E7DEC8`, mực carbon `#1A1816`, cam đất terracotta `#C6532A`.
4. **Bảng kiểm duyệt hình ảnh**: Đã kết xuất đầy đủ 10 khung hình đại diện vào `output/review.png`.

READY_FOR_REVIEW. Tuyệt đối chưa render video MP4 cho đến khi người dùng duyệt rõ project/version cụ thể trong chat.
