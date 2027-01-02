"""rend.py <seite.html> stills <t,t,..> <ziel.png> [spalten] | video <von> <bis> <ziel.mp4> | bild <js> <ziel.png>"""
import sys,subprocess,base64,threading,http.server,os
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/film',**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
pg,mode=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader']);q=b.new_page()
    q.on('pageerror',lambda e:print('ERR',e));q.on('console',lambda m:print('LOG',m.text) if m.type in('error','log') else 0)
    q.goto(f'http://127.0.0.1:{sv.server_port}/{pg}');q.wait_for_function('window.ready',timeout=60000)
    def get(js,ty='image/png'):return base64.b64decode(q.evaluate(f"()=>{{{js};return document.getElementById('c').toDataURL('{ty}',.95)}}").split(',')[1])
    if mode=='stills':
        ts=[float(x) for x in sys.argv[3].split(',')];n=int(sys.argv[5]) if len(sys.argv)>5 else 6;t=f'/tmp/st{os.getpid()}_'
        for i,x in enumerate(ts):open(f'{t}{i}.png','wb').write(get(f'frame({x})'))
        subprocess.run(f'ffmpeg -y -v error -i {t}%d.png -vf scale=330:-1,tile={n}x{-(-len(ts)//n)} -frames:v 1 {sys.argv[4]};rm {t}*',shell=True)
    elif mode=='bild':open(sys.argv[4],'wb').write(get(sys.argv[3]))
    else:
        a,e=int(float(sys.argv[3])*30),int(float(sys.argv[4])*30)
        ff=subprocess.Popen(f'ffmpeg -y -v error -f image2pipe -c:v mjpeg -r 30 -i - -c:v libx264 -crf 17 -pix_fmt yuv420p {sys.argv[5]}',shell=True,stdin=subprocess.PIPE)
        for i in range(a,e):ff.stdin.write(get(f'frame({i/30})','image/jpeg'))
        ff.stdin.close();ff.wait()
