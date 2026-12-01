from pathlib import Path
from collections import Counter
import json,re,unicodedata,sys

P=Path
chapters={int(k):v for k,v in json.loads(P('body.json').read_text(encoding='utf8')).items()}
normalize=lambda s:unicodedata.normalize('NFKC',s).replace('’',"'").replace('‘',"'").replace('\u00ad','').replace('‑','-')
irregular_v={
    row.split()[0]:row.split()[1:] for row in '''be am is are was were been being
bring brings brought bringing
catch catches caught catching
come comes came coming
dig digs dug digging
do does did done doing
fall falls fell fallen falling
find finds found finding
get gets got gotten getting
give gives gave given giving
go goes went gone going
hang hangs hung hanging
have has had having
hear hears heard hearing
hold holds held holding
keep keeps kept keeping
leave leaves left leaving
lose loses lost losing
make makes made making
overhear overhears overheard overhearing
oversee oversees oversaw overseen overseeing
pay pays paid paying
plead pleads pleaded pled pleading
put puts putting
read reads reading
run runs ran running
say says said saying
send sends sent sending
set sets setting
shake shakes shook shaken shaking
shut shuts shutting
sling slings slung slinging
sneak sneaks sneaked snuck sneaking
speak speaks spoke spoken speaking
split splits splitting
stand stands stood standing
stick sticks stuck sticking
sweep sweeps swept sweeping
take takes took taken taking
throw throws threw thrown throwing
thrust thrusts thrusting
wind winds wound winding'''.splitlines()
}
def verbal(w):
    if w in irregular_v:
        return [w,*irregular_v[w]]
    if w in {'lying','dying','peering','stormed','barged','venturing','hawking','tweaking','hanged','disguised','pulsing','detailing','scammed','looting','monitoring','incensed','compromised','incriminating','blotter','holed'}:
        return [w]
    if re.search(r'[^aeiou]y$',w):
        return [w,w[:-1]+'ies',w[:-1]+'ied',w+'ing']
    if w.endswith('e') and not w.endswith(('ee','ye')):
        return [w,w+'s',w+'d',w[:-1]+'ing',w+'ing']
    if re.search(r'(?:[bcdfghjklmnpqrstvwxyz][aeiou][bdglmnprst])$',w) and (len(w)<6 or w in {'occur','submit','rebut','admit','commit','permit','prefer','defer','compel','propel','outfit','regret','unzip','flag','unplug','beg','dub','plan'}):
        return [w,w+'s',w+'ed',w+'ing',w+w[-1]+'ed',w+w[-1]+'ing']
    return [w,w+('es' if w.endswith(('s','x','z','sh','ch','o')) else 's'),w+'ed',w+'ing']
def nominal(w):
    if w in {'customs','forensics','logistics','wares','guts','proceedings','whereabouts','narcotics','higher-ups','credentials','paraphernalia','circuitry','mitts','innards','shambles'}:
        return [w]
    if w.endswith('y') and len(w)>2 and w[-2] not in 'aeiou':
        plural=w[:-1]+'ies'
    elif w.endswith(('s','x','z','sh','ch')):
        plural=w+'es'
    else:
        plural=w+'s'
    return [w,plural]
def alt(ws):
    return '(?:'+'|'.join(re.escape(w).replace(r'\-',r'[- ]') for w in sorted(set(ws),key=lambda s:-len(s)))+')'
