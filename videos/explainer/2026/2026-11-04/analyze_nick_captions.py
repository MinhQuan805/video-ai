import os
from PIL import Image

frame_dir = r"temp/2026-11-04/tech-explainer/reference/nick_frames"
out_dir = r"videos/tech-explainer/2026-11-04/caption_crops"
os.makedirs(out_dir, exist_ok=True)

# Let's crop bottom 30% of frames (where captions appear)
# Video is 1080x1920, bottom 30% is y: 1340 to 1920
frames_to_check = [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27]

crops = []
for f_num in frames_to_check:
    fname = f"frame_{f_num:03d}.png"
    p = os.path.join(frame_dir, fname)
    if os.path.exists(p):
        im = Image.open(p)
        # Crop region where caption is: y from 1350 to 1850, x from 100 to 980
        # Wait, in 50/50 split, caption on Frame 1, 2, 3 is in upper half (y: 350 to 550)!
        # In Solo Nick (Frame 4, 16, 20, 25, 27), caption is above mic (y: 1100 to 1400)!
        # In Full Screen UI (Frame 6, 7, 10, 11, 12, 13, 14, 15, 21, 22), caption is at bottom (y: 1600 to 1850)!
        crops.append((f_num, im))

# Let's create an analysis contact sheet showing where captions appear in Nick's video
# Let's resize each frame to 270x480 and draw a red rectangle on caption if needed, or inspect directly
print(f"Loaded {len(crops)} frames for caption analysis")
