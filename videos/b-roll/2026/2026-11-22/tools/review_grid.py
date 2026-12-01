import os
import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

def main():
    repo_root = Path(".").resolve()
    base_dir = Path("videos/b-roll/2026/2026-11-22").resolve()
    
    # Point TEMP and TMP to Drive D
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)
    
    # Temporary stills and reviews in temp/2026-11-22/b-roll/
    temp_dir = repo_root / 'temp' / '2026-11-22' / 'b-roll'
    frames_dir = temp_dir / 'stills'
    review_dir = temp_dir / 'review'
    frames_dir.mkdir(parents=True, exist_ok=True)
    review_dir.mkdir(parents=True, exist_ok=True)
    
    output_dir = base_dir / 'output'
    output_dir.mkdir(parents=True, exist_ok=True)

    frames = [50, 180, 300, 400, 505, 600, 800, 950, 1140, 1320, 1560, 1670, 1820, 1940, 2065]
    labels = [
        '01 / Hook: Đám hạt & Claude',
        '02 / Nghiên cứu DeepMind',
        '02b / 93% Popup Card',
        '03 / 61.000 tác phẩm Slider',
        '03b / Dàn bài kẻ dòng 5 nốt',
        '04 / Biểu đồ 77% vs 52%',
        '05 / Nhịp điệu câu văn',
        '06 / 3 Dấu vân tay Model',
        '07 / ChatGPT Sách mở & Bầu trời đêm',
        '08a / Bẫy máy dò AI (95.5%)',
        '08b / Bẫy máy dò (VẪN LÀ AI)',
        '09 / Hồ sơ Skill Dossier /emotion',
        '10 / Gõ lệnh /emotion & Cửa sổ chat',
        '11 / Kiến trúc dàn bài Mindmap',
        '12 / Outro Bio Minh Đăng & Link'
    ]

    print("Rendering key frames for b-roll-2026-11-22...")
    for f_num in frames:
        dest = frames_dir / f'{f_num}.png'
        if not dest.exists():
            cmd = [
                'npx', 'remotion', 'still', 'src/index.ts', 'b-roll-2026-11-22',
                f'--frame={f_num}',
                f'--output={str(dest)}',
                '--port=3070',
                '--gl=angle'
            ]
            print(f"Rendering frame {f_num}...")
            subprocess.run(cmd, check=True, shell=True)
        else:
            print(f"Frame {f_num} exists.")

    panel_w, panel_h, gap, header = 216, 384, 12, 38
    columns = 5
    rows = (len(frames) + columns - 1) // columns
    canvas = Image.new('RGB', (columns * (panel_w + gap) + gap, rows * (panel_h + header + gap) + gap), '#1A1A1A')
    draw = ImageDraw.Draw(canvas)

    try:
        font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 13)
    except Exception:
        font = ImageFont.load_default()

    for i, (f_num, label) in enumerate(zip(frames, labels)):
        fpath = frames_dir / f'{f_num}.png'
        if not fpath.exists():
            continue
        c = i % columns
        r = i // columns
        x = gap + c * (panel_w + gap)
        y = gap + r * (panel_h + header + gap)

        draw.text((x + 4, y + 8), label, fill='#FFFFFF', font=font)
        img = Image.open(fpath).resize((panel_w, panel_h), Image.Resampling.LANCZOS)
        canvas.paste(img, (x, y + header))

    temp_out_file = review_dir / 'review.png'
    canvas.save(temp_out_file)
    print(f"Saved review grid to {temp_out_file}")

    canonical_out = output_dir / 'review.png'
    shutil.copy(temp_out_file, canonical_out)
    print(f"Updated canonical review to {canonical_out}")

if __name__ == '__main__':
    main()
