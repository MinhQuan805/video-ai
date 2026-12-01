# Bản dựng white-overlay-v1 — chờ duyệt

Project: `talking-head/2026/2026-11-22`.

Mở Studio: http://localhost:3100

| Bản | Hook | Tổng thời lượng | Composition |
| --- | ---: | ---: | --- |
| Hook 1: so sánh | 5.83s | 44.50s | `talking-head-2026-11-22-hook1` |
| Hook 2: câu hỏi | 4.43s | 43.10s | `talking-head-2026-11-22-hook2` |

Hai bản dùng chung nguyên phần thân 38,67 giây, giữ giọng thật và tốc độ gốc. Source audio dài hơn video khoảng 2–18ms do padding codec; timeline theo đúng số frame video, không mất phần lời theo ASR.

Đồ họa trắng, nền trong suốt, x=80–920 và y=210–590. Không card trắng. Caption trắng ở vùng ngực. Chỉ lớp tối nhẹ trong khoảng trống phía trên hỗ trợ tương phản. Font Inter local; icon Font Awesome. Remocn được phối cùng motion GSAP và các bản thích nghi giới hạn trong project.

## Các cảnh phần thân

Mốc dưới đây tính từ đầu `Body.mp4`; vào body ở 5,83s với hook 1 hoặc 4,43s với hook 2.

| Mốc body | Nội dung | Component/cơ chế |
| --- | --- | --- |
| 0.00–4.40s | Vị trí tìm kiếm | rank-climb choreography, SkeletonBlock |
| 4.40–9.86s | Tìm → bấm → đọc | SearchReveal, SimulatedCursor, SkeletonBlock |
| 9.86–12.20s | Hành vi dịch chuyển | Typewriter, GSAP paths |
| 12.20–18.24s | Câu trả lời tổng hợp | Typewriter, SkeletonBlock, Progress |
| 18.24–24.56s | Nhắc tên · Trích dẫn · Gợi ý | ThreeSteps |
| 24.56–28.02s | Thứ hạng | Progress, useProgressTransition |
| 28.02–33.42s | Thương hiệu có xuất hiện? | Input, useInputTransition, BracketFocus |
| 33.42–38.67s | Lên top + Đề xuất | ScanReveal, GSAP paths |

## Kiểm tra đã thực hiện

- TypeScript: pass, phạm vi project và dependency được import.
- ESLint: pass cho composition và các scene tự viết. Các bản sao remocn kế thừa được kiểm qua TypeScript và bundler.
- Bundle: pass. Studio đã build project hiện tại, không render MP4.
- Timeline: đủ các đoạn, không gap/overlap ở điểm nối hook–body, cùng body cho hai bản.
- Font: đủ glyph tiếng Việt. Nhóm caption rộng nhất 679px trong vùng 840px, đo bằng font local.
- Âm thanh: đo loudness/true peak trên cả ba nguồn; gain 0.83. True peak dự kiến sau gain: hook 1 −1,63 dBTP; hook 2 −3,45 dBTP; body −1,68 dBTP. Cần đo mux sau render.
- Đã xem 8 sample frame của raw để bố trí vùng trên đầu. Không dùng review cũ làm bằng chứng cho thiết kế mới.

## Giới hạn còn chờ

Chưa render frame/video composition. Chưa xác minh bằng pixel, nghe kiểm tra hoặc playback liên tục. Timestamp là ASR estimate, không phải forced alignment đã kiểm. Các sửa chính tả ASR có log trong timeline, đối chiếu ngữ cảnh kịch bản người dùng.

Theo quy tắc dự án, cần duyệt rõ **talking-head 2026-11-22 / white-overlay-v1 / cả hai hook** trước khi render. Nếu cần đổi thiết kế, góp ý scene ID hoặc mốc body để chỉ sửa đúng cảnh.

File xuất dự kiến sau duyệt:

- `output/2026-11/2026-11-22-hook1.mp4`
- `output/2026-11/2026-11-22-hook2.mp4`

Không có phí dịch vụ ngoài hoặc dependency mới. Manifest và hash nằm tại `snapshots/white-overlay-v1/manifest.json`.
