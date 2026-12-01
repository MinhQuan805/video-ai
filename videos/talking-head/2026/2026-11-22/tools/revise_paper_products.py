"""Register the user-directed paper + complete-remocn revision; no media render."""
from pathlib import Path
import json

P = Path(__file__).resolve().parents[1]
VERSION = 'paper-remocn-v3'

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def main():
    t = json.loads((P / 'edit/timeline.json').read_text(encoding='utf-8'))
    t['version'] = VERSION
    t['style'].update({'primary': '#1A1816', 'accent': '#C6532A', 'background': '#F4EFE6', 'paperSurface': '#FAF8F5', 'font': 'VideoInter', 'titleFont': 'VideoPaperSerif', 'stage': {'x': 80, 'y': 190, 'width': 840, 'height': 473}, 'speakerTranslateY': 160, 'paletteRoles': {'paper': 'warm material and upper canvas', 'ink': 'carbon typography and structure', 'terracotta': 'focus and active states'}, 'whiteCards': False, 'creativeBrief': 'edit/creative-brief-v3.md'})
    changes = {
      'hook1-compare': ('RankClimb rolls a conceptual website position to #1; a match cut reveals the complete AiAnswerSources interface.', ['RankClimb', 'AiAnswerSources']),
      'hook2-question': ('Complete ChatGpt scene types the field query; a short paper-serif question marks brand uncertainty.', ['ChatGpt']),
      'body-rank': ('Complete RankClimb scene changes search position, retaining its rolling numeral, list swap and landing.', ['RankClimb']),
      'body-search': ('SearchReveal types the query; WireframeToFinal draws then reveals the website around the spoken page-click cue.', ['SearchReveal', 'WireframeToFinal']),
      'body-shift': ('The complete ChatGpt input scene replaces the search process as behavior changes.', ['ChatGpt']),
      'body-synthesis': ('The complete AiAnswerSources scene searches documents, streams a short synthesis and exposes citations.', ['AiAnswerSources']),
      'body-mentions': ('The same complete answer UI names the brand, highlights a citation, and opens its source panel at the spoken milestones.', ['AiAnswerSources']),
      'body-measure': ('Complete LiveDashboard analytics UI draws the trend and named KPI slots; numeric business metrics are suppressed.', ['LiveDashboard']),
      'body-audit': ('Complete source-answer UI runs a field question, surfaces a brand mention, then follows its citation.', ['AiAnswerSources']),
      'body-outro': ('BentoBuild assembles two paper goals: ranking and AI recommendations.', ['BentoBuild']),
    }
    for scene in t['bodyScenes'] + sum(t['hooks'].values(), []):
        scene['primaryAction'], scene['components'] = changes[scene['id']]
        scene['safeBounds'] = t['style']['stage']
        scene['reviewVersion'] = VERSION
    t['feedback'] += ['Giữ phong cách và màu paper; dùng các scene remocn hoàn chỉnh thay vì chủ yếu primitive/icon.', 'Hai screenshot là catalog Product Scenes, nhấn mạnh nhiều loại thiết kế sẵn.']
    t['renderApproval'] = {'approved': False, 'status': 'AWAITING_EXPLICIT_VERSION_APPROVAL'}
    save(P / 'edit/timeline.json', t)
    save(P / 'scenes.json', {'generatedFrom': 'edit/timeline.json', 'version': VERSION, 'visual_system': 'paper-remocn-product-scenes', 'hooks': t['hooks'], 'scenes': t['bodyScenes']})
    print(VERSION, 'registered; 6 complete product scenes + SearchReveal; no render')

if __name__ == '__main__': main()
