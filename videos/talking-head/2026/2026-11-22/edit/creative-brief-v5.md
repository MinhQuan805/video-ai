# V5 — Hook 1: hai luồng SEO trên giấy

Chỉ đổi hook 1. Hook 2, phần thân, footage, âm thanh, phụ đề và timing giữ nguyên V4.

Tham khảo trực tiếp hai hình người dùng gửi: giữ trình tự và bố cục ngang; bỏ nền đỏ/tím, dùng giấy ngà, mực than và cam đất. Không khung nền bao toàn bộ graphic.

| Nhịp | Graphic | Chuyển động |
| --- | --- | --- |
| 0–2.6s | Kính lúp → kết quả tìm kiếm → bục 2/1/3 | Website từ hàng cuối lên đầu; giấy kết quả có sao xuất hiện trên bục số 1 |
| 2.6–4.6s | Kính lúp → nội dung → chip AI → lời đề xuất | Đường nối đi tuần tự, AI xử lý một nhịp, mẩu giấy đề xuất mở đúng cụm “AI đề xuất” |
| 4.6–5.83s | Giữ luồng đề xuất | Dừng ổn định để đọc, kết thúc theo stage fade hiện có |

Tự dựng PaperSeoHook bằng React/SVG và icon Font Awesome; không dùng RankClimb/AnswerFirst ở hook này. Kính lúp giữ vị trí qua chuyển cảnh. Bề mặt giấy có viền mảnh, lớp bóng lệch, độ nghiêng nhỏ. Không particle hoặc loop nổi liên tục. Chữ chỉ là “Website”, “Nội dung”, “AI”, “Thương hiệu”, “Lên top / AI đề xuất”. Các số 1/2/3 minh họa thứ hạng, không phải số liệu đo.

Tọa độ thiết kế 1280×720 được thu vào stage hiện có 840×473 tại (80,160). Thành phần chính trong vùng x=20..1255, y=125..640 sau khi tính khoảng đệm cho độ nghiêng/bóng. Không cần chart cho ý này.

Đã kiểm mã và dữ liệu; chưa xác nhận hình ảnh/playback của composition. Studio là nơi xem và góp ý. Chưa có duyệt render V5.
