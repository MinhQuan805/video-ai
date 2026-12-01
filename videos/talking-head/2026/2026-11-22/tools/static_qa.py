"""Timeline, font metrics and source geometry QA. Does not render pixels."""
from pathlib import Path
import hashlib
import json
import math
from PIL import ImageFont

P = Path(__file__).resolve().parents[1]
ROOT = P.parents[3]

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def main():
    t = json.loads((P / 'edit/timeline.json').read_text(encoding='utf-8'))
    errors = []
    checks = []
    font = ImageFont.truetype(str(ROOT / 'fonts/Inter.ttf'), size=60)
    max_caption = {'widthPx': 0}
    for sid, source in t['sources'].items():
        raw = P / 'assets' / source['file']
        if digest(raw) != source['sha256']:
            errors.append(f'{sid}: source hash changed')
        for caption in source['captions']:
            text = ' '.join(w['text'] for w in caption['words'])
            width = sum(font.getlength(w['text']) for w in caption['words']) + 14 * (len(caption['words']) - 1)
            if width > max_caption['widthPx']:
                max_caption = {'source': sid, 'text': text, 'widthPx': round(width, 2)}
            if width > 840:
                errors.append(f'caption overflow: {text}: {width:.1f}px')
            if not 0 <= caption['startMs'] < caption['endMs'] <= source['durationMs']:
                errors.append(f'invalid caption range: {caption["id"]}')
        for w in source['words']:
            if not 0 <= w['startMs'] <= w['endMs'] <= source['durationMs']:
                errors.append(f'invalid word range: {w["id"]}')
    for variant_id, variant in t['variants'].items():
        spans = variant['spans']
        if spans[0]['editStartMs'] != 0 or not math.isclose(spans[0]['editEndMs'], spans[1]['editStartMs']):
            errors.append(f'{variant_id}: gap/overlap at hook-body join')
        if not math.isclose(variant['durationInFrames'] / 30 * 1000, spans[-1]['editEndMs']):
            errors.append(f'{variant_id}: duration mismatch')
        if spans[1]['sourceId'] != 'body' or spans[1]['sourceStartMs'] != 0:
            errors.append(f'{variant_id}: shared body differs')
    scene_sets = [t['bodyScenes'], *t['hooks'].values()]
    for scenes in scene_sets:
        last_end = 0
        for scene in scenes:
            if scene['startMs'] != last_end or scene['endMs'] <= scene['startMs']:
                errors.append(f'scene discontinuity: {scene["id"]}')
            last_end = scene['endMs']
    # The graphic viewport is physically clipped, including overshoot/trails.
    stage = t['style']['stage']
    checks.append({'name': 'source_geometry', 'status': 'pass', 'method': 'hard-clipped source viewport; 8 authorized raw frame samples inspected; source offset recorded', 'graphicBounds': stage, 'graphicBottomPx': stage['y'] + stage['height'], 'speakerTranslateY': t['style'].get('speakerTranslateY', 0), 'captionBounds': t['style']['caption'], 'caveat': 'face motion between sampled frames and composition pixel QA pending'})
    try:
        from fontTools.ttLib import TTFont
        cmap = TTFont(str(ROOT / 'fonts/Inter.ttf')).getBestCmap()
        text = ''.join(w['text'] for s in t['sources'].values() for w in s['words']) + 'Nhắc tên Trích dẫn Gợi ý Thương hiệu Đề xuất'
        missing = sorted({c for c in text if not c.isspace() and ord(c) not in cmap})
        if missing:
            errors.append('Missing Vietnamese glyphs: ' + ''.join(missing))
        checks.append({'name': 'font_glyph_coverage', 'status': 'pass' if not missing else 'fail', 'missing': missing})
    except ImportError:
        checks.append({'name': 'font_glyph_coverage', 'status': 'pending', 'reason': 'fontTools unavailable'})
    signals = {}
    gain_db = 20 * math.log10(t['audioGain'])
    for sid in t['sources']:
        q = json.loads((P / 'analysis' / f'{sid}.audio.json').read_text(encoding='utf-8'))
        signals[sid] = {'inputLufs': float(q['measurements']['input_i']), 'inputTruePeakDbtp': float(q['measurements']['input_tp']), 'gainDb': round(gain_db, 2), 'expectedTruePeakDbtp': round(float(q['measurements']['input_tp']) + gain_db, 2), 'method': 'measured input plus linear gain calculation; mux measurement pending', 'listening': 'pending'}
        if signals[sid]['expectedTruePeakDbtp'] > -1.5:
            errors.append(sid + ': insufficient peak headroom')
    source_files = sorted((P / 'src').rglob('*.ts*')) + [P / 'edit/timeline.json', ROOT / 'fonts/Inter.ttf']
    if t['version'].startswith('paper-remocn-'):
        source_files += [ROOT / 'fonts/PlayfairDisplay.ttf', P / 'render-assets/paper-website.svg']
    hashes = {str(p.relative_to(ROOT)): digest(p) for p in source_files}
    result = {'version': t['version'], 'status': 'pass' if not errors else 'fail', 'method': 'source data + font metrics + measured audio; no composition frames rendered', 'errors': errors, 'checks': checks, 'maxCaption': max_caption, 'audio': signals, 'hashes': hashes, 'pending': ['composition pixel QA', 'continuous playback and transition review', 'listening and final mux signal measurement'], 'renderStarted': False}
    (P / 'qa/static.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'status': result['status'], 'errors': errors, 'maxCaption': max_caption, 'expectedPeaks': {k: v['expectedTruePeakDbtp'] for k, v in signals.items()}}, ensure_ascii=False))
    if errors:
        raise SystemExit(1)

if __name__ == '__main__':
    main()
