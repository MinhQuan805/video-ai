import os
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def main():
    repo_root = Path(".").resolve()
    sys_temp = (repo_root / "temp" / "_system" / "temp").resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ["TEMP"] = str(sys_temp)
    os.environ["TMP"] = str(sys_temp)

    base_dir = Path("videos/talking-head/2026/2026-11-22").resolve()
    temp_dir = repo_root / "temp" / "2026-11-22" / "talking-head-1122" / "review_stills"
    temp_dir.mkdir(parents=True, exist_ok=True)
    output_dir = base_dir / "output"
    output_dir.mkdir(parents=True, exist_ok=True)

    print("Bundling once into Drive D...")
    subprocess.run(["node", str(base_dir / "tools" / "bundle_review.mjs")], check=True)
    bundle_dir = str(repo_root / "temp" / "2026-11-22" / "talking-head-1122" / "bundle")

    frames = [45, 125, 250, 385, 505, 640, 870, 965, 1095, 1265]
    labels = [
        "01 / Hook 1: SEO Lên Top",
        "02 / Hook 1: AI Đề Xuất",
        "03 / Cảnh 1: Website #1 Top SERP",
        "04 / Cảnh 2: Bấm Link & Đọc Webpage",
        "05 / Cảnh 3: Dịch Chuyển Sang AI Hub",
        "06 / Cảnh 4: Tổng Hợp ChatGPT/Gemini",
        "07 / Cảnh 5: Nhắc Tên · Trích Dẫn · Gợi Ý",
        "08 / Cảnh 6: Thứ Hạng vs Độ Phủ AI",
        "09 / Cảnh 7: Kiểm Định Hiện Diện AI",
        "10 / Cảnh 8: Yếu Tố Quyết Định (Outro)",
    ]

    print("Rendering key frames for talking-head-2026-11-22...")
    stills = []
    config_path = str(base_dir / "remotion.review.config.ts")

    for f_num, label in zip(frames, labels):
        dest = temp_dir / f"{f_num}.png"
        if not dest.exists():
            cmd = [
                "npx", "remotion", "still",
                bundle_dir,
                "talking-head-2026-11-22",
                str(dest),
                f"--frame={f_num}",
            ]
            print(f"Rendering frame {f_num}...")
            subprocess.run(cmd, check=True, shell=True)
        stills.append((dest, label))

    print("Stitching review grid...")
    # 5 columns x 2 rows
    cols = 5
    rows = 2
    thumb_w = 400
    thumb_h = int(thumb_w * 1920 / 1080) # 711 px
    pad = 20
    header_h = 40

    grid_w = cols * thumb_w + (cols + 1) * pad
    grid_h = rows * (thumb_h + header_h) + (rows + 1) * pad

    grid = Image.new("RGB", (grid_w, grid_h), (245, 243, 239))
    draw = ImageDraw.Draw(grid)

    try:
        font = ImageFont.truetype(str(repo_root / "fonts" / "Inter.ttf"), 18)
    except:
        font = ImageFont.load_default()

    for idx, (img_path, label) in enumerate(stills):
        r = idx // cols
        c = idx % cols
        x = pad + c * (thumb_w + pad)
        y = pad + r * (thumb_h + header_h + pad)

        with Image.open(img_path) as im:
            thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            grid.paste(thumb, (x, y + header_h))

        # Draw Label Header
        draw.rectangle([x, y, x + thumb_w, y + header_h - 4], fill=(235, 230, 222))
        draw.text((x + 12, y + 8), label, fill=(26, 24, 22), font=font)

    review_out = output_dir / "review.png"
    grid.save(review_out, quality=95)
    root_review = repo_root / "output" / "review.png"
    root_review.parent.mkdir(parents=True, exist_ok=True)
    grid.save(root_review, quality=95)
    print(f"Review grid saved to: {review_out} and {root_review}")

if __name__ == "__main__":
    main()
