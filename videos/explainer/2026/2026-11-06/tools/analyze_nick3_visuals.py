import os
from pathlib import Path
from PIL import Image
import numpy as np

frame_dir = Path("temp/2026-11-6/reference/nick_frames")
files = sorted([f for f in os.listdir(frame_dir) if f.endswith(".png")])

report = []
report.append("| Second | Frame | Top Mean | Bot Mean | Layout Type | Description / Notes |")
report.append("|---|---|---|---|---|---|")

for idx, f in enumerate(files):
    sec = idx + 1
    im = Image.open(frame_dir / f)
    w, h = im.size
    arr = np.array(im)
    top = arr[:int(h * 0.45), :]
    mid = arr[int(h * 0.35):int(h * 0.65), :]
    bot = arr[int(h * 0.55):, :]
    
    # Check if speaker is present in bottom half vs full screen UI
    # In nick 3, let's see where the speaker facecam is
    bot_mean = bot.mean()
    top_mean = top.mean()
    report.append(f"| {sec:02d}s | {f} | {top_mean:.1f} | {bot_mean:.1f} | | |")

with open("videos/tech-explainer/2026-11-6/nick_3_layout_analysis.md", "w", encoding="utf-8") as out:
    out.write("\n".join(report) + "\n")

print("Created layout analysis template")
