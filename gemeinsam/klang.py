"""Musik und Geräusche, alles selbst erzeugt. from klang import *"""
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
