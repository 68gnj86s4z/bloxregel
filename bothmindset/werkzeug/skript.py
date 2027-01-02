import json,sys,os
d=sys.argv[1];K=os.path.dirname(os.path.abspath(__file__));F=json.load(open(d+'/folge.json'));S=json.load(open(K+'/szenen.json'));e=sum(S[n]['dauer'] for n in F['szenen'])/F.get('tempo',1)+9.5
os.makedirs(d+'/bau',exist_ok=True);json.dump(dict(zeilen=[],ende=e),open(d+'/bau/zeit.json','w'));print('LAENGE %.1f s'%e,'OK' if 61<=e<=80 else 'zu kurz oder zu lang: Dauer in szenen.json anpassen')
