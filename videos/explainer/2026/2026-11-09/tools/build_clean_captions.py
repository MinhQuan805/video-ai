import json
from pathlib import Path

raw_path = Path("videos/tech-explainer/2026-11-9/captions.json")
with open(raw_path, "r", encoding="utf-8") as f:
    raw_data = json.load(f)

clean_sentences = [
    "Công cụ AI này biến Claude Code của bạn thành một chuyên gia sales thực thụ.",
    "Nhiệm vụ lớn nhất của nó là tìm khách hàng cho bạn và nó hoàn toàn miễn phí.",
    "Bạn chỉ cần cài đặt và mô tả xem doanh nghiệp của bạn làm gì.",
    "Sau đó, nó sẽ tự xây dựng chân dung khách hàng lý tưởng của bạn.",
    "Tiếp theo, nó quét danh sách các doanh nghiệp theo từng thành phố và lĩnh vực bạn chọn.",
    "Nó nghiên cứu website và thư viện quảng cáo của họ và lọc ra đúng những bên phù hợp với dịch vụ của bạn.",
    "Nó giống như một tuyển trạch viên chỉ chọn đúng những cầu thủ vừa vặn nhất với đội hình của bạn.",
    "Sau đó, nó tìm tên của chủ doanh nghiệp cùng một email đã được xác thực.",
    "Rồi gửi cho từng người một email được cá nhân hóa đến từng chi tiết khi họ phản hồi.",
    "Nó sẽ tiếp tục dẫn dắt cuộc trò chuyện.",
    "Nó sẽ trò chuyện liên tục cho đến khi họ đặt lịch hẹn trao đổi.",
    "Và nếu họ im lặng, nó sẽ tự động follow-up.",
    "Nhờ đó, không một khách hàng tiềm năng nào bị bỏ quên trong hộp thư đến của bạn.",
    "Điều tuyệt nhất là nó 100% miễn phí và mã nguồn mở hoạt động với cả Claude Code và Cursor IDE."
]

clean_segments = []

for idx, (raw_seg, clean_text) in enumerate(zip(raw_data, clean_sentences)):
    raw_words = raw_seg.get("words", [])
    clean_words_list = clean_text.split()
    
    n_raw = len(raw_words)
    n_clean = len(clean_words_list)
    
    seg_start_f = raw_seg["startFrame"]
    seg_end_f = raw_seg["endFrame"]
    seg_duration = seg_end_f - seg_start_f
    
    mapped_words = []
    for w_idx, cw in enumerate(clean_words_list):
        if n_raw == n_clean:
            w_start_f = raw_words[w_idx]["startFrame"]
            w_end_f = raw_words[w_idx]["endFrame"]
        else:
            frac_start = w_idx / n_clean
            frac_end = (w_idx + 1) / n_clean
            w_start_f = int(seg_start_f + frac_start * seg_duration)
            w_end_f = int(seg_start_f + frac_end * seg_duration)
            
        mapped_words.append({
            "word": cw,
            "startFrame": w_start_f,
            "endFrame": w_end_f,
            "start": round(w_start_f / 30.0, 3),
            "end": round(w_end_f / 30.0, 3)
        })
        
    clean_segments.append({
        "id": f"seg_{idx+1:02d}",
        "text": clean_text,
        "startFrame": seg_start_f,
        "endFrame": seg_end_f,
        "start": raw_seg["start"],
        "end": raw_seg["end"],
        "words": mapped_words
    })

out_src_dir = Path("videos/tech-explainer/2026-11-9/src")
out_src_dir.mkdir(parents=True, exist_ok=True)

with open(out_src_dir / "captions.json", "w", encoding="utf-8") as f:
    json.dump(clean_segments, f, ensure_ascii=False, indent=2)

with open("videos/tech-explainer/2026-11-9/captions.json", "w", encoding="utf-8") as f:
    json.dump(clean_segments, f, ensure_ascii=False, indent=2)

print("Generated clean captions.json for 2026-11-9!")
