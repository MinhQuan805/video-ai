# Thông Tin Sản Xuất Video: ScrapeGraphAI (Tech Explainer)

> **Mã dự án**: `tech-explainer/2026-11-4`  
> **Thể loại / Visual System**: `tech-explainer` (Phong cách Nick Saraev)  
> **Thời lượng**: 28.6 giây (858 frames @ 30fps)  
> **Tỷ lệ khung hình**: 9:16 dọc (1080x1920)  
> **Ngày khởi tạo**: 2026-11-04  
> **Trạng thái**: Sẵn sàng Motion Graphics UI (Chờ quay video Speaker cá nhân để ghép vào nửa dưới)

---

## 📝 1. Kịch Bản (Script & Voiceover)

### Tiếng Việt (Bản dựng):
> "Công cụ AI miễn phí này cho phép bạn cào mọi dữ liệu trên Internet mà không phải trả bất kỳ chi phí nào.  
> Nó tên là ScrapeGraphAI, một thư viện Python mã nguồn mở cực hot với hơn 30.000 sao trên GitHub.  
> Bạn chỉ cần đưa đường link trang web và mô tả những gì mình muốn bằng ngôn ngữ tự nhiên, chỉ một phút sau, nó sẽ trả về danh sách gọn gàng gồm tất cả những gì bạn yêu cầu.  
> Nhờ đó, bạn có thể dễ dàng tìm kiếm khách hàng tiềm năng trên LinkedIn, theo dõi đối thủ cùng các chiến dịch quảng cáo, hoặc phục vụ nghiên cứu đơn giản.  
> Điểm cộng là công cụ này hoàn toàn miễn phí, mã nguồn mở và tương thích mượt mà với Claude Code cùng các AI hỗ trợ lập trình hàng đầu hiện nay.  
> Nếu muốn trải nghiệm thử, cứ bình luận 'Claude' bên dưới, mình sẽ nhắn gửi link trực tiếp."

### Tiếng Anh (Bản gốc của Nick Saraev):
> "This free AI tool lets you scrape any data from the internet without paying for anything.  
> It's called ScrapeGraphAI, an open-source Python library with over 30,000 GitHub stars.  
> You literally just give it a website URL and describe what you want in plain english, and in one minute, it returns a clean list of everything you asked for.  
> You can easily scrape LinkedIn leads, analyze competitor ads, or do simple research.  
> Best of all, it's 100% free and open-source, and works seamlessly with Claude Code and top AI coding assistants.  
> If you want to try it out, just comment 'Claude' below and I'll send you the direct link."

---

## 🎬 2. Bảng Phân Cảnh & Nhịp Điệu (Scene Timeline & Staging)

Video sử dụng nhịp điệu luân phiên 3 cấu trúc khung hình để giữ chân người xem tối đa:

| Scene | Thời gian | Số frame | Bố cục (Layout) | Nội dung Motion Graphic |
| :---: | :---: | :---: | :---: | :--- |
| **01** | 0.0s – 3.2s | 0 – 96 (96f) | **`split-50-50`** | Nhện logo ScrapeGraphAI đu tơ đung đưa + Nhãn chữ nghiêng `FREE AI` |
| **02** | 3.2s – 5.5s | 96 – 165 (69f) | **`speaker-full`** | Toàn màn hình Speaker (nhấn mạnh ý không tốn tiền) + Caption nổi |
| **03** | 5.5s – 9.0s | 165 – 270 (105f) | **`split-50-50`** | Logo repo GitHub + 2 thẻ Stat (`30.1k Stars`, `2.3k Forks`) + Ticker số nhảy `14k` -> `30k` |
| **04** | 9.0s – 12.5s | 270 – 375 (105f) | **`ui-full`** | Giao diện Web App tối giản với luồng sáng tím, chuột bay vào bấm `START SCRAPING` |
| **05** | 12.5s – 16.0s | 375 – 480 (105f) | **`ui-full`** | Cuộn trang tài liệu & Code Python + JSON Output HubSpot sạch sẽ |
| **06** | 16.0s – 19.5s | 480 – 585 (105f) | **`split-50-50`** | Thẻ LinkedIn leads (`248 leads found`) lật mượt sang Thẻ Competitor Ads (`33 ads tracked`) |
| **07** | 19.5s – 21.5s | 585 – 645 (60f) | **`speaker-full`** | Toàn màn hình Speaker (chuyển tiếp câu thoại) |
| **08** | 21.5s – 25.0s | 645 – 750 (105f) | **`split-50-50`** | 3 biểu tượng AI lập trình (Gemini, Claude, OpenAI) + Tiêu đề `AI CODING` |
| **09** | 25.0s – 28.6s | 750 – 858 (108f) | **`speaker-full`** | Toàn màn hình Speaker + Dòng kêu gọi phát sáng: `comment "Claude"` |

---

## 💡 3. Bài Học & Bí Quyết Dựng Dạng Tech Explainer (Lessons Learned)

1. **Nhịp điệu Staging (Camera Rhythm)**:
   - Tuyệt đối không giữ nguyên khung hình 50/50 từ đầu đến cuối. Khán giả sẽ thấy nhàm chán sau 6 giây.
   - Luân phiên xen kẽ: `split-50-50` (khi giới thiệu tính năng/số liệu) $\rightarrow$ `speaker-full` (khi người nói nhấn mạnh ý kiến cá nhân) $\rightarrow$ `ui-full` (khi demo thao tác thực tế).
2. **Quy tắc Chụp Ảnh Mobile (Mobile-First Viewport)**:
   - Các asset chụp từ web phải chụp ở mobile viewport (`390x844` Retina 2x). Không dùng ảnh web desktop vì chữ quá bé.
3. **Chuyển động dứt khoát, không giật đuôi**:
   - Dùng spring Apple (`damping: 20, mass: 0.8, stiffness: 140`) để tạo cảm giác công nghệ cao, chuyên nghiệp.
4. **Tương tác chuột (Interactive Cursor)**:
   - Khi demo web app, luôn cho con trỏ chuột trượt vào điểm nút và nhún nảy (click recoil) kèm sóng tỏa ripple để tạo cảm giác có người thật đang thao tác.

---

## 🔗 4. Tài Nguyên & Link Tham Khảo (References)
* **Kênh gốc**: Video ngắn Nick Saraev (@nicksaraev).
* **Công cụ giới thiệu**: ScrapeGraphAI (GitHub: `https://github.com/ScrapeGraphAI/scrapegraph-ai`).
* **Icons sử dụng**: Font Awesome, Google Gemini, Claude, OpenAI ChatGPT (`public/icon/`).
