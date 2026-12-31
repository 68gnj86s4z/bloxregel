import sherpa_onnx as s,numpy as np,soundfile as sf
D='tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
T=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2)))
def gen(x,sid,speed=1.05,steps=16):
 c=s.GenerationConfig();c.sid=sid;c.speed=speed;c.num_steps=steps;c.extra={'lang':'de'};g=T.generate(x,c);return np.array(g.samples,'f'),g.sample_rate
def f0(x,sr):
 import scipy.signal as q
 y=q.resample_poly(x,8000,sr);o=[]
 for i in range(0,len(y)-400,120):
  w=y[i:i+400]*np.hanning(400)
  if np.sqrt((w**2).mean())<.015:continue
  a=np.correlate(w,w,'full')[399:];k=20+a[20:115].argmax()
  if a[k]>.45*a[0]:o.append(8000/k)
 o=np.array(o);return np.median(o),np.std(12*np.log2(o/np.median(o)))
