import urllib.request
import re
import json

base_url = 'https://docs.scrapegraphai.com'
req = urllib.request.Request(base_url, headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req, timeout=10).read().decode('utf-8', errors='ignore')

# Check sitemap
sitemap_url = 'https://docs.scrapegraphai.com/sitemap.xml'
try:
    sitemap = urllib.request.urlopen(urllib.request.Request(sitemap_url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=5).read().decode('utf-8')
    locs = re.findall(r'<loc>(https://[^<]+)</loc>', sitemap)
    print(f'Sitemap has {len(locs)} pages')
except Exception as e:
    print('Sitemap error:', e)
    locs = []

if not locs:
    links = set(re.findall(r'href=["\'](/[^"\'#?]+)["\']', html))
    locs = [base_url + l for l in links]

print(f'Scanning {len(locs)} URLs...')
matches = []
for url in locs:
    try:
        p = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=5).read().decode('utf-8', errors='ignore')
        low = p.lower()
        if 'hubspot' in low or 'extract company' in low or 'structured lead data' in low:
            print('MATCH FOUND:', url)
            matches.append(url)
    except Exception as e:
        pass

print('Done. Total matches:', len(matches))
