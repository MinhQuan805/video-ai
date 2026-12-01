"""Analyze 2026-11-25.mp4 locally using Faster-Whisper, ffprobe, and OpenCV."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[5]
sys.path.insert(0, str(ROOT))
from pipeline.project import local_model

PROJECT = Path(__file__).resolve().parents[1]
OUT = PROJECT / 'analysis'
OUT.mkdir(exist_ok=True)


def main() -> None:
    from faster_whisper import WhisperModel
    from PIL import Image, ImageDraw
    import cv2

    source = PROJECT / '2026-11-25.mp4'
    digest = hashlib.sha256(source.read_bytes()).hexdigest()
    probe = json.loads(subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(source)
    ]))
    (OUT / 'source.json').write_text(
        json.dumps({'path': str(source), 'sha256': digest, 'probe': probe}, ensure_ascii=False, indent=2),
        encoding='utf-8',
    )

    model_path = local_model()
    if not model_path:
        raise RuntimeError('No complete local ASR model')
    model = WhisperModel(str(model_path), device='cpu', compute_type='int8', local_files_only=True)
    segments, _info = model.transcribe(str(source), language='vi', word_timestamps=True, vad_filter=True, beam_size=5)

    records = []
    script_lines = ['# Recorded script — 2026-11-25 (ASR-estimate)', '']
    timing_lines = []
    dur = float(probe['format']['duration'])
    timing_lines.append(f'=== 2026-11-25.mp4 ({dur:.2f}s / {round(dur*30)}f) ===')

    for si, segment in enumerate(segments):
        s0, s1 = round(segment.start * 1000), round(segment.end * 1000)
        f0, f1 = round(s0 * 30 / 1000), round(s1 * 30 / 1000)
        txt = segment.text.strip()
        script_lines.append(txt)
        timing_lines.append(f'[{s0:>5}ms - {s1:>5}ms | f{f0:>4}-f{f1:<4}] {txt}')
        records.append({
            'id': f's{si:03}',
            'text': txt,
            'startMs': s0,
            'endMs': s1,
            'words': [
                {
                    'id': f's{si:03}-w{wi:03}',
                    'text': word.word.strip(),
                    'startMs': round(word.start * 1000),
                    'endMs': round(word.end * 1000),
                    'confidence': word.probability,
                }
                for wi, word in enumerate(segment.words or [])
            ],
        })

    (OUT / 'transcript.json').write_text(
        json.dumps({'sourceHash': digest, 'segments': records}, ensure_ascii=False, indent=2),
        encoding='utf-8',
    )
    (PROJECT / 'script.md').write_text('\n'.join(script_lines), encoding='utf-8')
    (PROJECT / 'timing.txt').write_text('\n'.join(timing_lines), encoding='utf-8')

    cap = cv2.VideoCapture(str(source))
    images = []
    for sec in [0.5, 4.0, dur * 0.35, dur * 0.65, max(0.5, dur - 1.0)]:
        cap.set(cv2.CAP_PROP_POS_MSEC, sec * 1000)
        ok, frame = cap.read()
        if ok:
            im = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
            im.thumbnail((270, 484))
            images.append((f'{sec:.1f}s', im))
    cap.release()

    sheet = Image.new('RGB', (270 * max(1, len(images)), 520), '#181818')
    draw = ImageDraw.Draw(sheet)
    for i, (lbl, im) in enumerate(images):
        sheet.paste(im, (i * 270, 30))
        draw.text((i * 270 + 10, 8), lbl, fill='white')
    sheet.save(OUT / 'source-contact.png')
    print('ANALYSIS_2026_11_25_COMPLETE')


if __name__ == '__main__':
    main()
