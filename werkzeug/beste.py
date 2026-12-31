from folge1 import *
import sherpa_onnx as s,difflib,re,shutil,sys
d='tts/sherpa-onnx-whisper-base/base-';r=s.OfflineRecognizer.from_whisper(encoder=d+'encoder.onnx',decoder=d+'decoder.onnx',tokens=d+'tokens.txt',language='de',num_threads=2)
def n(x):
 x=x.lower()
 for a,b in [('neuntausend neunhundert neunundneunzig','9999'),('siebenundfünfzig','57'),('minus eins','-1'),('tausend','1000')]:x=x.replace(a,b)
 return re.sub(r'[^a-zäöüß0-9]','',x.replace('zerro','zero'))
def hear(f):
 x,sr=sf.read(f,dtype='float32');x=np.concatenate([np.zeros(sr//3,'f'),x,np.zeros(sr//3,'f')]);t=r.create_stream();t.accept_waveform(sr,x);r.decode_stream(t);return t.result.text
