"""Analyze the raw clips in 2026-11-24 locally using Faster-Whisper, ffprobe, ffmpeg, and OpenCV."""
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


def write(name: str, data: object) -> None:
    (OUT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')


def main() -> None:
    from faster_whisper import WhisperModel
    from PIL import Image, ImageDraw
    import cv2

    model_path = local_model()
    if not model_path:
        raise RuntimeError('No complete local ASR model')
    model = WhisperModel(str(model_path), device='cpu', compute_type='int8', local_files_only=True)
    inventory = []
    images = []
    script_lines = ['# Recorded script — 2026-11-24 (ASR-estimate)', '']

    for source_id, filename in [('hook1', 'Hook 1.mp4'), ('hook2', 'Hook 2.mp4'), ('body', 'Body.mp4')]:
        source = PROJECT / filename
        if not source.exists():
            source = PROJECT / 'assets' / filename
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        probe = json.loads(subprocess.check_output([
            'ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(source)
        ]))
        inventory.append({'id': source_id, 'path': str(source), 'sha256': digest, 'probe': probe})

        dest = OUT / f'{source_id}.transcript.json'
        if not dest.exists():
            segments, _info = model.transcribe(
                str(source),
                language='vi',
                word_timestamps=True,
                vad_filter=True,
                beam_size=5,
            )
            records = []
            for si, segment in enumerate(segments):
                records.append({
                    'id': f'{source_id}-s{si:03}',
                    'text': segment.text.strip(),
                    'startMs': round(segment.start * 1000),
                    'endMs': round(segment.end * 1000),
                    'words': [
                        {
                            'id': f'{source_id}-s{si:03}-w{wi:03}',
                            'text': word.word.strip(),
                            'startMs': round(word.start * 1000),
                            'endMs': round(word.end * 1000),
                            'confidence': word.probability,
                        }
                        for wi, word in enumerate(segment.words or [])
                    ],
                })
            write(dest.name, {
                'sourceHash': digest,
                'provenance': {
                    'engine': 'faster-whisper',
                    'model': str(model_path),
                    'timing': 'ASR-estimate',
                    'localOnly': True,
                },
                'segments': records,
            })
        else:
            records = json.loads(dest.read_text(encoding='utf-8'))['segments']

        script_lines.append(f'## {source_id}')
        script_lines.append('')
        for seg in records:
            script_lines.append(seg['text'])
        script_lines.append('')
        print(f'{source_id}: transcript saved ({len(records)} segments)', flush=True)

        signal = subprocess.run(
            ['ffmpeg', '-hide_banner', '-nostdin', '-i', str(source), '-vn', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
            capture_output=True, text=True, check=True,
        ).stderr
        measurement = json.loads(signal[signal.rfind('{'):signal.rfind('}') + 1])
        write(f'{source_id}.audio.json', {
            'sourceHash': digest,
            'method': 'ffmpeg loudnorm measurement; no output media',
            'measurements': measurement,
            'listening': 'pending',
            'normalizationApplied': False,
        })

        cap = cv2.VideoCapture(str(source))
        dur_s = float(probe['format']['duration'])
        sample_times = [0.5, max(0.5, dur_s - 0.5)] if source_id != 'body' else [0.5, dur_s * 0.33, dur_s * 0.66, max(0.5, dur_s - 0.5)]
        for seconds in sample_times:
            cap.set(cv2.CAP_PROP_POS_MSEC, seconds * 1000)
            ok, frame = cap.read()
            if ok:
                image = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
                image.thumbnail((270, 484))
                images.append((f'{source_id} / {seconds:.1f}s', image))
        cap.release()

    write('sources.json', inventory)
    (PROJECT / 'script.md').write_text('\n'.join(script_lines), encoding='utf-8')

    sheet = Image.new('RGB', (270 * 4, 520 * 2), '#181818')
    draw = ImageDraw.Draw(sheet)
    for i, (label, image) in enumerate(images[:8]):
        x, y = (i % 4) * 270, (i // 4) * 520
        sheet.paste(image, (x, y + 30))
        draw.text((x + 10, y + 8), label, fill='white')
    sheet.save(OUT / 'source-contact.png')
    print('SOURCE_ANALYSIS_COMPLETE', flush=True)


if __name__ == '__main__':
    main()
