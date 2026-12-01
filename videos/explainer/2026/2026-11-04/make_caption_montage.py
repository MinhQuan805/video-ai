import os
from PIL import Image

frame_dir = r"temp/2026-11-04/tech-explainer/reference/nick_frames"
out_path = r"temp/2026-11-04/tech-explainer/reference/nick_captions_montage.png"

# Let's inspect 8 distinct caption moments from Nick's video:
# 1. Frame 1: "FREE AI" (upper half below spider) -> crop box (200, 320, 880, 500)
# 2. Frame 4: "paying for / anything" (above mic on Nick) -> crop box (250, 1050, 830, 1320)
# 3. Frame 7: "PYTHON" (bottom of dark screen) -> crop box (200, 1600, 880, 1850)
# 4. Frame 10: "A WEBSITE" (bottom of mobile demo) -> crop box (200, 1600, 880, 1850)
# 5. Frame 14: "CLEAN" (bottom of code screen) -> crop box (200, 1600, 880, 1850)
# 6. Frame 17: "LEADS" (bottom of LinkedIn card) -> crop box (200, 1000, 880, 1250)
# 7. Frame 21: "IT'S FREE" (bottom of table screen) -> crop box (200, 1600, 880, 1850)
# 8. Frame 27: "comment / 'Claude'" (above mic on Nick) -> crop box (250, 1050, 830, 1320)

moments = [
    (1, (200, 320, 880, 500), "Frame 1: FREE AI (under spider)"),
    (4, (250, 1050, 830, 1320), "Frame 4: paying for anything (solo)"),
    (7, (200, 1600, 880, 1850), "Frame 7: PYTHON (dark screen)"),
    (10, (200, 1600, 880, 1850), "Frame 10: A WEBSITE (mobile demo)"),
    (14, (200, 1600, 880, 1850), "Frame 14: CLEAN (code screen)"),
    (17, (200, 1000, 880, 1250), "Frame 17: LEADS (under card)"),
    (21, (200, 1600, 880, 1850), "Frame 21: IT'S FREE (table screen)"),
    (27, (250, 1050, 830, 1320), "Frame 27: comment 'Claude' (solo)"),
]

montage = Image.new("RGB", (680 * 2, 270 * 4), (20, 20, 20))

for idx, (f_num, box, label) in enumerate(moments):
    fname = f"frame_{f_num:03d}.png"
    p = os.path.join(frame_dir, fname)
    if os.path.exists(p):
        im = Image.open(p)
        cropped = im.crop(box).resize((680, 270))
        c = idx % 2
        r = idx // 2
        montage.paste(cropped, (c * 680, r * 270))

montage.save(out_path)
print("Saved caption montage to:", out_path)
