"""Build full edit/timeline.json (hook1, hook2, body) for 2026-11-24 with reconciled 1-4 word captions."""
import json
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
FPS = 30

# Cut duplicate take body-s009 (38250ms - 43320ms); keep cleaner final take body-s010 (43320ms - 47550ms)
CUT_START_MS = 38250
CUT_END_MS = 43320
CUT_DURATION_MS = CUT_END_MS - CUT_START_MS


def reconcile_segment_words(words: list[dict], seg_id: str) -> list[dict]:
    out = []
    for i, w in enumerate(words):
        txt = w["text"]
        if txt in {"Lady", "Ledin"}:
            txt = "Landing"
        elif txt == "Bay":
            txt = "Page"
        elif txt == "lại" and seg_id.startswith("hook1"):
            txt = "loại"
        elif txt == "bóp" and seg_id.startswith("hook2"):
            txt = "bấm"
        elif txt == "quán" and seg_id.startswith("hook2"):
            txt = "quảng"
        elif txt == "lộn" and seg_id.startswith("hook2"):
            txt = "lỗi"
        elif txt == "thời" and seg_id.startswith("hook2"):
            txt = "thể"
        elif txt == "lýt":
            txt = "lead"
        elif txt == "thư" and i + 1 < len(words) and words[i + 1]["text"] == "thải":
            txt = "dư"
        elif txt == "thải":
            txt = "thừa"
        elif txt == "say" and i > 0 and words[i - 1]["text"] == "lướt":
            txt = "sang"
        elif txt == "hoàn" and i + 1 < len(words) and words[i + 1]["text"].startswith("cáo"):
            txt = "quảng"
        elif txt == "cảnh" and i > 0 and words[i - 1]["text"] == "rào":
            txt = "cản"
        elif txt == "nội," and i > 0 and words[i - 1]["text"] == "chuyển":
            txt = "đổi,"
        elif txt == "danh" and i + 1 < len(words) and words[i + 1]["text"] == "thu":
            txt = "doanh"
        elif txt == "gòn" and i > 0 and words[i - 1]["text"] == "Nói":
            txt = "gọn"
        elif txt == "kỳ" and i + 1 < len(words) and words[i + 1]["text"] == "chuyển":
            txt = "kiểu"

        s_ms = w["startMs"]
        e_ms = w["endMs"]
        if seg_id == "body-s010":
            s_ms = max(CUT_START_MS, s_ms - CUT_DURATION_MS)
            e_ms = max(s_ms + 40, e_ms - CUT_DURATION_MS)

        out.append({
            "id": w["id"],
            "text": txt,
            "startMs": s_ms,
            "endMs": e_ms,
        })
    return out


def make_chunks(words: list[dict], seg_id: str, slices: list[tuple[int, int]]) -> list[dict]:
    chunks = []
    for ci, (a, b) in enumerate(slices):
        part = words[a:b]
        if not part:
            continue
        chunks.append({
            "id": f"{seg_id}-c{ci}",
            "startMs": part[0]["startMs"],
            "endMs": part[-1]["endMs"] + 200,
            "words": part,
        })
    return chunks


def chunk_segment(words: list[dict], seg_id: str) -> list[dict]:
    manual = {
        # Hook 1
        "hook1-s000": [(0, 2), (2, 4), (4, 6), (6, 9), (9, 12)],
        "hook1-s001": [(0, 3), (3, 5), (5, 9)],
        # Hook 2: "Khách, bấm quảng cáo | rồi vẫn không mua, | lỗi có thể nằm | ở chính | landing page của bạn"
        "hook2-s000": [(0, 4), (4, 8), (8, 12), (12, 14), (14, 18)],
        # Body
        "body-s000": [(0, 2), (2, 4), (4, 7), (7, 11), (11, 14), (14, 16), (16, 18), (18, 21), (21, 23)],
        "body-s001": [(0, 3), (3, 5), (5, 9), (9, 12), (12, 15), (15, 17), (17, 19), (19, 22)],
        "body-s002": [(0, 4), (4, 6), (6, 9), (9, 11), (11, 13), (13, 17), (17, 20)],
        "body-s003": [(0, 3), (3, 7), (7, 9), (9, 13)],
        "body-s004": [(0, 3), (3, 5), (5, 8), (8, 12), (12, 16)],
        "body-s005": [(0, 3), (3, 6), (6, 10), (10, 13), (13, 17)],
        "body-s006": [(0, 4), (4, 7), (7, 10), (10, 13), (13, 16), (16, 20), (20, 23), (23, 25)],
        "body-s007": [(0, 4), (4, 7), (7, 11), (11, 15), (15, 18), (18, 20)],
        "body-s008": [(0, 3), (3, 6), (6, 9), (9, 12)],
        "body-s010": [(0, 4), (4, 8), (8, 12), (12, 15), (15, 19)],
    }
    if seg_id in manual:
        return make_chunks(words, seg_id, manual[seg_id])
    slices = [(i, min(i + 3, len(words))) for i in range(0, len(words), 3)]
    return make_chunks(words, seg_id, slices)


def fix_overlaps(captions: list[dict]) -> None:
    for i in range(len(captions) - 1):
        if captions[i]["endMs"] > captions[i + 1]["startMs"]:
            captions[i]["endMs"] = captions[i + 1]["startMs"]


