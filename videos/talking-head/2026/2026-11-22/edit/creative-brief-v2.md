# white-orange-v2

Phản hồi: graphic sơ sài, chưa diễn đạt rõ ý; dùng hai màu trắng và cam.

Palette: trắng `#FFFFFF` cho UI và ngữ cảnh; cam `#F47B45` cho thương hiệu, trích dẫn, kết quả được chọn và đường truyền thông tin. Giữ nền trong suốt, không card trắng. Typography và vùng trên đầu giữ như V1.

## Thay đổi theo cảnh

- Hook 1: website cam đi lên vị trí đầu; phía bên kia là thương hiệu nằm trong một câu trả lời AI có thứ tự gợi ý. Không chỉ đặt hai icon cạnh nhau.
- Hook 2: nhập lĩnh vực vào ChatGPT, đường cam nối sang câu trả lời có ô hỏi Thương hiệu?; không giả định thương hiệu thực tế đã được đề xuất.
- Body synthesis: ba tên ChatGPT, Gemini, Google AI là các lựa chọn tra cứu. Các trang nội dung riêng đi vào AI, rồi câu trả lời hình thành. Không nối ba công cụ thành một nguồn tổng hợp chung.
- Body mentions: cùng một đối tượng thương hiệu được đặt trong answer, nối chỉ số [1] về nguồn, rồi đứng đầu danh sách gợi ý. Mỗi hành động bật cam ở từ khóa tương ứng.
- Body measurement: một bảng từ khóa/vị trí minh họa. #1 là vị trí khái niệm, không phải số liệu hay lời khẳng định về doanh nghiệp thật.
- Body audit: câu hỏi lĩnh vực sinh ra một câu trả lời có thương hiệu; gạch cam và source popover làm rõ cần kiểm tra điều gì.
- Outro: giữ cả vị trí Google và gợi ý AI, nối bằng dấu cộng để diễn đạt hai mục tiêu cùng quan trọng.

## Component và nhịp

Dùng trực tiếp remocn MessageBubble/useMessageBubbleTransition cho answer và Popover cho source. Giữ SearchReveal, SimulatedCursor, Input/useInputTransition, SkeletonBlock, Progress và ScanReveal ở các vai trò phù hợp. Code riêng bổ sung tài liệu nguồn, thương hiệu được nhắc và quan hệ nguồn–trích dẫn.

Không đổi raw, timing, độ dài, giọng hoặc phụ đề. Không thêm dependency, asset ngoài hoặc âm thanh mới. Chưa render composition; kiểm tra pixel/playback còn pending. Hai composition trong Studio tự cập nhật từ cùng source.
