"""Static timeline, B-roll clip coverage, asset route, and caption-geometry QA for b-roll/2026/2026-11-30."""
from __future__ import annotations

import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[5]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from pipeline.project import capabilities, read_json, run

PROJECT = ROOT / "videos/b-roll/2026/2026-11-30"


def main() -> int:
    scenes_cfg = read_json(PROJECT / "scenes.json")
    captions = read_json(PROJECT / "src/captions.json")
    routes = read_json(ROOT / "pipeline/render/asset-routes.json")
    caps = capabilities()

    errors: list[str] = []

    # 1. Check B-roll clips contiguity, zero duplication, and source durations
    total_frames = scenes_cfg["totalFrames"]
    fps = scenes_cfg["fps"]
    clips = scenes_cfg["brollClips"]
    seen_files = set()
    cursor = 0
    for c in clips:
        if c["from"] != cursor:
            errors.append(f"B-roll gap/overlap at {c['file']}: expected from={cursor}, got {c['from']}")
        cursor = c["from"] + c["duration"]
        if c["file"] in seen_files:
            errors.append(f"Duplicate B-roll clip: {c['file']}")
        seen_files.add(c["file"])

        src_file = ROOT / routes["b-roll/source"] / c["file"]
        if not src_file.is_file():
            errors.append(f"Missing B-roll file: {src_file}")
            continue
        if caps["ffprobe"]:
            probe = json.loads(
                run([caps["ffprobe"], "-v", "error", "-show_entries", "format=duration", "-of", "json", str(src_file)]).stdout
            )
            src_frames = float(probe["format"]["duration"]) * fps
            if c["duration"] > src_frames:
                errors.append(f"Clip {c['file']} duration {c['duration']}f exceeds source {src_frames:.1f}f")

    if cursor != total_frames:
        errors.append(f"B-roll coverage {cursor}f != totalFrames {total_frames}f")

    # 2. Check scenes contiguity
    sc_cursor = 0
    for s in scenes_cfg["scenes"]:
        if s["from"] != sc_cursor:
            errors.append(f"Scene gap/overlap at {s['id']}: expected from={sc_cursor}, got {s['from']}")
        sc_cursor = s["to"]
    if sc_cursor != total_frames:
        errors.append(f"Scene coverage {sc_cursor}f != totalFrames {total_frames}f")

    # 3. Check captions order, zero overlap, and length
    prev_end = -1
    for cap in captions:
        if cap["startMs"] < prev_end or cap["endMs"] <= cap["startMs"]:
            errors.append(f"Caption overlap/order error at {cap['id']}: {cap['startMs']}..{cap['endMs']}")
        prev_end = cap["endMs"]
        word_count = len(cap.get("words", []))
        if word_count == 0 or word_count > 5:
            errors.append(f"Caption {cap['id']} unexpected word count {word_count}: {cap['text']}")

    # 4. Check Audio.MP3 staged in render-assets and route registered
    audio_file = ROOT / routes["videos/b-roll/2026-11-30"] / "Audio.MP3"
    if not audio_file.is_file():
        errors.append(f"Missing staged Audio.MP3 at {audio_file}")

    if errors:
        print("FAILED:")
        for e in errors:
            print(" -", e)
        return 1

    print(f"PASS: {len(clips)} unique B-roll clips cover 0..{total_frames}f (0 gaps), {len(scenes_cfg['scenes'])} scenes, {len(captions)} captions.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
