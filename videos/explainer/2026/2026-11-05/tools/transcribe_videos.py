import os
import sys
from pathlib import Path

# Add project root to sys.path
sys.path.insert(0, str(Path.cwd()))

import math
from faster_whisper import WhisperModel
from pipeline.project import local_model

def main():
    model_path = str(local_model())
    print(f"Loading Whisper model from {model_path}...")
    whisper = WhisperModel(model_path, device="cpu", compute_type="int8", local_files_only=True)

    # 1. Transcribe for-ai.mp4 (Vietnamese)
    for_ai_path = Path("videos/tech-explainer/2026-11-5/assets/for-ai.mp4")
    print(f"Transcribing {for_ai_path} (vi)...")
    segments_vi, info_vi = whisper.transcribe(str(for_ai_path), language="vi", word_timestamps=True, vad_filter=True)
    
    script_lines = []
    timing_lines = []
    caption_records = []
    
    timing_lines.append("# Timing Breakdown for tech-explainer/2026-11-5 (30 fps)")
    timing_lines.append("# Format: [START_FRAME - END_FRAME] (DURATION_SEC) SCENE_NAME : SCRIPT_CUE\n")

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

    # Write script.md
    script_path = Path("videos/tech-explainer/2026-11-5/script.md")
    with open(script_path, "w", encoding="utf-8") as f:
        f.write("# Kịch Bản Video: 2026-11-5 (for-ai)\n\n")
        f.write("\n\n".join(script_lines) + "\n")
    print(f"Saved script to {script_path}")

    # Write timing.txt
    timing_path = Path("videos/tech-explainer/2026-11-5/timing.txt")
    with open(timing_path, "w", encoding="utf-8") as f:
        f.write("\n".join(timing_lines) + "\n")
    print(f"Saved timing to {timing_path}")

    # Write captions_raw.json for Remotion
    import json
    captions_path = Path("videos/tech-explainer/2026-11-5/captions_raw.json")
    with open(captions_path, "w", encoding="utf-8") as f:
        json.dump(caption_records, f, ensure_ascii=False, indent=2)
    print(f"Saved captions to {captions_path}")

    # 2. Transcribe nick 2.mp4 (English)
    nick_path = Path("videos/tech-explainer/2026-11-5/assets/nick 2.mp4")
    print(f"Transcribing {nick_path} (en)...")
    segments_en, info_en = whisper.transcribe(str(nick_path), language="en", word_timestamps=True, vad_filter=True)
    
    nick_lines = []
    nick_lines.append("# Nick 2 Video Reference Transcript\n")
    for idx, seg in enumerate(segments_en):
        nick_lines.append(f"[{seg.start:.2f}s - {seg.end:.2f}s] {seg.text.strip()}")
    
    nick_out = Path("videos/tech-explainer/2026-11-5/nick_2_transcript.md")
    with open(nick_out, "w", encoding="utf-8") as f:
        f.write("\n".join(nick_lines) + "\n")
    print(f"Saved Nick 2 transcript to {nick_out}")

if __name__ == "__main__":
    main()
