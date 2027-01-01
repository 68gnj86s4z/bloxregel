"""Stimmen + Zeitplan: python3 stimmen.py <ordner> -> zeit.json + v_*.wav (Cache)"""
import json,sys,os,hashlib,numpy as np,soundfile as sf
d=sys.argv[1];S=json.load(open(d+'/skript.json'));B=d+'/bau';os.makedirs(B,exist_ok=True)
V=dict(PANIC=('am_puck',1.15),LOGIC=('af_bella',1.0),GREED=('bm_george',1.08),LAZY=('am_michael',.95));V.update({k:tuple(v) for k,v in S.get('stimmen',{}).items()})
K=None;t=0;out=[]
for i,w,b,s,g,c in S['zeilen']:
    v,sp=V[w];h=hashlib.md5(f'{v}{sp}{s}'.encode()).hexdigest()[:10];f=f'{B}/v_{h}.wav'
    if not os.path.exists(f):
        if K is None:
            from kokoro_onnx import Kokoro
            M=os.environ.get('KOKORO',os.path.expanduser('~/tts'));K=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin')
        a,sr=K.create(s,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us');x=np.where(abs(a)>.01)[0];a=a[max(0,x[0]-200):x[-1]+900];sf.write(f,a/abs(a).max()*.9,sr)
    a,sr=sf.read(f);l=len(a)/sr;t+=g;n=sr//30;r=[float(np.sqrt((a[j:j+n]**2).mean())) for j in range(0,len(a),n)];m=max(r)
    out.append(dict(id=i,who=w,text=b,a=round(t,3),d=round(l,3),cam=c,amp=[round(q/m,2) for q in r],wav=os.path.basename(f)));t+=l
E={l['id']:l for l in out};ende=t+S.get('nachlauf',.8)
def T(x):
    import re
    if isinstance(x,(int,float)):return x
    if x=='ENDE':return ende
    m=re.match(r'^([a-z]\w*)(\.end)?([+-][\d.]+)?$',x)
    if not m:return float(x)
    l=E[m[1]];return round(l['a']+(l['d'] if m[2] else 0)+float(m[3] or 0),3)
Z=dict(titel=S['titel'],pille=S['pille'],zeilen=out,ende=round(ende,3),musik=[[m,T(x)] for m,x in S['musik']],stempel=[[T(s[0]),*s[1:]] for s in S.get('stempel',[])],
 sfx=[[s[0],T(s[1]),*( [T(s[2])] if len(s)>2 and isinstance(s[2],str) else []),*[x for x in s[2:] if not isinstance(x,str)]] for s in S.get('sfx',[])])
json.dump(Z,open(B+'/zeit.json','w'))
for l in out:print(f"{l['a']:6.2f} {l['d']:.2f} {l['id']:8} {l['who']:6} {l['text']}")
print('LAENGE %.1f s'%ende,'OK' if 61<=ende<=80 else '-> muss zwischen 61 und 80 liegen!')
