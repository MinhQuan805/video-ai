"""Build edit/timeline.json for talking-head 2026-11-25 with reconciled captions and scene cues."""
import json
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
FPS = 30

# Ground-truth token replacements per segment (preserving ASR word timestamps)
GROUND_TRUTH_SEGMENTS = [
    # s000: Mình thấy dạo gần đây, trend vibe coding rất hay, mọi người đang dành cả tháng để tự code những thứ chỉ mất 5 phút để mua
    [
        "Mình", "thấy", "dạo", "gần", "đây,", "trend", "vibe", "coding", "rất", "hay.",
        "Mọi", "người", "đang", "dành", "cả", "tháng", "để", "tự", "code",
        "những", "thứ", "chỉ", "mất", "5", "phút", "để", "mua."
    ],
    # s001: Nếu bạn chỉ cần làm một landing page hay một app nhỏ thì chuyện đó hoàn toàn khả thi
    [
        "Nếu", "bạn", "chỉ", "cần", "làm", "1", "landing", "page", "hay", "1", "app", "nhỏ",
        "thì", "chuyện", "đó", "hoàn", "toàn", "khả", "thi."
    ],
    # s002: Còn với những hệ thống lớn như CRM, việc làm lại từ đầu rất khó, kể cả bạn có team dev xịn
    [
        "Còn", "với", "những", "hệ", "thống", "lớn", "như", "CRM,",
        "việc", "làm", "lại", "từ", "đầu", "rất", "khó,",
        "kể", "cả", "bạn", "có", "team", "dev", "xịn."
    ],
    # s003: Mà dùng phần mềm có sẵn thì phí thuê bao mỗi tháng cũng có thể khiến bạn stress
    [
        "Mà", "dùng", "phần", "mềm", "có", "sẵn", "thì",
        "phí", "thuê", "bao", "mỗi", "tháng", "cũng", "có", "thể", "khiến", "bạn", "stress."
    ],
    # s004: Nhiều công cụ bạn thấy trên mạng có lựa chọn open source, và đó là thứ mình hướng đến
    [
        "Nhiều", "công", "cụ", "bạn", "thấy", "trên", "mạng",
        "có", "lựa", "chọn", "open", "source,", "và", "đó", "là", "thứ", "mình", "hướng", "đến."
    ],
    # s005: Ví dụ, mình sẽ lấy một CRM open source, thử chạy quy trình bán hàng của mình trên đó
    [
        "Ví", "dụ,", "mình", "sẽ", "lấy", "một", "CRM", "open", "source,",
        "thử", "chạy", "quy", "trình", "bán", "hàng", "của", "mình", "trên", "đó,"
    ],
    # s006: rồi chỉ code thêm chỗ nào còn thiếu, sau đó mình sẽ thử chạy nó trên VPS xem có đỡ tốn chi phí hơn không
    [
        "rồi", "chỉ", "code", "thêm", "chỗ", "nào", "còn", "thiếu,",
        "sau", "đó", "mình", "sẽ", "thử", "chạy", "nó", "trên", "VPS",
        "xem", "có", "đỡ", "tốn", "chi", "phí", "hơn", "không."
    ],
    # s007: Nếu bạn muốn thử mấy công cụ open source mình dùng, mình có tổng hợp trên web rồi, link ở bio nha
    [
        "Nếu", "bạn", "muốn", "thử", "mấy", "công", "cụ", "open", "source", "mình", "dùng,",
        "mình", "có", "tổng", "hợp", "trên", "web", "rồi,", "link", "ở", "bio", "nha."
    ],
]


def align_ground_truth(asr_words: list[dict], gt_tokens: list[str], seg_id: str) -> list[dict]:
    """Map ground-truth tokens onto measured ASR segment span, preserving ASR anchors when lengths match."""
    if not asr_words:
        return []
    n_asr = len(asr_words)
    n_gt = len(gt_tokens)
    seg_start = asr_words[0]["startMs"]
    seg_end = asr_words[-1]["endMs"]
    out = []
    for i, token in enumerate(gt_tokens):
        if n_asr == n_gt:
            s_ms = asr_words[i]["startMs"]
            e_ms = asr_words[i]["endMs"]
        else:
            # Linearly interpolate across ASR word anchors
            pos = (i / max(1, n_gt - 1)) * (n_asr - 1) if n_gt > 1 else 0
            lo = int(pos)
            hi = min(n_asr - 1, lo + 1)
            frac = pos - lo
            s_ms = round(asr_words[lo]["startMs"] * (1 - frac) + asr_words[hi]["startMs"] * frac)
            next_pos = ((i + 1) / n_gt) * (seg_end - seg_start) + seg_start
            e_ms = max(s_ms + 80, round(next_pos))
        out.append({
            "id": f"{seg_id}-w{i:03}",
            "text": token,
            "startMs": s_ms,
            "endMs": e_ms,
        })
    return out


