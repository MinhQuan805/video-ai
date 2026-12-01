# white-orange-v2 — chờ xem và góp ý

Project: talking-head/2026/2026-11-22. Studio: http://localhost:3100

| Bản | Tổng thời lượng | Composition |
| --- | ---: | --- |
| hook1 | 44.50s | `talking-head-2026-11-22-hook1` |
| hook2 | 43.10s | `talking-head-2026-11-22-hook2` |

Trắng #FFFFFF + cam #F47B45. Cam dùng cho thương hiệu, trích dẫn, lựa chọn và quan hệ nhân quả. Không card nền trắng. Hai bản dùng chung phần thân.

Các thay đổi chính:

- Hai hook có prompt, kết quả tìm kiếm và câu trả lời AI cụ thể thay cho icon/nhãn đơn lẻ.
- Nguồn nội dung đi vào AI, rồi sinh câu trả lời. Các công cụ ChatGPT/Gemini/Google AI là các lựa chọn, không hợp nhất ba công cụ thành một.
- Thương hiệu nằm trong answer; [1] nối về nguồn; thương hiệu được chọn trong shortlist. Đây là minh họa khái niệm, không phải capture hay bằng chứng một công cụ thật đã đề xuất doanh nghiệp.
- Đoạn kiểm tra hiển thị trường lĩnh vực và câu trả lời có thương hiệu/source. Đoạn chốt giữ Google + AI song song.

Đã kiểm TypeScript, ESLint cho code tự viết, timeline, font tiếng Việt và kích thước chữ từ font local. Studio đã rebuild source. Không đổi timing, raw, âm thanh hay phụ đề. Audio QA tái dùng phép đo input còn nguyên hash, gain 0.83.

Chưa tạo frame/video composition mới. Pixel QA, playback liên tục và nghe kiểm tra còn pending. Chưa xuất MP4. Theo quy tắc dự án, cần duyệt rõ project và version white-orange-v2 trước render.

Chi tiết cảnh: edit/creative-brief-v2.md. Hash: snapshots/white-orange-v2/manifest.json.
