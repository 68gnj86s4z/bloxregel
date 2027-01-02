from st import *;from skript import *;import json,difflib,re,subprocess
src=open('beste.py').read().split('for i,(w,t,m,x)')[0].replace('from folge1 import *','import soundfile as sf,numpy as np');exec(src);from skript import S as ZEILEN
R={'N':(3,1.0,1.14,'highpass=f=150,equalizer=f=4500:t=q:w=1.2:g=2'),'Z':(5,1.06,1.06,'highpass=f=75,equalizer=f=3800:t=q:w=1.2:g=2.5'),'O':(2,.94,.94,'highpass=f=110,equalizer=f=3800:t=q:w=1.2:g=2'),'A':(7,.96,.95,'highpass=f=75,equalizer=f=3800:t=q:w=1.2:g=2'),'X':(8,1.04,.97,'highpass=f=75,equalizer=f=3800:t=q:w=1.2:g=2'),'M':(1,1.05,1.05,'highpass=f=130,equalizer=f=4500:t=q:w=1.2:g=2'),'B':(6,1.0,1.02,'highpass=f=55,bass=g=4:f=130,aecho=0.8:0.55:38:0.12')}
def n(x):
 x=x.lower()
 for a,b in [('neuntausendneunhundertneunundneunzig','9999'),('siebenundfünfzig','57'),('minus eins','-1'),('tausend','1000'),('ß','ss'),('zwölf1000achthundertsechsundvierzig','12846'),('zero','sero'),('zerro','sero'),('drei','3'),('sechsundfünfzig','56'),('strasse','strase'),('straße','strase')]:x=x.replace(a,b)
 return re.sub(r'[^a-zäöü0-9]','',x)
def trim(x,sr):
 w=int(.01*sr);e=np.convolve(np.abs(x),np.ones(w)/w,'same');k=np.where(e>.008*np.abs(x).max())[0];return x[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)]
import os
os.makedirs('vo2',exist_ok=True)
import hashlib
os.makedirs('vo_c',exist_ok=True);D=[]
for i,(sc,w,cap,tx,an,p) in enumerate(ZEILEN):
 sid,sp,pi,eq=R[w];tx=tx or cap;best=(-9,);f='vo_c/'+hashlib.md5((w+tx).encode()).hexdigest()+'.wav'
 if os.path.exists(f):shutil.copy(f,f'vo2/{i:02d}.wav');D.append(sf.info(f).duration);continue
 for k in range(6):
  x,sr=gen(tx,sid,(sp+[0,.04,-.05,.02,.07,-.03][k])/pi);x=trim(x,sr);sf.write('q.wav',x,sr)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','q.wav','-af',f'asetrate={int(sr*pi)},aresample=48000,{eq},acompressor=threshold=-20dB:ratio=2.5:attack=6:release=100:makeup=2,loudnorm=I=-16:TP=-2,aresample=48000','-ac','1','q2.wav'],check=True)
  h=hear('q2.wav');q=difflib.SequenceMatcher(None,n(tx),n(h)).ratio();sc2=q+.02*min(5,f0(x,sr)[1])
  if sc2>best[0]:best=(sc2,q,h);shutil.copy('q2.wav',f'vo2/{i:02d}.wav')
  if k>=2 and best[1]>.97:break
 shutil.copy(f'vo2/{i:02d}.wav',f);d=sf.info(f'vo2/{i:02d}.wav').duration;D.append(d);print(i,w,round(best[1],2),round(d,2),best[2],flush=True)
json.dump(D,open('dauer.json','w'));print('sum',sum(D))
