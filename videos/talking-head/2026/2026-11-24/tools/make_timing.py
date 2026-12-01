import json
from pathlib import Path

p = Path(__file__).resolve().parents[1]
sources = json.loads((p / 'analysis/sources.json').read_text(encoding='utf-8'))
lines = []
for s in sources:
    sid = s['id']
    dur = float(s['probe']['format']['duration'])
    lines.append(f'=== {sid} ({dur:.2f}s / {round(dur*30)}f) ===')
    tr = json.loads((p / 'analysis' / f'{sid}.transcript.json').read_text(encoding='utf-8'))
    for seg in tr['segments']:
        s0, s1 = seg['startMs'], seg['endMs']
        f0, f1 = round(s0 * 30 / 1000), round(s1 * 30 / 1000)
        txt = seg['text']
        lines.append(f'[{s0:>5}ms - {s1:>5}ms | f{f0:>4}-f{f1:<4}] {txt}')
    lines.append('')
(p / 'timing.txt').write_text('\n'.join(lines), encoding='utf-8')
print('\n'.join(lines))
