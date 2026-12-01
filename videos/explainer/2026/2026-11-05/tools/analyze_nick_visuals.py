import os
from pathlib import Path
from PIL import Image
import numpy as np

frame_dir = Path("temp/2026-11-5/reference/nick_frames")
files = sorted([f for f in os.listdir(frame_dir) if f.endswith(".png")])

print(f"Total frames: {len(files)}")
for f in files:
    im = Image.open(frame_dir / f)
    w, h = im.size
    arr = np.array(im)
    # Check top half vs bottom half brightness / variance
    top = arr[:h//2, :]
    bot = arr[h//2:, :]
    # Print basic stats
    print(f"{f}: size={w}x{h}, top_mean={top.mean():.1f}, bot_mean={bot.mean():.1f}")
