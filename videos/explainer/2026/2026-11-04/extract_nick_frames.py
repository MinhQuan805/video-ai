import os
import subprocess

video_path = r"C:/Users/MINH QUAN/.gemini/antigravity/brain/7de74a48-4366-4d64-9e52-8e4c92284553/.user_uploaded/media_1793767749167_d658dee4.mp4"
out_dir = r"temp/2026-11-04/tech-explainer/reference/nick_frames"
os.makedirs(out_dir, exist_ok=True)

# Extract 1 frame per second from Nick's video to inspect exact visuals
cmd = f'ffmpeg -y -i "{video_path}" -vf "fps=1" "{out_dir}/frame_%03d.png"'
res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
print("Return code:", res.returncode)
files = sorted(os.listdir(out_dir))
print(f"Extracted {len(files)} frames:")
print(", ".join(files[:10]))
