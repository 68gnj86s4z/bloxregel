"""folge.json -> skript.json"""
import json,sys
d=sys.argv[1];F=json.load(open(d+'/folge.json'));L=[['h0','ERZ',*F['hook'][0],.12,''],['h1','ERZ',*F['hook'][1],.15,'']]
for i,h in enumerate(F['hindernisse']):L+=[[f'x{i}','EXC',h['ausrede'],h.get('ausrede_laut',h['ausrede']),(F.get('pause',.72)) if i else .25,''],[f'k{i}','DIS',h['antwort'],h.get('antwort_laut',h['antwort']),.55,'']]
L+=[['f0','EXC',*F['zweifel'][0],1.0,''],['f1','ERZ',*F['zweifel'][1],.5,''],['r0','DIS',*F['aufstehen'],.9,''],['v0','DIS',*F['sieg'],3.6,''],['z0','ERZ',*F['oben'],1.3,'']]
L+=[[f'e{i}','ERZ',*F['schluss'][i],[.75,.45,.45][i],''] for i in range(3)]
json.dump(dict(titel=[F['titel'],''],pille='',nachlauf=1.3,musik=[],sfx=[],stimmen=dict(DIS=[7,1.12,1.0,3.5,'klar'],EXC=[9,1.0,1.04,4,'comic']),zeilen=L),open(d+'/skript.json','w'),ensure_ascii=False,indent=1)
