
import sys
from pathlib import Path
from PIL import Image

output_dir = Path("temp/2026-11-9/tech-explainer/review")
output_dir.mkdir(parents=True, exist_ok=True)
still_paths = sys.argv[1:] or sorted(Path("temp/2026-11-9/stills").glob("nick_style_*.png"))

cols = 7
rows = 2
thumb_w, thumb_h = 360, 640
gap = 20
grid_w = cols * thumb_w + (cols + 1) * gap
grid_h = rows * thumb_h + (rows + 1) * gap

review_img = Image.new("RGB", (grid_w, grid_h), color=(240, 240, 242))

for idx, path in enumerate(still_paths):
    c = idx % cols
    r = idx // cols
    x = gap + c * (thumb_w + gap)
    y = gap + r * (thumb_h + gap)
    with Image.open(path) as img:
        thumb = img.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        review_img.paste(thumb, (x, y))

review_path = output_dir / "review.png"
review_img.save(review_path, "PNG", quality=95)
print("Composite review saved to:", review_path)
