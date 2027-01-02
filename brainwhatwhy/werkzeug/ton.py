import json,sys,numpy as np,soundfile as sf
from klang import *
d=sys.argv[1];Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'));D=Z['ende'];m=Mix(D,len(F['titel']));V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
tr=F.get('ton',0);PR=[(33,[57,60,64]),(29,[53,57,60]),(36,[55,60,64]),(31,[55,59,62])];b=60/104;t=0;k=0
while t<D-.5:
    ba,ch=PR[(k//8)%4];ba+=tr;ch=[c+tr for c in ch]
    if k%8==0:m.pad(ch,t,8*b/2,.02,700)
    m.pl((ch+[ch[0]+12])[[0,2,1,3,2,1,3,2][k%8]]+12,t,.07,(-.5 if k%2 else .5),.8)
    if k%4==0:m.bass(ba,t,b*.9,.2);m.kick(t,.42)
    if k%4==2:m.hat(t,.1);m.bass(ba,t,b*.35,.12)
    if k%8==4:m.clap(t,.09)
    t+=b/2;k+=1
E=Z['zeilen'];n=len(F['zeilen'])
for i,q in enumerate(F['zeilen']):
    a=E[i]['a']-.1 if i else 0;e=E[i+1]['a']-.1 if i<n-1 else D;c=len(q['bilder'])
    for j,bi in enumerate(q['bilder']):
        s=a+(e-a)*j/c;l=(e-a)/c;A=bi['art']
        if s>0:m.wh(s-.1,.24,.17)
        if A in('hirn','du','schluss'):m.pop(s+.1,.22,420+60*(i%4))
        if A=='enthuellt':m.thud(s,.9,46);m.shine(s+.03,.07,72)
        if A=='reihe':
            for u in range(len(bi['wer'])):m.thud(s+.05+u*.16,.4,80)
            for u in (bi.get('weg') or []):
                if u:m.thud(s+u,.6,60);m.slice_(s+u,.15)
        if A=='gegen':
            m.pop(s+.1,.25,420);m.pop(s+.35,.25,560)
            if bi.get('ab') is not None and bi['ab']<l:m.shine(s+bi['ab'],.07,76)
        if A=='zahl':
            for u in range(14):m.tock(s+.1+u*.07,500+u*45,.16)
            m.thud(s+1.15,.5,60)
        if A=='fluss':
            g=len(bi['dinge'])
            for u in range(g):m.wh(s+.15+u*(l-.9)/g,.6,.16);m.pop(s+.15+u*(l-.9)/g+(.1 if bi.get('raus') else .6),.18,380+u*70)
        if bi.get('sagt'):m.thud(s+.62,.45,75)
        if A=='schluss':m.pop(s+bi.get('ab',1.6),.35,520);m.shine(s+bi.get('ab',1.6)+.04,.06)
m.out(d+'/bau/ton.wav',V*.97,mus=.85)