BE=r'(?:am|is|are|was|were|been|being|be|(?<=\bI)\'m|(?<=\w)\'re|(?<=\w)\'s)'
POSS=r"(?:my|your|his|her|its|our|their|one's|[a-z]+(?: [a-z]+)?'s)"
OBJ=r"(?:me|you|him|her|it|us|them|myself|yourself|himself|herself|ourselves|themselves|someone)"
SELF=r"(?:myself|yourself|himself|herself|oneself|ourselves|yourselves|themselves)"
forms={
 'nonprofit':r'non[- ]?profit(?:s)?',
 'non-aggression':r'non[- ]?aggression',
 'get hold of':r'(?:get|gets|got|gotten|getting) (?:a ?)?hold of',
 'catch one\'s eye':r'(?:catch|catches|caught|catching) (?:[a-z]+(?: [a-z]+)?\'s|my|your|his|her|its|our|their) eyes?',
 'bull\'s-eye':r"bull'?s[- ]?eye",
 'bull\'s-eye on one\'s back':r"bull'?s[- ]?eye on "+POSS+r" back",
 'take one\'s eyes off':alt(verbal('take'))+' '+POSS+r' eyes? off',
 'show up':alt(verbal('show'))+' up',
 'deconfliction':r'deconflict(?:ion|ed|ing)?',
 'plead guilty':r'(?:plead(?:s|ed|ing)?|pled) guilty',
 'plead not guilty':r'(?:plead(?:s|ed|ing)?|pled) not guilty',
 'post bail':r'(?:post(?:s|ed|ing)?) (?:the [^ .!?]{1,35} )?bail',
 'face charges':r'(?:face(?:s|d)?|facing) (?:[a-z]+ )?charges',
 'charge with':r'(?:charged with|charg(?:e|es|ed|ing) '+OBJ+r' with)',
 'hold up':r'(?:hold|holds|held|holding) (?:'+OBJ+r' |the (?:[a-z-]+ ){1,2})?up',
 'rough up':r'rough(?:s|ed|ing)? (?:'+OBJ+r' )?up',
 'lock up':r'lock(?:s|ed|ing)? (?:'+OBJ+r' )?up',
 'serve out':r'serv(?:e|es|ed|ing) out',
 'turn oneself in':alt(verbal('turn'))+' '+SELF+' in',
 'bring to light':alt(verbal('bring'))+r' (?:it |them )?to light',
 'give oneself up':alt(verbal('give'))+' '+SELF+' up',
 'go by':alt(verbal('go'))+r' by (?:the (?:name|moniker|alias)|[A-Z][A-Za-z]+)',
 'at large':r'at large',
 'in plain clothes':r'(?:in )?plain[- ]?clothes',
 'get ahold of':r'(?!)',
 'nonaggression':r'(?!)',
 'non-profit':r'(?!)',
 'cor­ny':r'corny',
 'fell through':alt(verbal('fall'))+' through',
 'wield':r'wield(?:s|ed|ing)?',
 'sling':r'(?:sling(?:s|ing)?|slung)',
 'run out of':alt(verbal('run'))+r' out of',
 'hard drive':r'hard[- ]drive(?:s)?',
 'sign-up':r'sign[-]ups?',
 'boot up':alt(verbal('boot'))+r' up',
 'holed up':r'hol(?:e|es|ed|ing) up',
 'soft-spoken':r'soft[- ]spoken',
 'buzz cut':r'buzz[- ]cut(?:s)?',
 'red-handed':r'red[- ]handed',
 'wire fraud':r'wire fraud',
 'drug dealer':r'drug[- ]dealers?',
 'law enforcement':r'law[- ]enforcement',
 'brute force':r'brute[- ]forc(?:e|es|ed|ing)',
 'log in':r'log(?:s|ged|ging)? in(?![- ]to)',
 'log out':r'log(?:s|ged|ging)? out',
 'booby trap':r'booby[- ]trap(?:s|ped|ping)?',
}
verbal_phrases=set('take clock slip pop affix call fall drop fit head brush hang ask make hit set turn show get throw bring pick rule line pass settle come give spread cash capitalize ramp sign flood sweep blow freak storm stake go mull pat blurt batten follow keep carry dig crack spill let stick pull hold back boot log shut wipe point work sort figure find check look run reach hand send step speak break cover cut read put pay rip sneak split team wrap wind end kick knock swing hear steer rope hide lose push fight shake leave account face stand'.split())
separable=set('call off,call out,call in,call back,cover up,dig up,take over,take down,call up,stick out,pull off,pull over,hold off,hold back,back up,boot up,shut down,wipe out,point out,sort out,figure out,check out,look up,hand over,hand out,hand in,send in,send out,bring down,bring up,break up,give away,give out,turn down,turn on,put off,put together,put down,set off,set aside,cut off,cut back,show off,rip off,rip open,kick out,knock out,blurt out,hang up,drop off,pick up,rope in,shake off,throw in,leave out'.split(','))
phrasal_nouns=set('buzz cut,baggage handler,sorting facility,return address,drug dealer,federal agent,controlled substance,search warrant,task force,picket fence,pickup truck,graduate student,black market,frederal agent,online forum,profit margin,exchange rate,sales pitch,red flag,case file,life sentence,hard drive,thumb drive,IP address,court order,circuit board,serial killer,loose end,dead end,emergency room'.split(','))
def expression(word,kind):
    if word in forms: return forms[word]
    if word=='passcode': return r'pass[- ]?codes?'
    if word=='life in prison': return r'life in prison'
    if word=='chat log': return r'chat logs?'
    w=normalize(word).lower()
    if kind=='v':
        return alt(verbal(w))
    if kind=='n':
        return alt(nominal(w))
    if kind!='s':
        return alt([w])
    bits=w.split()
    if bits[0]=='be':
        p=[BE]
    elif bits[0] in verbal_phrases:
        p=[alt(verbal(bits[0]))]
    else:
        p=[alt([bits[0]])]
    for i,b in enumerate(bits[1:],1):
        if b=="one's": p.append(POSS)
        elif b=="oneself": p.append(SELF)
        elif b=="someone": p.append(OBJ)
        elif i==len(bits)-1 and word in phrasal_nouns: p.append(alt(nominal(b)))
        else: p.append(alt([b]))
    gap=r'(?: '+OBJ+r')? ' if w in separable else ' '
    return p[0]+gap+' '.join(p[1:])

