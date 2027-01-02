from skript import *;import json
D=json.load(open('dauer.json'));SZ=[]
for k in range(max(z[0] for z in S)+1):
 t=0;W=[[0,0]];C=[]
 for i,(sc,w,cap,tx,an,p) in enumerate(S):
  if sc!=k:continue
  a=t+p;d=D[i]-.08
  for f,o in an:W.append([a+f*d,o])
  C.append(dict(i=i,w=w,a=a,b=a+d,x=cap));t=a+d
 t+=AUSKLANG[k];t=round(t*30)/30;W.append([t,ALT_ENDE[k] if ALT_ENDE else t])
 for q,r in zip(W,W[1:]):assert r[0]>=q[0] and r[1]>=q[1],(k,W)
 for q,r in zip(C,C[1:]):q['b']=min(q['b']+.15,r['a']-.02)
 C[-1]['b']=min(C[-1]['b']+.35,t);SZ.append(dict(d=t,w=W,c=C))
O=[0]
for z in SZ:O.append(O[-1]+z['d'])
def A(k,o):
 if isinstance(o,tuple):return O[k]+max(0,(SZ[k]['c'][o[0]]['a'] if o[0]>=0 else SZ[k]['d'])+o[1])
 W=SZ[k]['w']
 for q,r in zip(W,W[1:]):
  if o<=r[1]:return O[k]+(q[0] if r[1]==q[1] else q[0]+(o-q[1])/(r[1]-q[1])*(r[0]-q[0]))
 return O[k+1]
json.dump(SZ,open('zeit.json','w'),ensure_ascii=False)
if __name__=='__main__':print(O)