def chunk_words(words: list[dict], seg_id: str, slices: list[tuple[int, int]]) -> list[dict]:
    chunks = []
    for ci, (a, b) in enumerate(slices):
        part = words[a:b]
        if not part:
            continue
        chunks.append({
            "id": f"{seg_id}-c{ci}",
            "startMs": part[0]["startMs"],
            "endMs": part[-1]["endMs"] + 180,
            "words": part,
        })
    return chunks


def main() -> None:
    source_info = json.loads((PROJECT / "analysis/source.json").read_text(encoding="utf-8"))
    transcript = json.loads((PROJECT / "analysis/transcript.json").read_text(encoding="utf-8"))

    duration_s = float(source_info["probe"]["format"]["duration"])
    duration_ms = round(duration_s * 1000)
    total_frames = round(duration_s * FPS)

    manual_slices = {
        "s000": [(0, 3), (3, 5), (5, 8), (8, 10), (10, 12), (12, 14), (14, 16), (16, 19), (19, 21), (21, 23), (23, 25), (25, 27)],
        "s001": [(0, 3), (3, 6), (6, 8), (8, 10), (10, 12), (12, 15), (15, 19)],
        "s002": [(0, 3), (3, 6), (6, 8), (8, 11), (11, 13), (13, 15), (15, 18), (18, 22)],
        "s003": [(0, 3), (3, 6), (6, 9), (9, 12), (12, 15), (15, 18)],
        "s004": [(0, 3), (3, 7), (7, 10), (10, 12), (12, 15), (15, 19)],
        "s005": [(0, 4), (4, 7), (7, 9), (9, 12), (12, 15), (15, 19)],
        "s006": [(0, 4), (4, 8), (8, 11), (11, 14), (14, 17), (17, 21), (21, 25)],
        "s007": [(0, 4), (4, 7), (7, 9), (9, 11), (11, 15), (15, 18), (18, 22)],
    }

    captions = []
    for idx, seg in enumerate(transcript["segments"]):
        seg_id = seg["id"]
        gt = GROUND_TRUTH_SEGMENTS[idx]
        aligned = align_ground_truth(seg["words"], gt, seg_id)
        slices = manual_slices.get(seg_id, [(i, min(i + 3, len(aligned))) for i in range(0, len(aligned), 3)])
        captions.extend(chunk_words(aligned, seg_id, slices))

    for i in range(len(captions) - 1):
        if captions[i]["endMs"] > captions[i + 1]["startMs"]:
            captions[i]["endMs"] = captions[i + 1]["startMs"]

    # Phase 1: Hook (0ms - 6940ms)
    # Phase 2: Problem & Open Source Discovery (6940ms - 25300ms)
    # Phase 3: Odoo CRM + Code + VPS + Bio CTA (25300ms - 40700ms)
    scenes = [
        {"id": "hook-1a", "phase": 1, "kind": "hook-vibe", "startMs": 0, "endMs": 2650, "label": "Phase 1A: Trend Vibe Coding"},
        {"id": "hook-1b", "phase": 1, "kind": "hook-build-app", "startMs": 2650, "endMs": 6940, "label": "Phase 1B: Build App -> Landing 5 Phút"},
        {"id": "body-2a", "phase": 2, "kind": "body-small-app", "startMs": 6940, "endMs": 11220, "label": "Phase 2A: Landing Page / App Nhỏ"},
        {"id": "body-2b", "phase": 2, "kind": "body-crm-complex", "startMs": 11220, "endMs": 16500, "label": "Phase 2B: Hệ Thống Lớn CRM"},
        {"id": "body-2c", "phase": 2, "kind": "body-saas-stress", "startMs": 16500, "endMs": 20940, "label": "Phase 2C: Phí Thuê Bao Hàng Tháng"},
        {"id": "body-2d", "phase": 2, "kind": "body-github-folders", "startMs": 20940, "endMs": 25300, "label": "Phase 2D: GitHub Open Source Folders"},
        {"id": "body-3a", "phase": 3, "kind": "body-odoo-flow", "startMs": 25300, "endMs": 32400, "label": "Phase 3A: Odoo CRM + Code Thêm"},
        {"id": "body-3b", "phase": 3, "kind": "body-vps-cost", "startMs": 32400, "endMs": 36060, "label": "Phase 3B: Chạy Trên VPS"},
        {"id": "body-3c", "phase": 3, "kind": "body-bio-cta", "startMs": 36060, "endMs": 40700, "label": "Phase 3C: Link Ở Bio"},
    ]

    timeline = {
        "schemaVersion": 1,
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "durationMs": duration_ms,
        "durationInFrames": total_frames,
        "audioGain": 1.0,
        "source": {
            "file": "2026-11-25.mp4",
            "sha256": source_info["sha256"],
        },
        "scenes": scenes,
        "captions": captions,
    }

    edit_dir = PROJECT / "edit"
    edit_dir.mkdir(exist_ok=True)
    (edit_dir / "timeline.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"TIMELINE_WRITTEN: {total_frames}f ({duration_ms}ms), {len(captions)} caption chunks, {len(scenes)} scenes")


if __name__ == "__main__":
    main()
