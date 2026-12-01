import json
from pathlib import Path

with open("videos/tech-explainer/2026-11-6/captions_raw.json", "r", encoding="utf-8") as f:
    raw_data = json.load(f)

# Corrected sentences matching script.md
# 1: Công cụ AI miễn phí này giúp bạn quét tìm khách hàng tiềm năng không giới hạn tại bất kỳ khu vực nào mà chẳng tốn một xu.
# 2: Nó có tên là Google Maps Scraper Kit, một công cụ cào dữ liệu mã nguồn mở hoàn toàn miễn phí chạy trên máy tính của bạn.
# 3: Kết hợp cùng Claude để tự động hóa toàn bộ quy trình, bạn chỉ cần nhập tên thành phố và lĩnh vực kinh doanh muốn nhắm tới.
# 4: Nó sẽ trả về danh sách chuẩn chỉnh gồm tên, số điện thoại, email, website và cả địa chỉ.
# 5: Chưa hết, nó còn tự quét luôn các tài khoản mạng xã hội từ trên website để bạn dễ dàng liên hệ.
# 6: Nếu muốn tự mình trải nghiệm, hãy bình luận Google bên dưới, mình sẽ gửi ngay link kho lưu trữ cho bạn nhé.

clean_sentences = [
    "Công cụ AI miễn phí này giúp bạn quét tìm khách hàng tiềm năng không giới hạn tại bất kỳ khu vực nào mà chẳng tốn một xu.",
    "Nó có tên là Google Maps Scraper Kit, một công cụ cào dữ liệu mã nguồn mở hoàn toàn miễn phí chạy trên máy tính của bạn.",
    "Kết hợp cùng Claude để tự động hóa toàn bộ quy trình, bạn chỉ cần nhập tên thành phố và lĩnh vực kinh doanh muốn nhắm tới.",
    "Nó sẽ trả về danh sách chuẩn chỉnh gồm tên, số điện thoại, email, website và cả địa chỉ.",
    "Chưa hết, nó còn tự quét luôn các tài khoản mạng xã hội từ trên website để bạn dễ dàng liên hệ.",
    "Nếu muốn tự mình trải nghiệm, hãy bình luận Google bên dưới, mình sẽ gửi ngay link kho lưu trữ cho bạn nhé."
]

clean_segments = []

for idx, (raw_seg, clean_text) in enumerate(zip(raw_data, clean_sentences)):
    raw_words = raw_seg.get("words", [])
    clean_words_list = clean_text.split()
    
    # Map timing proportionally if word counts differ slightly, or keep raw timing
    mapped_words = []
    n_raw = len(raw_words)
    n_clean = len(clean_words_list)
    
    seg_start_f = raw_seg["startFrame"]
    seg_end_f = raw_seg["endFrame"]
    seg_duration = seg_end_f - seg_start_f
    
    for w_idx, cw in enumerate(clean_words_list):
        if n_raw == n_clean:
            w_start_f = raw_words[w_idx]["startFrame"]
            w_end_f = raw_words[w_idx]["endFrame"]
        else:
            # Interpolate frame proportionally
            frac_start = w_idx / n_clean
            frac_end = (w_idx + 1) / n_clean
            w_start_f = int(seg_start_f + frac_start * seg_duration)
            w_end_f = int(seg_start_f + frac_end * seg_duration)
            
        mapped_words.append({
            "word": cw,
            "startFrame": w_start_f,
            "endFrame": w_end_f
        })
        
    clean_segments.append({
        "id": f"seg_{idx+1:02d}",
        "text": clean_text,
        "startFrame": seg_start_f,
        "endFrame": seg_end_f,
        "words": mapped_words
    })

# Save to captions.json in both video episode and src folder
with open("videos/tech-explainer/2026-11-6/captions.json", "w", encoding="utf-8") as f:
    json.dump(clean_segments, f, ensure_ascii=False, indent=2)

print("Generated clean captions.json with 6 segments")
