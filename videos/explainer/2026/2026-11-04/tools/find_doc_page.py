import urllib.request
import re

req = urllib.request.Request('https://docs.scrapegraphai.com/', headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req, timeout=10).read().decode('utf-8', errors='ignore')

if 'Extract Company Information' in html or 'HubSpot' in html:
    print('Found HubSpot in root docs!')
else:
    links = set(re.findall(r'href=["\'](/[^"\']+)["\']', html))
    print(f'Found {len(links)} links. Searching matching pages...')
    for l in links:
        if any(w in l.lower() for w in ['lead', 'extract', 'example', 'use-case', 'smart-scraper', 'python']):
            url = 'https://docs.scrapegraphai.com' + l
            try:
                sub_html = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=5).read().decode('utf-8', errors='ignore')
                if 'HubSpot' in sub_html or 'Extract Company Information' in sub_html:
                    print('MATCH FOUND AT:', url)
            except Exception as e:
                pass
