import os
from pathlib import Path
from PIL import Image

frame_dir = Path("temp/2026-11-6/reference/nick_frames")
out_dir = Path("temp/2026-11-6/reference/nick_crops")
out_dir.mkdir(parents=True, exist_ok=True)

# For each frame, crop the top card / graphic area (e.g., top 60%) and save
for f in sorted(os.listdir(frame_dir)):
    if f.endswith(".png"):
        im = Image.open(frame_dir / f)
        w, h = im.size
        # Crop top motion area
        top_crop = im.crop((0, 0, w, int(h * 0.65)))
        top_crop.save(out_dir / f)

print("Saved cropped motion areas")