def main() -> None:
    sources_info = json.loads((PROJECT / "analysis/sources.json").read_text(encoding="utf-8"))
    hook1_probe = next(s["probe"] for s in sources_info if s["id"] == "hook1")
    hook2_probe = next(s["probe"] for s in sources_info if s["id"] == "hook2")
    body_probe = next(s["probe"] for s in sources_info if s["id"] == "body")

    hook1_ms = round(float(hook1_probe["format"]["duration"]) * 1000)
    hook1_frames = round(hook1_ms * FPS / 1000)

    hook2_ms = round(float(hook2_probe["format"]["duration"]) * 1000)
    hook2_frames = round(hook2_ms * FPS / 1000)

    raw_body_ms = round(float(body_probe["format"]["duration"]) * 1000)
    edit_body_ms = raw_body_ms - CUT_DURATION_MS
    body_part1_frames = round(CUT_START_MS * FPS / 1000)
    body_part2_start_frame = round(CUT_END_MS * FPS / 1000)
    body_part2_frames = round((raw_body_ms - CUT_END_MS) * FPS / 1000)
    body_frames = body_part1_frames + body_part2_frames

    def load_captions(fname: str) -> list[dict]:
        tr = json.loads((PROJECT / "analysis" / fname).read_text(encoding="utf-8"))
        caps = []
        for seg in tr["segments"]:
            if seg["id"] == "body-s009":
                continue
            words = reconcile_segment_words(seg["words"], seg["id"])
            caps.extend(chunk_segment(words, seg["id"]))
        fix_overlaps(caps)
        return caps

    timeline = {
        "project": "talking-head/2026/2026-11-24",
        "phase": "complete-all-formats",
        "fps": FPS,
        "audioGain": 1.0,
        "sources": {
            "hook1": {
                "file": "Hook 1.mp4",
                "durationMs": hook1_ms,
                "frames": hook1_frames,
                "captions": load_captions("hook1.transcript.json"),
            },
            "hook2": {
                "file": "Hook 2.mp4",
                "durationMs": hook2_ms,
                "frames": hook2_frames,
                "captions": load_captions("hook2.transcript.json"),
            },
            "body": {
                "file": "Body.mp4",
                "durationMs": edit_body_ms,
                "frames": body_frames,
                "part1Frames": body_part1_frames,
                "part2StartFrame": body_part2_start_frame,
                "part2Frames": body_part2_frames,
                "captions": load_captions("body.transcript.json"),
            },
        },
        "variants": {
            "hook1": {
                "hook": "hook1",
                "durationInFrames": hook1_frames + body_frames,
                "durationMs": hook1_ms + edit_body_ms,
            },
            "hook2": {
                "hook": "hook2",
                "durationInFrames": hook2_frames + body_frames,
                "durationMs": hook2_ms + edit_body_ms,
            },
        },
        "hooks": {
            "hook1": [
                {"id": "hook1-standard", "kind": "hook1-standard", "startMs": 0, "endMs": 1880, "label": "Landing page thông thường"},
                {"id": "hook1-commerce", "kind": "hook1-commerce", "startMs": 1880, "endMs": 4120, "label": "Landing page Commerce"},
                {"id": "hook1-compare", "kind": "hook1-compare", "startMs": 4120, "endMs": hook1_ms, "label": "Khác nhau ở đâu?"},
            ],
            "hook2": [
                {"id": "hook2-ad-drop", "kind": "hook2-ad-drop", "startMs": 0, "endMs": 2180, "label": "Bấm quảng cáo nhưng không mua"},
                {"id": "hook2-landing-fault", "kind": "hook2-landing-fault", "startMs": 2180, "endMs": hook2_ms, "label": "Lỗi ở Landing page"},
            ],
        },
        "bodyScenes": [
            {"id": "body-goals", "kind": "body-goals", "startMs": 0, "endMs": 5640, "label": "Mục tiêu trang thường"},
            {"id": "body-strip-nav", "kind": "body-strip-nav", "startMs": 5640, "endMs": 10850, "label": "Cắt điều hướng dư thừa"},
            {"id": "body-match-3s", "kind": "body-match-3s", "startMs": 10850, "endMs": 17840, "label": "Khớp quảng cáo 3 giây"},
            {"id": "body-metrics", "kind": "body-metrics", "startMs": 17840, "endMs": 25640, "label": "Số liệu hiệu quả"},
            {"id": "body-fit-products", "kind": "body-fit-products", "startMs": 25640, "endMs": 31750, "label": "Ngành hàng phù hợp"},
            {"id": "body-not-high-ticket", "kind": "body-not-high-ticket", "startMs": 31750, "endMs": 35530, "label": "Không dùng cho giá trị cao"},
            {"id": "body-summary-compare", "kind": "body-summary-compare", "startMs": 35530, "endMs": edit_body_ms, "label": "Tổng kết 2 hành trình"},
        ],
    }

    (PROJECT / "edit").mkdir(exist_ok=True)
    (PROJECT / "edit/timeline.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Wrote timeline.json: hook1={hook1_frames}f, hook2={hook2_frames}f, body={body_frames}f")


if __name__ == "__main__":
    main()
