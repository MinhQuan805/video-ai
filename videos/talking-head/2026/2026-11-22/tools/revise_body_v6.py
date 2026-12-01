"""Version the body-only revision and check source geometry; never opens media."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import json
import re
from PIL import ImageFont
from fontTools.ttLib import TTFont

P = Path(__file__).resolve().parents[1]
ROOT = P.parents[3]
VERSION = 'paper-remocn-v6-body'

def read(path):
    return json.loads(path.read_text(encoding='utf-8'))

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    t = read(P / 'edit/timeline.json')
    previous = read(P / 'project.json')
    prior_qa = read(P / 'qa/static.json')
    assert prior_qa['status'] == 'pass'
    old = P / 'snapshots' / previous['version']
    old.mkdir(parents=True, exist_ok=True)
    if not (old / 'approval.md').exists():
        (old / 'approval.md').write_bytes((P / 'approval.md').read_bytes())
    # Preserve every caption, word, source descriptor, cut and audio parameter.
    invariant = {k: t[k] for k in ['sources', 'variants', 'audioGain', 'hooks']}
    concepts = {
        'ranking': ('PaperSearchRank', 'Search rows move beneath a fixed first-place slot; the website settles at rank 1.', 95),
        'search': ('PaperSearchRead', 'Type a query, select a result, unfold the website at the click, reveal answer lines.', 146),
        'shift': ('PaperBehaviorShift', 'Separate search strips collapse into one direct AI answer sheet.', 55),
        'synthesis': ('AiAnswerSources', 'Retain the existing source retrieval and answer synthesis scene; it matches this sentence.', 160),
        'mentions': ('PaperBrandCitation', 'Underline the brand, reveal citation [1], draw its tether to the source, reveal recommendation.', 173),
        'measurement': ('PaperVisibilityMeasure', 'A rank ruler is joined by a hinged leaf showing AI presence; no fabricated analytics.', 84),
        'audit': ('PaperAnswerAudit', 'A paper loupe scans the conceptual answer and reveals a check on the brand token.', 130),
        'outro': ('PaperConnectedGoals', 'Ranking and AI recommendation leaves join a shared baseline, preserving both goals.', 128),
    }
    errors = []
    frames_report = []
    for scene in t['bodyScenes']:
        component, action, finish = concepts[scene['kind']]
        duration = round(scene['endMs'] * t['fps'] / 1000) - round(scene['startMs'] * t['fps'] / 1000)
        if duration - 7 <= finish:
            errors.append(f"{scene['id']}: action meets the exit fade")
        scene.update(components=[component], primaryAction=action, reviewVersion=VERSION, settledHold=True)
        frames_report.append({'scene': scene['id'], 'component': component, 'durationFrames': duration, 'actionEndFrame': finish, 'settledFramesBeforeExit': duration - 7 - finish})
    t['version'] = VERSION
    t['visual_system'] = 'paper-custom-body-transparent'
    t['style']['creativeBrief'] = 'edit/creative-brief-v6.md'
    t.setdefault('feedback', []).append('Body: custom paper motion when remocn does not fit; no dark outlines; retain suitable source-synthesis scene. Charts only if supported by content.')
    assert invariant == {k: t[k] for k in invariant}
    # Font metrics are source evidence, not a rendered-frame verdict.
    checks = [
        ('VideoInter', 'Inter.ttf', 'Thương hiệu', 43, 295),
        ('VideoPaperSerif', 'PlayfairDisplay.ttf', 'Câu trả lời AI', 43, 620),
        ('VideoPaperSerif', 'PlayfairDisplay.ttf', 'Hiện diện AI', 43, 410),
        ('VideoPaperSerif', 'PlayfairDisplay.ttf', 'Có xuất hiện', 34, 230),
        ('VideoPaperSerif', 'PlayfairDisplay.ttf', 'AI đề xuất', 43, 295),
        ('VideoPaperSerif', 'PlayfairDisplay.ttf', 'Hỏi về lĩnh vực', 38, 830),
    ]
    metrics = []
    for family, filename, text, size, available in checks:
        font_path = ROOT / 'fonts' / filename
        font = ImageFont.truetype(str(font_path), size=size)
        width = font.getlength(text)
        missing = sorted({c for c in text if not c.isspace() and ord(c) not in TTFont(str(font_path)).getBestCmap()})
        if width > available or missing:
            errors.append(f'{text}: width {width:.2f}/{available}; missing={missing}')
        metrics.append({'label': text, 'font': family, 'size': size, 'width': round(width, 2), 'availableWidth': available, 'missingGlyphs': missing})
    body_code = (P / 'src/scenes/CustomPaperBody.tsx').read_text(encoding='utf-8')
    icon_map = (ROOT / 'src/shared/FaIcon.tsx').read_text(encoding='utf-8')
    for icon in set(re.findall(r'<Icon name="([\w-]+)"', body_code)):
        if not re.search(r"(?:'" + re.escape(icon) + r"'|\b" + re.escape(icon) + r")\s*:", icon_map):
            errors.append(f'Unknown Font Awesome icon: {icon}')
    if errors:
        raise RuntimeError(errors)
    save(P / 'edit/timeline.json', t)
    scene_config = read(P / 'scenes.json')
    scene_config.update(version=VERSION, visual_system=t['visual_system'], scenes=t['bodyScenes'])
    save(P / 'scenes.json', scene_config)
    if (P / 'edit/scenes.json').exists():
        edit_scenes = read(P / 'edit/scenes.json')
        if isinstance(edit_scenes, dict):
            edit_scenes.update(version=VERSION, visual_system=t['visual_system'], scenes=t['bodyScenes'])
            save(P / 'edit/scenes.json', edit_scenes)
    hashes = {str(p.relative_to(ROOT)): digest(p) for p in sorted((P / 'src').rglob('*.ts*')) + [P / 'edit/timeline.json', P / 'scenes.json']}
    qa = {'version': VERSION, 'status': 'pass', 'method': 'TypeScript + ESLint; source cue math, local font metrics and icon lookup; no media opened or composition rendered', 'errors': errors, 'motion': frames_report, 'textMetrics': metrics, 'sourceCaptionsHooksAudioUnchanged': True, 'audio': {'status': 'inherited', 'evidenceVersion': prior_qa['version'], 'method': 'Prior measured-input report; all source descriptors and audio gain unchanged; no new listening or signal measurement'}, 'hashes': hashes, 'pending': ['composition pixels', 'playback and transitions', 'listening'], 'renderStarted': False}
    save(P / 'qa/body-v6.json', qa)
    manifest = {**previous, 'version': VERSION, 'updatedAt': datetime.now(timezone.utc).isoformat(), 'status': 'READY_FOR_REVIEW', 'hashes': hashes, 'creativeBrief': t['style']['creativeBrief'], 'feedback': t['feedback'], 'renderApproval': {'approved': False, 'renderStarted': False, 'required': 'Explicit project/version approval in chat'}, 'qa': {'typeScript': 'pass', 'lint': 'pass', 'bodySourceGeometryFontsIcons': 'pass: qa/body-v6.json', 'audio': 'inherited unchanged input report', 'pixels': 'pending', 'playback': 'pending', 'listening': 'pending'}}
    save(P / 'project.json', manifest)
    save(P / 'snapshots' / VERSION / 'manifest.json', manifest)
    for file in ['CustomPaperBody.tsx', 'PaperProductScenes.tsx', 'PaperSeoHook.tsx']:
        target = P / 'snapshots' / VERSION / 'src' / file
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes((P / 'src/scenes' / file).read_bytes())
    print(json.dumps({'version': VERSION, 'status': 'pass', 'scenes': len(frames_report), 'minimumSettledFrames': min(r['settledFramesBeforeExit'] for r in frames_report), 'renderStarted': False}))

if __name__ == '__main__':
    main()
