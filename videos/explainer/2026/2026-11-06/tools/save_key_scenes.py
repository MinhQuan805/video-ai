from PIL import Image
import os
from pathlib import Path

frame_dir = Path("temp/2026-11-6/reference/nick_frames")
out_dir = Path("temp/2026-11-6/reference/key_scenes")
out_dir.mkdir(parents=True, exist_ok=True)

# Key frames: 2 (Hook), 7 (Dark UI), 11 (Inputs), 14 (Inputs), 19 (Table Full), 24 (Social Icons), 28 (CTA)
key_indices = [2, 7, 11, 14, 19, 24, 28]

for idx in key_indices:
    fn = f"frame_{idx:03d}.png"
    im = Image.open(frame_dir / fn)
    # Save preview resized
    im.resize((360, 640)).save(out_dir / f"scene_{idx:02d}.jpg", quality=85)

print("Saved key scenes to", out_dir)
