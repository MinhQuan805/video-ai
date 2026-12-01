"""B-Roll Multi-Cam Matcher and Rhythm Chopper.
Analyzes transcript intent, emotional context, and matches multi-angle B-roll footage.
"""
from __future__ import annotations
import re
from pathlib import Path
from typing import Any, Dict, List, Optional
from pipeline.project import read_json, write_json

# Semantic keywords mapping for automated intent detection
SEMANTIC_TAXONOMY = {
    'working': [
        'làm việc', 'công việc', 'máy tính', 'laptop', 'code', 'nghiên cứu', 'học', 'học tập',
        'viết', 'đọc sách', 'dự án', 'project', 'work', 'study', 'focus', 'desk', 'screen'
    ],
    'walking': [
        'đi bộ', 'dạo phố', 'bước đi', 'con đường', 'hành trình', 'di chuyển', 'bước ra',
        'walk', 'walking', 'street', 'city', 'outside'
    ],
    'running': [
        'chạy', 'chạy bộ', 'thể thao', 'tập gym', 'vận động', 'kỷ luật', 'sức khỏe', 'thử thách',
        'run', 'running', 'sport', 'workout', 'fitness', 'discipline'
    ],
    'talking': [
        'nói chuyện', 'chia sẻ', 'thảo luận', 'giao tiếp', 'trao đổi', 'bạn bè', 'cuộc họp',
        'talk', 'talking', 'discussion', 'meeting', 'listen', 'conversation'
    ],
    'close_up': [
        'bàn tay', 'ghi chép', 'chi tiết', 'bấm phím', 'cụ thể', 'sách', 'chiếc', 'tay',
        'detail', 'hand', 'typing', 'write', 'notes'
    ]
}

CAMERA_MOVEMENTS = ['zoom-in', 'static', 'zoom-out', 'pan-left', 'zoom-in', 'pan-right']


def detect_sentence_intent(text: str) -> str:
    """Classifies a sentence or phrase into a semantic B-roll category."""
    text_lower = text.casefold()
    scores: Dict[str, int] = {cat: 0 for cat in SEMANTIC_TAXONOMY}

    for cat, keywords in SEMANTIC_TAXONOMY.items():
        for kw in keywords:
            if kw in text_lower:
                scores[cat] += 1

    # Find highest score category
    best_cat = max(scores, key=scores.get)
    if scores[best_cat] > 0:
        return best_cat
    return 'working'  # Default high-engagement baseline


def scan_available_brolls(project_dir: Path) -> List[Dict[str, Any]]:
    """Scans project input/assets folder for user-provided B-roll footage."""
    search_dirs = [
        project_dir / "input/broll",
        project_dir / "input/b-roll",
        project_dir / "input",
        project_dir / "assets/broll",
        project_dir / "assets"
    ]

    found_videos = []
    for d in search_dirs:
        if d.exists() and d.is_dir():
            for f in d.glob("*.mp4"):
                name_lower = f.stem.casefold()
                # Guess category from filename or content
                matched_category = 'working'
                for cat, keywords in SEMANTIC_TAXONOMY.items():
                    if cat in name_lower or any(kw.replace(' ', '_') in name_lower for kw in keywords):
                        matched_category = cat
                        break

                found_videos.append({
                    'path': str(f.resolve()),
                    'relPath': f.name,
                    'category': matched_category,
                    'filename': f.name
                })

    return found_videos


def generate_broll_sequence(
    timeline: Dict[str, Any],
    available_brolls: List[Dict[str, Any]],
    fps: int = 30,
    min_shot_sec: float = 2.4,
    max_shot_sec: float = 4.8
) -> List[Dict[str, Any]]:
    """Chops the timeline into dynamic multi-cam shots matching transcript emotion and rhythm."""
    duration_frames = int(round(timeline.get('durationMs', 30000) * fps / 1000.0))
    min_shot_frames = int(round(min_shot_sec * fps))
    max_shot_frames = int(round(max_shot_sec * fps))

    anchors = timeline.get('anchors', [])
    shots: List[Dict[str, Any]] = []

    # Fallback placeholder video if none provided
    default_src = "videos/b-roll/assets/default_broll.mp4"
    if available_brolls:
        default_src = available_brolls[0]['relPath']

    current_frame = 0
    shot_index = 0

    while current_frame < duration_frames:
        # Determine duration for this shot (varied rhythm 2.4s - 4.8s)
        # Aim to align with speech sentence boundaries where possible
        remaining_frames = duration_frames - current_frame
        if remaining_frames <= max_shot_frames:
            shot_duration = remaining_frames
        else:
            # Vary duration systematically: 3.0s, 4.2s, 2.6s, 3.8s ...
            rhythm_pattern = [78, 110, 84, 126, 92]
            shot_duration = rhythm_pattern[shot_index % len(rhythm_pattern)]

        # Find spoken text during this window
        start_ms = (current_frame / fps) * 1000
        end_ms = ((current_frame + shot_duration) / fps) * 1000
        spoken_in_shot = [
            a.get('text', '') for a in anchors
            if not (a.get('endMs', 0) < start_ms or a.get('startMs', 0) > end_ms)
        ]
        combined_text = " ".join(spoken_in_shot)
        category = detect_sentence_intent(combined_text)

        # Select best matching broll video
        selected_broll = default_src
        matching_brolls = [b for b in available_brolls if b['category'] == category]
        if matching_brolls:
            selected_broll = matching_brolls[shot_index % len(matching_brolls)]['relPath']
        elif available_brolls:
            selected_broll = available_brolls[shot_index % len(available_brolls)]['relPath']

        movement = CAMERA_MOVEMENTS[shot_index % len(CAMERA_MOVEMENTS)]

        shots.append({
            'id': f"shot-{shot_index + 1:02d}",
            'src': selected_broll,
            'startFrame': current_frame,
            'durationInFrames': shot_duration,
            'category': category,
            'movement': movement,
            'crossFadeFrames': 6 if shot_index > 0 else 0,
            'speechContext': combined_text[:60] if combined_text else ""
        })

        current_frame += shot_duration
        shot_index += 1

    return shots


def build_broll_plan(project_dir: Path, timeline: Dict[str, Any]) -> Dict[str, Any]:
    """Master entry point: generates edit/broll-sequence.json for project."""
    brolls = scan_available_brolls(project_dir)
    sequence = generate_broll_sequence(timeline, brolls)
    output_path = project_dir / "edit/broll-sequence.json"
    result = {
        'schemaVersion': 1,
        'visualSystem': 'broll-curated',
        'availableBrollsFound': len(brolls),
        'shotsCount': len(sequence),
        'shots': sequence
    }
    write_json(output_path, result)
    return result
