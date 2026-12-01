import os
from pathlib import Path
from PIL import Image

def main():
    root_dir = Path(__file__).resolve().parents[4]
    stills_dir = root_dir / "temp/2026-11-5/stills"
    out_review_local = root_dir / "temp/2026-11-5/tech-explainer/review/review.png"
    out_review_global = root_dir / "temp/2026-11-5/tech-explainer/review/review.png"

    out_review_local.parent.mkdir(parents=True, exist_ok=True)
    out_review_global.parent.mkdir(parents=True, exist_ok=True)

    target_frames = [72, 140, 240, 350, 430, 540, 630, 780, 950, 1120, 1260, 1370]
    files = [f"frame_{f}.png" for f in target_frames if (stills_dir / f"frame_{f}.png").exists()]

    if not files:
        print("No frames found in:", stills_dir)
        return

    print(f"Found {len(files)} target frames. Stitching grid...")

    # 4 columns grid
    cols = 4
    rows = (len(files) + cols - 1) // cols

    imgs = [Image.open(stills_dir / f) for f in files]
    w, h = imgs[0].size

    grid = Image.new("RGB", (cols * w, rows * h), (15, 23, 42))

    for idx, img in enumerate(imgs):
        c = idx % cols
        r = idx // cols
        grid.paste(img, (c * w, r * h))

    grid.save(out_review_local)
    grid.save(out_review_global)
    print("Saved stitched review grid to:", out_review_local)

if __name__ == "__main__":
    main()
