import json,sys,numpy as np,soundfile as sf
from klang import *
d=sys.argv[1];Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'));D=Z['ende'];m=Mix(D,len(F['titel']));V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
tr=F.get('ton',0);b=60/132;k=0;t=0;E0=Z['zeilen'];ODD=[(0,100)]+[(E0[i]['a']+E0[i]['d']*.55,q['odds']) for i,q in enumerate(F['zeilen']) if q.get('odds') is not None]
PR=[(40,[64,67,71]),(36,[60,64,67]),(43,[62,67,71]),(35,[59,63,66])]
while t<D-.5:
    o=[v for s,v in ODD if s<=t][-1];i=1-o/100;ba,ch=PR[(k//16)%4];ba+=tr;ch=[c+tr for c in ch]
    if k%4==0:m.kick(t,.4+.12*i)
    if k%4==2:m.clap(t,.12+.08*i);m.bass(ba,t,b*.4,.13)
    if k%2==1:m.hat(t,.07+.08*i)
    if k%4==0:m.bass(ba,t,b*.7,.2)
    if k%2==0 or i>.5:m.pl((ch+[ch[0]+12])[[0,1,2,3,2,1,3,2][k%8]]+12,t,.05+.03*i,(-.5 if k%2 else .5),.5,6)
    t+=b/2;k+=1
for j,(s,v) in enumerate(ODD):
    if j and v<ODD[j-1][1]:
        m.thud(s,.8,48)
        for u in range(8):m.tock(s+u*.06,1100-u*90,.2)
    elif j:m.shine(s,.09,74)
E=Z['zeilen'];n=len(F['zeilen'])
for i,q in enumerate(F['zeilen']):
    a=E[i]['a']-.1 if i else 0;e=E[i+1]['a']-.1 if i<n-1 else D;c=len(q['bilder'])
    for j,bi in enumerate(q['bilder']):
        s=a+(e-a)*j/c;A=bi['art']
        if s>0:m.wh(s-.1,.24,.18)
        if A=='gefahr':m.wh(s,.8,.35,200,2500);m.thud(s+.6,.7,55)
        if A=='regel':m.thud(s+.05,.5,90);m.pop(s+.12,.25,520)
        if A=='nah':m.thud(s,.7,50);bi.get('sagt') and m.pop(s+.4,.3,600)
        if A=='hamster':[m.tock(s+w_*.09,700+120*(w_%3),.12) for w_ in range(int((e-a)/c/.09))]
        if A in('held','gruppe'):m.pop(s+.05,.18,440)
        if A=='schluss':m.shine(s+bi.get('ab',1.5),.06);m.pop(s+bi.get('ab',1.5),.35,520)
m.out(d+'/bau/ton.wav',V*.97,mus=.75)
