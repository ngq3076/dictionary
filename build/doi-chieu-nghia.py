"""Đối chiếu từng nghĩa trong kho/k với từ điển ngoài. Chỉ in ra để đọc, không sửa và không chép gì vào kho.
Dùng: bash build/fetch-doi-chieu-nghia.sh nguon3 && python3 build/doi-chieu-nghia.py nguon3 [tệp ghi danh sách lệch]
A: nghĩa có trong từ điển Anh - Việt (nguon/src-evdict). B: tra ngược Việt - Anh (Wiktionary) ra đúng từ đó hoặc từ đồng nghĩa trong WordNet.
Nghĩa không qua cả A lẫn B thì đọc tay cạnh định nghĩa WordNet: phần lớn vẫn đúng, chỉ là cách nói khác."""
import json,glob,re,sqlite3,collections,html,unicodedata,sys,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
if len(sys.argv)<2: sys.exit(__doc__)
K=os.path.join(sys.argv[1],''); OUT=sys.argv[2] if len(sys.argv)>2 else 'lech-nghia.txt'
W=[]
for p in sorted(glob.glob(D+'kho/k/*.json')): W+=json.load(open(p))
nf=lambda s: unicodedata.normalize('NFC',s).lower()
# thống nhất cách đặt dấu: hoà=hòa
PAIR=[('oà','òa'),('oá','óa'),('oả','ỏa'),('oã','õa'),('oạ','ọa'),('oè','òe'),('oé','óe'),('oẻ','ỏe'),('oẽ','õe'),('oẹ','ọe'),('uỳ','ùy'),('uý','úy'),('uỷ','ủy'),('uỹ','ũy'),('uỵ','ụy')]
def norm(s):
    s=nf(html.unescape(s))
    for a,b in PAIR: s=re.sub(a+r'(?![a-zà-ỹ])',b,s)
    return s
c=sqlite3.connect(D+'nguon/src-evdict/EVDatabase.db')
AV=collections.defaultdict(str)
for w,h in c.execute('select word,html from av'): AV[nf(w)]+=' '+norm(re.sub('<[^>]+>',' ; ',h))
VE=collections.defaultdict(set)
def addve(v,en):
    v=norm(v).strip()
    for t in re.findall(r"[a-z][a-z'-]+",en.lower()): VE[v].add(t)
for w,h in c.execute('select word,html from va'): addve(w,re.sub('<[^>]+>',' ',html.unescape(h)))
for l in open(K+'wk/data/vi-en_wiki.txt'):
    a=l.rstrip('\n').split('\t'); 
    if len(a)>1: addve(a[0],a[1])
WK=set()
for l in open(glob.glob(K+'vz/*.tsv')[0]):
    a=l.rstrip('\n').split('\t')
    if len(a)>1:
        for h in a[0].split('|'): addve(h,re.sub('<[^>]+>',' ',html.unescape(a[1]))); WK.add(norm(h))
# WordNet
wn={}
P={'n':'noun','v':'verb','a':'adj','r':'adv'}; base=D+'nguon/src-wordnet/package/dict/'
off={}; idx={}
for k,f in P.items():
    b=open(base+'data.'+f,encoding='latin1').read(); off[k]=b
    for l in open(base+'index.'+f,encoding='latin1'):
        if l[0]==' ': continue
        a=l.split()
        offs=[x for x in a if re.fullmatch(r'\d{8}',x)]; idx[(a[0],k)]=offs
cnt=collections.Counter()
for l in open(base+'index.sense',encoding='latin1'):
    a=l.split(); w,x=a[0].split('%'); cnt[(w,{'1':'n','2':'v','3':'a','4':'r','5':'a'}[x[0]])]+=int(a[3])
def syn(k,o):
    l=off[k][int(o):off[k].index('\n',int(o))]; a,g=l.split(' | ',1); a=a.split(); n=int(a[3],16)
    return [a[4+2*i].lower().replace('_',' ') for i in range(n)],g.strip()
def wnv(w,k):
    r=[]
    for o in idx.get((w.lower().replace(' ','_'),k),[]): r.append(syn(k,o))
    return r
STOP=set('sự cái việc một các những người con chiếc tính cách rất làm bị được có của và cho với để không ở ra vào lên xuống đi lại trong trên thì là ai gì đó này điều đồ vật nào cuộc nỗi niềm lòng tình thứ cây'.split())
def parts(s):
    s=norm(re.sub(r'\([^)]*\)','',s)); return [x.strip(' ."') for x in re.split('[,;/]',s) if x.strip()]
def lem(t):
    r={t}
    for a,b in [('ies','y'),('es',''),('s',''),('ied','y'),('ed',''),('ed','e'),('ing',''),('ing','e'),('ly','')]:
        if t.endswith(a) and len(t)-len(a)>1: r.add(t[:-len(a)]+b)
    return r
def check(w,k,s):
    av=AV.get(nf(w),''); hitA=hitB=False
    syns=set(re.findall(r"[a-z'-]+",w.lower()))
    for i,(l,g) in enumerate(wnv(w,k)): 
        for x in l: syns|=set(x.split())
    for q in parts(s):
        toks=[t for t in q.split() if t not in STOP]
        q2=re.sub(r'^(sự|cái|việc|một|cuộc|nỗi|niềm|tính|chiếc|con|người|cây|quả|lòng) ','',q)
        if re.search(r'(?<![\w])'+re.escape(q2)+r'(?![\w])',av): hitA=True
        big=[' '.join(toks[i:i+2]) for i in range(len(toks)-1)]
        if any(b in av for b in big): hitA=True
        for c2 in {q,q2,'sự '+q2,'người '+q2}:
            for t in VE.get(c2,()):
                if lem(t)&syns: hitB=True
    return hitA,hitB
if __name__=='__main__':
    tot=collections.Counter(); bad=[]
    for w in W:
        for k,l in w['m']:
            for i,s in enumerate(l):
                a,b=check(w['w'],k,s); tot[(a,b)]+=1
                if not a and not b: bad.append((w,k,i,s))
    print(tot,len(bad),len({x[0]['w'] for x in bad}),collections.Counter(x[0]['lv'] for x in bad))
    with open(OUT,'w') as f:
        for w,k,i,s in bad:
            g=wnv(w['w'],k); d=' / '.join(re.sub(r';? ?".*','',x[1])[:52] for x in g[:1])
            f.write(f"{w['w']} {k}{i}={s} || {d}\n")
    # từ loại thiếu
    miss=[]
    for w in W:
        have={k for k,_ in w['m']}; t={k:cnt[(w['w'].lower().replace(' ','_'),k)] for k in 'nvar'}
        for k in 'nvar':
            if k not in have and t[k]>=5 and t[k]>=0.25*sum(t.values()): miss.append((w['w'],w['lv'],k,t[k],sum(t.values()),[x for x,_ in w['m']], (wnv(w['w'],k) or [[0,'']])[0][1][:60]))
    print('thiếu từ loại',len(miss)); print('\n'.join(map(str,miss)))
