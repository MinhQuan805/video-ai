#!/usr/bin/env python3
import json
from pathlib import Path

# Transcript segments from faster-whisper aligned with refined text
script_content = """# 5 Bước Tự Làm App Đầu Tiên Cùng AI Khi Chưa Biết Code

Chưa biết code, bạn có thể làm được app đầu tiên chỉ với 5 bước này.

Một, chọn một vấn đề hoặc một việc bạn muốn giải quyết.

Bắt đầu với một việc đủ nhỏ để bạn có thể làm ra bản đầu tiên rồi dùng thử ngay.

Hai, tham khảo các sản phẩm đã có trên thị trường, xem họ giải quyết vấn đề đó như thế nào, rồi chọn những phần bạn muốn đưa vào app của mình.

Ba, mở Cursor hoặc v0 rồi nhập yêu cầu, nói rõ app cần làm gì và bạn muốn sử dụng nó như thế nào.

Bốn, tự dùng thử và sửa từng lỗi. Khi gặp lỗi, hãy nói cho AI biết bạn vừa làm gì, chuyện gì xảy ra và bạn mong nó hoạt động ra sao.

Năm, nâng cấp app cùng AI, mỗi lần một tính năng. Thử cho ổn tính năng vừa thêm rồi mới yêu cầu phần tiếp theo.

Cứ làm vậy, bạn sẽ quen với cách chia nhỏ ý tưởng khi viết code. Nếu bạn có một ý tưởng nhỏ, lưu video này lại để lúc bắt đầu có 5 bước làm theo nha.
"""

