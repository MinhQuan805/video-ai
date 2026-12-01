#!/usr/bin/env python3
"""
videos/b-roll/2026/2026-11-17/tools/trim_audio_and_realign.py
Trims silences from user_voice.wav and realigns captions.json, timing.txt, and BRollVideo1117.tsx.
"""

import json
import subprocess
from pathlib import Path

def main():
    base_dir = Path("videos/b-roll/2026/2026-11-17").resolve()
    public_dir = Path("public/videos/b-roll/2026-11-17").resolve()
    
    input_wav = public_dir / "user_voice.wav"
    output_wav = public_dir / "user_voice_trimmed.wav"
    captions_file = base_dir / "src" / "captions.json"
    timing_file = base_dir / "timing.txt"
    
    # Precise cut intervals (start_sec, end_sec)
    cuts = [
        (0.00, 1.10),    # Cut pre-roll dead silence (1.10s)
        (36.48, 39.34),  # Cut 3.36s awkward pause down to 0.50s (save 2.86s)
        (61.86, 63.51),  # Cut trailing dead silence (save 1.65s)
    ]
    
    total_dur = 63.508
    
    # Calculate keep intervals
    keeps = []
    curr = 0.0
    for c_start, c_end in cuts:
        if c_start > curr:
            keeps.append((curr, c_start))
        curr = max(curr, c_end)
    if curr < total_dur:
        keeps.append((curr, total_dur))
        
    print("Keep intervals (seconds):")
    new_dur = sum(e - s for s, e in keeps)
    for s, e in keeps:
        print(f"  {s:.3f} -> {e:.3f} ({e-s:.3f}s)")
    print(f"Original duration: {total_dur:.3f}s -> Trimmed duration: {new_dur:.3f}s (Saved {total_dur - new_dur:.3f}s)")
    
    # 1. Render trimmed audio with FFmpeg
    conds = [f"between(t,{s:.3f},{e:.3f})" for s, e in keeps]
    expr = "+".join(conds)
    filter_complex = f"[0:a]aselect='{expr}',asetpts=N/SR/TB[a]"
    cmd = [
        "ffmpeg", "-y", "-hide_banner",
        "-i", str(input_wav),
        "-filter_complex", filter_complex,
        "-map", "[a]",
        "-c:a", "pcm_s16le",
        str(output_wav)
    ]
    print("Rendering user_voice_trimmed.wav...")
    subprocess.run(cmd, check=True)
    print("Rendered:", output_wav)
    
    # 2. Time-remapping function
    def remap_time(t: float) -> float:
        accum = 0.0
        for k_start, k_end in keeps:
            if t < k_start:
                # Inside a cut -> map to current accum
                return accum
            elif k_start <= t <= k_end:
                return accum + (t - k_start)
            else:
                accum += (k_end - k_start)
        return accum

    # 3. Realign captions.json
    with open(captions_file, "r", encoding="utf-8") as f:
        chunks = json.load(f)
        
    new_chunks = []
    for chunk in chunks:
        new_words = []
        for w in chunk["words"]:
            new_start = round(remap_time(w["start"]), 3)
            new_end = round(remap_time(w["end"]), 3)
            # Ensure positive duration
            if new_end <= new_start:
                new_end = round(new_start + 0.12, 3)
            new_start_frame = int(round(new_start * 30))
            new_end_frame = int(round(new_end * 30))
            new_words.append({
                "text": w["text"],
                "start": new_start,
                "end": new_end,
                "start_frame": new_start_frame,
                "end_frame": new_end_frame,
            })
            
        c_start_frame = new_words[0]["start_frame"]
        c_end_frame = new_words[-1]["end_frame"] + 2
        new_chunks.append({
            "start_frame": c_start_frame,
            "end_frame": c_end_frame,
            "words": new_words
        })
        
    with open(captions_file, "w", encoding="utf-8") as f:
        json.dump(new_chunks, f, ensure_ascii=False, indent=2)
    print("Updated captions.json successfully.")
    
    # 4. Generate new timing.txt
    lines = []
    for chunk in new_chunks:
        phrase = " ".join(w["text"] for w in chunk["words"])
        lines.append(f"{chunk['start_frame']:04d}-{chunk['end_frame']:04d}: {phrase}")
    with open(timing_file, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print("Updated timing.txt successfully.")
    
    # 5. Check key number triggers
    print("\nNew Key Trigger Frames:")
    for chunk in new_chunks:
        for w in chunk["words"]:
            if w["text"] in ["Một,", "Hai,", "Ba,", "Bốn,", "Năm,"]:
                print(f"  {w['text']} -> Frame {w['start_frame']} ({w['start']:.2f}s)")
                
    new_total_frames = int(round(new_dur * 30))
    print(f"\nNew Composition Total Frames: {new_total_frames} (at 30fps)")

if __name__ == "__main__":
    main()
