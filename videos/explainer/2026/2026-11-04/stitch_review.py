import os
from PIL import Image

stills_dir = r"temp/2026-11-04/tech-explainer/stills"
out_path = r"temp/2026-11-04/tech-explainer/review/review.png"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

target_frames = [45, 110, 145, 190, 255, 330, 410, 510, 575, 640, 710, 820]
files = [f"frame_{f}.png" for f in target_frames if os.path.exists(os.path.join(stills_dir, f"frame_{f}.png"))]

print(f"Found {len(files)} target frames")

# 4 columns x 3 rows grid
cols = 4
rows = (len(files) + cols - 1) // cols

imgs = [Image.open(os.path.join(stills_dir, f)) for f in files]
w, h = imgs[0].size

grid = Image.new("RGB", (cols * w, rows * h), (15, 23, 42))

for idx, img in enumerate(imgs):
    c = idx % cols
    r = idx // cols
    grid.paste(img, (c * w, r * h))

grid.save(out_path)
print("Saved stitched review grid to:", out_path)
