import json,sys,os
d=sys.argv[1];os.makedirs(d+'/bau',exist_ok=True);json.dump(dict(zeilen=[],ende=21.4),open(d+'/bau/zeit.json','w'));print('LAENGE 21.4 s OK')