# Word data from whisper
raw_segments = [
    # Hook
    [("Chưa", 0.0, 0.6), ("biết", 0.6, 0.76), ("code,", 0.76, 1.06), ("bạn", 1.24, 1.38), ("có", 1.38, 1.56), ("thể", 1.56, 1.72), ("làm", 1.72, 1.96), ("được", 1.96, 2.1), ("app", 2.1, 2.28), ("đầu", 2.28, 2.6), ("tiên", 2.6, 2.72), ("chỉ", 2.72, 2.88), ("với", 2.88, 3.0), ("5", 3.0, 3.22), ("bước", 3.22, 3.36), ("này.", 3.36, 3.8)],
    # Step 1
    [("1.", 4.24, 4.5), ("Chọn", 4.64, 4.82), ("một", 4.82, 5.02), ("vấn", 5.02, 5.24), ("đề", 5.24, 5.38), ("hoặc", 5.38, 5.56), ("một", 5.56, 5.76), ("việc", 5.76, 5.9), ("bạn", 5.9, 6.12), ("muốn", 6.12, 6.32), ("giải", 6.32, 6.56), ("quyết.", 6.56, 6.94)],
    [("Bắt", 7.1, 7.28), ("đầu", 7.28, 7.38), ("với", 7.38, 7.52), ("một", 7.52, 7.74), ("việc", 7.74, 7.92), ("đủ", 7.92, 8.08), ("nhỏ", 8.08, 8.32), ("để", 8.32, 8.4), ("bạn", 8.4, 8.56), ("có", 8.56, 8.72), ("thể", 8.72, 8.82), ("làm", 8.82, 9.04), ("ra", 9.04, 9.2), ("bản", 9.2, 9.36), ("đầu", 9.36, 9.58), ("tiên", 9.58, 9.78), ("rồi", 9.78, 9.9), ("dùng", 9.9, 10.12), ("thử", 10.12, 10.28), ("ngay.", 10.28, 10.94)],
    # Step 2
    [("2.", 11.14, 11.5), ("Tham", 11.66, 11.82), ("khảo", 11.82, 11.94), ("các", 11.94, 12.22), ("sản", 12.22, 12.46), ("phẩm", 12.46, 12.58), ("đã", 12.58, 12.76), ("có", 12.76, 12.88), ("trên", 12.88, 13.06), ("thị", 13.06, 13.3), ("trường,", 13.3, 13.62), ("xem", 13.86, 13.94), ("họ", 13.94, 14.08), ("giải", 14.08, 14.28), ("quyết", 14.28, 14.38), ("vấn", 14.38, 14.62), ("đề", 14.62, 14.68), ("đó", 14.68, 14.86), ("như", 14.86, 15.08), ("thế", 15.08, 15.22), ("nào,", 15.22, 15.6), ("rồi", 15.72, 15.84), ("chọn", 15.84, 16.06), ("những", 16.06, 16.28), ("phần", 16.28, 16.44), ("bạn", 16.44, 16.6), ("muốn", 16.6, 16.76), ("đưa", 16.76, 16.9), ("vào", 16.9, 17.04), ("app", 17.04, 17.26), ("của", 17.26, 17.46), ("mình.", 17.46, 17.76)],
    # Step 3
    [("3.", 19.36, 19.72), ("Mở", 19.94, 20.06), ("Cursor", 20.06, 20.54), ("hoặc", 20.54, 20.8), ("v0", 20.8, 21.36), ("rồi", 21.36, 21.58), ("nhập", 21.58, 21.76), ("yêu", 21.76, 22.02), ("cầu,", 22.02, 22.5), ("nói", 22.5, 22.76), ("rõ", 22.76, 22.94), ("app", 22.94, 23.2), ("cần", 23.2, 23.38), ("làm", 23.38, 23.58), ("gì", 23.58, 23.78), ("và", 23.78, 23.96), ("bạn", 23.96, 24.12), ("muốn", 24.12, 24.32), ("sử", 24.32, 24.46), ("dụng", 24.46, 24.62), ("nó", 24.62, 24.78), ("như", 24.78, 24.96), ("thế", 24.96, 25.1), ("nào.", 25.1, 25.32)],
    # Step 4
    [("4.", 25.98, 26.34), ("Tự", 26.6, 26.82), ("dùng", 26.82, 27.04), ("thử", 27.04, 27.34), ("và", 27.34, 27.48), ("sửa", 27.48, 27.68), ("từng", 27.68, 27.94), ("lỗi.", 27.94, 28.22), ("Khi", 28.58, 28.7), ("gặp", 28.7, 28.94), ("lỗi,", 28.94, 29.2), ("hãy", 29.32, 29.42), ("nói", 29.42, 29.54), ("cho", 29.54, 29.74), ("AI", 29.74, 29.92), ("biết", 29.92, 30.18), ("bạn", 30.18, 30.32), ("vừa", 30.32, 30.52), ("làm", 30.52, 30.68), ("gì,", 30.68, 30.98), ("chuyện", 31.2, 31.32), ("gì", 31.32, 31.42), ("xảy", 31.42, 31.6), ("ra", 31.6, 31.82), ("và", 31.82, 31.94), ("bạn", 31.94, 32.12), ("mong", 32.12, 32.28), ("nó", 32.28, 32.46), ("hoạt", 32.46, 32.62), ("động", 32.62, 32.76), ("ra", 32.76, 32.98), ("sao.", 32.98, 33.28)],
    # Step 5
    [("5.", 33.82, 34.18), ("Nâng", 34.38, 34.54), ("cấp", 34.54, 34.7), ("app", 34.7, 35.04), ("cùng", 35.04, 35.24), ("AI,", 35.24, 35.82), ("mỗi", 36.1, 36.18), ("lần", 36.18, 36.38), ("một", 36.38, 36.54), ("tính", 36.54, 36.7), ("năng.", 36.7, 37.16), ("Thử", 37.46, 37.68), ("cho", 37.68, 37.98), ("ổn", 37.98, 38.3), ("tính", 38.3, 38.48), ("năng", 38.48, 38.74), ("vừa", 38.74, 38.92), ("thêm", 38.92, 39.22), ("rồi", 39.22, 39.4), ("mới", 39.4, 39.58), ("yêu", 39.58, 39.74), ("cầu", 39.74, 39.92), ("phần", 39.92, 40.08), ("tiếp", 40.08, 40.32), ("theo.", 40.32, 40.68)],
    # Outro
    [("Cứ", 40.86, 40.96), ("làm", 40.96, 41.16), ("vậy,", 41.16, 41.32), ("bạn", 41.48, 41.56), ("sẽ", 41.56, 41.74), ("quen", 41.74, 41.92), ("với", 41.92, 42.08), ("cách", 42.08, 42.2), ("chia", 42.2, 42.38), ("nhỏ", 42.38, 42.56), ("ý", 42.56, 42.72), ("tưởng", 42.72, 42.94), ("khi", 42.94, 43.16), ("viết", 43.16, 43.36), ("code.", 43.36, 43.64), ("Nếu", 44.04, 44.16), ("bạn", 44.16, 44.3), ("có", 44.3, 44.54), ("một", 44.54, 44.78), ("ý", 44.78, 44.92), ("tưởng", 44.92, 45.1), ("nhỏ,", 45.1, 45.46), ("lưu", 45.64, 45.76), ("video", 45.76, 46.04), ("này", 46.04, 46.28), ("lại", 46.28, 46.58), ("để", 46.58, 46.76), ("lúc", 46.76, 46.94), ("bắt", 46.94, 47.16), ("đầu", 47.16, 47.28), ("có", 47.28, 47.4), ("5", 47.4, 47.58), ("bước", 47.58, 47.76), ("làm", 47.76, 47.96), ("theo", 47.96, 48.12), ("nha.", 48.12, 48.36)]
]

