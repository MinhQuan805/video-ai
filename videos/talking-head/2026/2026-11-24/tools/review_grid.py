import os
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw


def main() -> None:
    repo_root = Path('.').resolve()
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)

    base_dir = Path('videos/talking-head/2026/2026-11-24').resolve()
    temp_dir = repo_root / 'temp' / '2026-11-24' / 'talking-head-1124' / 'review_stills'
    temp_dir.mkdir(parents=True, exist_ok=True)
    output_dir = base_dir / 'output'
    output_dir.mkdir(parents=True, exist_ok=True)

    print('Bundling Complete Talking-Head (Hook 1 + Phase 2 + Phase 3)...')
    subprocess.run(['node', str(base_dir / 'tools' / 'bundle_review.mjs')], check=True)
    bundle_dir = str(repo_root / 'temp' / '2026-11-24' / 'talking-head-1124' / 'bundle')

    # 3 Hook 1 + 3 Phase 2 + 4 Phase 3 = 10 frames (5x2 grid)
    frames = [42, 102, 162, 305, 390, 650, 910, 1105, 1215, 1418]
    labels = [
        '01 / Hook 1: Landing page',
        '02 / Hook 1: Commerce',
        '03 / Hook 1: 2 ben - ?',
        '04 / B1: Muc tieu trang thuong',
        '05 / B2: Cat dieu huong',
        '06 / B3: Khop quang cao 3s',
        '07 / B4: So lieu +10% -72% +10%',
        '08 / B5: Nganh hang phu hop',
        '09 / B6: Khong dung gia tri cao',
        '10 / B7: Tong ket 2 hanh trinh',
    ]

    stills = []
    for f_num, label in zip(frames, labels):
        dest = temp_dir / f'{f_num}.png'
        cmd = [
            'npx', 'remotion', 'still',
            bundle_dir,
            'talking-head-2026-11-24',
            str(dest),
            f'--frame={f_num}',
        ]
        print(f'Rendering still frame {f_num}...')
        subprocess.run(cmd, check=True, shell=True)
        stills.append((dest, label))

    cols = 5
    rows = 2
    thumb_w = 380
    thumb_h = int(thumb_w * 1920 / 1080)
    pad = 20
    label_h = 36

    grid = Image.new(
        'RGB',
        (cols * thumb_w + (cols + 1) * pad, rows * (thumb_h + label_h) + (rows + 1) * pad),
        '#141414',
    )
    draw = ImageDraw.Draw(grid)
    for i, (dest, label) in enumerate(stills):
        col = i % cols
        row = i // cols
        img = Image.open(dest).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        x = pad + col * (thumb_w + pad)
        y = pad + row * (thumb_h + label_h + pad)
        grid.paste(img, (x, y))
        draw.text((x + 6, y + thumb_h + 8), label, fill='#FFFFFF')

    out_path = output_dir / 'review.png'
    grid.save(out_path)
    print(f'SAVED_REVIEW_GRID: {out_path}')


if __name__ == '__main__':
    main()
