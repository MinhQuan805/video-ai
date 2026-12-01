"""Adapt complete installed remocn scenes to this video's paper profile, offline.

Preserves the original component layout and choreography. No renderer or installs.
"""
from pathlib import Path
import hashlib
import json
import re
import sys

P = Path(__file__).resolve().parents[1]
ROOT = P.parents[3]
OUT = P / 'src/remocn-products'
INK, PAPER, WARM, ACCENT = '#1A1816', '#FAF8F5', '#F4EFE6', '#C6532A'

def replace_once(s, old, new):
    if old not in s:
        raise ValueError('Source changed; missing adaptation anchor: ' + old[:90])
    return s.replace(old, new, 1)

def function_body(s, name, body):
    a = s.index('function ' + name + '(')
    # Typed props contain object braces; function body starts after return signature.
    m = re.search(r'\):?[^\n{]*\{', s[a:])
    if not m:
        raise ValueError(name)
    begin = a + m.end() - 1
    depth = 1
    end = begin + 1
    while depth:
        if s[end] == '{': depth += 1
        if s[end] == '}': depth -= 1
        end += 1
    return s[:begin + 1] + '\n' + body + '\n' + s[end - 1:]

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    provenance = []
    selected = sys.argv[1:] or ['chat-gpt', 'ai-answer-sources', 'wireframe-to-final', 'rank-climb', 'live-dashboard', 'bento-build']
    for name in selected:
        original = (ROOT / f'src/components/remocn/{name}.tsx').read_text(encoding='utf-8')
        s = re.sub(r'import \{ loadFont(?: as \w+)? \} from "@remotion/google-fonts/[^"\n]+";\n', '', original)
        s = re.sub(r'const \{ fontFamily: (\w+) \} = \w+\([^;]*?\);', r'const \1 = "VideoInter";', s, flags=re.S)
        s = re.sub(r'const (\w+) = load\w*\([^;]+?\);', r'const \1 = { fontFamily: "VideoInter", waitUntilDone: () => Promise.resolve() };', s, flags=re.S)
        # Remocn imports a shader ground, but every mounted scene sets a transparent
        # background, so no animated gradient / WebGL ground is instantiated.
        if name == 'chat-gpt':
            s = s.replace('inputBg: "#FFFFFF"', f'inputBg: "{PAPER}"')
            s = s.replace('fg: "#0D0D0D"', f'fg: "{INK}"')
            s = s.replace('inputBorder: "#E3E3E3"', 'inputBorder: "rgba(26,24,22,0.18)"')
            s = s.replace('sendBg: "#0D0D0D"', f'sendBg: "{ACCENT}"')
            s = s.replace('label="Create an image"', 'label="Website"').replace('label="Write or edit"', 'label="Thương hiệu"').replace('label="Look something up"', 'label="Nguồn"')
            s = s.replace('fontSize: 40,', 'fontSize: 68,\n            fontFamily: "VideoPaperSerif",', 1)
            # Avoid a duplicate fontFamily key introduced by the preceding override.
            s = s.replace('fontFamily: SANS_FAMILY,\n            fontSize: 68,\n            fontFamily: "VideoPaperSerif",', 'fontFamily: "VideoPaperSerif",\n            fontSize: 68,')
            s = s.replace('fontSize: 19,', 'fontSize: 35,')
            s = s.replace('const pillWidth = 820;', 'const pillWidth = 1080;').replace('const pillHeight = 64;', 'const pillHeight = 86;')
            s = s.replace('damping: 14, stiffness: 110, mass: 0.7', 'damping: 24, stiffness: 150, mass: 0.9')
        if name == 'ai-answer-sources':
            s = s.replace('main: "#FBFBF9"', f'main: "{PAPER}"').replace('card: "#FFFFFF"', f'card: "{WARM}"').replace('tile: "#F3F3EF"', 'tile: "#ECE5D8"').replace('ink: "#1C1C1A"', f'ink: "{INK}"')
            s = s.replace('const FOOT = 132;', 'const FOOT = 96;').replace('const bodySize = 19;', 'const bodySize = 44;')
            s = s.replace('(u.kind === "h" ? 34 : 30)', '(u.kind === "h" ? 58 : 54)')
            s = s.replace('fontSize: u.kind === "h" ? 26 : bodySize', 'fontSize: u.kind === "h" ? 42 : bodySize')
            s = s.replace('queryChip("fastest launch video workflow", STEP1 + 4)', 'queryChip(query, STEP1 + 4)').replace('queryChip("remotion launch templates", STEP1 + 9)', 'queryChip("Website", STEP1 + 9)')
            s = s.replace('`Reading ${sources.length} sources`', '"Đọc nguồn"').replace('Reviewed {sources.length} sources', 'Nguồn đã đọc').replace('{sources.length} sources', 'Nguồn').replace('Share\n', 'Chia sẻ\n')
            s = s.replace('["Search", "Research"]', '["Tìm kiếm", "Nguồn"]').replace('Related\n', 'Gợi ý\n')
        if name == 'wireframe-to-final':
            s = s.replace('stage: "#F5F4F0"', f'stage: "{WARM}"').replace('pane: "#FCFCFB"', f'pane: "{PAPER}"').replace('side: "#F6F6F4"', 'side: "#ECE5D8"').replace('card: "#FFFFFF"', f'card: "{PAPER}"')
            s = s.replace('const W = Math.round(width * 0.64);', 'const W = Math.round(width * 0.78);')
            s = s.replace('const GLASS = ["#3d6bff", "#7a3cff", "#ff4fb8"]', 'const GLASS = ["#C6532A", "#D88561", "#E7C9B8"]')
        if name == 'rank-climb':
            s = s.replace('fontSize: 25 * u,', 'fontSize: 40 * u,')
            s = s.replace('const rowH = Math.min(62 * u,', 'const rowH = Math.min(84 * u,')
            # Values in the original are Product Hunt votes, irrelevant to SEO.
            s = s.replace('<Upvote size={11 * u} color={subColor} />', '<span />').replace('{groupThousands(value)}', '')
            # One solid terracotta ink, retaining the original rolling rank motion.
            s = re.sub(r'paint: "[^"]+"', f'paint: "linear-gradient(0deg,{ACCENT},{ACCENT})"', s)
            s = s.replace('fontFamily,\n                  fontWeight: 400,\n                  fontSize: bigSize,', 'fontFamily: "VideoPaperSerif",\n                  fontWeight: 400,\n                  fontSize: bigSize,')
        if name == 'live-dashboard':
            # Keep the finished analytics UI and drawing motion, but show no fake
            # revenue, growth, visitor or KPI statistics in this conceptual example.
            s = s.replace('{headline}', 'SEO')
            s = s.replace('{change >= 0 ? "+" : ""}\n                      {change.toFixed(1)}%', 'Minh họa')
            s = s.replace('vs {money((base / (1 + change / 100)) * countUp)}{" "}\n                      yesterday', '')
            s = s.replace('{m.change >= 0 ? "+" : ""}\n                          {m.change.toFixed(1)}%', '')
            s = s.replace('fmt(m.value * roll)', '"—"')
            s = s.replace('{money(p.amount)}', 'Nguồn').replace('["00:00", "23:59"]', '[]')
            s = s.replace('{money(p.amount, 0)}', '—')
            s = re.sub(r'\{ticksDone === 0 \? \(\s*visitors\s*\) : \([\s\S]*?\n\s*\)\}', 'Minh họa', s, count=1)
            s = s.replace('{workspace} · {clock(ticksDone)}', '{workspace}')
            # The existing visitor counter is intentionally blank in this profile.
            s = s.replace('visitorsAt(visitorDone)', '0')
            s = s.replace('{visitorsLabel}', '')
        if name == 'bento-build':
            s = s.replace('tile: "rgba(255,255,255,0.84)"', f'tile: "{PAPER}"')
            s = s.replace('["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]', '[]')
            s = re.sub(r'const chips = wide\s*\? \[[\s\S]*?\]\s*: \[[^;]+\];', 'const chips = ["Thương hiệu", "Trích dẫn", "Gợi ý"];', s)
            s = s.replace('const titleSize = (big ? 24 : 18) * u;', 'const titleSize = (big ? 52 : 48) * u;')
            s = s.replace('fontSize: 13 * u,', 'fontSize: 25 * u,')
            s = s.replace('backdropFilter: "blur(24px) saturate(1.3)"', 'backdropFilter: "none"')
        if name == 'index-list':
            s = s.replace('countLabel = "features"', 'countLabel = "kết quả"')
        if name == 'browser-extension':
            s = s.replace('"#FFFFFF"', '"#FAF8F5"').replace('"#FBFBFA"', '"#FAF8F5"')
        if name == 'table-filter':
            for old, new in [('"Lead"','"Chưa rõ"'), ('Lead:', '"Chưa rõ":'), ('"Qualified"','"Có nguồn"'), ('Qualified:', '"Có nguồn":'), ('"Negotiation"','"Gợi ý"'), ('Negotiation:', '"Gợi ý":'), ('"Closed-won"','"Nhắc tên"'), ('"Closed-lost"','"Không nhắc"')]:
                s = s.replace(old, new)
            for old, new in [('"Company"','"Câu hỏi"'), ('"Stage"','"Xuất hiện"'), ('"ARR"','"Trích dẫn"'), ('"Owner"','"Nguồn"'), ('"Last activity"','"Nội dung"')]:
                s = s.replace(old, new)
            s = s.replace('{fmtArr(r.arr)}', '—')
            s = s.replace('"#FFFFFF"', '"#FAF8F5"')
        # All chromatic defaults in the private copies become the paper accent.
        def paper_color(m):
            hx = m.group()[1:]
            if len(hx) not in (3, 6): return m.group()
            if len(hx) == 3: hx = ''.join(c * 2 for c in hx)
            rgb = [int(hx[i:i+2],16) for i in (0,2,4)]
            return ACCENT if max(rgb)-min(rgb) > 50 else m.group()
        s = re.sub(r'#[0-9a-fA-F]{6}(?![0-9a-fA-F])|#[0-9a-fA-F]{3}(?![0-9a-fA-F])', paper_color, s)
        header = f'// Complete remocn {name} scene, project-local paper adaptation.\n// Original choreography retained; palette/font/copy/compact viewport adapted.\n'
        (OUT / f'{name}.tsx').write_text(header + s, encoding='utf-8')
        provenance.append({'component': name, 'source': f'src/components/remocn/{name}.tsx', 'sourceSha256': hashlib.sha256(original.encode()).hexdigest(), 'adaptedPath': f'src/remocn-products/{name}.tsx', 'completeScene': True})
    log = P / ('analysis/remocn-additions-v4.json' if sys.argv[1:] else 'analysis/remocn-products-v3.json')
    log.write_text(json.dumps(provenance,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Prepared {len(selected)} complete remocn scenes; shared library untouched.')

if __name__ == '__main__': main()
