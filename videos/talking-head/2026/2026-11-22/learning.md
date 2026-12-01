# white-overlay-v1

- Hai hook được nối vào cùng component và timeline body để tránh lệch nội dung giữa hai bản.
- Graphic trên nền gỗ cần stroke trắng và lớp tối cục bộ; graphic không có card nền trắng.
- Remocn thiết kế cho canvas ngang cần viewport riêng; dùng Sequence width/height thay vì chỉ scale CSS trên toàn video dọc.
- Các bản thích nghi là candidate. Chưa xác minh pixel hoặc chuyển động bằng video xuất; chưa promote thành preset dùng chung.

## paper-remocn-v3

- Feedback yêu cầu dùng thiết kế hoàn chỉnh của Product Scenes, không chỉ primitive; active router đã chuyển sang 6 full scenes và giữ choreography gốc.
- Paper là art direction chính: giấy ấm, ink than, cam đất. Remocn là lớp thiết kế/motion, không thay art direction bằng stock SaaS palette.
- Full scene cần giữ tỷ lệ 1280×720: mở vùng graphic lên 840×473 và hạ người nói 160px, thay vì bóp méo UI.
- Loại copy demo và số liệu mặc định trước khi dùng scene analytics; giữ minh họa giao diện khi chưa có dữ liệu thật.
- Chưa có pixel/temporal QA của V3; các biến thể vẫn là candidate.


## paper-remocn-v6-body
Custom paper scenes replace unrelated product UI in the body. Paper silhouettes use shadow, not dark outlines. The source-synthesis remocn scene remains appropriate. TypeScript/lint and source font/cue/icon checks pass. Pixel and playback quality are unverified before render approval. No chart is added without source data.


## v7 motion refinement
Rounded, piecewise-linear retiming can repeat poses and change speed at anchor joins. The synthesis clock now uses fractional monotone Hermite interpolation, numerically checked at every anchor. Custom paper travel has zero velocity/acceleration at endpoints. Playback quality remains unverified before render approval.
