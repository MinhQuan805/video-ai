import os
import subprocess
from pathlib import Path

def main():
    sample_video = Path("videos/paper/2026/2026-11-16/assets/sample.mp4")
    out_dir = Path("videos/paper/2026/2026-11-16/analysis/sample_frames")
    out_dir.mkdir(parents=True, exist_ok=True)

    # Extract 1 frame per second
    cmd = [
        "ffmpeg", "-y", "-i", str(sample_video),
        "-vf", "fps=1",
        str(out_dir / "frame_%03d.png")
    ]
    subprocess.run(cmd, check=True)
    frames = list(out_dir.glob("*.png"))
    print(f"Extracted {len(frames)} frames from sample.mp4 into {out_dir}")

if __name__ == "__main__":
    main()
