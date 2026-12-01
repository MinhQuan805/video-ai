import json
from pathlib import Path

raw_path = Path("videos/tech-explainer/2026-11-5/captions_raw.json")
with open(raw_path, "r", encoding="utf-8") as f:
    raw_segments = json.load(f)

# Flatten all words with cleaned text and start/end frames
all_words = []
for seg in raw_segments:
    for w in seg.get("words", []):
        text = w.get("word", "").strip()
        if not text:
            continue
        all_words.append({
            "text": text,
            "start": w.get("start", 0),
            "end": w.get("end", 0),
            "start_frame": w.get("startFrame", 0),
            "end_frame": w.get("endFrame", 0)
        })

print(f"Total words: {len(all_words)}")

# Chunk words into groups of 2 to 4 words per phrase (matching 04-11-26 captionChunks)
phrases = []
i = 0
while i < len(all_words):
    # Choose chunk size: 3 words typically, 2 if short, 4 if fitting
    chunk_size = 3
    if i + chunk_size > len(all_words):
        chunk_size = len(all_words) - i
    elif i + chunk_size == len(all_words) - 1:
        chunk_size = 2 # avoid leaving 1 lonely word at end

    chunk = all_words[i : i + chunk_size]
    phrase_text = " ".join(w["text"] for w in chunk)
    phrases.append({
        "text": phrase_text,
        "start_frame": chunk[0]["start_frame"],
        "end_frame": chunk[-1]["end_frame"],
        "words": chunk
    })
    i += chunk_size

out_path = Path("videos/tech-explainer/2026-11-5/src/captions.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(phrases, f, ensure_ascii=False, indent=2)

print(f"Saved {len(phrases)} chunks to {out_path}")
