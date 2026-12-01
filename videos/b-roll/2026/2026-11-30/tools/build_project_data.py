"""Build verified transcript, canonical timeline, captions, and metadata for b-roll/2026/2026-11-30."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[5]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from pipeline.project import capabilities, read_json, run, sha256, write_json, write_text
from pipeline.timing.build_timeline import build_timeline
from pipeline.audio.transcribe_raw import measure_audio

PROJECT = ROOT / "videos/b-roll/2026/2026-11-30"
RAW = (PROJECT / "assets/Audio.MP3").resolve()
FPS = 30

USER_SCRIPT_LINES = [
    "Đây là 3 sai lầm khiến nhiều bạn dùng AI mỗi ngày nhưng trình độ lập trình vẫn giậm chân tại chỗ.",
    "Một, copy toàn bộ code AI trả về mà không đọc lại một dòng nào. Khi có bug phát sinh, bạn sẽ hoàn toàn mù tịt và chỉ biết cầu cứu AI sửa tiếp trong vô vọng.",
    "Hai, giao cho AI những bài toán quá lớn ngay từ đầu. Thay vì bắt nó xây cả một tính năng phức tạp cùng lúc, hãy chia nhỏ thành từng bước rồi kiểm tra kỹ từng phần.",
    "Ba, bỏ qua bước viết test và kiểm thử thực tế. AI rất giỏi tạo ra đoạn code nhìn có vẻ chạy đúng, nhưng chỉ cần người dùng bấm sai một nút là sập ngay.",
    "Hãy coi AI như một lập trình viên phụ việc nhanh nhẹn, còn bạn vẫn phải là người kiến trúc sư kiểm soát toàn bộ hệ thống.",
]


def reconcile_transcript(transcript: dict) -> dict:
    """Reconcile ASR segments with exact user-supplied Vietnamese script while preserving word timing."""
    segments = json.loads(json.dumps(transcript["segments"], ensure_ascii=False))

    # s0000: "Đây là 3 sai lầm khiến nhiều bạn dùng AI mỗi ngày nhưng trình độ lập trình vẫn giậm chân tại chỗ."
    s0 = segments[0]
    s0["text"] = USER_SCRIPT_LINES[0]
    new_w0 = []
    for w in s0["words"]:
        if w["id"] in {"s0000-w005", "s0000-w006"}:  # drop extra "lập trình" after "3 sai lầm"
            continue
        if w["id"] == "s0000-w002":
            w["text"] = "3"
        elif w["id"] == "s0000-w003":
            w["text"] = "sai"
        elif w["id"] == "s0000-w004":
            w["text"] = "lầm"
        elif w["id"] == "s0000-w013":
            w["text"] = "ngày"
        elif w["id"] == "s0000-w020":
            w["text"] = "giậm"
        new_w0.append(w)
    s0["words"] = new_w0

    # s0001: "Một, copy toàn bộ code AI trả về mà không đọc lại một dòng nào."
    s1 = segments[1]
    s1["text"] = "Một, copy toàn bộ code AI trả về mà không đọc lại một dòng nào."
    for w in s1["words"]:
        if w["id"] == "s0001-w000":
            w["text"] = "Một,"
        elif w["id"] == "s0001-w001":
            w["text"] = "copy"

    # s0002: "Khi có bug phát sinh, bạn sẽ hoàn toàn mù tịt và chỉ biết cầu cứu AI sửa tiếp trong vô vọng."
    s2 = segments[2]
    s2["text"] = "Khi có bug phát sinh, bạn sẽ hoàn toàn mù tịt và chỉ biết cầu cứu AI sửa tiếp trong vô vọng."
    repl2 = {"s0002-w002": "bug", "s0002-w010": "tịt", "s0002-w014": "cầu", "s0002-w018": "sửa"}
    new_w2 = []
    for w in s2["words"]:
        if w["id"] == "s0002-w016":
            continue
        if w["id"] in repl2:
            w["text"] = repl2[w["id"]]
        new_w2.append(w)
    s2["words"] = new_w2

    # s0003: "Hai, giao cho AI những bài toán quá lớn ngay từ đầu."
    # Note: ASR grouped "Thay vì bắt nó xây..." into s0003; update punctuation cleanly
    s3 = segments[3]
    s3["text"] = "Hai, giao cho AI những bài toán quá lớn ngay từ đầu. Thay vì bắt nó xây cả một tính năng phức tạp cùng lúc,"
    for w in s3["words"]:
        if w["id"] == "s0003-w000":
            w["text"] = "Hai,"
        elif w["id"] == "s0003-w001":
            w["text"] = "giao"
        elif w["id"] == "s0003-w007":
            w["text"] = "quá"
        elif w["id"] == "s0003-w011":
            w["text"] = "đầu."
        elif w["id"] == "s0003-w012":
            w["text"] = "Thay"
        elif w["id"] == "s0003-w024":
            w["text"] = "lúc,"

    # s0004: "hãy chia nhỏ thành từng bước rồi kiểm tra kỹ từng phần."
    s4 = segments[4]
    s4["text"] = "hãy chia nhỏ thành từng bước rồi kiểm tra kỹ từng phần."
    for w in s4["words"]:
        if w["id"] == "s0004-w000":
            w["text"] = "hãy"
        elif w["id"] == "s0004-w001":
            w["text"] = "chia"

    # s0005: "Ba, bỏ qua bước viết test và kiểm thử thực tế."
    s5 = segments[5]
    s5["text"] = "Ba, bỏ qua bước viết test và kiểm thử thực tế."
    repl5 = {"s0005-w000": "Ba,", "s0005-w001": "bỏ", "s0005-w002": "qua", "s0005-w004": "viết", "s0005-w005": "test"}
    for w in s5["words"]:
        if w["id"] in repl5:
            w["text"] = repl5[w["id"]]

    # s0006: "AI rất giỏi tạo ra đoạn code nhìn có vẻ chạy đúng, nhưng chỉ cần người dùng bấm sai một nút là sập ngay."
    s6 = segments[6]
    s6["text"] = "AI rất giỏi tạo ra đoạn code nhìn có vẻ chạy đúng, nhưng chỉ cần người dùng bấm sai một nút là sập ngay."
    for w in s6["words"]:
        if w["id"] == "s0006-w005":
            w["text"] = "đoạn"

    # s0007: "Hãy coi AI như một lập trình viên phụ việc nhanh nhẹn,"
    s7 = segments[7]
    s7["text"] = "Hãy coi AI như một lập trình viên phụ việc nhanh nhẹn,"
    for w in s7["words"]:
        if w["id"] == "s0007-w011":
            w["text"] = "nhẹn,"

    # s0008: "còn bạn vẫn phải là người kiến trúc sư kiểm soát toàn bộ hệ thống."
    s8 = segments[8]
    s8["text"] = "còn bạn vẫn phải là người kiến trúc sư kiểm soát toàn bộ hệ thống."

    return {**transcript, "segments": segments}


def chunk_captions(anchors: list[dict], duration_ms: int) -> list[dict]:
    """Group post-hook words into natural 2-4 word caption phrases (hook s0000 has no captions)."""
    phrases = []
    cid = 0
    for seg in anchors:
        # Hook has NO captions per user direction
        if seg["id"].startswith("s0000"):
            continue
        words = seg["words"]
        buf = []
        for idx, w in enumerate(words):
            buf.append(w)
            txt = w["text"]
            is_lead_num = txt in {"Một,", "Hai,", "Ba,"}
            has_punct = txt.endswith((",", ".", "?", "!")) and not is_lead_num
            is_last = idx == len(words) - 1
            next_gap = (words[idx + 1]["startMs"] - w["endMs"]) if not is_last else 0
            should_flush = is_last or has_punct or (next_gap >= 180 and not is_lead_num) or len(buf) >= 3
            if should_flush and not is_last and len(words) - (idx + 1) == 1 and len(buf) <= 3 and not has_punct:
                should_flush = False
            if should_flush:
                start_ms = buf[0]["startMs"]
                end_ms = buf[-1]["endMs"]
                phrases.append({
                    "id": f"c{cid:03}",
                    "startMs": start_ms,
                    "endMs": end_ms,
                    "start_frame": round(start_ms * FPS / 1000),
                    "end_frame": round(end_ms * FPS / 1000),
                    "text": " ".join(x["text"] for x in buf),
                    "words": [
                        {
                            "id": x["id"],
                            "text": x["text"],
                            "startMs": x["startMs"],
                            "endMs": x["endMs"],
                            "start_frame": round(x["startMs"] * FPS / 1000),
                            "end_frame": round(x["endMs"] * FPS / 1000),
                        }
                        for x in buf
                    ],
                })
                cid += 1
                buf = []

    for i in range(len(phrases) - 1):
        gap = phrases[i + 1]["startMs"] - phrases[i]["endMs"]
        if 0 < gap <= 180:
            phrases[i]["endMs"] = phrases[i + 1]["startMs"]
            phrases[i]["end_frame"] = phrases[i + 1]["start_frame"]
    if phrases:
        phrases[-1]["endMs"] = min(duration_ms, phrases[-1]["endMs"] + 250)
        phrases[-1]["end_frame"] = round(phrases[-1]["endMs"] * FPS / 1000)

    return phrases


def main() -> None:
    caps = capabilities()
    probe = json.loads(run([caps["ffprobe"], "-v", "error", "-show_format", "-show_streams", "-of", "json", str(RAW)]).stdout)
    duration_ms = round(float(probe["format"]["duration"]) * 1000)
    raw_hash = sha256(RAW)

    manifest = {
        "schemaVersion": 1,
        "projectId": "b-roll/2026/2026-11-30",
        "version": "v1",
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "source": {
            "id": "raw",
            "path": str(RAW),
            "publicPath": "videos/b-roll/2026-11-30/Audio.MP3",
            "sha256": raw_hash,
            "durationMs": duration_ms,
        },
        "sourcePermission": {
            "localProcessing": True,
            "basis": "explicitly supplied raw Audio.MP3; local processing authorized",
            "externalUpload": False,
        },
        "fps": FPS,
        "canvas": {"width": 1080, "height": 1920},
        "language": "vi",
        "visualSystem": "paper",
        "state": "ANALYZED",
    }
    write_json(PROJECT / "project.json", manifest)
    write_json(PROJECT / "analysis/probe.json", probe)
    write_json(PROJECT / "analysis/capabilities.json", caps)

    raw_transcript = read_json(PROJECT / "analysis/transcript.json")
    clean_transcript = reconcile_transcript(raw_transcript)
    write_json(PROJECT / "analysis/transcript.json", clean_transcript)

    timeline = build_timeline(manifest, clean_transcript)
    phrases = chunk_captions(timeline["anchors"], duration_ms)
    timeline["durationInFrames"] = round(duration_ms * FPS / 1000)
    timeline["captions"] = phrases

    write_json(PROJECT / "edit/timeline.json", timeline)
    write_json(PROJECT / "edit/captions.json", {"schemaVersion": 1, "sourceHash": raw_hash, "phrases": phrases})
    write_json(PROJECT / "src/captions.json", phrases)

    write_text(PROJECT / "script.md", "\n".join(USER_SCRIPT_LINES) + "\n")
    timing_lines = [f"[{p['start_frame']:04d} - {p['end_frame']:04d}] ({p['startMs']}ms - {p['endMs']}ms) {p['text']}" for p in phrases]
    write_text(PROJECT / "timing.txt", "\n".join(timing_lines) + "\n")

    measure_audio(PROJECT)
    print(f"Updated project data: {duration_ms}ms ({timeline['durationInFrames']} frames), {len(phrases)} post-hook caption phrases.")


if __name__ == "__main__":
    main()
