import numpy as np,soundfile as sf,subprocess
from zeit import SZ,O as OO
bed,sr=sf.read('audio.wav');N=len(bed);v=np.zeros(N)
for i,w,t in [(c['i'],c['w'],OO[k]+c['a']) for k,z in enumerate(SZ) for c in z['c']]:
 a,_=sf.read(f'vo2/{i:02d}.wav');k=int(t*sr);a=a[:N-k];v[k:k+len(a)]+=a*(1.0 if w!='B' else 1.05)
e=np.abs(v);w=int(.03*sr);on=np.convolve(e,np.ones(w)/w,'same')>.006
g=np.ones(N);cur=1.
b=on[::480];o=[]
b=np.array([b[max(0,i-8):i+30].any() for i in range(len(b))])
for q in b:
 tgt=.3 if q else 1.;cur+=(tgt-cur)*(.22 if tgt<cur else .06);o.append(cur)
g=np.interp(np.arange(N),np.arange(len(o))*480,o)
out=np.stack([v,v],1)*1.0+bed*(g*.62)[:,None];sf.write('mix.wav',out/max(1,abs(out).max()/.98),sr)
O='bloxregel-folge-1-zero.mp4'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','all2.mp4','-i','mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14.5:TP=-1.5:LRA=9,aresample=48000','-c:a','aac','-b:a','256k','-movflags','+faststart',O],check=True)
