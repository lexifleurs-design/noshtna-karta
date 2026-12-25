import time,sys
from playwright.sync_api import sync_playwright
url=sys.argv[1]
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
pg=b.new_page(viewport={'width':960,'height':540});err=[];pg.on('pageerror',lambda e:(err.append(str(e)),print('ERR',str(e)[:500])));req=[];pg.on('request',lambda r:req.append(r.url[:80]) if not r.url.startswith(('data:','blob:')) else None)
t0=time.time();pg.goto(url,wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000);print('ready',round(time.time()-t0,1))
T=lambda q:pg.evaluate(f"document.querySelector('{q}').textContent")
def hint():
    h=pg.evaluate("G.hpx()");
    if not h: return None
    x,y=h['a'];pg.mouse.move(x,y,steps=4);pg.wait_for_timeout(400);pg.mouse.down();pg.wait_for_timeout(90);pg.mouse.up();return h.get('t')
pg.click('#start');pg.wait_for_timeout(2500);print('atlas',hint());pg.wait_for_timeout(1500)
for i in range(8):
    if pg.evaluate("!!document.querySelector('#tap.on')"): pg.mouse.click(480,500)
    pg.wait_for_timeout(500)
print('hub',T('#hud h1'));print('land',hint());pg.wait_for_function("!!document.querySelector('#sheet.on')",timeout=60000);pg.wait_for_timeout(300);pg.click('#sheet .go');pg.wait_for_timeout(1500);print('lock',pg.evaluate("!!document.pointerLockElement"),T('#line'))
fps=pg.evaluate("new Promise(r=>{let n=0,t=performance.now();(function f(){n++;performance.now()-t<2000?requestAnimationFrame(f):r(n/2)})()})");print('loop per second (no drawing)',fps)
for i in range(14): pg.keyboard.press('KeyE');pg.wait_for_timeout(260)
print(T('#hud h1'),'|',T('#hud p'),'| ctl',pg.evaluate("G.X.ctl"))
a=pg.evaluate("G.P.p.toArray()");pg.keyboard.down('KeyW');pg.wait_for_timeout(1200);pg.keyboard.up('KeyW');print('walked',[round(x-y,1) for x,y in zip(pg.evaluate("G.P.p.toArray()"),a)])
# Esc leaves the lock, pause appears
pg.evaluate("document.exitPointerLock()");pg.wait_for_timeout(600);print('pause menu',pg.evaluate("!!document.querySelector('#res.on')"));pg.click('#res .go');pg.wait_for_timeout(1700);print('back, lock',pg.evaluate("!!document.pointerLockElement"),'pause',pg.evaluate("G.X.pause"))
pg.keyboard.press('Tab');pg.wait_for_timeout(500);print('book',pg.evaluate("G.ui.bookOpen()"));pg.keyboard.press('Tab');pg.wait_for_timeout(500);print('book closed',not pg.evaluate("G.ui.bookOpen()"),'paused',pg.evaluate("G.X.pause"),'res',pg.evaluate("!!document.querySelector('#res.on')"))
pg.evaluate("document.exitPointerLock()");pg.wait_for_timeout(600)
if pg.evaluate("!!document.querySelector('#res.on')"): pg.click('#res .alt');pg.wait_for_timeout(900);print('hub again',T('#hud h1'),pg.evaluate("G.X.on"))
# reload keeps progress
pg.evaluate("G.set({_k:1,nos:{d:{archive:3},b:[],seen:1}})");pg.reload(wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000);print('saved',pg.evaluate("JSON.stringify(G.sv())"))
print('requests',req,'errors',err);b.close();p.stop()
