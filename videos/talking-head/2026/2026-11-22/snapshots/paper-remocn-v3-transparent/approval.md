# paper-remocn-v3 — paper + full remocn scenes

Project: talking-head/2026/2026-11-22. Studio: http://localhost:3100

| Bản | Tổng thời lượng | Composition |
| --- | ---: | --- |
| hook1 | 44.50s | `talking-head-2026-11-22-hook1` |
| hook2 | 43.10s | `talking-head-2026-11-22-hook2` |

Palette paper: nền #F4EFE6, bề mặt #FAF8F5, mực #1A1816, cam đất #C6532A. Inter + serif editorial local có tiếng Việt.

Đã chuyển sang 6 scene hoàn chỉnh của remocn: RankClimb, ChatGpt, WireframeToFinal, AiAnswerSources, LiveDashboard, BentoBuild. Giữ layout/choreography, chỉnh palette, copy, font và nhịp theo lời. SearchReveal dùng thêm cho đoạn gõ từ khóa.

Vùng graphic 840×473 ở x=80, y=190, giữ tỷ lệ 1280×720. Người nói hạ 160px để có khoảng trống cho giao diện. Nền giấy phía trên hòa về footage; không có card trắng bao toàn graphic.

Không thay raw hoặc timing. Analytics không hiển thị số liệu doanh thu/tăng trưởng/visitor/KPI mẫu. Đây là minh họa khái niệm, không phải kết quả đo thương hiệu thật.

Đã kiểm TypeScript, lint code tự viết, timing, font và asset local. Chưa render composition; pixel QA, playback và nghe kiểm tra còn pending. Cần duyệt rõ project/version trước khi xuất MP4.

Chi tiết cảnh: edit/creative-brief-v3.md. Audit lựa chọn: analysis/component-audit-v3.md. Hash: snapshots/paper-remocn-v3/manifest.json.


## paper-remocn-v3-transparent

Bỏ lớp nền giấy phía trên. Footage gốc phủ kín khung, không còn khoảng trống do hạ video. Component và motion giữ nguyên; stage nâng 30px. Chưa render, pixel/playback QA pending.
