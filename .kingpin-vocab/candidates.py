from pathlib import Path
from collections import Counter,defaultdict
from wordfreq import zipf_frequency
import re, json
raw='\n'.join(Path(f'part{i}.txt').read_text(encoding='utf-8') for i in range(11))
raw=raw[raw.index('\nChapter 1\n'):raw.index('\nRoss Ulbricht.\nIMAGE RECOVERED')]
chapters={}
titles={}
for ch,title,body in re.findall(r'(?ms)^Chapter (\d+)\n\n*([^\n]+)\n(.*?)(?=^Chapter \d+\n|\Z)',raw):
    body=re.sub(r'(?m)^PART [IVX]+\s*$','',body)
    body=re.sub(r"(?m)^([A-Za-z]) {3,}([a-z]+)",r'\1\2',body)
    body=re.sub(r'(?<=\w)-\s*\n[ \t]*(?=[a-z])','-',body)
    body=re.sub(r'\s+',' ',body).strip()
    chapters[int(ch)]=body
    titles[int(ch)]=title
assert list(chapters)==list(range(1,74))
Path('body.json').write_text(json.dumps(chapters,ensure_ascii=False),encoding='utf-8')
pattern = r"[A-Za-z]+(?:-[A-Za-z]+)*"
words={}
total=Counter()
initial={}
casings=defaultdict(Counter)
for ch,body in chapters.items():
    raw_matches=re.findall(pattern,body)
    for t in raw_matches:casings[t.lower()][t]+=1
    c=Counter(t.lower() for t in raw_matches)
    words[ch]=c;total.update(c)
    for w in c:initial.setdefault(w,ch)
lines=[]
for ch,c in words.items():
    wlist=[]
    selected=[]
    for w,f in c.items():
        if initial[w]!=ch or len(w)<4 or not casings[w][w]: continue
        freq=zipf_frequency(w,'en')
        if freq<2.0 or freq>5.05: continue
        snip=re.search(r'\b'+re.escape(w)+r'\b',chapters[ch],re.I)
        score=(min(6,total[w])*0.34)+(freq if freq<4.3 else 8.6-freq)-0.12*(len(w)<5)
        if len(w)>=5 and 2.3<=freq<=4.7: selected.append((score,w))
    selected.sort(reverse=True)
    lines.append(f'{ch} {titles[ch]} | '+ ' '.join(w for _,w in selected[:64]))
Path('candidates.txt').write_text('\n'.join(lines),encoding='utf-8')
print(len(chapters),max(chapters),len(raw),sum(total.values()),len(total))
