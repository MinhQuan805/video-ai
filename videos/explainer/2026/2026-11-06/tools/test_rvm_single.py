import onnxruntime as ort
import numpy as np
from PIL import Image
from pathlib import Path

model_path = Path("pipeline/talking-head/models/rvm_mobilenetv3_fp32.onnx")
opts = ort.SessionOptions()
session = ort.InferenceSession(str(model_path), sess_options=opts, providers=['CPUExecutionProvider'])

rec = [np.zeros([1, 1, 1, 1], dtype=np.float32) for _ in range(4)]
downsample_ratio = np.array([0.25], dtype=np.float32)

im = Image.open("temp/2026-11-6/reference/sample_frame.png").convert("RGB")
arr = np.array(im)
src = (arr.astype(np.float32) / 255.0).transpose(2, 0, 1)[None]

outputs = session.run(
    None,
    {
        'src': src,
        'r1i': rec[0],
        'r2i': rec[1],
        'r3i': rec[2],
        'r4i': rec[3],
        'downsample_ratio': downsample_ratio,
    }
)
fgr = outputs[0]
pha = outputs[1]

alpha = (pha[0, 0] * 255.0).clip(0, 255).astype(np.uint8)
fgr_rgb = (fgr[0].transpose(1, 2, 0) * 255.0).clip(0, 255).astype(np.float32)
r, g, b = fgr_rgb[:, :, 0], fgr_rgb[:, :, 1], fgr_rgb[:, :, 2]
max_rb = np.maximum(r, b)
g_clean = np.where(g > max_rb, max_rb, g)
fgr_clean = np.stack([r, g_clean, b], axis=-1).astype(np.uint8)

rgba = np.dstack([fgr_clean, alpha])
out_im = Image.fromarray(rgba, "RGBA")
out_im.save("temp/2026-11-6/reference/test_rvm.png")
print("Saved test_rvm.png")
