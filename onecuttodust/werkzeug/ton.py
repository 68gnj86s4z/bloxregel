import json,sys,numpy as np
from klang import *
d=sys.argv[1];Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'))
D=Z['ende'];m=Mix(D,len(F['sorte'])*7+F.get('ton',0));K=[(1.6,1.0),(4.6,1.75),(8.4,1.75),(12.2,1.75),(16.0,2.0)]
for i in range(9):m.wh(max(0,-.1+i*.17),.2,.14);m.slice_(.05+i*.17,.22,(-1)**i*.4)
for s,(a,cu) in enumerate(K):
    m.wh(a-.02,.3,.14,200,1800)
    if s==0:H=[.76]
    elif s==1:H=[.45+.118*i for i in range(10)]
    else:n=[0,0,22,34,48][s];H=list(.42+(cu-.6)*(np.arange(n)/n)**.8)
    for j,h in enumerate(H):m.slice_(a+h,.42 if s<2 else .2,(-1)**j*.45);(s<2 or j%3==0) and m.wh(a+h-.12,.18,.1)
    if s>1:m.riser(a+.42,cu-.5,.14)
    q=a+cu;m.nass(q,.55);ld=.55
    if s==0:m.thud(q+ld,.8,62);m.thud(q+ld+.12,.5,75);m.thud(q+.95,.25,80)
    elif s==1:
        for j in range(26):m.thud(q+ld+abs(m.r.normal())*.22,.22,70+m.r.random()*80);m.tock(q+ld+abs(m.r.normal())*.3,300+m.r.random()*500,.1,m.r.random()-.5)
    else:
        n=[0,0,420,800,1000][s]
        for j in range(n):m.tock(q+ld-.15+m.r.beta(2,3)*.75,[0,0,700,1100,1900][s]*(.7+m.r.random()*.7),[0,0,.055,.035,.022][s],m.r.random()*1.4-.7)
        x=ax(1.0);m.add(m.F,m.ns(1.0,[0,0,500,900,1800][s],[0,0,5000,8000,13000][s])[:len(x)]*np.sin(np.pi*np.clip(x/1.0,0,1))**1.5,q+.3,.16);m.thud(q+ld,.35,55)
# leiser Puls
for k in range(int(D/.5)):
    t=k*.5;m.bass([33,33,36,31][int(t/2)%4],t,.3,.05)
    if k%2==0:m.kick(t,.14)
m.shine(19.2,.05);m.pop(19.65,.3,500);m.out(d+'/bau/ton.wav',raum=.10,norm=-17)
