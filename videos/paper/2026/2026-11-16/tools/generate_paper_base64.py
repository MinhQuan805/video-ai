import base64
from pathlib import Path

def main():
    img_path = Path('videos/paper/2026/2026-11-16/assets/paper.png')
    b64 = base64.b64encode(img_path.read_bytes()).decode('utf-8')
    data_uri = f'data:image/png;base64,{b64}'

    out_path = Path('videos/paper/2026/2026-11-16/src/scenes/paper_base64.ts')
    out_path.write_text(f'export const PAPER_IMG_SRC = "{data_uri}";\n', encoding='utf-8')
    print(f'Wrote {len(data_uri)} chars to {out_path}')

if __name__ == '__main__':
    main()