levels=['','A1','A2','B1','B2','C1','C2']
pos={'n':'Danh từ','v':'Động từ','a':'Tính từ','r':'Trạng từ','j':'Liên từ','p':'Giới từ'}
core=set('kingpin,pill,plea deal,bail,life in prison,accomplice,escrow,jury,Dark Web,Tor,Bitcoin,marketplace,vendor,listing,anonymous,anonymity,customs,transaction,domain,server,hard drive,IP address,encrypt,encryption,pseudonym,administrator,moderator,narcotics,tip-off,suspect,law enforcement,federal agent,undercover,go undercover,informant,task force,lead,trace,seize,search warrant,sting,trafficking,money laundering,illegal,hit,hit man,shut down,apprehend,prosecution,defendant,indictment,verdict,juror,testify,testimony,plead guilty,life sentence,sentencing,parole,extortion,ransom,conspiracy,wire fraud,obstruction of justice'.split(','))
important=set('badge,residue,intercept,smuggling,consignment,seizure,parcel,prosecute,warrant,custody,confiscate,illicit,raid,jurisdiction,forensic,forensics,cartel,alias,moniker,persona,black market,shipping,inventory,shipment,counterfeit,bribe,mole,coerce,adrenaline,blunder,anomaly,dead end,compromised,narrow down,close in on,turn oneself in,ramp up,covertly,impersonate,case file,prosecutor,acquittal,probable cause,whereabouts,perpetrator,mastermind,scam,scour,conviction,breach,takedown,handcuff,launch,technique,assign,follow up,track down,hideout,underworld,anonymous marketplace,online forum,cash out,cross-examination,code word,account for,at large'.split(','))
by_chapter={}
index={}

for no,b in chapters.items():
    # Replace curly marks only in the searchable view. The excerpt uses the original.
    nb=normalize(b)
    assert len(nb)==len(b),(no,len(nb),len(b))
    by_chapter[no]=(b,nb)
    for token in re.finditer(r'(?<![\w-])[A-Za-z]+',nb):
        index.setdefault(token[0].lower(),{}).setdefault(no,[]).append(token.start())
found=[]
seen=set()
unfound=[]
audit=[]
overrides={}
if P('overrides.txt').exists():
    for line in P('overrides.txt').read_text(encoding='utf8').splitlines():
        parts=line.split('|',1)
        if len(parts)>=2:overrides[parts[0]]=parts[1].split('§',1)
def quote(body,m):
    start,end=m.span()
    lhs=body[:start]
    rhs=body[end:]
    left=re.search(r"(?:(?:[^\s.!?]+)\s+){0,4}$",lhs)
    right=re.match(r"(?:[^\s.!?]*)(?:(?: +)[^ .!?]+){0,4}",rhs)
    excerpt=(left.group()+body[start:end]+right.group()).strip() 
    return excerpt.strip('“”‘’";:,— ')
