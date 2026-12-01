import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path.cwd()))
from faster_whisper import WhisperModel
from pipeline.project import local_model

def main():
    model_path = str(local_model())
    whisper = WhisperModel(model_path, device="cpu", compute_type="int8", local_files_only=True)
    raw_path = Path("videos/tech-explainer/2026-11-6/assets/raw 11-06.mp4")
    print(f"Transcribing {raw_path} (vi)...")
    segments_vi, _ = whisper.transcribe(str(raw_path), language="vi", word_timestamps=True, vad_filter=True)
    
    script_lines = []
    timing_lines = []
    caption_records = []
    
    timing_lines.append("# Timing Breakdown for tech-explainer/2026-11-6 (30 fps)\n")
    for idx, seg in enumerate(segments_vi):
        text = seg.text.strip()
        script_lines.append(text)
        start_f = int(round(seg.start * 30))
        end_f = int(round(seg.end * 30))
        dur_s = seg.end - seg.start
        timing_lines.append(f"[{start_f:4d} - {end_f:4d}] ({dur_s:.2f}s) Seg_{idx+1:02d} : \"{text}\"")
        words = []
        for w in (seg.words or []):
            words.append({
                "word": w.word.strip(),
                "start": w.start,
                "end": w.end,
                "startFrame": int(round(w.start * 30)),
                "endFrame": int(round(w.end * 30))
            })
        caption_records.append({
            "id": f"seg_{idx+1:02d}",
            "text": text,
            "start": seg.start,
            "end": seg.end,
            "startFrame": start_f,
            "endFrame": end_f,
            "words": words
        })
        
    script_path = Path("videos/tech-explainer/2026-11-6/script.md")
    with open(script_path, "w", encoding="utf-8") as f:
        f.write("# Kịch Bản Video: 2026-11-6 (raw 11-06)\n\n")
        f.write("\n\n".join(script_lines) + "\n")
        
    timing_path = Path("videos/tech-explainer/2026-11-6/timing.txt")
    with open(timing_path, "w", encoding="utf-8") as f:
        f.write("\n".join(timing_lines) + "\n")
        
    import json
    with open("videos/tech-explainer/2026-11-6/captions_raw.json", "w", encoding="utf-8") as f:
        json.dump(caption_records, f, ensure_ascii=False, indent=2)
    print("Done transcribing raw 11-06.mp4")

if __name__ == "__main__":
    main()
