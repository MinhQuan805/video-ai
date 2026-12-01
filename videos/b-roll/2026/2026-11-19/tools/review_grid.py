import os
import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def main():
    repo_root = Path(".").resolve()
    base_dir = Path("videos/b-roll/2026/2026-11-19").resolve()
    
    # Point TEMP and TMP to Drive D
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)
    
    temp_dir = repo_root / 'temp' / '2026-11-19' / 'b-roll'
    frames_dir = temp_dir / 'stills'
    review_dir = temp_dir / 'review'
    frames_dir.mkdir(parents=True, exist_ok=True)
    review_dir.mkdir(parents=True, exist_ok=True)
    
    output_dir = base_dir / 'output'
    output_dir.mkdir(parents=True, exist_ok=True)
    root_output_dir = repo_root / 'output'
    root_output_dir.mkdir(parents=True, exist_ok=True)

    # 9 representative keyframes across the 1451-frame composition
    frames = [
        50,   # Hook: Drink 1 Desk Start + HookBadge
        160,  # Step 1: Daydreaming Work + StepTitle
        260,  # Step 1: Working 3.2 + FeatureList RemotionUI
        370,  # Step 2: Normal Working 2.2 + StepTitle
        480,  # Step 2: Working 2 + SearchResultsPopulate RemotionUI
        690,  # Step 3: Typing 1 + ClaudeChat RemotionUI
        900,  # Step 4: Working 1 + ChangelogEntry RemotionUI
        1150, # Step 5: Working 4.1 + TimelineSteps RemotionUI
        1380, # Outro: Drink 2 + NotificationStack RemotionUI
    ]
    labels = [
        '01 / Hook: Drink 1 + Hook Badge',
        '02 / Step 1: Daydreaming + Title',
        '03 / Step 1: FeatureList RemotionUI',
        '04 / Step 2: Normal Working + Title',
        '05 / Step 2: SearchResults RemotionUI',
        '06 / Step 3: ClaudeChat RemotionUI',
        '07 / Step 4: ChangelogEntry RemotionUI',
        '08 / Step 5: TimelineSteps RemotionUI',
        '09 / Outro: NotificationStack RemotionUI',
    ]

    print("Rendering keyframes for b-roll-2026-11-19...")
    import sys
    force = '--force' in sys.argv
    rendered_images = []
    for f_num, label in zip(frames, labels):
        dest = frames_dir / f'{f_num}.png'
        if force and dest.exists():
            dest.unlink()
        if not dest.exists():
            cmd = [
                'npx', 'remotion', 'still', 'src/index.ts', 'b-roll-2026-11-19',
                f'--frame={f_num}',
                f'--output={str(dest)}',
                '--port=3073',
                '--gl=angle'
            ]
            print(f"Rendering frame {f_num} ({label})...")
            subprocess.run(cmd, check=True, shell=True)
        else:
            print(f"Using existing frame {f_num} ({label})...")
        rendered_images.append((dest, label))

    # Grid stitching: 3 columns x 3 rows
    cols = 3
    rows = (len(rendered_images) + cols - 1) // cols
    
    thumb_w = 480
    thumb_h = int(thumb_w * 1920 / 1080)
    label_h = 44
    gap = 20
    pad = 30
    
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
    grid_img.save(review_out_local, quality=95)
    grid_img.save(review_out_root, quality=95)
    print(f"Successfully generated review grid at: {review_out_local} and {review_out_root}")

if __name__ == '__main__':
    main()
