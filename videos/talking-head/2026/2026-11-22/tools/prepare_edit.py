"""Base V1 generator. Apply revise_graphics.py for V2 metadata. No renderer.

Do not rerun this base generator for isolated scene feedback; edit the affected scene.
"""
from pathlib import Path
import hashlib
import json
import re

P = Path(__file__).resolve().parents[1]
ROOT = P.parents[3]
FPS = 30
VERSION = 'white-overlay-v1'

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def adapt_remocn():
    out = P / 'src' / 'remocn'
    out.mkdir(parents=True, exist_ok=True)
    provenance = []
    for name in ['typewriter', 'scan-reveal', 'bracket-focus', 'three-steps']:
        source = ROOT / 'src' / 'components' / 'remocn' / f'{name}.tsx'
        original = source.read_text(encoding='utf-8')
        s = re.sub(r'import \{ loadFont(?: as \w+)? \} from "@remotion/google-fonts/[^"\n]+";\n', '', original)
        s = re.sub(r'const \{ fontFamily: (\w+) \} = \w+\("(?:normal|italic)", \{[\s\S]*?\n\}\);', r'const \1 = "VideoInter";', s)
        s = s.replace('background: "white"', 'background: "transparent"')
        s = s.replace('var(--font-geist-sans), -apple-system', 'VideoInter, -apple-system')
        if name == 'scan-reveal':
            a = s.index('  const silk =')
            b = s.index('\n\n  const lineWidth', a)
            s = s[:a] + '  const silk = `linear-gradient(0deg, ${fg}, ${fg})`;' + s[b:]
        if name == 'bracket-focus':
            s = re.sub(r'hero: \[[^\]]+\]', 'hero: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFFFFF"]', s)
            s = s.replace('const tagFont = 14 * u;', 'const tagFont = 14 * u;')
            s = s.replace('opacity: readIn,', 'opacity: 0, // Remove technical size readout from creator overlay.')
            s = s.replace('display: "flex",\n            alignItems: "center",\n            paddingLeft: 12 * u,', 'display: tag ? "flex" : "none",\n            alignItems: "center",\n            paddingLeft: 12 * u,')
            s = re.sub(r'(dot|tick): "[^"]+"', r'\1: "transparent"', s)
            s = s.replace('damping: 13, stiffness: 320, mass: 0.55', 'damping: 24, stiffness: 240, mass: 0.8')
        if name == 'three-steps':
            s = 'import { FaIcon } from "@/shared/FaIcon";\n' + s
            s = re.sub(r'ramp: \[[^\]]+\]', 'ramp: ["#FFFFFF", "#FFFFFF", "#FFFFFF"]', s)
            s = s.replace('fontSize: 44 * u,', 'fontSize: 68 * u,')
            s = s.replace('{String(index + 1).padStart(2, "0")}', '{<FaIcon icon={["comment", "quote-left", "star"][index % 3]} size={numSize * 0.65} />}')
            s = s.replace('lineY = H * 0.5 - 146 * u', 'lineY = H * 0.5 - 126 * u')
        s = '// Project-local adaptation of src/components/remocn/' + name + '.tsx.\n// Local Vietnamese font, transparent stage, monochrome creator overlay.\n' + s
        (out / f'{name}.tsx').write_text(s, encoding='utf-8')
        provenance.append({'component': name, 'source': str(source.relative_to(ROOT)), 'sourceSha256': hashlib.sha256(original.encode()).hexdigest(), 'adapted': str((out / f'{name}.tsx').relative_to(ROOT))})
    save(P / 'analysis' / 'remocn-provenance.json', provenance)

