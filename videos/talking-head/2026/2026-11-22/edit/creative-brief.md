# Talking head 2026-11-22 — white-overlay-v1

Hai hook riêng, cùng một phần thân, giữ nguyên giọng và tốc độ nói. Không cắt hoặc đảo lập luận. Hook 1 dài 175 frame; hook 2 dài 133 frame; body dài 1160 frame, 30 fps.

Đồ họa trắng trên nền trong suốt, nét mảnh và khoảng nghỉ rõ sau mỗi hành động. Không card trắng, không nền full màn hình, không rainbow, glow hoặc float vô hạn. Lớp tối chuyển sắc nhẹ chỉ nằm trong khoảng trống trên đầu để chữ trắng đọc được trên nền gỗ; mặt và màu da giữ nguyên.

Khung graphic x=80, y=210, rộng 840, cao 380 trên canvas 1080×1920. Viewport 1280×560 cho remocn được thu đồng bộ, clip cả đường đi và overshoot. Caption trắng 60px ở y=1430; chữ được đo bằng Inter local với glyph tiếng Việt. Không bắt người nói thu nhỏ hoặc đổi vị trí.

## Cách phối component

- `SearchReveal`: gõ từ khóa và hình thành thanh tìm kiếm; bỏ panel/guide, nền trong suốt.
- `SimulatedCursor` + `SkeletonBlock`: chọn một kết quả rồi mở nội dung trang. Không dựng trang web giả có nội dung dài.
- Choreography `rank-climb`: dùng cơ chế đổi chỗ cho ba vị trí tìm kiếm; loại bỏ votes, số liệu tăng trưởng và winner card của bản gốc.
- `ThreeSteps`: dot đi ngang kích hoạt ba icon Nhắc tên / Trích dẫn / Gợi ý. Thay số bước bằng Font Awesome; bỏ màu gradient, eyebrow và outcome.
- `Input` + `useInputTransition`: câu hỏi theo lĩnh vực; `BracketFocus` khóa vào tên thương hiệu. Bỏ grid, readout kích thước và badge kỹ thuật.
- `ScanReveal`: nét quét phát triển từ Đề xuất ở đoạn chốt; giữ trắng đồng nhất.
- `Typewriter`, `Progress` và code GSAP bổ sung nhịp gõ, hội tụ nguồn và đường đo.

Các bản remocn cần đổi font/chrome được giới hạn trong `src/remocn/` của video này. Giữ nguyên thư viện dùng chung. Không thêm dependency hay tải asset ngoài. Các component được đọc từ source local vì catalog trực tuyến lỗi DNS; không suy đoán props.

## Timing và QA

`edit/timeline.json` là nguồn thời gian chuẩn; hai bản chỉ khác hook và offset vào body. Timing từ Faster-Whisper medium local là ASR estimate. Các sửa chính tả theo kịch bản được ghi trong `uncertainties`; chưa gọi đây là forced alignment hoặc đã nghe kiểm chứng.

Xem 8 sample frame của đúng ba raw để bố trí vùng trên đầu. Đã xem file review cũ toàn dự án đúng một lần để tham khảo, không coi đó là review của V1. Chưa tạo frame/render composition mới; pixel QA và playback còn chờ duyệt.

Giảm gain đồng nhất còn 0.83 (khoảng −1.62 dB). Không nhạc hoặc SFX bổ sung để giữ rõ lời và không tự thêm mood. True peak dự kiến dựa trên phép đo input; final mux phải đo sau xuất.
