import sys
from playwright.sync_api import sync_playwright
url=sys.argv[1];p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
pg=b.new_page(viewport={'width':1100,'height':619});err=[];pg.on('pageerror',lambda e:(err.append(str(e)),print('ERR',str(e)[:500])));req=[];pg.on('request',lambda r:req.append(r.url[:80]) if not r.url.startswith(('data:','blob:','file:')) else None)
pg.goto(url,wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000)
E=pg.evaluate;T=lambda q:E(f"(document.querySelector('{q}')||{{}}).textContent");W=pg.wait_for_timeout
pg.click('#start');W(700);print('sheet',T('#sheet h2'));pg.click('#sheet .go');W(700)
print('hub',E("document.querySelectorAll('#hb .hl button').length"),E("document.querySelectorAll('#hb .pin').length"),T('#hb .go'))
pg.click('#hb .go')
pg.wait_for_function("!!G.R.co&&!!G.X.dlg",timeout=60000);print('line',T('#line')[:80],'lock',E("!!document.pointerLockElement"))
seen=0
for i in range(60):
    pg.keyboard.press('KeyE');W(260)
    if not E("!!G.X.dlg"):
        f=T('#pr')
        if f and seen<1: seen=1;print('prompt',f)
        # turn the head with the mouse to a wanted piece
        E("(()=>{const s=G.R.sol&&G.R.sol();if(s&&s.use){const v=s.use.at.position;G.P.yaw=Math.atan2(G.P.p.x-v.x,G.P.p.z-v.z);G.P.pitch=-.12}})()");W(250)
    if E("G.ui.sheetOpen||false"):break
print('steps',i,'end',T('#sheet h2'),E("JSON.stringify(G.sv().c)"))
if not E("G.ui.sheetOpen||false"): print(T('#hud h1'),T('#ask'),T('#pr'),E("[G.X.pause,G.X.ctl,!!G.X.dlg]"))
pg.wait_for_selector('#sheet.on .alt',timeout=20000);pg.click('#sheet .alt');pg.wait_for_selector('#hb .hg .alt',timeout=20000);W(900);pg.click('#hb .hg .alt');W(500);print('name',T('#res h2'));pg.keyboard.press('Enter');pg.wait_for_selector('#sheet.on .go',timeout=60000);pg.click('#sheet .go');W(900)
pg.click('#bg .rail button:nth-child(1)');W(400);pg.click('#bg .cm:nth-child(1)');W(400);pg.click('#bg .pj .st:not([disabled])');W(1500)
if E("document.querySelector('#bgq').classList.contains('on')")==False: pg.mouse.click(480,300);W(1500)
print('question',T('#bgq h2'),E("document.querySelectorAll('#bgq .qo').length"))
pg.keyboard.press('Tab');W(400);print('book',E("[...document.querySelectorAll('#book nav button')].map(b=>b.textContent).join(' | ')"));pg.keyboard.press('Tab');W(300)
pg.click('#bBack');W(400);pg.click('#res .alt');W(1200);print('back to hub',E("!!document.querySelector('#hb')"),E("!!document.querySelector('#bg')"),E("document.querySelector('#bgq').className"))
print('requests',req,'errors',err);b.close();p.stop()
