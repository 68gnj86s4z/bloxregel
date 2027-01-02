"""python3 ton.py <ordner>: Musik, Geraeusche und Stimmen mischen. Alles selbst erzeugt, rechtefrei. Namen siehe ANLEITUNG.md"""
import numpy as np,soundfile as sf,json,sys
from scipy.signal import butter,sosfilt,fftconvolve
sr=48000;TAU=2*np.pi
ax=lambda l:np.arange(int(l*sr))/sr
hz=lambda m:440*2**((m-69)/12)
class Mix:
    def __init__(s,D,seed):s.D=D;s.N=int(D*sr);s.M=np.zeros((2,s.N));s.F=np.zeros((2,s.N));s.K=np.zeros(s.N);s.r=np.random.default_rng(seed)
    def add(s,b,x,at,g=1,p=0):
        i=int(at*sr)
        if i<0 or i>=s.N:return
        x=x[:s.N-i]
        b[0,i:i+len(x)]+=x*g*(1-p)**.5;b[1,i:i+len(x)]+=x*g*(1+p)**.5
    def ns(s,l,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),s.r.normal(size=int(l*sr)))
    def duck(s,at):
        i=int(at*sr);e=np.exp(-ax(.3)*11)[:max(0,s.N-i)];s.K[i:i+len(e)]=np.maximum(s.K[i:i+len(e)],e)
    # Musik
    def pad(s,ms,at,l,g,cut=900):
        x=ax(l+.7);e=np.clip(x/.5,0,1)*np.clip((l+.7-x)/.7,0,1)
        for m in ms:
            for c,p in((-.07,-.6),(0,0),(.07,.6)):
                f=hz(m+c);y=sum(np.sin(TAU*f*k*x+s.r.random()*6)/k for k in range(1,7));s.add(s.M,sosfilt(butter(2,cut,'low',fs=sr,output='sos'),y)*e,at,g,p)
    def pl(s,m,at,g,p=0,l=.9,d=3):x=ax(l);f=hz(m);s.add(s.M,sum(np.sin(TAU*f*k*x)*np.exp(-x*(d+k*2.6))/k for k in range(1,8))*np.clip(x*500,0,1),at,g,p)
    def bass(s,m,at,l,g):x=ax(l);f=hz(m);s.add(s.M,np.tanh(1.6*(np.sin(TAU*f*x)+.4*np.sin(2*TAU*f*x)))*np.clip(x*90,0,1)*np.clip((l-x)*25,0,1),at,g)
    def kick(s,at,g=.5):x=ax(.32);s.add(s.M,np.sin(TAU*(46*x+5.5*(1-np.exp(-x*38))))*np.exp(-x*11),at,g);s.duck(at)
    def hat(s,at,g=.1,p=.25):x=ax(.07);s.add(s.M,s.ns(.07,7000,15000)[:len(x)]*np.exp(-x*75),at,g,p)
    def clap(s,at,g=.2):x=ax(.25);s.add(s.M,s.ns(.25,1000,4500)[:len(x)]*np.exp(-x*20),at,g)
    # Geraeusche
    def wh(s,at,l=.28,g=.2,a=500,b=6000,p=0):x=ax(l);s.add(s.F,s.ns(l,a,b)[:len(x)]*np.sin(np.pi*x/l)**2,at,g,p)
    def thud(s,at,g=.5,f=58):x=ax(.4);s.add(s.F,np.sin(TAU*(f*x+3*(1-np.exp(-x*40))))*np.exp(-x*12)+s.ns(.4,120,900)[:len(x)]*np.exp(-x*28)*.7,at,g)
    def pop(s,at,g=.25,f=500,up=1):x=ax(.12);s.add(s.F,np.sin(TAU*(f*x+up*2600*x*x))*np.exp(-x*30)*np.clip(x*900,0,1),at,g)
    def tock(s,at,f=420,g=.2,p=0):x=ax(.1);s.add(s.F,np.sin(TAU*f*x)*np.exp(-x*50)*.6+s.ns(.1,700,4000)[:len(x)]*np.exp(-x*80),at,g,p)
    def shine(s,at,g=.07,b=77):
        for i,m in enumerate((0,4,7,12,16)):x=ax(1.6);s.add(s.F,np.sin(TAU*hz(b+m)*x)*np.exp(-x*3)*np.clip(x*200,0,1),at+i*.04,g,-.5+.25*i)
    def slice_(s,at,g=.3,p=0):
        x=ax(.2);s.add(s.F,s.ns(.2,3000,13000)[:len(x)]*np.exp(-x*26)*np.clip(x*400,0,1),at,g,p);s.add(s.F,sum(np.sin(TAU*f*x+k)*np.exp(-x*22) for k,f in enumerate((3120,4710,6890,8300)))*.16,at,g,p)
        x=ax(.1);s.add(s.F,s.ns(.1,250,1500)[:len(x)]*np.exp(-x*42),at+.02,g*1.3,p)
    def nass(s,at,g=.5):x=ax(.35);s.add(s.F,s.ns(.35,150,1300)[:len(x)]*np.exp(-x*15)*(1+.5*np.sin(TAU*31*x)),at,g);s.thud(at,g*.7,70)
    def riser(s,at,l,g=.2):x=ax(l);s.add(s.F,s.ns(l,800,9000)[:len(x)]*(x/l)**3+.25*np.sin(TAU*(180*x+260*x*x/l))*(x/l)**2,at,g)
    def out(s,f,V=None,raum=.16,mus=1,norm=-15.5):
        q=ax(1.3);IR=s.r.normal(size=(2,len(q)))*np.exp(-q*5);IR/=np.sqrt((IR**2).sum(1,keepdims=True));M=s.M*(1-.5*s.K)
        if V is not None:e=np.convolve(np.abs(V),np.ones(4800)/4800,'same');M=M*(1-.62*np.clip(e/.05,0,1))
        X=M*mus+s.F;X=X+raum*np.stack([fftconvolve(X[c],IR[c])[:s.N] for c in(0,1)])
        if V is not None:X=X*.62+V
        X*=np.clip((s.D-np.arange(s.N)/sr)/.35,0,1);X=X*10**(norm/20)/np.sqrt((X**2).mean());X=np.tanh(X*1.05)*.93;sf.write(f,X.T,sr);print(f,s.D,'peak',round(float(abs(X).max()),2))

