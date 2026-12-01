"""Automated Reference & Entity Extraction for Center Float Cards & Talking-Head Pills.
Detects entities, statistics, key concepts from the transcript to prepare visual illustration assets.
"""
from __future__ import annotations
import re
from pathlib import Path
from typing import Any, Dict, List
from pipeline.project import read_json, write_json

# Patterns for extracting visualizable concepts
PATTERNS = [
    (r'(?:kênh|channel|youtube)\s+([A-Z0-9a-z_]+)', 'youtube_channel'),
    (r'(?:cuốn sách|sách|book)\s+([A-Z0-9a-z_]+)', 'book_cover'),
    (r'(\d+[\.,]?\d*%)', 'percentage_stat'),
    (r'(?:con|chú|đồ chơi|toy)\s+([A-Za-z0-9_-]+)', 'product_image'),
]


def extract_visual_references(anchors: List[Dict[str, Any]], fps: int = 30) -> List[Dict[str, Any]]:
    """Scans transcript anchors for key entities and statistics that deserve a visual card."""
    references = []

    for anchor in anchors:
        text = anchor.get('text', '')
        start_ms = anchor.get('startMs', 0)
        end_ms = anchor.get('endMs', 0)
        start_frame = int(round(start_ms * fps / 1000.0))
        duration_frames = int(round((end_ms - start_ms) * fps / 1000.0))

        # Ensure reasonable card display duration (at least 2.5s / 75 frames)
        duration_frames = max(75, duration_frames + 30)

        # 1. Regex Entity Matching
        for pattern, ref_type in PATTERNS:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                val = match.group(1)
                references.append({
                    'id': f"ref-{len(references) + 1:02d}",
                    'type': ref_type,
                    'query': val,
                    'startFrame': start_frame,
                    'durationInFrames': duration_frames,
                    'spokenContext': text,
                    'suggestedSource': f"assets/generated/{val.lower().replace(' ', '_')}.png"
                })

    return references


def build_reference_plan(project_dir: Path, timeline: Dict[str, Any]) -> Dict[str, Any]:
    """Generates edit/references.json for the project."""
    anchors = timeline.get('anchors', [])
    refs = extract_visual_references(anchors)
    output_path = project_dir / "edit/references.json"
    result = {
        'schemaVersion': 1,
        'detectedCount': len(refs),
        'references': refs
    }
    write_json(output_path, result)
    return result
