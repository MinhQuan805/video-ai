import os
import subprocess

out_dir = "temp/2026-11-9/reference/nick_frames"
os.makedirs(out_dir, exist_ok=True)
nick_vid = "videos/tech-explainer/2026-11-9/assets/nick 4.mp4"

# Extract 1 frame every 1.25 seconds
cmd = [
    "ffmpeg", "-y", "-i", nick_vid,
    "-vf", "fps=0.8",
    f"{out_dir}/frame_%03d.png"
]
subprocess.run(cmd, check=True)
print("Extracted nick 4 frames to", out_dir)
