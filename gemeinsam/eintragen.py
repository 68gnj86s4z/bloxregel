"""python3 gemeinsam/eintragen.py <kanal> <ordner...>   trägt Folgen (Ordnername <datum>-<nr>-<name>) als offen in <kanal>/warteschlange.json ein
   python3 gemeinsam/eintragen.py stand                   zeigt den Vorrat je Kanal"""
import sys,json,os,re,datetime as dt
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Q=lambda k:f'{R}/{k}/warteschlange.json';ZT={1:'12:00',2:'16:00',3:'19:00'}
if sys.argv[1]=='stand':
    h=(dt.datetime.utcnow()+dt.timedelta(hours=1)).date().isoformat()
    for k in('doompercent','bothmindset','brainwhatwhy','climborcave','onecuttodust','toofasttoread'):
        q=json.load(open(Q(k))) if os.path.exists(Q(k)) else [];q=[e for e in q if e['datum']>h and e['instagram']=='offen'];print(k,len(q),'offene Folgen ab morgen, bis',max([e['datum'] for e in q],default='-'))
    sys.exit()
k=sys.argv[1];q=json.load(open(Q(k))) if os.path.exists(Q(k)) else []
for d in sys.argv[2:]:
    b=os.path.basename(d.rstrip('/'));m=re.match(r'(\d{4}-\d\d-\d\d)-([123])-',b);assert m,b;D,n=m[1],int(m[2])
    for f in('angaben.json','video.mp4','cover.jpg'):assert os.path.exists(f'{d}/{f}'),f'{d}/{f} fehlt'
    if any(e['datum']==D and e['nr']==n for e in q):continue
    q.append(dict(datum=D,zeit=ZT[n],nr=n,ordner=f'folgen/{b}',video=f'{D}-{n}.mp4',cover=f'{D}-{n}.jpg',instagram='offen',youtube='offen'))
q.sort(key=lambda e:(e['datum'],e['nr']));json.dump(q,open(Q(k),'w'),ensure_ascii=False,indent=1);print(k,len(q),'Einträge')
