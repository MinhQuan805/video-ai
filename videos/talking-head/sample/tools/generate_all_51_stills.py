#!/usr/bin/env python3
"""
Generate still preview frames for all 51 Claude Video Effects on a talking-head video.
Tracks the face/body once on the reference window, then applies each effect at its peak moment.
"""

import os
import sys
import json
import time
import cv2
import numpy as np
from PIL import Image

# Add pipeline/talking-head to path
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))
sys.path.insert(0, os.path.join(ROOT, 'pipeline', 'talking-head'))

import fx

SAMPLE_VIDEO = os.path.join(ROOT, 'videos', 'talking-head', 'sample', 'sample.mp4')
OUT_DIR = os.path.join(ROOT, 'videos', 'talking-head', 'sample', 'previews_51_effects')
os.makedirs(OUT_DIR, exist_ok=True)

# Custom text and options for effects to make them look realistic
EFFECT_OPTIONS = {
    'locked-on': {'text': 'LOCKED ON'},
    'backdrop-word': {'text': 'CREATOR'},
    'spotlight': {'text': 'FOCUS'},
    'the-bill': {'text': 'ORDER #1024'},
    'todo': {'text': 'HỌC TẬP|SÁNG TẠO|PHÁT TRIỂN'},
    'tap': {'text': 'Follow'},
    'pause-point': {'text': 'CHÚ Ý ĐIỂM NÀY'},
    'cover-star': {'text': 'FORBES'},
    'red-collage': {'text': 'BREAKTHROUGH'},
    'split-headline': {'text': 'BÍ QUYẾT TĂNG TRƯỞNG'},
    'pastel-word': {'text': 'STUDIO'},
    'headline-box': {'text': 'CÁCH MÌNH LÀM|VIDEO TRIỆU VIEW'},
    'tier-list': {'text': 'S TIER'},
    'headline-wall': {'text': '1M VIEWS'},
    'checklist': {'text': 'BƯỚC 1|BƯỚC 2|BƯỚC 3'},
    'glass-widgets': {'text': '197K', 'name': 'Minh Quân', 'handle': '@minhquan'},
    'comment-box': {'text': 'Quá đỉnh luôn anh ơi!'},
    'liquid-glass-graph': {'text': '+450%', 'from': '1,200', 'to': '450K'},
    'apple-toggles': {'text': 'Chế độ Pro|Âm thanh vòm|Kính mờ'},
    'led-sign': {'text': 'ONLINE'},
    'messages': {'text': 'Tin nhắn mới từ Claude'},
    'tape-label': {'text': 'BẮT ĐẦU TỪ ĐÂY'},
    'huge-strike': {'text': 'THẤT BẠI'},
    'crayon-write': {'text': 'THÀNH CÔNG'},
}

