import json,sys,numpy as np,soundfile as sf
from klang import *
d=sys.argv[1];Z=json.load(open(d+'/bau/zeit.json'));F=json.load(open(d+'/folge.json'));A={l['id']:l for l in Z['zeilen']};D=Z['ende'];m=Mix(D,len(F['titel']));V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
TF=A['f0']['a']-.35;TR=A['r0']['a']+.15;TV=A['v0']['a']-.1;TE=A['z0']['a']-.15;TX=A['e0']['a']-.25
b=.5;tr=F.get('ton',0);PR=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])]
for k in range(int(D/b*2)):
    t=k*b/2;ba,ch=PR[int(t/2)%4];ba+=tr;ch=[c+tr for c in ch];lo=TF<=t<TR;hi=TR<=t<TE+.4;en=t>=TE+.4
    if k%8==0:m.pad(ch if not lo else [50+tr,53+tr,57+tr],t,2,.03 if hi else .02,1500 if hi else 700)
    if lo:
        if k%4==0:m.kick(t,.42)
        continue
    m.pl((ch+[ch[0]+12])[[0,1,2,1,3,2,1,2][k%8]]+(12 if hi else 0),t,.1 if hi else .07,(-.5 if k%2 else .5))
    if en:continue
    if k%2==0:m.bass(ba,t,.22,.17);m.kick(t,.5 if hi else .38)
    else:m.hat(t,.15 if hi else .09)
    if k%4==2:m.clap(t,.22 if hi else .1)
def hit(h):m.wh(h-.25,.25,.25);m.thud(h,.9,55);m.slice_(h,.15);m.tock(h+.02,250,.6);m.wh(h+.05,.5,.16,400,2500)
for i,h in enumerate(F['hindernisse']):
    a=A[f'x{i}']['a'];q=A[f'k{i}']['a']+.12;m.wh(max(0,a-.3),.4,.22,300,3000);m.pop(a-.1,.22,300)
    if h.get('art')=='sprung':m.wh(q-.5,.7,.35,300,4000);m.thud(q+.5,.6,70)
    else:hit(q)
for i in range(len(F.get('sturm',[]))):
    h=TR+1.3+i*1.15
    if h<=TV-.3:hit(h)
l=TR-TF+.2;x=ax(l);m.add(m.F,np.tanh(3*np.sin(TAU*(70*x+2*np.sin(TAU*23*x))))*np.clip(x*4,0,1)*np.clip((l-x)*6,0,1),TF-.25,.06);m.thud(TF+.6,.7,45)
t=TF+1
while t<TR-.5:m.thud(t,.35,48);m.thud(t+.28,.3,48);t+=.95
m.riser(TR-.8,.8,.35);m.thud(TR,1.1,42);m.shine(TR+.02,.09,74);m.wh(TV-.1,.6,.35,400,7000);m.shine(TV+.1,.05,79);m.riser(TE-1,1,.25);m.thud(TE+.1,.8,42);m.shine(TE+.1,.1,74);m.pop(TX,.3,400);m.shine(TX+.1,.06,79);m.pop(A['e2']['a'],.3,520)
m.out(d+'/bau/ton.wav',V*.97,mus=.85)
