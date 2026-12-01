import os
import subprocess
from pathlib import Path
from PIL import Image
import numpy as np

# Transcribe nick 3 to see what Nick is saying at each second
import sys
sys.path.insert(0, str(Path.cwd()))
from faster_whisper import WhisperModel
from pipeline.project import local_model

model_path = str(local_model())
whisper = WhisperModel(model_path, device="cpu", compute_type="int8", local_files_only=True)
nick3_path = Path("videos/tech-explainer/2026-11-6/assets/nick 3.mp4")

segments, _ = whisper.transcribe(str(nick3_path), language="en", word_timestamps=True)
with open("videos/tech-explainer/2026-11-6/nick_3_transcript.md", "w", encoding="utf-8") as f:
    f.write("# Nick 3 Transcript & Timing\n\n")
    for s in segments:
        f.write(f"[{s.start:.2f}s - {s.end:.2f}s]: {s.text}\n")
print("Transcribed nick 3")