def main():
    print("=" * 60)
    print("GENERATING STILL PREVIEWS FOR ALL 51 TALKING-HEAD EFFECTS")
    print(f"Source video: {SAMPLE_VIDEO}")
    print(f"Output directory: {OUT_DIR}")
    print("=" * 60)

    fr, fps, dur, sw, sh = fx.probe(SAMPLE_VIDEO)
    print(f"Video info: {sw}x{sh} @ {fps}fps, duration {dur:.2f}s")

    W = 1080
    H = int(round(W * sh / sw / 2)) * 2 if sw <= sh else int(round(1080 * sw / sh / 2)) * 2
    aw = 540 if sw <= sh else int(round(540 * sw / sh / 2)) * 2
    ah = int(round(aw * sh / sw / 2)) * 2
    sc = W / aw

    # We track 90 frames (0.0s to 3.0s)
    track_frames_count = min(90, int(dur * fps))
    peak_frame_idx = 45 # 1.5s is the peak moment for 3s effects
    peak_t = peak_frame_idx / fps

    print(f"\nPass 1: Tracking face and silhouette ({track_frames_count} frames)...")
    t0 = time.time()
    trk = fx.Tracker(aw, ah)
    masks = {}
    faces = []
    thumbs = []
    n_thumb = 10
    thumb_at = {int(dur * fps * (j + 0.5) / n_thumb) for j in range(n_thumb)}

    # Track frames
    for i, fr_ in enumerate(fx.read_frames(SAMPLE_VIDEO, aw, ah, fr)):
        if i >= track_frames_count:
            break
        t = i / fps
        if i in thumb_at:
            thumbs.append(Image.fromarray(fr_.copy()))
        m, f = trk(fr_, int(t * 1000))
        masks[i] = m
        faces.append(f)

    sm = fx.smooth(faces, fps)
    if sm is None:
        sm = np.tile([aw / 2, ah * 0.33, aw * 0.15], (len(faces), 1))

    print(f"Tracking complete in {time.time() - t0:.2f}s.")

    # Read the peak frame at full resolution W x H
    print("\nReading peak frame at full resolution (1080x1920)...")
    peak_raw_frame = None
    for i, frame in enumerate(fx.read_frames(SAMPLE_VIDEO, W, H, fr)):
        if i == peak_frame_idx:
            peak_raw_frame = frame
            break

    if peak_raw_frame is None:
        sys.exit("Error: Could not read peak frame from video.")

    m_peak = masks.get(peak_frame_idx)
    m_full = cv2.resize(m_peak, (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255.0 if m_peak is not None else np.zeros((H, W), np.float32)
    fx_, fy_, fw_ = sm[min(peak_frame_idx, len(sm) - 1)]

    # Prepare list of all 51 effects
    effect_keys = list(fx.EFFECTS.keys())
    print(f"\nPass 2: Applying all {len(effect_keys)} effects at t={peak_t:.2f}s...")

    gallery_items = []

    for idx, name in enumerate(effect_keys, 1):
        _, desc = fx.EFFECTS[name]
        d = {'fx': name, 'start': 0.0, 'end': 3.0}
        if name in EFFECT_OPTIONS:
            d.update(EFFECT_OPTIONS[name])

        f = fx.Fx(d, fps)
        if name in fx.CARD_FX:
            f.cards = fx.load_cards(None, thumbs)

        # Create Ctx for this effect
        c = fx.Ctx()
        c.W, c.H, c.t, c.fps = W, H, peak_t, fps
        c.img = peak_raw_frame.copy().astype(np.float32) / 255.0
        c.m = m_full.copy()
        c.fx, c.fy, c.fw = fx_ * sc, fy_ * sc, max(fw_ * sc, W * 0.05)
        c.lt = peak_t - f.start

        # Apply effect function
        try:
            fx.EFFECTS[name][0](c, f)
            result_frame = (np.clip(c.img, 0, 1) * 255 + 0.5).astype(np.uint8)
            filename = f"{idx:02d}_{name}.png"
            out_path = os.path.join(OUT_DIR, filename)
            cv2.imwrite(out_path, cv2.cvtColor(result_frame, cv2.COLOR_RGB2BGR))
            gallery_items.append({'idx': idx, 'name': name, 'desc': desc, 'file': filename})
            print(f"[{idx:02d}/51] Generated: {filename} ({name})")
        except Exception as e:
            print(f"[{idx:02d}/51] ERROR on {name}: {e}")

    # Generate HTML Gallery for easy viewing
    html_content = f"""<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>51 Claude Video Effects Gallery - Talking Head Sample</title>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #0D1117;
      color: #E6EDF3;
      padding: 30px;
    }}
    header {{
      max-width: 1400px;
      margin: 0 auto 30px;
      padding-bottom: 20px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }}
    h1 {{ font-size: 28px; font-weight: 800; color: #58A6FF; margin-bottom: 8px; }}
    p.meta {{ color: #8B949E; font-size: 15px; }}
    .badge {{
      background: #238636;
      color: #FFF;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      margin-left: 10px;
    }}
    .grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }}
    .card {{
      background: #161B22;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }}
    .card:hover {{
      transform: translateY(-4px);
      box-shadow: 0 12px 28px rgba(0,0,0,0.4);
      border-color: #58A6FF;
    }}
    .thumb {{
      width: 100%;
      aspect-ratio: 9/16;
      background: #000;
      overflow: hidden;
    }}
    .thumb img {{
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }}
    .info {{
      padding: 16px;
    }}
    .tag {{
      display: inline-block;
      font-family: monospace;
      font-size: 11px;
      background: rgba(56, 189, 248, 0.15);
      color: #38BDF8;
      padding: 3px 8px;
      border-radius: 6px;
      margin-bottom: 8px;
    }}
    .name {{
      font-size: 17px;
      font-weight: 700;
      color: #FFFFFF;
      margin-bottom: 6px;
    }}
    .desc {{
      font-size: 13px;
      color: #8B949E;
      line-height: 1.4;
    }}
  </style>
</head>
<body>
  <header>
    <h1>Bộ sưu tập 51 Hiệu ứng Video Talking Head <span class="badge">ĐỦ 51/51 HIỆU ỨNG</span></h1>
    <p class="meta">Nguồn video: <code>{SAMPLE_VIDEO}</code> | Trích xuất từ <code>claude-video-effects</code> & <code>facecammaxxing</code></p>
  </header>
  <div class="grid">
"""

    for item in gallery_items:
        html_content += f"""    <div class="card">
      <div class="thumb">
        <a href="{item['file']}" target="_blank">
          <img src="{item['file']}" alt="{item['name']}" loading="lazy">
        </a>
      </div>
      <div class="info">
        <span class="tag">#{item['idx']:02d}</span>
        <div class="name">{item['name']}</div>
        <div class="desc">{item['desc']}</div>
      </div>
    </div>
"""

    html_content += """  </div>
</body>
</html>
"""

    html_path = os.path.join(OUT_DIR, "index.html")
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(html_content)

    print("\n" + "=" * 60)
    print(f"SUCCESS: Generated {len(gallery_items)}/51 still previews!")
    print(f"Gallery HTML: {html_path}")
    print("=" * 60)

if __name__ == '__main__':
    main()
