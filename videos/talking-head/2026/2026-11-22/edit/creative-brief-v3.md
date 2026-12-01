# paper-remocn-v3

## Hướng thiết kế người dùng chọn

Paper là phong cách chính; remocn cung cấp những scene hoàn chỉnh và motion sạch. Không tiếp tục dùng màu trắng/cam sáng trên nền footage tối như V2.

- Nền giấy ấm #F4EFE6; bề mặt giấy #FAF8F5; mực than #1A1816; cam đất #C6532A.
- Inter cho giao diện; serif local Playfair Display cho điểm nhấn editorial. Đây là font local có đủ glyph tiếng Việt, thay cho việc buộc tải Fraunces từ mạng.
- Giấy ấm phủ vùng trên, hòa dần về footage. Không bọc toàn graphic trong một card trắng chung.
- Vùng graphic x=80, y=190, rộng 840, cao 473, giữ nguyên tỷ lệ thiết kế 1280×720 của remocn. Người nói được hạ 160px để chừa khoảng trống; không crop mặt, không đổi tiếng hay tốc độ raw.

## Rà hai screenshot

Hai ảnh là sidebar catalog remocn, gồm Product Scenes / Web app / Commerce / Mobile và các scene dựng sẵn như Bento Build, Browser Extension, Flow Builder, Macro Click, Card Create, Home Widget. Chúng thể hiện yêu cầu dùng thiết kế và choreography hoàn chỉnh; không phải reference để sao chép giao diện sidebar hay nhãn tím New.

## Những scene hoàn chỉnh được đưa vào video

| Ý trong video | Scene remocn | Phần thiết kế/motion giữ lại |
| --- | --- | --- |
| SEO lên top | RankClimb | Số thứ hạng cuộn, các hàng đổi chỗ, trạng thái chiến thắng |
| Hỏi ChatGPT | ChatGpt | Heading, ô nhập, gõ prompt, chuyển nút voice sang send |
| Mở website | WireframeToFinal | Nét wireframe, khung đo, diagonal reveal sang website |
| AI tổng hợp / trích nguồn | AiAnswerSources | Tìm nguồn, dòng trả lời, citation pill, hover card, source panel |
| Đo lường | LiveDashboard | Cửa sổ analytics, chart draw, feed và KPI layout |
| Hai mục tiêu cuối | BentoBuild | Grid lắp ráp, tile focus, mini chart và chip layout |

SearchReveal bổ sung đoạn gõ từ khóa. Code riêng chỉ làm viewport, retiming và art direction; không thay phần thân của các component bằng icon/line tự vẽ.

Các bản thích nghi đầy đủ nằm trong `src/remocn-products/`; giữ nguyên thư viện gốc. Danh sách hash và provenance nằm trong `analysis/remocn-products-v3.json`. Catalog online không truy cập được; API và choreography đối chiếu trực tiếp với source đã cài.

## Nội dung và tính trung thực

Chỉ các nhãn ngắn: Lĩnh vực, Thương hiệu, Website, Nguồn, Gợi ý. Không giữ copy quảng cáo mặc định của remocn. Analytics là minh họa giao diện: bỏ doanh thu, tỷ lệ tăng trưởng, visitor count và giá trị KPI mẫu. #1 trong RankClimb là vị trí khái niệm đang minh họa, không phải số liệu thật về thương hiệu.

Giữ nguyên hai hook, shared body, số frame và gain 0.83. Chưa render composition hay xuất MP4; pixel/temporal QA vẫn chờ theo gate của dự án.
