"""python3 film.py <ordner> bilder [t1,t2,..] | video   (Bilder: bogen.png ansehen!)"""
import sys,json,subprocess,base64,os
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));d=os.path.abspath(sys.argv[1]);B=d+'/bau';Z=json.load(open(B+'/zeit.json'));os.makedirs(B,exist_ok=True)
CH=next((p for p in('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser') if os.path.exists(p)),None)
def seite(p):
    b=p.chromium.launch(**({'executable_path':CH} if CH else {}),args=['--allow-file-access-from-files','--no-sandbox']);q=b.new_page();err=[];q.on('pageerror',lambda e:(err.append(str(e)),print('FEHLER',e)));q.goto('file://'+H+'/film.html');q.evaluate('z=>{window.Z=z}',Z);q.add_script_tag(path=d+'/szene.js');q.evaluate("document.fonts.load('40px L').then(()=>1)");return q
def bild(q,t,ty='image/jpeg'):return base64.b64decode(q.evaluate(f"()=>{{film({t});return C.toDataURL('{ty}',.95)}}").split(',')[1])
def teil(a,z,o):
    with sync_playwright() as p:
        q=seite(p);f=subprocess.Popen(f"ffmpeg -y -v error -f image2pipe -c:v mjpeg -r 30 -i - -c:v libx264 -crf 21 -preset veryfast -pix_fmt yuv420p '{o}'",shell=True,stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(bild(q,i/30))
        f.stdin.close();f.wait()
if sys.argv[2]=='bilder':
    T=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [0]+[l['a']+l['d']*.7 for l in Z['zeilen']]
    with sync_playwright() as p:
        q=seite(p)
        for i,t in enumerate(T):open(f'{B}/b{i:02d}.jpg','wb').write(bild(q,t))
    for i in range(len(T),99):
        if os.path.exists(f'{B}/b{i:02d}.jpg'):os.remove(f'{B}/b{i:02d}.jpg')
    subprocess.run(f"ffmpeg -y -v error -i '{B}/b%02d.jpg' -frames:v 1 -vf scale=270:-1,tile=7x{-(-len(T)//7)} '{B}/bogen.png'",shell=True);print('ansehen:',B+'/bogen.png')
elif sys.argv[2]=='teil':teil(int(sys.argv[3]),int(sys.argv[4]),sys.argv[5])
else:
    n=int(Z['ende']*30);k=max(2,os.cpu_count() or 2);k=min(k,4);P=[];c=[n*i//k for i in range(k+1)]
    for i in range(k):P.append(subprocess.Popen([sys.executable,__file__,d,'teil',str(c[i]),str(c[i+1]),f'{B}/t{i}.mp4']))
    assert all(p.wait()==0 for p in P);open(B+'/l.txt','w').write(''.join(f"file t{i}.mp4\n" for i in range(k)))
    subprocess.check_call(f"ffmpeg -y -v error -f concat -i '{B}/l.txt' -i '{B}/ton.wav' -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart '{d}/video.mp4'",shell=True)
    with sync_playwright() as p:open(d+'/cover.jpg','wb').write(bild(seite(p),Z['zeilen'][1]['a']+.5))
    subprocess.call(f"ffprobe -v error -show_entries format=duration,size '{d}/video.mp4'",shell=True)
