import time,sys
from playwright.sync_api import sync_playwright
url=sys.argv[1];p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
pg=b.new_page(viewport={'width':1100,'height':620});err=[];pg.on('pageerror',lambda e:(err.append(str(e)),print('ERR',str(e)[:500])));req=[];pg.on('request',lambda r:req.append(r.url[:80]) if not r.url.startswith(('data:','blob:')) else None)
t0=time.time();pg.goto(url,wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000);print('ready',round(time.time()-t0,1))
E=pg.evaluate;T=lambda q:E(f"document.querySelector('{q}').textContent")
pg.click('#start');pg.wait_for_timeout(2500)
# click the second topic card
xy=E("(()=>{for(const c of [...G.Ctx.all])for(const t of c.th)if(t.text&&t.text.includes('Същност, система'))return G.px(t.g.position)})()");print('card at',xy);pg.mouse.move(*xy,steps=4);pg.wait_for_timeout(500);pg.mouse.down();pg.wait_for_timeout(80);pg.mouse.up()
pg.wait_for_function("!!document.querySelector('#sheet.on')",timeout=60000);pg.wait_for_timeout(300);print('sheet:',T('#sheet h2'),'|',T('#sheet .goal')[:90]);pg.click('#sheet .go');pg.wait_for_timeout(1500);print('lock',E("!!document.pointerLockElement"),T('#line')[:80])
for i in range(20):
    if E("G.X.ctl"): break
    pg.keyboard.press('KeyE');pg.wait_for_timeout(500)
pg.wait_for_timeout(2500)
for i in range(14):
    if E("G.X.ctl"): break
    pg.keyboard.press('KeyE');pg.wait_for_timeout(500)
print('task:',T('#hud p'),'| marker',E("document.querySelector('#mk').className"),T('#mk b'))
pg.keyboard.press('KeyM');pg.wait_for_timeout(3500);print('map',E("document.querySelector('#map').className"),E("document.querySelectorAll('.mz').length"));bx=E("(()=>{const r=[...document.querySelectorAll('.mz')].find(q=>q.textContent.includes('Колелна')).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");pg.mouse.click(*bx);pg.wait_for_timeout(1500);print('went to',E("G.P.p.toArray().map(v=>+v.toFixed(1)).join()"),'ctl',E("G.X.ctl"),'lock',E("!!document.pointerLockElement"))
E("(()=>{const u=G.X.uses.find(u=>u.big&&G.P.p.distanceTo(u.at.p)<7);const q=u.at.p;G.P.yaw=Math.atan2(G.P.p.x-q.x,G.P.p.z-q.z)})()");pg.keyboard.down('KeyW')
for i in range(40):
    if T('#pr'): break
    pg.wait_for_timeout(100)
pg.keyboard.up('KeyW');print('prompt:',T('#pr'));pg.keyboard.press('KeyE');pg.wait_for_timeout(3500);print('in land:',T('#line')[:90],'| path',E("document.querySelector('#path').className"))
for i in range(12): pg.keyboard.press('KeyE');pg.wait_for_timeout(300)
print(T('#hud h1'),'|',T('#hud p'),'| ctl',E("G.X.ctl"))
E("document.exitPointerLock()");pg.wait_for_timeout(600);print('pause',E("!!document.querySelector('#res.on')"));
for i in (1,2,0): pg.click(f'#res .qu button:nth-of-type({i+1})');pg.wait_for_timeout(200);print('quality',i,E("[G.W.q,G.sv()._q].join()"))
pg.click('#res .alt');pg.wait_for_timeout(2500);print('back in empire:',T('#hud h1'),E("G.X.on"),E("G.R.m.id"))
E("document.exitPointerLock()");pg.wait_for_timeout(500);pg.click('#res .alt');pg.wait_for_timeout(1500);print('atlas:',T('#hud h1'),E("G.X.on"))
pg.reload(wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000);print('saved',E("JSON.stringify(G.sv())"));print('requests',req,'errors',err);b.close();p.stop()