def main():
    adapt_remocn()
    sources = json.loads((P / 'analysis/sources.json').read_text(encoding='utf-8'))
    corrections = {'hook1': {'linh': 'lên', 'tóc,': 'top,'}, 'hook2': {}, 'body': {'mạng': 'bảng', 'trai': 'tra', 'cần': 'cạnh', 'lược': 'lượt', 'hiện': 'hiển', 'chích': 'trích', 'hệnh': 'hạng'}}
    all_sources = {}
    uncertainties = []
    scripts = []
    for source in sources:
        sid = source['id']
        transcript = json.loads((P / 'analysis' / f'{sid}.transcript.json').read_text(encoding='utf-8'))
        words = []
        scripts.append('\n## ' + sid + '\n')
        for segment in transcript['segments']:
            current = []
            for w in segment['words']:
                w = dict(w)
                old = w['text']
                # Correct only known ASR substitutions in their exact source span.
                replace = corrections[sid].get(old)
                if sid == 'body' and old == 'cần' and w['startMs'] != 19620:
                    replace = None
                if sid == 'body' and old == 'hiện' and w['startMs'] != 20160:
                    replace = None
                if replace:
                    w['text'] = replace
                    uncertainties.append({'id': w['id'], 'startMs': w['startMs'], 'asr': old, 'display': replace, 'basis': 'contextual spelling reconciliation with user-provided script; listening pending'})
                current.append(w['text'])
                words.append(w)
            scripts.append(' '.join(current))
        captions = []
        group = []
        for i, w in enumerate(words):
            group.append(w)
            next_w = words[i + 1] if i + 1 < len(words) else None
            if len(group) >= 4 or w['text'].endswith((',', '.', '?', '!')) or next_w is None or next_w['startMs'] - w['endMs'] > 400:
                captions.append({'id': group[0]['id'], 'startMs': group[0]['startMs'], 'endMs': max(group[0]['startMs'] + 180, min(w['endMs'] + 130, next_w['startMs'] if next_w else w['endMs'] + 150)), 'words': group})
                group = []
        video = next(s for s in source['probe']['streams'] if s['codec_type'] == 'video')
        frames = int(video['nb_frames'])
        for caption in captions:
            caption['endMs'] = min(caption['endMs'], frames * 1000 / FPS)
        all_sources[sid] = {'id': sid, 'file': Path(source['path']).name, 'sha256': source['sha256'], 'frames': frames, 'durationMs': frames * 1000 / FPS, 'audioDurationMs': float(next(s for s in source['probe']['streams'] if s['codec_type'] == 'audio')['duration']) * 1000, 'captions': captions, 'words': words}
    def scene(sid, kind, start, end, label, action, components):
        return {'id': sid, 'kind': kind, 'startMs': start, 'endMs': end, 'label': label, 'primaryAction': action, 'components': components, 'safeBounds': {'x': 80, 'y': 210, 'width': 840, 'height': 380}, 'timing': 'ASR-estimate', 'settledHold': True}
    body_scenes = [
        scene('body-rank', 'ranking', 0, 4400, 'Vị trí tìm kiếm', 'Website climbs through three search positions; neighboring rows yield.', ['rank-climb choreography', 'SkeletonBlock']),
        scene('body-search', 'search', 4400, 9860, 'Tìm → bấm → đọc', 'Query types, results build, cursor selects a result that unfolds into a page.', ['SearchReveal', 'SimulatedCursor', 'SkeletonBlock']),
        scene('body-shift', 'shift', 9860, 12200, 'Hành vi dịch chuyển', 'Search icon moves into a conversation route.', ['Typewriter', 'GSAP paths']),
        scene('body-synthesis', 'synthesis', 12200, 18240, 'Câu trả lời tổng hợp', 'ChatGPT, Gemini and Google AI appear at their speech anchors; source lines merge.', ['Typewriter', 'SkeletonBlock', 'Progress']),
        scene('body-mentions', 'mentions', 18240, 24560, 'Nhắc tên · Trích dẫn · Gợi ý', 'A traveling dot activates each of three semantic icons at its spoken cue.', ['ThreeSteps']),
        scene('body-measure', 'measurement', 24560, 28020, 'Thứ hạng', 'A measurement rail fills under the ranking symbol; no invented score.', ['Progress', 'useProgressTransition']),
        scene('body-audit', 'audit', 28020, 33420, 'Thương hiệu có xuất hiện?', 'A field question travels to AI; focus brackets lock on the brand name.', ['Input', 'useInputTransition', 'BracketFocus']),
        scene('body-outro', 'outro', 33420, all_sources['body']['durationMs'], 'Lên top + Đề xuất', 'Google position remains; an AI recommendation develops through the scanning line.', ['ScanReveal', 'GSAP paths']),
    ]
    hooks = {
      'hook1': [scene('hook1-compare', 'compare', 0, all_sources['hook1']['durationMs'], 'Lên top / AI đề xuất', 'Ranking resolves on the first pointing gesture; an answer citation opens on the second.', ['rank-climb choreography', 'Typewriter', 'SkeletonBlock'])],
      'hook2': [scene('hook2-question', 'question', 0, all_sources['hook2']['durationMs'], 'Thương hiệu?', 'A conversation prompt types; brand focus ends with a question mark.', ['Typewriter', 'BracketFocus'])],
    }
    variants = {}
    for sid in hooks:
        h = all_sources[sid]
        variants[sid] = {'hook': sid, 'durationInFrames': h['frames'] + all_sources['body']['frames'], 'durationMs': h['durationMs'] + all_sources['body']['durationMs'], 'spans': [{'sourceId': sid, 'sourceStartMs': 0, 'sourceEndMs': h['durationMs'], 'editStartMs': 0, 'editEndMs': h['durationMs'], 'playbackRate': 1}, {'sourceId': 'body', 'sourceStartMs': 0, 'sourceEndMs': all_sources['body']['durationMs'], 'editStartMs': h['durationMs'], 'editEndMs': h['durationMs'] + all_sources['body']['durationMs'], 'playbackRate': 1}]}
    timeline = {'schemaVersion': 1, 'project': 'talking-head/2026/2026-11-22', 'version': VERSION, 'fps': FPS, 'width': 1080, 'height': 1920, 'sourcePermission': {'localProcessing': True, 'basis': 'User explicitly requested editing both hooks and shared body in the named project folder.', 'externalUpload': False}, 'sources': all_sources, 'variants': variants, 'hooks': hooks, 'bodyScenes': body_scenes, 'audioGain': 0.83, 'style': {'primary': '#FFFFFF', 'background': 'transparent', 'whiteCards': False, 'font': 'VideoInter', 'stage': {'x': 80, 'y': 210, 'width': 840, 'height': 380}, 'caption': {'x': 80, 'y': 1430, 'width': 840, 'fontSize': 60}}, 'transition': {'type': 'clean-cut footage; 7-frame graphic clearance', 'overlapMs': 0}, 'uncertainties': uncertainties, 'renderApproval': {'approved': False, 'status': 'AWAITING_EXPLICIT_VERSION_APPROVAL'}}
    save(P / 'edit/timeline.json', timeline)
    save(P / 'scenes.json', {'generatedFrom': 'edit/timeline.json', 'version': VERSION, 'visual_system': 'white-transparent-remocn', 'hooks': hooks, 'scenes': body_scenes})
    (P / 'script.md').write_text('# Recorded script — white-overlay-v1\n\nLocal ASR with contextual spelling reconciliation; timestamps are estimates.\n' + '\n'.join(scripts) + '\n', encoding='utf-8')
    rows = ['# Generated from edit/timeline.json @30fps; source clock per clip; no speech speed change.']
    for sid, data in all_sources.items():
        rows += ['\n[' + sid + '] ' + str(data['frames']) + ' frames']
        rows += [f"{int(c['startMs'] * FPS / 1000)} " + ' '.join(w['text'] for w in c['words']) for c in data['captions']]
    (P / 'timing.txt').write_text('\n'.join(rows) + '\n', encoding='utf-8')
    save(P / 'analysis/capabilities.json', {'localASR': 'faster-whisper medium / CPU int8 / measured', 'probe': 'ffprobe / measured', 'audioSignal': 'ffmpeg loudnorm / measured', 'sourceContactSheet': 'OpenCV / raw source only', 'fonts': 'fonts/Inter.ttf / local', 'remocnDocs': 'unavailable: DNS and web fetch failed; installed source inspected', 'newDependencies': [], 'render': 'not run; approval gate'})
    print('EDIT_DATA_READY', {k: v['durationInFrames'] for k, v in variants.items()})

if __name__ == '__main__':
    main()
