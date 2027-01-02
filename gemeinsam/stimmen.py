"""Stimmen + Zeitplan: python3 stimmen.py <ordner> [--besetzung 1|2] [--bis N]
Jede Zeile wird mehrmals gesprochen; genommen wird die sauber verstandene Aufnahme mit der passendsten Lebendigkeit. Cache in bau/."""
import json,sys,os,re,hashlib,subprocess,difflib,argparse,numpy as np,soundfile as sf
p=argparse.ArgumentParser();p.add_argument('ordner');p.add_argument('--besetzung');p.add_argument('--bis',type=int);p.add_argument('--ziel');a_=p.parse_args()
d=a_.ordner;S=json.load(open(d+'/skript.json'));B=a_.ziel or d+'/bau';C=d+'/bau';os.makedirs(B,exist_ok=True);os.makedirs(C,exist_ok=True)
H=os.path.dirname(os.path.abspath(__file__));BS=json.load(open(H+'/besetzung.json'));CA=dict(BS[a_.besetzung or BS['aktiv']]);CA.update(S.get('stimmen',{}))
EQ=dict(comic='highpass=f=110,equalizer=f=3600:t=q:w=1.1:g=3',klar='highpass=f=110,equalizer=f=5200:t=q:w=1.2:g=2',tief='highpass=f=65,bass=g=2.5:f=140,equalizer=f=3000:t=q:w=1.2:g=2',weich='highpass=f=70,equalizer=f=250:t=q:w=1:g=1.5',pur='highpass=f=75')
L=S['zeilen'][:a_.bis] if a_.bis else S['zeilen'];E_=None
def laden():
    global E_
    if E_:return E_
    import sherpa_onnx as s,librosa
    M=os.environ.get('TTS',os.path.expanduser('~/tts'));D=M+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/';W=M+'/sherpa-onnx-whisper-base.en/base.en-'
    T=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2)))
    A=s.OfflineRecognizer.from_whisper(encoder=W+'encoder.onnx',decoder=W+'decoder.onnx',tokens=W+'tokens.txt',language='en',num_threads=2)
    def sprich(x,sid,sp):
        c=s.GenerationConfig();c.sid=sid;c.speed=sp;c.num_steps=20;c.extra={'lang':'en'};g=T.generate(x,c);return np.array(g.samples,'f'),g.sample_rate
    def hoer(x,sr):
        x=np.concatenate([np.zeros(sr//3,'f'),x,np.zeros(sr//3,'f')]);t=A.create_stream();t.accept_waveform(sr,x);A.decode_stream(t);return t.result.text
    def leben(x,sr):
        f,_,_=librosa.pyin(x,fmin=65,fmax=600,sr=sr,frame_length=2048);f=f[~np.isnan(f)];return float(np.std(12*np.log2(f/np.median(f)))) if len(f)>5 else 0
    E_=(sprich,hoer,leben);return E_
ZA=[('200','twohundred'),('100','onehundred'),('10','ten')]+list(zip('123456789','one two three four five six seven eight nine'.split()))
def n(x):
    x=re.sub(r'\$(\d+)',r'\1dollars',x.lower())
    for a,b in ZA:x=x.replace(a,b)
    return re.sub('[^a-z]','',x)
def trim(x,sr):
    w=int(.01*sr);e=np.convolve(abs(x),np.ones(w)/w,'same');k=np.where(e>.012*abs(x).max())[0];return x[max(0,k[0]-int(.02*sr)):k[-1]+int(.07*sr)]
t=0;out=[];warn=[]
for i,w,b,say,g,c in L:
    sid,sp,pi,want,eq=CA[w];h=hashlib.md5(f'{sid}{sp}{pi}{want}{eq}{say}v2'.encode()).hexdigest()[:12];f=f'{C}/v_{h}.wav'
    if not os.path.exists(f):
        sprich,hoer,leben=laden();best=None
        for k in range(3):
            x,sr=sprich(say,sid,sp/pi*[1,1.05,.95,1.1,1][k]);x=trim(x,sr);ok=difflib.SequenceMatcher(None,n(say),n(hoer(x,sr))).ratio();pv=leben(x,sr);sc=ok*3-.12*abs(pv-want)
            if best is None or sc>best[0]:best=(sc,x,sr,ok)
            if ok>.97 and abs(pv-want)<1.6:break
        if best[3]<.8:warn.append(f'{i}: schlecht verstanden ({best[3]:.2f}), Text anders schreiben')
        q=f+'.roh.wav';sf.write(q,best[1],best[2]);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',q,'-af',f'asetrate={int(best[2]*pi)},aresample=48000,{EQ[eq]},deesser=i=0.3,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=3,loudnorm=I=-15:TP=-1.5,aresample=48000','-ac','1',f],check=True);os.remove(q)
    a,sr=sf.read(f);l=len(a)/sr;t+=g;m_=sr//30;r=[float(np.sqrt((a[j:j+m_]**2).mean())) for j in range(0,len(a),m_)];m=max(r)
    out.append(dict(id=i,who=w,text=b,a=round(t,3),d=round(l,3),cam=c,amp=[round(q/m,2) for q in r],wav=os.path.abspath(f)));t+=l
E={l['id']:l for l in out};ende=t+S.get('nachlauf',.8)
def T(x):
    if isinstance(x,(int,float)):return x
    if x=='ENDE':return ende
    m=re.match(r'^([a-z]\w*)(\.end)?([+-][\d.]+)?$',x)
    if not m:return float(x)
    if m[1] not in E:
        if a_.bis:return 999
        raise SystemExit('Zeit verweist auf unbekannte Zeile: '+x)
    l=E[m[1]];return round(l['a']+(l['d'] if m[2] else 0)+float(m[3] or 0),3)
Z=dict(titel=S['titel'],pille=S['pille'],zeilen=out,ende=round(ende,3),musik=[[m,T(x)] for m,x in S['musik']],stempel=[[T(s[0]),*s[1:]] for s in S.get('stempel',[])],
 sfx=[[s[0],T(s[1]),*( [min(T(s[2]),ende)] if len(s)>2 and isinstance(s[2],str) else []),*[x for x in s[2:] if not isinstance(x,str)]] for s in S.get('sfx',[])])
Z['musik']=[m for m in Z['musik'] if m[1]<ende];Z['sfx']=[s for s in Z['sfx'] if s[1]<ende]
json.dump(Z,open(B+'/zeit.json','w'))
for l in out:print(f"{l['a']:6.2f} {l['d']:.2f} {l['id']:8} {l['who']:6} {l['text']}")
for x in warn:print('ACHTUNG',x)
print('LAENGE %.1f s'%ende,'OK' if 61<=ende<=80 else '-> muss zwischen 61 und 80 liegen!')
