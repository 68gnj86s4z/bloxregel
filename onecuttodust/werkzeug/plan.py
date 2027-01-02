"""python3 plan.py <startdatum> sorte1 sorte2 ...   legt je 3 Folgen pro Tag an (folge.json + angaben.json)"""
import sys,json,os,re,datetime as dt
H=os.path.dirname(os.path.abspath(__file__));T=dict(re.findall(r"^([a-z]+):(?:\{titel:|z\()'([^']+)'",open(H+'/sorten.js').read(),re.M));a=dt.date.fromisoformat(sys.argv[1])
FR=['What should I cut next?','Which one was your favorite?','Guess what I cut tomorrow!']
for i,s in enumerate(sys.argv[2:]):
    D=a+dt.timedelta(i//3);n=i%3+1;d=f'{H}/../folgen/{D}-{n}-{s}';os.makedirs(d,exist_ok=True);N=T[s].lower();A=('an ' if N[0] in'aeio' else 'a ')+N;tag=N.replace(' ','')
    json.dump(dict(sorte=s,frage=FR[i%3],ton=i%5),open(d+'/folge.json','w'))
    json.dump(dict(titel=f'{N.capitalize()}: 1 cut vs 10,000 cuts 🔪 #shorts',youtube=f'What is left of {A} after 10,000 cuts? 1, 10, 100, 1,000... and then dust.\n\n{FR[i%3]} Tell me in the comments.\nSubscribe for 3 new cuts every day.\n\n#satisfying #{tag} #food #animation #shorts',instagram=f'1 cut vs 10,000 cuts: {N} 🔪\n\nWait for the last one... 💥\n\n{FR[i%3]} 👇\nFollow @onecuttodust for 3 new cuts every day.\n\n#satisfying #oddlysatisfying #{tag} #food #animation',tags=['satisfying','oddly satisfying',N,'food','animation','shorts']),open(d+'/angaben.json','w'),ensure_ascii=False,indent=1);print(d)
