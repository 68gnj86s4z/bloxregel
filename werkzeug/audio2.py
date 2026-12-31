import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;from zeit import SZ,A,O as OO;D=[z['d'] for z in SZ];O=np.array(OO);N=int(O[-1]*SR);rng=np.random.default_rng(3)
mus=np.zeros((N,2));fx=np.zeros((N,2))
def put(b,x,t,g=1,pan=0):
 i=int(t*SR)
 if i>=N or i<0:return
 x=x[:N-i];b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2);b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)
T=lambda d:np.arange(int(d*SR))/SR
filt=lambda x,f,k='low',o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
m2f=lambda m:440*2**((m-69)/12)
def pluck(m,d=1.2):
 t=T(d);f=m2f(m);return (np.sin(2*np.pi*f*t+1.2*np.exp(-t*9)*np.sin(4*np.pi*f*t))+.25*np.sin(6*np.pi*f*t)*np.exp(-t*8))*np.exp(-t*4)*np.minimum(1,t*300)
def pad(ms,d):
 t=T(d);x=sum(np.sin(2*np.pi*m2f(m)*t*(1+q))+.3*np.sin(4*np.pi*m2f(m)*t) for m in ms for q in(-.0015,.0015));return x/len(ms)/2*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
def bass(m,d=.5):
 t=T(d);return np.tanh(1.8*np.sin(2*np.pi*m2f(m)*t))*np.exp(-t*4)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def kick():t=T(.35);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*30))))*np.exp(-t*11)
