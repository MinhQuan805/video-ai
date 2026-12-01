import os
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

rootDir = Path(__file__).resolve().parent.parent
stillsDir = rootDir.parents[2] / "temp" / "2026-11-6" / "stills"
outputFile = rootDir.parents[2] / "temp/2026-11-6/tech-explainer/review/review.png"

outputFile.parent.mkdir(parents=True, exist_ok=True)

files = sorted(
    [f for f in os.listdir(stillsDir) if f.startswith("frame_") and f.endswith(".png")],
    key=lambda x: int(x.split("_")[1].split(".")[0])
)

if not files:
    print("No still frames found in", stillsDir)
    exit(1)

images = [Image.open(stillsDir / f) for f in files]
w, h = images[0].size

# 4 columns, 3 rows for 12 frames
cols = 4
rows = (len(images) + cols - 1) // cols

pad = 16
header_h = 36
cell_w = w
cell_h = h + header_h

total_w = cols * cell_w + (cols + 1) * pad
total_h = rows * cell_h + (rows + 1) * pad

grid = Image.new("RGB", (total_w, total_h), (24, 24, 27))
draw = ImageDraw.Draw(grid)

for idx, (img, fname) in enumerate(zip(images, files)):
    frame_num = fname.split("_")[1].split(".")[0]
    sec = float(frame_num) / 30.0
    c = idx % cols
    r = idx // cols

    x = pad + c * (cell_w + pad)
    y = pad + r * (cell_h + pad)

    # Frame header text
    label = f"Frame {frame_num} ({sec:.2f}s)"
    draw.rectangle([x, y, x + cell_w, y + header_h], fill=(39, 39, 42))
    draw.text((x + 12, y + 8), label, fill=(244, 244, 245))

    # Paste image
    grid.paste(img, (x, y + header_h))

outputFile.parent.mkdir(parents=True, exist_ok=True)
grid.save(outputFile, quality=90)
print(f"Saved review grid with {len(images)} frames to: {outputFile}")
