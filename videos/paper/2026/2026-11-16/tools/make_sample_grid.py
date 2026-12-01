import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def main():
    frames_dir = Path("videos/paper/2026/2026-11-16/analysis/sample_frames")
    frames = sorted(frames_dir.glob("frame_*.png"))
    if not frames:
        print("No frames found!")
        return

    columns = 8
    rows = (len(frames) + columns - 1) // columns
    panel_w = 180
    panel_h = 320
    gap = 8
    header = 24

    total_w = columns * (panel_w + gap) + gap
    total_h = rows * (panel_h + header + gap) + gap

    canvas = Image.new("RGB", (total_w, total_h), "#1e1e1e")
    draw = ImageDraw.Draw(canvas)

    try:
        font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 14)
    except:
        font = ImageFont.load_default()

    for idx, fpath in enumerate(frames):
        c = idx % columns
        r = idx // columns
        x = gap + c * (panel_w + gap)
        y = gap + r * (panel_h + header + gap)

        sec = idx + 1
        draw.text((x + 4, y + 4), f"Sec {sec:02d} ({idx*30}f)", fill="#ffffff", font=font)

        img = Image.open(fpath).resize((panel_w, panel_h), Image.Resampling.LANCZOS)
        canvas.paste(img, (x, y + header))

    out_path = Path("videos/paper/2026/2026-11-16/analysis/sample_grid.png")
    canvas.save(out_path)
    print(f"Saved sample grid to {out_path}")

if __name__ == "__main__":
    main()
