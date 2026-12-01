import os
import subprocess
from pathlib import Path

video_path = Path("videos/tech-explainer/2026-11-5/assets/nick 2.mp4")
out_dir = Path("temp/2026-11-5/reference/nick_frames")
out_dir.mkdir(parents=True, exist_ok=True)

# Extract 1 frame per second from Nick 2 video
cmd = f'ffmpeg -y -i "{video_path}" -vf "fps=1" "{out_dir}/frame_%03d.png"'
res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
print("Return code:", res.returncode)
files = sorted(os.listdir(out_dir))
print(f"Extracted {len(files)} frames from nick 2.mp4.")
