"""python3 film.py <kanal-werkzeug> <folge> bilder [t1,t2,..] | video     (bau/bogen.png IMMER ansehen)
Der Kanal liefert film.js mit window.frame(t) auf der Leinwand C (1080x1920), optional window.BILDER=[zeiten] und window.COVER=sekunde."""
import sys,json,subprocess,base64,os,threading,http.server
from playwright.sync_api import sync_playwright
G=os.path.dirname(os.path.abspath(__file__));K=os.path.abspath(sys.argv[1]);d=os.path.abspath(sys.argv[2]);B=d+'/bau';os.makedirs(B,exist_ok=True);Z=json.load(open(B+'/zeit.json'));m=sys.argv[3]
CH=next((p for p in('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser') if os.path.exists(p)),None)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def translate_path(s,p):
        p=p.split('?')[0]
        for a,b in(('/g/',G),('/k/',K),('/e/',d)):
            if p.startswith(a):return os.path.normpath(b+'/'+p[3:])
        return G+p
def seite(p):
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
    b=p.chromium.launch(**({'executable_path':CH} if CH else {}),args=['--no-sandbox','--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking']);q=b.new_page();err=[]
    q.on('pageerror',lambda e:(err.append(1),print('FEHLER',e,e.stack,flush=True)));q.goto(f'http://127.0.0.1:{sv.server_port}/seite.html')
    for _ in range(600):
        if q.evaluate('window.ready'):return q
        if err:raise SystemExit('Abbruch')
        q.wait_for_timeout(200)
    raise SystemExit('Seite wurde nicht bereit')
def bild(q,t,ty='image/jpeg'):return base64.b64decode(q.evaluate(f"()=>{{frame({t});return C.toDataURL('{ty}',.95)}}").split(',')[1])
if m=='bilder':
    with sync_playwright() as p:
        q=seite(p);T=[float(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else (q.evaluate('window.BILDER') or [Z['ende']*(i+.1)/44 for i in range(44)])
        for i,t in enumerate(T):open(f'{B}/b{i:02d}.jpg','wb').write(bild(q,min(t,Z['ende']-.05)))
    for i in range(len(T),199):
        if os.path.exists(f'{B}/b{i:02d}.jpg'):os.remove(f'{B}/b{i:02d}.jpg')
    subprocess.run(f"ffmpeg -y -v error -i '{B}/b%02d.jpg' -frames:v 1 -vf scale=230:-1,tile=11x{-(-len(T)//11)} '{B}/bogen.png'",shell=True);print('ansehen:',B+'/bogen.png','| Zeiten:',[round(x,1) for x in T])
elif m=='teil':
    with sync_playwright() as p:
        q=seite(p);f=subprocess.Popen(f"ffmpeg -y -v error -f image2pipe -c:v mjpeg -r 30 -i - -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p '{sys.argv[6]}'",shell=True,stdin=subprocess.PIPE)
        for i in range(int(sys.argv[4]),int(sys.argv[5])):f.stdin.write(bild(q,i/30))
        f.stdin.close();f.wait()
else:
    n=int(Z['ende']*30);k=min(4,max(2,os.cpu_count() or 2));c=[n*i//k for i in range(k+1)]
    P=[subprocess.Popen([sys.executable,os.path.abspath(__file__),K,d,'teil',str(c[i]),str(c[i+1]),f'{B}/t{i}.mp4']) for i in range(k)]
    assert all([p.wait()==0 for p in P]);open(B+'/l.txt','w').write(''.join(f"file t{i}.mp4\n" for i in range(k)))
    subprocess.check_call(f"ffmpeg -y -v error -f concat -i '{B}/l.txt' -i '{B}/ton.wav' -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart '{d}/video.mp4'",shell=True)
    with sync_playwright() as p:q=seite(p);open(d+'/cover.jpg','wb').write(bild(q,q.evaluate('window.COVER') or .6))
    subprocess.call(f"ffprobe -v error -show_entries format=duration,size '{d}/video.mp4'",shell=True);print('FERTIG')
