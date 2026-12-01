import os
from PIL import Image
import numpy as np

frame_dir = "temp/2026-11-6/reference/nick_frames"

print("Frame Analysis (Dimensions & Region brightness):")
for i in range(1, 31):
    f = f"frame_{i:03d}.png"
    p = os.path.join(frame_dir, f)
    im = Image.open(p)
    arr = np.array(im)
    h, w, _ = arr.shape
    
    top = arr[:int(h*0.45), :]
    mid = arr[int(h*0.45):int(h*0.65), :]
    bot = arr[int(h*0.65):, :]
    
    # Speaker is in bottom half in split screen
    # If the bottom half is dark or contains UI (tables/spreadsheets), bot mean will differ
    print(f"Sec {i:02d}: top_rgb=({top[:,:,0].mean():.0f},{top[:,:,1].mean():.0f},{top[:,:,2].mean():.0f}) | bot_rgb=({bot[:,:,0].mean():.0f},{bot[:,:,1].mean():.0f},{bot[:,:,2].mean():.0f})")
