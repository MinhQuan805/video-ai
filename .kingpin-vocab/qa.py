from pathlib import Path
import json
import re
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter

p=Path('American_Kingpin_So_Tu_Vung.xlsx')
data=json.loads(Path('rows.json').read_text(encoding='utf8'))
chapters=json.loads(Path('body.json').read_text(encoding='utf8'))
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
with zipfile.ZipFile(p) as z:
    assert z.testzip() is None
    main=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    toc=ET.fromstring(z.read('xl/worksheets/sheet2.xml'))
    book=ET.fromstring(z.read('xl/workbook.xml'))
    styles=ET.fromstring(z.read('xl/styles.xml'))
    shared=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        for item in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',ns):
            shared.append(''.join(t.text or '' for t in item.findall('.//m:t',ns)))
def rows(sheet,width):
    out={}
    for row in sheet.findall('m:sheetData/m:row',ns):
        values=[None]*width
        for cell in row.findall('m:c',ns):
            col=re.match(r'[A-Z]+',cell.get('r'))[0]
            if len(col)>1 or ord(col)-65>=width: continue
            v=cell.find('m:v',ns)
            if cell.get('t')=='s': values[ord(col)-65]=shared[int(v.text)]
            elif cell.get('t')=='inlineStr': values[ord(col)-65]=''.join(x.text or '' for x in cell.findall('.//m:t',ns))
            elif v is not None: values[ord(col)-65]=v.text if cell.get('t')=='str' else int(v.text)
        out[int(row.get('r'))]=values
    return out
assert [s.get('name') for s in book.findall('m:sheets/m:sheet',ns)]==['Từ vựng theo chương','Mục lục chương']
assert main.find('m:sheetViews/m:sheetView/m:pane',ns).attrib['topLeftCell']=='C3'
m=rows(main,7)
t=rows(toc,3)
assert m[2]==['S / V · Cấp độ','Từ / cấu trúc','Tần suất','Từ loại','Meaning','Độ quan trọng','Chương']
assert t[2]==['Chương / phần','Số mục','Hàng bắt đầu']
assert len(t)==75
actual=[]
for n in range(1,74):
    ch,count,start=t[n+2]
    assert ch==f'CHAPTER {n}'
    assert m[start-1]==['▸ '+ch,None,None,None,None,None,None]
    for row in range(start,start+count):
        vals=m[row]
        assert vals[6]==ch, (ch, row)
        vi,en,example=vals[4].splitlines()
        assert vi and en.startswith('- ') and example.startswith('Ex: ')
        assert example[4:] in chapters[str(n)], (n, vals[1], example)
        assert isinstance(vals[2],int) and vals[2]>=1
        assert vals[5] in {'Rất cao','Cao','Trung bình','Thấp'}
        actual.append(vals)
assert actual==data
assert len({re.sub(r'[\s’\'-]+','',x[1].casefold()) for x in actual})==len(actual)
xfs=styles.find('m:cellXfs',ns).findall('m:xf',ns)
for cell in main.findall('.//m:c',ns):
    if not re.match(r'E\d+',cell.get('r')) or int(cell.get('r')[1:]) < 3 or not m[int(cell.get('r')[1:])][6]: continue
    assert xfs[int(cell.get('s'))].find('m:alignment',ns).get('wrapText') in {'1','true'}
print({'rows':len(actual),'chapters':len(chapters),'size':p.stat().st_size,'kind':dict(Counter(x[0][0] for x in actual))})