d=sys.argv[1];B=d+'/bau/';Z=json.load(open(B+'zeit.json'));D=Z['ende'];m=Mix(D,11);V=np.zeros(m.N)
for z in Z['zeilen']:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
AK=dict(moll=[(33,[57,60,64]),(32,[56,59,64]),(31,[55,58,62]),(28,[56,59,62])],warm=[(33,[57,60,64]),(29,[57,60,65]),(36,[55,60,64]),(28,[56,59,64])],dur=[(36,[60,64,67]),(33,[60,64,69]),(29,[60,65,69]),(31,[59,62,67])])
def teil(t0,t1,bpm,prog,hoch=0,g=1,kick=0):
    b=60/bpm;t=t0;k=0
    while t<t1-.05:
        ba,ch=prog[(k//8)%len(prog)]
        if k%2==0:m.bass(ba,t,b*.45,.13*g)
        if kick and k%4==0:m.kick(t,.3)
        m.pl((ch+[ch[0]+12])[[0,2,1,2,3,2,1,2][k%8]]+(12 if hoch else 0),t,.085*g,(-.4 if k%2 else .4),.35,7)
        if k%4==2:m.hat(t,.07*g)
        if k%8==0:m.pad(ch,t,b*4,.011*g,800)
        t+=b/2;k+=1
def brumm(t0,t1):l=max(.6,t1-t0);x=ax(l);m.add(m.M,np.sin(TAU*44*x)*np.clip(x*2,0,1)*np.clip((l-x)*3,0,1)*.18,t0)
MU=dict(schleichen=lambda a,b:teil(a,b,104,AK['moll']),eile=lambda a,b:teil(a,b,150,AK['moll'],1),jagd=lambda a,b:teil(a,b,170,AK['moll'],1,1,1),froh=lambda a,b:teil(a,b,116,AK['warm'],1),lustig=lambda a,b:teil(a,b,126,AK['dur'],1),stille=lambda a,b:None,dunkel=brumm)
for i,(n,t) in enumerate(Z['musik']):MU[n](t,Z['musik'][i+1][1] if i+1<len(Z['musik']) else D-.9)
def klopf(t,g=.33):m.thud(t,g,105);m.tock(t,330,g*.55);m.tock(t+.004,180,g*.5)
def glocke(t,g=.28):x=ax(.9);m.add(m.F,sum(np.sin(TAU*f*x)*np.exp(-x*(5+i)) for i,f in enumerate((1318,2637,3960)))*.5,t,g)
def telefon(t):
    for q in range(3):
        for j in range(7):m.tock(t+q*.42+j*.045,1250 if j%2 else 1020,.22)
def schrei(t,l=1.5):x=ax(l);y=sum(np.sin(TAU*(f*x+14*np.sin(TAU*(6+i)*x)))*.3 for i,f in enumerate((690,820,930,1040)));m.add(m.F,np.tanh(y*2)*np.clip(x*12,0,1)*np.clip((l-x)*4,0,1),t,.10)
def lauf(t,e,f=120,dt=.17):
    while t<e:m.thud(t,.25,f);t+=dt
def tick(t,e):
    k=0
    while t<e:m.tock(t,1900 if k%2 else 1500,.1);t+=1;k+=1
def tickschnell(t,e):
    k=0
    while t<e:m.tock(t,1900 if k%2 else 1500,.2);t+=.5;k+=1
def rausch(t,e,a,b,g):l=max(.3,e-t);x=ax(l);m.add(m.F,m.ns(l,a,b)[:len(x)]*np.clip(x*3,0,1)*np.clip((l-x)*3,0,1),t,g)
def brummton(t,e,f=70,g=.16):l=max(.3,e-t);x=ax(l);m.add(m.F,np.tanh(2*sum(np.sin(TAU*f*k*x+k)/k for k in range(1,7)))*np.clip(x*5,0,1)*np.clip((l-x)*5,0,1),t,g)
def quietsch(t,l=.8):x=ax(l);f=300+260*x/l+40*np.sin(TAU*9*x);m.add(m.F,np.tanh(3*np.sin(TAU*np.cumsum(f)/sr))*np.sin(np.pi*x/l)*(.6+.4*np.sin(TAU*23*x)),t,.10)
def herz(t,e):
    while t<e:m.thud(t,.5,50);m.thud(t+.2,.35,46);t+=.85
E=dict(klopf=klopf,klopfnah=lambda t:klopf(t,.62),wusch=lambda t:m.wh(t,.4,.3,300,5000),pop=lambda t:m.pop(t,.3,500),glanz=lambda t:m.shine(t,.05,76),wumm=lambda t:m.thud(t,1,46),schlag=lambda t:m.thud(t,.55,70),glocke=glocke,telefon=telefon,schrei=schrei,lauf=lauf,tick=tick,tickschnell=tickschnell,spannung=lambda t,e:m.riser(t,max(.4,e-t),.2),schnapp=lambda t:(m.slice_(t,.7),m.thud(t,1.1,48),m.tock(t,210,1)),papier=lambda t:m.wh(t,.5,.2,2000,9000),quietsch=quietsch,tuerauf=lambda t:(m.wh(t,.5,.4,150,1600),m.thud(t+.42,1,46)),tuerzu=lambda t:m.thud(t,.8,55),platsch=lambda t:m.nass(t,.6),muenzen=lambda t:[m.tock(t+j*.06,2400+300*(j%4),.16) for j in range(8)],klirr=lambda t:[m.tock(t+j*.03,3000+m.r.random()*2500,.25) for j in range(9)],summer=lambda t:brummton(t,t+.7,110,.22),richtig=lambda t:(m.pl(84,t,.35),m.pl(88,t+.1,.35),m.pl(91,t+.2,.4)),wind=lambda t,e:rausch(t,e,200,1400,.14),regen=lambda t,e:rausch(t,e,1500,9000,.09),motor=lambda t,e:brummton(t,e,58,.14),herz=herz)
for s in Z['sfx']:
    if s[0] not in E:raise SystemExit('Unbekanntes Geraeusch: '+s[0]+' | erlaubt: '+' '.join(E))
    E[s[0]](*s[1:])
for t in json.load(open(B+'schnitte.json'))[1:]:m.wh(max(0,t-.1),.22,.13)
m.out(B+'ton.wav',V,norm=-14.5)
