# Component audit — paper-remocn-v3

Đã rà API, staging/timing và source của 14 candidate, ưu tiên Product Scenes. Không chỉ tìm primitive nhỏ hoặc bám theo tên người dùng liệt kê.

| Candidate | Đánh giá cho kịch bản SEO / AI |
| --- | --- |
| ChatGpt | Dùng nguyên scene nhập prompt, đổi màu/copy/font |
| ClaudeChat | Có thể dùng cho Claude; kịch bản hiện gọi ChatGPT nên chọn ChatGpt |
| AiAnswerSources | Phù hợp nhất với nhận câu trả lời, nhắc tên, trích dẫn và kiểm tra nguồn |
| WireframeToFinal | Dùng reveal website khi người xem truy cập trang |
| RankClimb | Dùng xếp hạng; bỏ vote count Product Hunt |
| LiveDashboard | Dùng analytics; bỏ giá trị tài chính/thống kê mặc định |
| BentoBuild | Dùng hai mục tiêu ở đoạn kết; thay chip demo bằng nhãn SEO/AI |
| ButtonToCard | Source là luồng thêm sản phẩm với ảnh, giá, form và cửa hàng; cần đổi nghĩa nhiều để khớp SEO, giữ làm candidate cho video commerce |
| AnalyticsFunnel | Có control/variant và conversion/uplift; thiếu số liệu trong script để dùng trực tiếp |
| BrowserExtension | Có highlight, summary và save; phù hợp một video extension hơn đoạn này |
| MacroClick | Action gốc là publish website; khác thao tác mở kết quả tìm kiếm |
| CardCreate | Tạo thẻ/wallet, không đúng cơ chế cần giải thích |
| FlowBuilder | Luồng automation nhiều node, có thể dùng cho video quy trình khác |
| ChatFlow | Là trao đổi hội thoại; ChatGpt và AiAnswerSources sát bài này hơn |

Việc chọn component dựa vào ý nghĩa và choreography. Chưa xác minh pixel/playback của bản phối mới; không gắn nhãn đã được người dùng duyệt.
