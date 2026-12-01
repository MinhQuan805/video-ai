import json
from pathlib import Path

raw_whisper = json.load(open(r"C:\Users\MINH QUAN\.gemini\antigravity\brain\189579fe-bd5f-494b-a87a-bcc846d38896\scratch\transcript_analysis.json", encoding="utf-8"))

script_lines = [
    "Đây là 5 lời khuyên lập trình mà mình ước mình biết từ năm 18 tuổi.",
    "Một, học cách code cùng AI.",
    "Hãy tận dụng công cụ như Claude Code hay Codex để làm việc nhanh hơn, nhưng đừng để bản thân phụ thuộc vào nó.",
    "Hai, bạn vẫn phải biết đọc hiểu mã nguồn.",
    "Tự gõ code không còn quá quan trọng khi đã có AI, nhưng khả năng nhảy vào một dự án mới và hiểu nhanh cách mọi thứ vận hành ngầm bên dưới mới là kỹ năng đắt giá nhất của lập trình viên.",
    "Ba, tập trung vào hạ tầng hệ thống.",
    "Khi AI giúp viết code dễ hơn, kiến thức về AWS, Docker, cơ sở dữ liệu và thiết kế hệ thống sẽ quyết định sản phẩm của bạn có thể mở rộng và bảo trì lâu dài hay không.",
    "Bốn, cách duy nhất để học lập trình là tự tay xây dựng thứ gì đó.",
    "Đừng kẹt mãi ở việc xem hướng dẫn, hãy chọn một vấn đề thực tế của chính bạn và tự làm một giải pháp hoàn chỉnh từ con số không.",
    "Năm, làm mọi cách để có một kỳ thực tập.",
    "Hãy tham gia hackathon, hội chợ việc làm, mở rộng mối quan hệ và nhắn tin thẳng cho các nhà sáng lập.",
    "Một kỳ thực tập tốt chính là con đường ngắn nhất để có việc làm chính thức trong thị trường khắc nghiệt hiện nay."
]

gt_words = []
for line in script_lines:
    for w in line.split():
        gt_words.append(w)

aligned_words = []
for i, gt_w in enumerate(gt_words):
    ww = raw_whisper[i]
    start = ww["start"]
    end = ww["end"]
    start_frame = max(0, round(start * 30))
    end_frame = max(start_frame + 1, round(end * 30))
    aligned_words.append({
        "text": gt_w,
        "start": start,
        "end": end,
        "start_frame": start_frame,
        "end_frame": end_frame
    })

phrase_chunks = []
chunk_size = 4
for i in range(0, len(aligned_words), chunk_size):
    chunk_words = aligned_words[i:i+chunk_size]
    chunk_text = " ".join([w["text"] for w in chunk_words])
    phrase_chunks.append({
        "text": chunk_text,
        "start_frame": chunk_words[0]["start_frame"],
        "end_frame": chunk_words[-1]["end_frame"] + 4,
        "words": chunk_words
    })

out_captions = Path(r"videos\b-roll\2026\2026-11-17\src\captions.json")
out_captions.write_text(json.dumps(phrase_chunks, ensure_ascii=False, indent=2), encoding="utf-8")

timing_lines = []
for c in phrase_chunks:
    timing_lines.append(f"{c['start_frame']:04d}-{c['end_frame']:04d}: {c['text']}")

out_timing = Path(r"videos\b-roll\2026\2026-11-17\timing.txt")
out_timing.write_text("\n".join(timing_lines) + "\n", encoding="utf-8")

print(f"Generated captions for raw audio: {len(phrase_chunks)} chunks, last frame: {phrase_chunks[-1]['end_frame']}")
