"""python3 ton.py <ordner> -> bau/ton.wav (Musik, Effekte, Stimmen; alles selbst erzeugt, frei von Rechten)"""
import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
B=sys.argv[1]+'/bau';Z=json.load(open(B+'/zeit.json'));sr=48000;D=Z['ende'];N=int(D*sr);rs=np.random.default_rng(int(D*100))
M=np.zeros(N);F=np.zeros(N);V=np.zeros(N);duck=np.ones(N)
ax=lambda L:np.arange(max(1,int(L*sr)))/sr
flt=lambda x,a,b:sosfilt(butter(3,[a,b],'band',fs=sr,output='sos'),x)
ns=lambda x:rs.normal(size=len(x))
def add(b,x,at,g=1):
    i=int(at*sr)
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
hz=lambda m:440*2**((m-69)/12)
def pizz(m,at,g):x=ax(.32);f=hz(m);add(M,(np.sin(2*np.pi*f*x)+.45*np.sin(4*np.pi*f*x)+.15*np.sin(6*np.pi*f*x))*np.exp(-x*14)*np.clip(x*900,0,1),at,g)
def bass(m,at,L,g):x=ax(L);f=hz(m);add(M,np.tanh(1.6*np.sin(2*np.pi*f*x))*np.clip(x*150,0,1)*np.exp(-x*3.5),at,g)
def kick(at,g):x=ax(.25);add(M,np.sin(2*np.pi*(50*x+4.5*(1-np.exp(-x*42))))*np.exp(-x*14),at,g)
def hat(at,g):x=ax(.05);add(M,flt(ns(x),6000,14000)*np.exp(-x*95),at,g)
def clap(at,g):x=ax(.18);add(M,flt(ns(x),1100,4500)*np.exp(-x*26),at,g)
ST={'tension':(.25,[45,45,44,43],[0,7,6,7,12,7,6,3]),'happy':(.25,[48,53,55,48],[0,4,7,12,7,4,7,4]),'chase':(.1875,[45,41,43,40],[0,7,12,7,15,12,7,12]),'mystery':(.3,[45,46,45,41],[0,3,7,10,7,3,6,3])}
mu=Z['musik']
for k,(nm,a) in enumerate(mu):
    e=mu[k+1][1] if k+1<len(mu) else D-.3;st,ro,ar=ST[nm];i=0
    while a+i*st<e-.05:
        q=a+i*st;r=ro[(i//16)%4];pizz(r+12+ar[i%8],q,.17 if nm!='chase' else .15)
        if i%4==0:bass(r-12,q,.5,.22)
        if nm!='mystery':
            if i%4==0:kick(q,.34 if nm=='tension' else .5)
            if i%2==1:hat(q,.1)
            if nm!='tension' and i%8==4:clap(q,.24)
        if nm=='happy' and i%8 in(0,3,6):pizz(r+24+[4,7,12][(i%8)//3],q,.1)
        i+=1
def dauer(t):return max(.1,t)
def sfx(n,t,*a):
    e=a[0] if a and a[0]>t-1e-6 and len(a)>1 else None;g=a[-1] if a else 1;L=dauer((e or t+1)-t);x=ax(L);rand=np.clip(x*30,0,1)*np.clip((L-x)*30,0,1)
    if n=='drill':f=92+6*np.sin(x*5)+x/L*18;p=2*np.pi*np.cumsum(f)/sr;add(F,(np.tanh(2*np.sin(p)+np.sin(2.02*p)+.6*np.sin(7*p))+flt(ns(x),1500,5000)*.7)*rand,t,.1*g)
    elif n=='rain':add(F,(flt(ns(x),900,7000)*.5+flt(ns(x),100,500))*rand,t,.045*g)
    elif n=='wind':add(F,flt(ns(x),200,1400)*np.sin(np.pi*x/L)**2,t,.35*g)
    elif n=='drain':add(F,(flt(ns(x),250,2200)*(.7+.3*np.sin(2*np.pi*11*x))+.25*np.sin(2*np.pi*(300-120*x/L)*x+4*np.sin(2*np.pi*9*x)))*rand*(1-.5*x/L),t,.24*g)
    elif n=='roll':add(F,(flt(ns(x),60,500)+.35*np.sign(np.sin(2*np.pi*(4+2.2*x)*x))*flt(ns(x),300,1500))*rand*np.clip(.3+x/L,0,1),t,.3*g)
    elif n=='creak':add(F,np.sin(2*np.pi*(260+90*np.sin(2*np.pi*3*x))*x)*np.sin(np.pi*x/L)*(np.sin(2*np.pi*31*x)>0),t,.12*g)
    elif n=='alarm':add(F,np.sign(np.sin(2*np.pi*np.where((x*4).astype(int)%2,880,660)*x))*rand,t,.05*g)
    elif n=='engine':add(F,np.tanh(3*np.sin(2*np.pi*(55+25*x/L)*x)+np.sin(2*np.pi*(83+30*x/L)*x))*rand,t,.14*g)
    elif n=='growl':add(F,(np.tanh(3*np.sin(2*np.pi*np.cumsum(58+14*np.sin(2*np.pi*1.3*x)+8*np.sin(2*np.pi*23*x))/sr))*.8+flt(ns(x),80,900)*1.2)*(.65+.35*np.sin(2*np.pi*23*x))*np.sin(np.pi*x/L)**.7,t,.3*g)
    elif n=='zip':add(F,flt(ns(x),1800,7000)*(.5+.5*np.sign(np.sin(2*np.pi*(40+70*x/L)*x)))*rand*(.5+.5*x/L),t,.45*g)
    elif n=='printer':add(F,(flt(ns(x),700,3200)*(np.sin(2*np.pi*7*x)>-.2)*.5+.35*np.sin(2*np.pi*(310+40*np.sign(np.sin(2*np.pi*3.5*x)))*x))*rand,t,.09*g)
    elif n=='tick':[add(F,flt(ns(ax(.04)),2500,7000)*np.exp(-ax(.04)*160),t+i*.5,.6*g) for i in range(int(L/.5))]
    elif n=='knock':[add(F,(np.sin(2*np.pi*(95*ax(.2)+5*(1-np.exp(-ax(.2)*60))))*np.exp(-ax(.2)*26)+flt(ns(ax(.2)),250,1500)*np.exp(-ax(.2)*55)*1.2),t+i*.17,.7) for i in range(3)]
    else:
        x=ax(1.0);o={'crack':lambda:flt(ns(x),700,9000)*np.exp(-x*22)*1.3+np.sin(2*np.pi*(48*x+2.5*(1-np.exp(-x*12))))*np.exp(-x*6),
        'boom':lambda:np.sin(2*np.pi*(40*x+4*(1-np.exp(-x*14))))*np.exp(-x*4)*1.3+flt(ns(x),80,900)*np.exp(-x*7),
        'thunder':lambda:flt(ns(x),50,700)*np.exp(-x*3)*2.2+flt(ns(x),900,6000)*np.exp(-x*25),
        'splash':lambda:flt(ns(x),500,5500)*np.exp(-x*7)*np.clip(x*60,0,1)*1.1,
        'whoosh':lambda:flt(ns(x),500,4800)*np.where(x<.34,np.sin(np.pi*x/.34)**2,0)*.55,
        'beep':lambda:np.sin(2*np.pi*988*x)*np.clip(x*200,0,1)*np.clip((.13-x)*60,0,1)*.45,
        'shutter':lambda:flt(ns(x),900,8000)*(np.exp(-x*70)+np.where(x>.09,np.exp(-np.maximum(0,x-.09)*60),0))*1.1+np.sin(2*np.pi*(2400+1500*x)*x)*np.exp(-x*5)*.07,
        'pop':lambda:np.sin(2*np.pi*(420*x+900*x*x*4))*np.exp(-x*38)*.8,
        'ding':lambda:(np.sin(2*np.pi*1568*x)+.5*np.sin(2*np.pi*3136*x))*np.exp(-x*6)*.35,
        'coins':lambda:sum(np.roll(np.sin(2*np.pi*f*x)*np.exp(-x*22),int(k*.055*sr))*(x>k*.055) for k,f in enumerate((2637,3136,2794,3520,3136)))*.25,
        'sparkle':lambda:sum(np.sin(2*np.pi*f*x)*np.exp(-np.maximum(0,x-k*.06)*6)*(x>k*.06) for k,f in enumerate((1046,1318,1568,2093,2637)))*.16,
        'boing':lambda:np.sin(2*np.pi*(190*x+6*np.sin(2*np.pi*7*x)*np.exp(-x*4)))*np.exp(-x*5)*.6,
        'fail':lambda:np.tanh(2*np.sin(2*np.pi*np.cumsum(np.where(x<.28,233,np.where(x<.56,220,196))*(1+.01*np.sin(2*np.pi*6*x)))/sr))*np.clip((1-x)*4,0,1)*.28,
        'hit':lambda:sum(np.sin(2*np.pi*f*x) for f in(466,494,698))*np.exp(-x*3.5)*np.clip(x*200,0,1)*.28,
        'stamp':lambda:np.sin(2*np.pi*(60*x+4*(1-np.exp(-x*50))))*np.exp(-x*16)*1.2+flt(ns(x),300,2600)*np.exp(-x*32),
        'slam':lambda:np.sin(2*np.pi*(70*x+4*(1-np.exp(-x*40))))*np.exp(-x*12)*1.2+flt(ns(x),200,2200)*np.exp(-x*24)}.get(n)
        if not o:sys.exit('Unbekannter Effekt: '+n)
        add(F,o(),t,.5)
for s in Z['sfx']:sfx(*s)
for l in Z['zeilen']:
    v,r=sf.read(l['wav']);add(V,v if r==sr else resample_poly(v,sr,r),l['a'],.95);duck[int(l['a']*sr):int((l['a']+l['d'])*sr)]=.42
duck=np.convolve(duck,np.ones(3600)/3600,'same');o=np.tanh(((M*.9+F)*duck+V)*1.12);o*=.89/abs(o).max();o[-9600:]*=np.linspace(1,0,9600);sf.write(B+'/ton.wav',o,sr);print('Ton ok, rms %.1f dB'%(20*np.log10(np.sqrt((o**2).mean()))))
