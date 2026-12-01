# paper-remocn-v4-variety

Phản hồi: nhiều motion graphic bị lặp. Giữ nền trong suốt, màu paper và motion có sẵn của remocn; chỉ thay những cảnh trùng cơ chế.

| Cảnh | Trước | Sau |
| --- | --- | --- |
| Hook 1, ý AI đề xuất | AiAnswerSources | AnswerFirst: chữ editorial lớn chuyển sang thương hiệu |
| Body, thứ hạng ban đầu | RankClimb lặp hook 1 | IndexList: kết quả tìm kiếm dựng thành danh sách đánh số |
| Body, hành vi dịch chuyển | ChatGpt lặp hook 2 | ColumnReflow: Google → AI đổi cách sắp chữ |
| Body, nhắc tên/trích dẫn/gợi ý | AiAnswerSources lặp đoạn tổng hợp | BrowserExtension: highlight tên, trích nguồn, mở summary; không chạy phần save |
| Body, kiểm tra thương hiệu | AiAnswerSources lần nữa | TableFilter: lọc câu hỏi có nhắc thương hiệu, chọn để kiểm tra |

Giữ AiAnswerSources đúng một lần ở đoạn tổng hợp. Trong từng bản, ChatGpt và RankClimb cũng chỉ còn tối đa một lần. Shared body vẫn giống nhau giữa hai hook theo yêu cầu ban đầu.

Mỗi phần dùng một cơ chế chính khác: thứ hạng cuộn, chữ chuyển vị trí, prompt chat, list dựng, query/wireframe, reflow, câu trả lời có nguồn, highlight/summary, dashboard draw, table filtering, bento assembly. Không đổi scene chỉ bằng nhãn hay tốc độ.

Source count và đối chiếu trước/sau: `qa/variety.json`. Đây là kiểm tra source; pixel/playback vẫn pending trước khi render được duyệt.
