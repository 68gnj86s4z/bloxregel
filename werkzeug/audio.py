import re,os
from skript import MUSIK,SFX
from zeit import SZ,A,O as OO
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=[z['d'] for z in SZ];O=np.array(OO);N=int(O[-1]*SR);rng=np.random.default_rng(3)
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
P={'normal':[Am,F,C,G],'still':[Am,Am,Dm,Am],'spannend':[Dm,F,Am,E],'hell':[Cj,Gj,Am,Fj]}
B=.5
for s,(art,d) in enumerate(zip(MUSIK,D)):
 ch=P[art];t=0;beat=0
 while t<d-.05:
  c=ch[(beat//4)%4];sp=min(4*B,d-t)
  if beat%4==0:put(mus,pad([x+(12 if art=='hell' else 0) for x in c],sp+.4 if t+sp+.4<=d else sp),O[s]+t,.2 if art=='still' else .16)
  if art!='still':
   for h in(0,.5):q=beat*2+int(h*2);put(mus,pluck(c[q%3]+12+(12 if q%3==2 else 0)),O[s]+t+h*B,.13,.35*(-1)**(beat+int(h*2)))
   put(mus,bass(c[0]-24+(12 if c[0]<53 else 0)),O[s]+t,.15)
   if beat%2==0:put(mus,kick(),O[s]+t,.4)
   elif art!='spannend':put(mus,clap(),O[s]+t,.13)
   put(mus,hat(),O[s]+t+B/2,.12)
   if art=='spannend':put(mus,hat(),O[s]+t+B*.75,.07)
  elif beat%4==0:put(mus,kick(),O[s]+t,.25)
  t+=B;beat+=1
def whoosh(d=.45):t=T(d);return filt(noise(d),[500,3500],'band')*np.sin(np.pi*t/d)**2
def tick(f=1400):t=T(.03);return np.sin(2*np.pi*f*t)*np.exp(-t*160)
def boom(d=1.6):t=T(d);return np.tanh(2*np.sin(2*np.pi*(42*t+6*(1-np.exp(-t*14)))))*np.exp(-t*3)
def bell(m,d=1.6):t=T(d);f=m2f(m);return(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*5))*np.exp(-t*3.2)
def step():t=T(.08);return filt(noise(.08),900)*np.exp(-t*50)
def thud(f=95,d=.3):t=T(d);return(np.sin(2*np.pi*f*t)*np.exp(-t*18)+.5*filt(noise(d),700)*np.exp(-t*35))
def fade(x,a=.3,b=.6):t=T(len(x)/SR)[:len(x)];d=len(x)/SR;return x*np.minimum(1,t/a)*np.minimum(1,np.maximum(0,d-t)/b)
for e in SFX:
 k,t,a=e[:3];t0=A(k,t);t1=A(k,e[3]) if len(e)>3 else t0;L=max(.2,t1-t0)
 if a=='whoosh':put(fx,whoosh(),max(0,t0-.22),.16)
 elif a=='boom':put(fx,boom(),t0,.55);put(fx,pluck(45,1.5),t0,.25)
 elif a=='glocken':[put(fx,bell(m),t0+i*.09,.11) for i,m in enumerate([72,76,79,84])]
 elif a=='schritte':[put(fx,step(),q,.32) for q in np.arange(t0,t1,.31)]
 elif a=='zaehlen':[put(fx,tick(1000+(i%4)*220),q,.13) for i,q in enumerate(np.arange(t0,t1,1/13))]
 elif a=='klopfen':[put(fx,thud(150),t0+i*.22,.6) for i in range(3)]
 elif a=='tuer':put(fx,thud(70,.5),t0,.9)
 elif a=='donner':put(fx,np.tanh(3*filt(noise(2.6),160))*np.exp(-T(2.6)*1.6),t0,.65)
 elif a=='regen':put(fx,fade(filt(noise(L),[1200,7000],'band')*.05),t0,1)
 elif a=='wind':put(fx,fade(filt(noise(L),[200,900],'band')*(1+.5*np.sin(2*np.pi*.4*T(L)))),t0,.05)
 elif a=='jubel':put(fx,fade(sum(filt(noise(L),[f,f*1.5],'band')*(1+.4*np.sin(2*np.pi*rng.uniform(3,8)*T(L)+f)) for f in(500,800,1200))),t0,.06)
 else:raise SystemExit('unbekanntes Geräusch '+a)
ir=rng.normal(size=(int(1.1*SR),2))*np.exp(-T(1.1)*5)[:,None];ir/=np.sqrt((ir**2).sum(0))
def rev(x,w):return x+w*np.stack([fftconvolve(x[:,i],ir[:,i])[:N] for i in(0,1)],1)
mus=rev(mus,.25);fx=rev(fx,.18)
f=np.ones(N);f[-int(.5*SR):]=np.linspace(1,0,int(.5*SR))
mix=np.tanh((mus*.9+fx)*1.1)*f[:,None];mix*=.85/abs(mix).max();wavfile.write('audio.wav',SR,(mix*32767).astype(np.int16));print(N/SR,abs(mix).max(),[round(float(np.sqrt((mix[int(O[i]*SR):int(O[i+1]*SR)]**2).mean())),3) for i in range(len(D))])
