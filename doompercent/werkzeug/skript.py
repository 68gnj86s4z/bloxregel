"""folge.json -> skript.json"""
import json,sys
d=sys.argv[1];F=json.load(open(d+'/folge.json'));L=[[f'l{i}','ERZ',z['text'],z.get('laut') or z['text'].replace('*','').replace('|',' '),z.get('pause',.1 if i==0 else F.get('pause',.3)),''] for i,z in enumerate(F['zeilen'])]
json.dump(dict(titel=[F['titel'],''],pille='',nachlauf=1.6,musik=[],sfx=[],zeilen=L),open(d+'/skript.json','w'),ensure_ascii=False,indent=1)
