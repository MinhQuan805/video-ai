"""Apply the user's V2 graphic feedback to canonical metadata; no media processing."""
from pathlib import Path
import json

P = Path(__file__).resolve().parents[1]
VERSION = 'white-orange-v2'

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def main():
    t = json.loads((P / 'edit/timeline.json').read_text(encoding='utf-8'))
    t['version'] = VERSION
    t['style']['accent'] = '#F47B45'
    t['style']['paletteRoles'] = {'white': 'interface, context and neutral text', 'orange': 'brand mentions, source references, selected results and causal paths'}
    t['renderApproval'] = {'approved': False, 'status': 'AWAITING_EXPLICIT_VERSION_APPROVAL'}
    changes = {
      'hook1-compare': ('Website visibly rises to #1; the other side places the brand inside an AI recommendation.', ['rank-climb choreography', 'MessageBubble', 'useMessageBubbleTransition', 'SkeletonBlock']),
      'hook2-question': ('A field query enters ChatGPT; an answer contains a brand question slot rather than claiming a real recommendation.', ['Typewriter', 'MessageBubble', 'useMessageBubbleTransition']),
      'body-synthesis': ('Platform names identify alternative AI tools. Separate source documents converge on AI, which generates the answer; platforms are not merged into each other.', ['MessageBubble', 'useMessageBubbleTransition', 'SkeletonBlock', 'GSAP paths']),
      'body-mentions': ('Three visible mechanisms: brand inside answer, numbered citation connected to a source, brand selected at the top of a shortlist.', ['MessageBubble grammar', 'SkeletonBlock', 'GSAP source connector']),
      'body-measure': ('A keyword position table shows a conceptual #1 result; an orange scan rail inspects the rank without an invented growth metric.', ['Progress', 'useProgressTransition', 'SkeletonBlock']),
      'body-audit': ('A field question produces an AI response; its brand phrase is underlined in orange and [1] resolves to a website source.', ['Input', 'useInputTransition', 'MessageBubble', 'Popover']),
      'body-outro': ('Google ranking remains alongside an AI recommendation, joined by a plus sign: both goals matter.', ['rank-climb choreography', 'MessageBubble', 'ScanReveal']),
    }
    for scene in t['bodyScenes'] + sum(t['hooks'].values(), []):
        if scene['id'] in changes:
            scene['primaryAction'], scene['components'] = changes[scene['id']]
        scene['reviewVersion'] = VERSION
    t['feedback'] = ['Graphic còn sơ sài, chưa diễn đạt rõ ý', '2 màu là màu trắng và màu cam']
    save(P / 'edit/timeline.json', t)
    save(P / 'scenes.json', {'generatedFrom': 'edit/timeline.json', 'version': VERSION, 'visual_system': 'white-orange-transparent-remocn', 'hooks': t['hooks'], 'scenes': t['bodyScenes']})
    print(VERSION, 'metadata updated; timings and speech preserved')

if __name__ == '__main__':
    main()
