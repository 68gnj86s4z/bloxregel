from playwright.sync_api import sync_playwright as P
with P() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 for q,w,h,n in[('?v',1080,1920,'bloxregel-folge-1-thumbnail')]:
  g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8123/thumb.html'+q);g.wait_for_function('window.done',timeout=40000);g.screenshot(path=n+'.jpg',type='jpeg',quality=92)
