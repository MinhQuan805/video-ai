import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def main():
    repo_root = Path(".").resolve()
    base_dir = Path("videos/b-roll/2026/2026-11-19").resolve()
    
    frames_dir = repo_root / 'temp' / '2026-11-19' / 'b-roll' / 'stills'
    output_dir = base_dir / 'output'
    output_dir.mkdir(parents=True, exist_ok=True)
    root_output_dir = repo_root / 'output'
    root_output_dir.mkdir(parents=True, exist_ok=True)

    frames = [50, 250, 370, 445, 530, 620, 695, 910, 1150, 1370]
    labels = [
        '01 / Hook: HookBadge Pill',
        '02 / Step 1: Pencil Drafting Sheet',
        '03 / Step 2: Section Title (2. Tham khảo...)',
        '04 / Step 2A: Notion Interface Scan Line',
        '05 / Step 2B: Monochromatic Wireframe UI',
        '06 / Step 3A: Center Codex & Claude Cards',
        '07 / Step 3B: RemotionUI ClaudeCode Terminal',
        '08 / Step 4: Apple Kanban Board',
        '09 / Step 5: Iterative Growth Graph',
        '10 / Outro: RemotionUI NotificationStack',
    ]

    rendered_images = []
    for f_num, label in zip(frames, labels):
        dest = frames_dir / f'{f_num}.png'
        if not dest.exists():
            raise FileNotFoundError(f"Missing frame {dest}")
        rendered_images.append((dest, label))

    cols = 5
    rows = (len(rendered_images) + cols - 1) // cols
    
    thumb_w = 380
    thumb_h = int(thumb_w * 1920 / 1080)
    label_h = 44
    gap = 16
    pad = 24
    
    grid_w = pad * 2 + cols * thumb_w + (cols - 1) * gap
    grid_h = pad * 2 + rows * (thumb_h + label_h) + (rows - 1) * gap
    
    grid_img = Image.new('RGB', (grid_w, grid_h), color=(15, 23, 42))
    draw = ImageDraw.Draw(grid_img)
    
    try:
        font = ImageFont.truetype("arial.ttf", 20)
    except Exception:
        font = ImageFont.load_default()

    for idx, (img_path, label) in enumerate(rendered_images):
        r = idx // cols
        c = idx % cols
        x = pad + c * (thumb_w + gap)
        y = pad + r * (thumb_h + label_h + gap)
        
        with Image.open(img_path) as im:
            thumb = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            grid_img.paste(thumb, (x, y))
            
        text_bbox = draw.textbbox((0, 0), label, font=font)
        text_w = text_bbox[2] - text_bbox[0]
        text_x = x + (thumb_w - text_w) // 2
        text_y = y + thumb_h + 10
        
        draw.rectangle([x, y + thumb_h, x + thumb_w, y + thumb_h + label_h], fill=(30, 41, 59))
        draw.text((text_x, text_y), label, fill=(241, 245, 249), font=font)

    review_out_local = output_dir / 'review.png'
    review_out_root = root_output_dir / 'review.png'
    
    if review_out_local.exists():
        try:
            review_out_local.unlink()
        except Exception:
            pass
            
    if review_out_root.exists():
        try:
            review_out_root.unlink()
        except Exception:
            pass

    grid_img.save(review_out_local, quality=95)
    grid_img.save(review_out_root, quality=95)
    print(f"Successfully generated review grid at: {review_out_local} and {review_out_root}")

if __name__ == '__main__':
    main()
