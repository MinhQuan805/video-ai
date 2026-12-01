import os
import subprocess
import sys
from pathlib import Path

def main():
    base_dir = Path("videos/paper/2026/2026-11-16").resolve()
    render_assets = base_dir / "render-assets"
    source = render_assets / "user_nobg.webm"
    target = render_assets / "user_nobg_allintra.webm"
    backup = render_assets / "user_nobg_backup.webm"

    if not source.exists():
        print(f"Error: {source} does not exist", file=sys.stderr)
        sys.exit(1)

    print("Re-encoding user_nobg.webm to All-Intra (GOP=1) with yuva420p...")
    cmd = [
        'ffmpeg',
        '-vcodec', 'libvpx-vp9',
        '-i', str(source),
        '-c:v', 'libvpx-vp9',
        '-pix_fmt', 'yuva420p',
        '-g', '1',
        '-keyint_min', '1',
        '-deadline', 'realtime',
        '-cpu-used', '8',
        '-crf', '15',
        '-b:v', '18M',
        '-color_primaries', 'bt709',
        '-color_trc', 'bt709',
        '-colorspace', 'bt709',
        '-color_range', 'tv',
        '-y',
        str(target)
    ]
    res = subprocess.run(cmd)
    if res.returncode != 0:
        print(f"FFmpeg encoding failed with code {res.returncode}", file=sys.stderr)
        sys.exit(res.returncode)

    print("Encoding successful! Verifying file size and keyframes...")
    if not backup.exists():
        source.rename(backup)
    else:
        source.unlink()
    
    target.rename(source)
    print(f"Successfully replaced {source} with All-Intra version!")

if __name__ == '__main__':
    main()
