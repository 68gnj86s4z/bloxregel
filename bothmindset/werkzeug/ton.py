import json,sys,os,numpy as np
from klang import *
d=sys.argv[1];K=os.path.dirname(os.path.abspath(__file__));Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'));S=json.load(open(K+'/szenen.json'));D=Z['ende'];m=Mix(D,len(F['szenen'][0])+F.get('ton',0)+5)
P=F.get('tempo',1)
for n in S:
    q=S[n];q['dauer']/=P;q['licht']/=P;q['schlag']=[h/P for h in q.get('schlag',[])];q['klang']=[[z/P,n_] for z,n_ in q.get('klang',[])]
TL=[];s=0
for n in F['szenen']:TL.append((s,s+S[n]['dauer'],S[n]));s+=S[n]['dauer']
tr=F.get('ton',0);PR=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])]
def stufe(t):
    for a,e,q in TL:
        if a<=t<e:
            u=t-a;l=q['licht'];return 3 if u>=l else 1 if u<2 else 0 if l-1<u<l else 2
    return 1
for k in range(int((D-.6)/.25)):
    t=k*.25;ba,ch=PR[int(t/2)%4];ba+=tr;ch=[c+tr for c in ch];l=stufe(t);e=k%8
    if e==0:m.pad([c-(12 if l==0 else 0) for c in ch]+([ch[0]+12] if l==3 else []),t,2,.022,1500 if l==3 else 800)
    if l or e%4==0:m.pl((ch+[ch[0]+12])[[0,1,2,1,3,2,1,2][e]]+(12 if l==3 else 0),t,[.06,.075,.09,.11][l],(-.5 if e%2 else .5))
    if l and e%2==0:m.bass(ba,t,.22,.13+.03*l)
    if l>=2 and e%2==0:m.kick(t,.5)
    if l>=2 and e%2:m.hat(t,.14)
    if l==3 and e in(2,6):m.clap(t,.24)
    if l==1 and e==0:m.kick(t,.35)
for a,e,q in TL:
    if a:m.wh(a-.15,.35,.25,400,5000)
    for h in q.get('schlag',[]):m.thud(a+h,.75,60);m.tock(a+h,900,.35);m.tock(a+h+.02,1500,.2)
    for z,n in q.get('klang',[]):
        t=a+z
        if n=='wusch':m.wh(t,.4,.25)
        if n=='dumpf':m.thud(t,.6,60)
        if n=='plopp':m.pop(t,.3,500)
        if n=='glanz':m.shine(t,.07,74)
        if n=='krach':
            for j in range(14):m.thud(t+j*.05+abs(m.r.normal())*.06,.25,60+m.r.random()*70);m.tock(t+m.r.random()*.7,300+m.r.random()*700,.15)
        if n=='wachsen':m.riser(t,1.2,.18)
        if n=='rollen':
            x=ax(2.4);m.add(m.F,m.ns(2.4,60,260)[:len(x)]*np.sin(np.pi*x/2.4)*1.2,t,.25)
        if n=='regen':
            l=e-a-.3;x=ax(l);m.add(m.F,m.ns(l,1800,9000)[:len(x)]*np.clip(x*3,0,1)*np.clip((l-x)*3,0,1),t,.035)
    l=a+q['licht'];m.riser(l-.8,.8,.18);m.thud(l,.6,50);m.shine(l,.1,74)
m.shine(TL[-1][1]+1,.07,76);m.pop(TL[-1][1]+2.4,.3,520)
m.out(d+'/bau/ton.wav',norm=-16)
