import sys,base64,subprocess,os,time
from playwright.sync_api import sync_playwright as P
mode=sys.argv[1]
with P() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e,flush=True))
 g.goto('http://localhost:8123/film2.html');g.wait_for_function('window.done',timeout=60000)
 info=g.evaluate('INFO')
 fr=lambda i,f:base64.b64decode(g.evaluate('([i,f])=>frame(i,f)',[i,f]).split(',')[1])
 if mode=='test':
  os.makedirs('t',exist_ok=True)
  for a in sys.argv[2:]:
   i,t=a.split(':');s=time.time();open(f't/{i}_{float(t):05.2f}.jpg','wb').write(fr(int(i),round(float(t)*30)));print(a,round(time.time()-s,2),flush=True)
 else:
  for i in map(int,sys.argv[2:]):
   n=round(info[i]['d']*30);tmp=f'n{i}.tmp.mp4'
   q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-r','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
   for f in range(n):q.stdin.write(fr(i,f))
   q.stdin.close()
   if q.wait()==0:os.rename(tmp,f'n{i}.mp4');print('scene',i,n,flush=True)
