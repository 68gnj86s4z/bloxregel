from playwright.sync_api import sync_playwright as P
with P() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
 g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8123/thumb.html');g.wait_for_function('window.done',timeout=60000);g.screenshot(path='thumbnail.jpg',type='jpeg',quality=90)
