"""Replace repeated scene mechanisms, preserving transparent paper styling and timing."""
from pathlib import Path
from collections import Counter
import json

P = Path(__file__).resolve().parents[1]
VERSION = 'paper-remocn-v4-variety'

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def main():
    t = json.loads((P / 'edit/timeline.json').read_text(encoding='utf-8'))
    old = {h: dict(Counter(c for s in t['hooks'][h] + t['bodyScenes'] for c in s['components'])) for h in t['hooks']}
    t['version'] = VERSION
    t['style']['creativeBrief'] = 'edit/creative-brief-v4.md'
    changes = {
      'hook1-compare': (['RankClimb', 'AnswerFirst'], 'A rolling search rank cuts to editorial answer-first typography, rather than repeating the body answer UI.'),
      'body-rank': (['IndexList'], 'Search results build as a numbered editorial list; a selected first row replaces another climb animation.'),
      'body-shift': (['ColumnReflow'], 'Google → AI changes from a narrow vertical reading order to a wide horizontal arrangement.'),
      'body-mentions': (['BrowserExtension'], 'The brand is highlighted on a website, source text is extracted and a compact AI summary opens; stop before the unrelated save workflow.'),
      'body-audit': (['TableFilter'], 'A conceptual question table filters to rows mentioning the brand, then selects one for inspection; no financial figures.'),
    }
    for s in t['bodyScenes'] + sum(t['hooks'].values(), []):
        if s['id'] in changes:
            s['components'], s['primaryAction'] = changes[s['id']]
        s['reviewVersion'] = VERSION
    counts = {h: dict(Counter(c for s in t['hooks'][h] + t['bodyScenes'] for c in s['components'])) for h in t['hooks']}
    repeats = {h: {c: n for c, n in cs.items() if n > 1} for h, cs in counts.items()}
    if any(repeats.values()):
        raise RuntimeError('A main component still repeats: ' + str(repeats))
    t['feedback'].append('Nhiều motion graphic bị lặp: giữ mỗi cơ chế scene chính một lần trong từng bản.')
    t['renderApproval'] = {'approved': False, 'status': 'AWAITING_EXPLICIT_VERSION_APPROVAL'}
    save(P / 'edit/timeline.json', t)
    save(P / 'scenes.json', {'generatedFrom': 'edit/timeline.json', 'version': VERSION, 'visual_system': 'paper-remocn-transparent-varied', 'hooks': t['hooks'], 'scenes': t['bodyScenes']})
    src = (P / 'src/scenes/PaperProductScenes.tsx').read_text(encoding='utf-8')
    evidence = {'version': VERSION, 'before': old, 'after': counts, 'repeatedMainComponentsPerVariant': repeats, 'sourceJSXReferences': {name: src.count('<' + name) for name in ['SourcesProduct', 'ChatGpt', 'RankProduct']}, 'scope': 'main scene mechanisms; shared body intentionally identical across variants', 'visualSimilarity': 'pending user playback; source counts do not prove visual diversity'}
    save(P / 'qa/variety.json', evidence)
    print(json.dumps({'version': VERSION, 'repeatedMainComponentsPerVariant': repeats, 'sourceJSXReferences': evidence['sourceJSXReferences']}, ensure_ascii=False))

if __name__ == '__main__': main()
