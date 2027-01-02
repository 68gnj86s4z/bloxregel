"""Ton fuer BrainWhatWhy, ClimbOrCave, OneCutToDust. Alles selbst erzeugt."""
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
def brain():
    Z=json.load(open('k6/bau/zeit.json'))['zeilen'];A={z['id']:z for z in Z};m=Mix(25.7,3);V=np.zeros(m.N)
    for z in Z:x,_=sf.read(z['wav']);i=int(z['a']*sr);x=x[:m.N-i];V[i:i+len(x)]+=x
    PR=[(33,[57,60,64]),(29,[53,57,60]),(36,[55,60,64]),(31,[55,59,62])];b=60/96
    t=0;k=0
    while t<25.5:
        ba,ch=PR[(k//8)%4];
        if k%8==0:m.pad(ch,t,8*b/2*1.0,.02,700)
        m.pl((ch+[ch[0]+12])[[0,2,1,3,2,1,3,2][k%8]]+12,t,.07,(-.5 if k%2 else .5),.8)
        if k%4==0:m.bass(ba,t,b*.9,.2);m.kick(t,.42)
        if k%4==2:m.hat(t,.1);m.bass(ba,t,b*.35,.12)
        if k%8==4:m.clap(t,.08)
        t+=b/2;k+=1
    for i in range(7):m.tock(.1+i*.42,260+40*(i%2),.16)
    m.wh(1.5,.75,.3,200,1800);m.thud(2.28,.5,50);m.tock(2.33,900,.5);m.pop(2.62,.3,380)
    for q in(.55,.75):pass
    a=A['bad']['a']-.12;m.wh(a-.1,.2,.16);m.thud(a+.95,.45);c=a+.12+A['bad']['d']*.5
    for i in range(3):m.thud(c+i*.16+.05,.3,80)
    a=A['door']['a']-.06;m.thud(a,.8,44);m.shine(a+.05,.03,65);m.thud(a+.35,.35,90)
    a=A['chap']['a']-.1;d=A['chap']['d'];m.wh(a-.1,.2,.14);m.wh(a+d*.36-.1,.35,.25);m.pop(a+d*.36,.2);m.thud(a+d*.56,.6,62);m.tock(a+d*.56,500,.4);m.wh(a+d*.78-.15,.45,.2,900,7000);m.shine(a+d*.82,.035)
    a=A['file']['a']-.12;d=A['file']['d'];m.wh(a+d*.42,.6,.16,700,5000);m.wh(a+d*.76,.25,.3,200,1500);m.thud(a+d*.84,.75,52);m.tock(a+d*.84,300,.5);m.thud(a+d*.9+.1,.4,85)
    a=A['back']['a']-.12;d=A['back']['d'];m.pop(a+.2,.25,380);m.pop(a+d*.56,.25,700)
    for i in(1,2):m.thud(a+d*.56+i*.28,.4,70)
    a=A['cta']['a']-.14;m.wh(a-.1,.2,.16);m.pop(a+1.9,.35,520);m.shine(a+1.95,.035)
    m.out('br.wav',V*.95)
def climb():
    D=15.6;m=Mix(D,5);b=.5;PR=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(36,[60,64,67])]
    for k in range(int(D/b*2)):
        t=k*b/2;ba,ch=PR[int(t/2)%4];lo=7.3<=t<9.5;hi=9.5<=t<13.9;end=t>=13.9
        if k%8==0:m.pad(ch if not lo else [50,53,57],t,2,.03 if hi else .02,1500 if hi else 700)
        if lo:
            if k%4==0:m.kick(t,.45)
            continue
        if end:continue
        m.pl((ch+[ch[0]+12])[[0,1,2,1,3,2,1,2][k%8]]+(12 if hi else 0),t,.1 if hi else .075,(-.5 if k%2 else .5))
        if k%2==0:m.bass(ba,t,.22,.17)
        if k%2==0:m.kick(t,.5 if hi else .38)
        else:m.hat(t,.15 if hi else .09)
        if k%4==2:m.clap(t,.22 if hi else .1)
    for s,o in((9.55,12),(11.55,12)):
        for a,n,l in((0,74,.5),(.5,77,.5),(1,76,.5),(1.5,72,.5)):m.pl(n+o-12,s+a,.16,0,1.3,1.5)
    for a in(0,2.2,4.5):
        if a:m.wh(a-.15,.4,.25,300,3000);m.pop(a+.05,.25,300)
    for h in(1.45,3.6,5.7):m.wh(h-.25,.25,.25);m.thud(h,.9,55);m.slice_(h,.15);m.tock(h+.02,250,.6);m.wh(h+.05,.5,.16,400,2500)
    x=ax(2.5);m.add(m.F,np.tanh(3*np.sin(TAU*(70*x+2*np.sin(TAU*23*x))))*np.clip(x*4,0,1)*np.clip((2.5-x)*6,0,1),7.05,.11)
    m.thud(7.9,.7,45)
    for q in(8.0,8.28,8.9,9.18):m.thud(q,.35,48)
    m.riser(8.8,.75,.35);m.thud(9.55,1.1,42);m.shine(9.57,.09,74)
    m.wh(12.3,.6,.35,400,7000);m.shine(12.45,.05,79);m.riser(13.0,1.1,.25);m.thud(14.05,.8,42);m.shine(14.05,.1,74);m.pad([62,65,69,74],14.0,1.3,.035,2200)
    m.out('cl.wav')
def cut():
    D=20.4;m=Mix(D,8);K=[(1.6,1.0),(4.6,1.75),(8.4,1.75),(12.2,1.75),(16.0,2.0)]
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
    m.shine(19.2,.04);m.out('ct.wav',raum=.10,norm=-17)
if __name__=="__main__":
    for f in sys.argv[1:] or ["brain","climb","cut"]:globals()[f]()
