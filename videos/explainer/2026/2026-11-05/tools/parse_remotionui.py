import json
import re
from pathlib import Path

html = Path('videos/tech-explainer/2026-11-5/tools/remotionui_terminal.html').read_text(encoding='utf-8')

# Search for next_data or script tags
m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.DOTALL)
if m:
    data = json.loads(m.group(1))
    print('Found NEXT_DATA keys:', list(data.keys()))
    pageProps = data.get('props', {}).get('pageProps', {})
    print('pageProps keys:', list(pageProps.keys()))
    # save pageProps as json
    Path('videos/tech-explainer/2026-11-5/tools/pageprops.json').write_text(json.dumps(pageProps, indent=2, ensure_ascii=False), encoding='utf-8')
    print('Saved pageprops.json')
else:
    print('No NEXT_DATA. Looking for script bundles...')
    scripts = re.findall(r'src="(/_next/static/[^"]+)"', html)
    print('Scripts:', scripts[:5])