def hat():t=T(.06);return filt(rng.normal(size=len(t)),7000,'high')*np.exp(-t*70)
def clap():t=T(.2);return filt(rng.normal(size=len(t)),[900,5000],'band')*np.exp(-t*24)
def noise(d):return rng.normal(size=int(d*SR))
Am=[57,60,64];F=[53,57,60];C=[48,55,64];G=[55,59,62];Dm=[50,57,65];E=[52,56,64];Cj=[60,64,67];Fj=[53,60,69];Gj=[55,62,71]
prog=[[Am,F,C,G],[Am,Dm,F,E],[Dm,F,Am,E],[Am,Am,Dm,E],[F,Am,Dm,E],[Cj,Gj,Am,Fj],[Am,Am,Am,Am]]
B=.5 # 120 bpm
for s,(ch,d) in enumerate(zip(prog,D)):
 t=0;k=0;beat=0
 while t<d-.05:
  c=ch[(beat//4)%4];sp=min(4*B,d-t)
  if beat%4==0:put(mus,pad([x+(12 if s==5 else 0) for x in c],sp+.4 if t+sp+.4<=d else sp),O[s]+t,.16 if s!=6 else .22)
  quiet=(s==0 and A(0,5.6)-.1<t<A(0,6.5))or(s==1 and A(1,3.2)<O[1]+t<A(1,5.6) and beat%2)or(s==4 and O[4]+t<A(4,3))
  if s!=6 and not quiet:
   for h in(0,.5):put(mus,pluck(c[(beat*2+int(h*2))%3]+12+(12 if (beat+int(h*2))%3==2 else 0)),O[s]+t+h*B,.13,.35*(-1)**(beat+int(h*2)))
  if s in(0,1,2,5) and not quiet:
   if beat%2==0:put(mus,kick(),O[s]+t,.42)
   else:put(mus,clap(),O[s]+t,.13)
   put(mus,hat(),O[s]+t+B/2,.12);put(mus,bass(c[0]-24+(12 if c[0]<53 else 0)),O[s]+t,.16)
  elif s in(3,4) and beat%2==0:put(mus,kick(),O[s]+t,.34)
  t+=B;beat+=1
def whoosh(d=.45):t=T(d);x=filt(noise(d),[500,3500],'band');return x*np.sin(np.pi*t/d)**2
for a in list(O[1:6])+[A(0,3.7),A(1,3.15),A(2,2.9),A(3,2.5),A(3,5.3),A(4,3.2),A(4,6.9)]:put(fx,whoosh(),a-.22,.16)
def tick(f=1400):t=T(.03);return np.sin(2*np.pi*f*t)*np.exp(-t*160)
def boom(d=1.4):t=T(d);return np.tanh(2*np.sin(2*np.pi*(42*t+6*(1-np.exp(-t*14)))))*np.exp(-t*3.2)
def bell(m,d=1.6):t=T(d);f=m2f(m);return(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*5))*np.exp(-t*3.2)
for i in range(int(2.8*13)):put(fx,tick(1100+(i%3)*250),A(0,3.7+i/13),.14)
put(fx,boom(),A(0,6.5),.6);put(fx,pluck(45,1.5),A(0,6.5),.3)
for i in range(14):put(fx,pluck(74+(i*5)%9,.18),A(1,.3)+i*.19,.05,rng.uniform(-.6,.6))   # Kichern
def step():t=T(.08);return filt(noise(.08),900)*np.exp(-t*50)
def steps(a,b,g=.3):
 for q in np.arange(a,b,.37):put(fx,step(),q,g)
steps(.1,A(0,3.6),.2);steps(A(1,5.7),A(1,7.1));put(fx,bell(79),A(1,7.5),.13);put(fx,bell(84),A(1,7.62),.11)
for i,m in enumerate([60,64,67]):put(fx,pluck(m,.5),A(2,.1)+i*.1,.16)
put(fx,boom(),A(2,3),.4);steps(A(2,7.2),A(2,9.3))
RD=D[3];n=int(RD*SR);rain=filt(noise(RD),[1200,7000],'band')*.05;rain*=np.minimum(1,np.minimum(T(RD)[:n]/.3,(RD-T(RD)[:n])/.5));put(fx,rain,O[3],1)
t=T(.7);put(fx,np.sin(2*np.pi*(320*t-190*t*t))*np.exp(-t*3),A(3,.9),.16)
t=T(2.6);put(fx,np.tanh(3*filt(noise(2.6),160))*np.exp(-t*1.6),A(3,1.2),.65)
def thud(f=95,d=.3):t=T(d);return(np.sin(2*np.pi*f*t)*np.exp(-t*18)+.5*filt(noise(d),700)*np.exp(-t*35))
put(fx,thud(70,.5),A(3,4.12),.9);put(fx,tick(900),A(3,4.6),.3);steps(A(3,5.4),A(3,7.8))
for i in range(3):put(fx,thud(150),A(3,8.32+i*.25),.65)
for i,m in enumerate([72,76,79,84]):put(fx,bell(m),A(3,9.15)+i*.09,.11)
steps(A(4,.1),A(4,2.3))
for i,m in enumerate([69,72,76]):put(fx,bell(m,2),A(4,7)+i*.5,.13)
put(fx,boom(2),A(4,8.5),.6);put(fx,bell(64,2.4),A(4,8.5),.16)
for i,m in enumerate([76,79,84]):put(fx,bell(m),A(4,10.5)+i*.1,.1)
steps(A(5,.1),A(5,3.3),.2)
cr=sum(filt(noise(4),[f,f*1.5],'band')*(1+.4*np.sin(2*np.pi*rng.uniform(3,8)*T(4)+f)) for f in(500,800,1200));cr*=np.minimum(1,T(4)/.4)*np.minimum(1,(4-T(4))/1);put(fx,cr,A(5,5.3),.07)
for i,m in enumerate([72,76,79,84,88]):put(fx,bell(m),A(5,5.4)+i*.08,.1)
for q in np.arange(1.4,3.4,.083):put(fx,tick(700+rng.integers(0,900)),A(6,q),.09)
put(fx,boom(2.6),A(6,3.5),.8);t=T(2.4);put(fx,(np.sin(2*np.pi*110*t)+np.sin(2*np.pi*116.5*t))*np.exp(-t*1.4),A(6,3.5),.2)
put(fx,np.sign(np.sin(2*np.pi*90*T(.12)))*rng.uniform(.4,1,int(.12*SR)),A(6,3.5),.12)
ir=rng.normal(size=(int(1.1*SR),2))*np.exp(-T(1.1)*5)[:,None];ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):return x+w*np.stack([fftconvolve(x[:,i],ir[:,i])[:N] for i in(0,1)],1)
mus=rev(mus,.25);fx=rev(fx,.18)
f=np.ones(N);f[-int(.5*SR):]=np.linspace(1,0,int(.5*SR))
mix=np.tanh((mus*.9+fx)*1.1)*f[:,None];mix*=.85/abs(mix).max();wavfile.write('audio.wav',SR,(mix*32767).astype(np.int16));print(N/SR,abs(mix).max(),[round(float(np.sqrt((mix[int(O[i]*SR):int(O[i+1]*SR)]**2).mean())),3) for i in range(7)])