# Flatten and chunk into 2-3 words per chunk (Skill standard: 2-3 từ mỗi chunk, tối đa 4 từ)
chunks = []
for seg in raw_segments:
    i = 0
    while i < len(seg):
        # Choose chunk size 2 or 3
        # If remaining is 4, do 2 and 2
        rem = len(seg) - i
        if rem == 4:
            take = 2
        elif rem >= 3:
            take = 3
        else:
            take = rem
        
        slice_words = seg[i:i+take]
        word_items = []
        for text, start, end in slice_words:
            start_f = max(0, int(round(start * 30)))
            end_f = max(start_f + 1, int(round(end * 30)))
            word_items.append({
                "text": text,
                "start": start,
                "end": end,
                "start_frame": start_f,
                "end_frame": end_f
            })
        
        c_start_frame = word_items[0]["start_frame"]
        c_end_frame = word_items[-1]["end_frame"] + 2
        chunk_text = " ".join(w["text"] for w in word_items)
        
        chunks.append({
            "start_frame": c_start_frame,
            "end_frame": c_end_frame,
            "text": chunk_text,
            "words": word_items
        })
        i += take

# Save script.md
base_dir = Path("videos/b-roll/2026/2026-11-19")
(base_dir / "script.md").write_text(script_content.strip() + "\n", encoding="utf-8")

# Save captions.json
(base_dir / "src/captions.json").write_text(json.dumps(chunks, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# Save timing.txt
timing_lines = []
for c in chunks:
    phrase = " ".join(w["text"] for w in c["words"])
    timing_lines.append(f"{c['start_frame']:04d}-{c['end_frame']:04d}: {phrase}")
(base_dir / "timing.txt").write_text("\n".join(timing_lines) + "\n", encoding="utf-8")

# Save scenes.json
scenes = {
    "totalFrames": 1451,
    "fps": 30,
    "width": 1080,
    "height": 1920,
    "scenes": [
        {
            "id": "hook",
            "title": "5 Bước Tự Làm App Cùng AI",
            "startFrame": 0,
            "endFrame": 127,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/drink-1.mp4", "from": 0, "duration": 127, "name": "drink-1"}
            ]
        },
        {
            "id": "step1",
            "title": "1. Chọn vấn đề đủ nhỏ",
            "startFrame": 127,
            "endFrame": 334,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/daydreaming-work.mp4", "from": 127, "duration": 105, "name": "daydreaming-work"},
                {"src": "videos/b-roll/2026-11-19/working-3-2.mp4", "from": 232, "duration": 102, "name": "working-3-2"}
            ]
        },
        {
            "id": "step2",
            "title": "2. Tham khảo sản phẩm có sẵn",
            "startFrame": 334,
            "endFrame": 580,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/normal-working-2-2.mp4", "from": 334, "duration": 110, "name": "normal-working-2-2"},
                {"src": "videos/b-roll/2026-11-19/working-2.mp4", "from": 444, "duration": 136, "name": "working-2"}
            ]
        },
        {
            "id": "step3",
            "title": "3. Nhập yêu cầu cho AI",
            "startFrame": 580,
            "endFrame": 779,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/typing-1.mp4", "from": 580, "duration": 110, "name": "typing-1"},
                {"src": "videos/b-roll/2026-11-19/working-5-2.mp4", "from": 690, "duration": 89, "name": "working-5-2"}
            ]
        },
        {
            "id": "step4",
            "title": "4. Dùng thử và sửa từng lỗi",
            "startFrame": 779,
            "endFrame": 1014,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/working-5-1.mp4", "from": 779, "duration": 118, "name": "working-5-1"},
                {"src": "videos/b-roll/2026-11-19/working-1.mp4", "from": 897, "duration": 117, "name": "working-1"}
            ]
        },
        {
            "id": "step5",
            "title": "5. Nâng cấp mỗi lần một tính năng",
            "startFrame": 1014,
            "endFrame": 1225,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/working-4-2.mp4", "from": 1014, "duration": 105, "name": "working-4-2"},
                {"src": "videos/b-roll/2026-11-19/working-4-1.mp4", "from": 1119, "duration": 106, "name": "working-4-1"}
            ]
        },
        {
            "id": "outro",
            "title": "Lưu lại video để bắt đầu",
            "startFrame": 1225,
            "endFrame": 1451,
            "broll": [
                {"src": "videos/b-roll/2026-11-19/chill-2.mp4", "from": 1225, "duration": 110, "name": "chill-2"},
                {"src": "videos/b-roll/2026-11-19/drink-2.mp4", "from": 1335, "duration": 116, "name": "drink-2"}
            ]
        }
    ]
}

(base_dir / "scenes.json").write_text(json.dumps(scenes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Alignment generated successfully! Total frames: 1451, Chunks: {len(chunks)}")
