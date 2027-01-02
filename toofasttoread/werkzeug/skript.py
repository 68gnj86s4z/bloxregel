"""folge.json -> skript.json (Zeitplan zum Lesen)"""
import json,sys
d=sys.argv[1];F=json.load(open(d+'/folge.json'));L=[];R=[]
for i,(u,s) in enumerate(F['hook']):L.append([f'h{i}','ERZ',u,s,.12 if i==0 else .16,''])
for i,r in enumerate(F['runden']):
    w=r['satz'].split();b=60/F['wpm'][i];g=[b*(1.55 if x[-1] in ',.' else 1) for x in w];dur=sum(g)
    R.append(dict(w=w,g=[round(x,4) for x in g],dur=round(dur,3)))
    L.append([f'q{i}','ERZ',r['frage'],r.get('frage_laut',r['frage']),round(1.0+dur+.3,3),''])
    L.append([f'a{i}','ERZ',r['blase'],r['laut'],F.get('denkzeit',2.4),''])
for i,(u,s) in enumerate(F['schluss']):L.append([f'o{i}','ERZ',u,s,.75 if i==0 else .2,''])
json.dump(dict(titel=F['titel'],pille='',nachlauf=1.5,musik=[],sfx=[],zeilen=L,lesen=R),open(d+'/skript.json','w'),ensure_ascii=False,indent=1)