for lex in sorted(P().glob('lex[0-9].txt')):
    for line in lex.read_text(encoding='utf8').splitlines():
        if not line.strip():continue
        word, meta, vi, en = line.split('|')
        word=word.replace('\u00ad','')
        kind,lvl=meta[0],int(meta[1:])
        canon=re.sub(r'[^a-z0-9]','',normalize(word).lower())
        if canon in seen or overrides.get(word)==['X']: continue
        override=overrides.get(word,[])
        effective=override[0] if override and override[0] else expression(word,kind)
        pattern=re.compile(r"(?<![\w-])(?:"+effective+r")(?![\w-])",re.I)
        relevant=[]
        hint=re.compile(override[1],re.I) if len(override)>1 and override[1] else None
        if word in forms or word in {'passcode','life in prison','chat log'} or override or word.startswith('be ') or not re.match(r'[A-Za-z]',word):
            chapters_to_search=((no,pattern.finditer(nb)) for no,(body,nb) in by_chapter.items())
        else:
            first=normalize(word).lower().split()[0]
            if kind=='v' or (kind=='s' and first in verbal_phrases):
                variants=verbal(first)
            elif kind=='n':
                variants=nominal(first)
            else: variants=[first]
            positions={}
            for variant in variants:
                base=re.match(r'[a-z]+',variant)[0]
                for c,offsets in index.get(base,{}).items():
                    positions.setdefault(c,set()).update(offsets)
            chapters_to_search=(
                (no, [match for p in sorted(positions[no]) if (match:=pattern.match(nb,p))])
                for no,(body,nb) in by_chapter.items() if no in positions
            )
        for no, matches in chapters_to_search:
            body,nb=by_chapter[no]
            for m in matches:
                ctx=nb[max(0,m.start()-60):m.end()+65]
                if hint and not hint.search(ctx):continue
                relevant.append((no,body,m))
        if not relevant:
            unfound.append(word)
            continue
        seen.add(canon)
        no,body,m=relevant[0]
        count=len(relevant)
        if word in core or (count>=28 and (kind=='s' or lvl>=4)): rank='Rất cao'
        elif word in important or count>=6 or (kind=='s' and count>=3): rank='Cao'
        elif count>=2 or kind=='s' or lvl<=5 or kind=='v': rank='Trung bình'
        else: rank='Thấp'
        typ='S' if kind=='s' else 'V'
        if kind=='s':
            part='Cụm danh từ' if word in phrasal_nouns or word in {'brute force','obstruction of justice','Dark Web','time served','wire fraud','conflict of interest','bail bond','probable cause','cash flow','prima donna','non-aggression','sign-up','hit man','solid evidence','bull\'s-eye on one\'s back','anonymous marketplace','plea deal','plea bargain','criminal defense','witness stand','sentencing hearing','defense attorney','offshore account','evidence locker','paper trail','surveillance footage','chat log','undercover agent','false alarm','chat room','adult supervision','code word'} else ('Cụm động từ' if word.split()[0] in verbal_phrases or word.startswith(('be ','post ','plead ','serve ')) else 'Cụm cố định')
        else: part=pos[kind]
        display={'fell through':'fall through','barged':'barge','venturing':'venture (động từ)','hawking':'hawk','pulsing':'pulsing','nicknamed':'nickname','booked':'book','peering':'peer','tweaking':'tweak','corny':'corny','tinted':'tinted','patted down':'pat down','milling about':'mill about','holed up':'hole up','step up':'step up to the plate','post bail':'post bail','hallucination':'hallucination','scratch':'from scratch','offense':'take offense','tandem':'in tandem','glaze':'glaze over','clutch':'the clutches of','scrub':'scrub off'}.get(word,word)
        excerpt=quote(body,m)
        if display in {'from scratch','take offense','in tandem','glaze over','the clutches of','scrub off'}: part='Cụm cố định' if display in {'from scratch','in tandem','the clutches of'} else 'Cụm động từ'; typ='S'
        assert excerpt in body,word
        line_data=[f'{typ} · {levels[lvl]}',display,count,part,f'{vi}\n- {en}\nEx: {excerpt}',rank,f'CHAPTER {no}']
        found.append((no,m.start(),line_data))
        audit.append((no,m.start(),word,count,body[max(0,m.start()-30):m.end()+40]))
found.sort(key=lambda x:(x[0],x[1],x[2][1].lower()))
rows=[x[2] for x in found]
assert len({x[1].casefold() for x in rows})==len(rows)
assert {x[0] for x in found}==set(chapters),(len(found),sorted(set(chapters)-{x[0] for x in found}))
P('rows.json').write_text(json.dumps(rows,ensure_ascii=False),encoding='utf8')
P('audit.txt').write_text('\n'.join(f'{n:02d} | {w} | {c:2d} | {s}' for n,i,w,c,s in sorted(audit)),encoding='utf8')
P('unfound.txt').write_text('\n'.join(unfound),encoding='utf8')
print('Rows:',len(rows),'Unmatched:',len(unfound),'Distribution:',dict(sorted(Counter(x[0] for x in found).items())))
