import json,sys,numpy as np,soundfile as sf
from klang import *
d=sys.argv[1];Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'));K=json.load(open(d+'/skript.json'))['lesen'];E={l['id']:l for l in Z['zeilen']};D=Z['ende'];m=Mix(D,len(F['titel'][0]));V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
n=len(K);T0=[E[f'q{i}']['a']-.3-K[i]['dur'] for i in range(n)]
lage=[('h',0,T0[0]-.85)]
for i in range(n):q=E[f'q{i}'];a=E[f'a{i}']['a']-.05;lage+=[('l',T0[i]-.85,q['a']-.2,i),('f',q['a']-.2,a,i),('a',a,(T0[i+1]-.85) if i<n-1 else E['o0']['a']-.35,i)]
lage.append(('o',E['o0']['a']-.35,D));tr=F.get('ton',0)
PR=[(45,[57,60,64]),(41,[53,57,60]),(48,[55,60,64]),(43,[55,59,62])];b=60/126/2;k=0;t=0
def wo(t):
    for L in lage:
        if L[1]<=t<L[2]:return L
    return lage[-1]
while t<D-.4:
    L=wo(t);ba,ch=PR[(k//16)%4];ba+=tr;ch=[c+tr for c in ch];s=L[0];hi=L[3]/n if len(L)>3 else .3
    if s in'hlao':
        if k%4==0:m.kick(t,.42);m.bass(ba,t,.2,.2)
        elif k%2==0:m.hat(t,.12);m.bass(ba,t,.1,.14)
        if k%8==4:m.clap(t,.16)
        if s=='l' and k%2==1:m.hat(t,.05+.06*hi)
        m.pl((ch+[ch[0]+12])[[0,2,1,3,2,3,1,2][k%8]]+12,t,.06+.04*hi,(-.5 if k%2 else .5),.5,5)
    elif k%4==0:m.bass(ba,t,.5,.13)
    t+=b;k+=1
for L in lage:
    if L[0]=='l':
        i=L[3];m.wh(L[1],.4,.3);t=T0[i]
        for g in K[i]['g']:m.tock(t,620+70*i,.17);t+=g
        m.riser(T0[i]-.7,.7,.1)
    if L[0]=='f':
        q=E[f'q{L[3]}'];a=q['a']+q['d'];m.pop(L[1],.25,600);w=(L[2]-a)/3
        for j in range(3):m.tock(a+j*w,980,.32);m.tock(a+(j+.5)*w,760,.16)
    if L[0]=='a':
        m.shine(L[1],.08,76+L[3]);m.pop(L[1],.3,700)
        if F['runden'][L[3]].get('raus') is not None:m.wh(L[1]+.45,.2,.25);m.thud(L[1]+.6,.5,80)
m.shine(lage[-1][1]-.05,.09,72);m.thud(.02,.5,60);m.wh(0,.5,.25)
for j in range(3):m.pop(lage[-1][1]+.38+j*.45,.3,420+120*j)
m.out(d+'/bau/ton.wav',V,mus=.9)
