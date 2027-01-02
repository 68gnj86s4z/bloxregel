import json,re
from ton3 import *
Z=json.load(open('cgb1/bau/zeit.json'));A={z['id']:z for z in Z['zeilen']};D=Z['ende'];a=lambda i:A[i]['a'];e=lambda i:A[i]['a']+A[i]['d']
KN=json.load(open('cgb1/kn.json'))['kn'];SC=json.load(open('cgb1/kn.json'))['sch']
m=Mix(D,11);V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x*(1.0 if z['who']!='OLD' else 1.05)
# Musik: schleichendes Pizzicato, ab Zehn-Sekunden-Ansage dichter, Stille im Dunkeln, heller nach der Aufloesung
def teil(t0,t1,b,prog,hell=0,g=1):
    t=t0;k=0
    while t<t1-.05:
        ba,ch=prog[(k//8)%len(prog)]
        if k%2==0:m.bass(ba,t,b*.45,.13*g)
        m.pl((ch+[ch[0]+12])[[0,2,1,2,3,2,1,2][k%8]]+(12 if hell else 0),t,.085*g,(-.4 if k%2 else .4),.35,7)
        if k%4==2:m.hat(t,.07*g)
        if k%8==0:m.pad(ch,t,b*4,.011*g,800)
        t+=b/2;k+=1
mo=[(33,[57,60,64]),(32,[56,59,64]),(31,[55,58,62]),(28,[56,59,62])]
teil(0,a('ten')-.05,60/104,mo)
teil(a('ten')-.05,a('dark')-.05,60/150,mo,1)
x=ax(3.3);m.add(m.M,np.sin(TAU*(44*x))*np.clip(x*2,0,1)*np.clip((3.3-x)*3,0,1)*.18,a('dark')+1.6)
teil(a('run')-.1,a('run')+1.3,60/170,mo,1)
teil(a('fin')-.1,D-.9,60/116,[(33,[57,60,64]),(29,[57,60,65]),(36,[55,60,64]),(28,[56,59,64])],1)
def knock(t,g=.5):m.thud(t,g,105);m.tock(t,330,g*.55);m.tock(t+.004,180,g*.5)
for k in KN:
    nah=any(s0<=k<s1 for s0,s1,f in SC if f=='tuer');knock(k,.62 if nah else .33)
for s0,s1,f in SC[1:]:m.wh(max(0,s0-.1),.22,.13)
m.pop(.1,.25,520);m.shine(a('hook')+1.05,.045,76)
x=ax(a('ten')-a('sixty'))
t=a('sixty')+.1
while t<a('dark')+1.5:m.tock(t,1900 if int(t*2)%2 else 1500,.09 if t<a('ten') else .2);t+=1.0 if t<a('ten') else .5
def bell(t,g=.25):x=ax(.9);m.add(m.F,sum(np.sin(TAU*f*x)*np.exp(-x*(5+i)) for i,f in enumerate((1318,2637,3960)))*.5,t,g)
bell(a('sixty')-.05);bell(a('ten')-.05,.3);bell(a('ten')+.1,.3)
for q in range(3):
    for j in range(7):m.tock(a('call')+1.7+q*.42+j*.045,1250 if j%2 else 1020,.22)
m.wh(a('note')+.05,.9,.2,1800,9000);m.wh(a('says')-.1,.25,.2,2500,9000)
for d in(.35,.8):m.thud(a('says')+d-.1,.45,70)
m.thud(a('hand')+.2,.6,45);m.riser(a('look'),1.9,.16);m.thud(a('face'),.7,50)
x=ax(1.5);sc=sum(np.sin(TAU*(f*x+14*np.sin(TAU*(6+i)*x)))*.3 for i,f in enumerate((690,820,930,1040)));m.add(m.F,np.tanh(sc*2)*np.clip(x*12,0,1)*np.clip((1.5-x)*4,0,1),a('scream'),.10)
m.thud(a('dark'),.9,40);m.tock(a('dark'),120,.6)
r0=a('run')
for j in range(7):m.thud(r0+j*.17,.28,120)
m.riser(r0+.3,1.1,.25);m.wh(r0+1.3,.5,.4,150,1600);m.thud(r0+1.72,1,46);m.thud(a('self')+1.55,1,40);m.shine(a('self')+1.6,.05,70);m.pop(a('self')+1.9,.3,420);m.pop(a('years')+.02,.25,560)
c=a('truth');m.wh(c+1.5,.5,.3,300,5000);m.slice_(c+2.1,.7);m.thud(c+2.1,1.1,48);m.tock(c+2.11,210,1)
for j in range(6):m.thud(a('out')+j*.18,.22,120)
m.thud(a('out')+1.38,.8,55)
m.pop(a('next')+1.15,.35,500);m.pop(a('next')+1.9,.35,640);m.shine(e('next')-.1,.05)
m.out('cgb1/ton.wav',V,norm=-14.5)
