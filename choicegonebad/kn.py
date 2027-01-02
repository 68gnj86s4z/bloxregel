import re,subprocess,json
r=subprocess.run(['python3','rend.py','cgb.html','bild',"console.log('KN'+JSON.stringify({kn:KN,sch:SCH2}))",'/tmp/x.png'],capture_output=True,text=True).stdout
open('cgb1/kn.json','w').write(re.search(r'KN(\{.*\})',r)[1])
