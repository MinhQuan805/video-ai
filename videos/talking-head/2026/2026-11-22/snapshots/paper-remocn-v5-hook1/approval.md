# paper-remocn-v5-hook1 — hook 1 paper tự dựng

Project: talking-head/2026/2026-11-22. Studio: http://localhost:3100

| Bản | Tổng thời lượng | Composition |
| --- | ---: | --- |
| hook1 | 44.50s | `talking-head-2026-11-22-hook1` |
| hook2 | 43.10s | `talking-head-2026-11-22-hook2` |

Palette paper: giấy ngà #F4EFE6, mực #1A1816, cam đất #C6532A; nền graphic trong suốt. Inter + serif editorial local có tiếng Việt.

Hook 1 được dựng riêng theo hai hình tham khảo:

- Kính lúp → kết quả tìm kiếm → bục thứ hạng; website đi lên đầu.
- Kính lúp → nội dung → AI → lời đề xuất có thương hiệu.

Chỉ hook 1 đổi. Hook 2 và phần thân giữ nguyên V4. PaperSeoHook là code tự dựng, thay RankClimb/AnswerFirst; các scene còn lại tiếp tục dùng remocn. Chi tiết nhịp và thiết kế: edit/creative-brief-v5.md. QA bố cục/font của hook: qa/hook1-design.json.

Vùng graphic 840×473 ở x=80, y=160, giữ tỷ lệ 1280×720. Background hiện tại: transparent; offset người nói: 0px. Không có card trắng bao toàn graphic.

Không thay raw hoặc timing. Analytics không hiển thị số liệu doanh thu/tăng trưởng/visitor/KPI mẫu. Đây là minh họa khái niệm, không phải kết quả đo thương hiệu thật.

Đã kiểm TypeScript, lint code tự viết, timing, font và asset local. Chưa render composition; pixel QA, playback và nghe kiểm tra còn pending. Cần duyệt rõ project/version trước khi xuất MP4.

Chi tiết cảnh: edit/creative-brief-v5.md. Audit lựa chọn: analysis/component-audit-v3.md. Hash: snapshots/paper-remocn-v5-hook1/manifest.json.
