import time,sys
from playwright.sync_api import sync_playwright
url=sys.argv[1];p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
pg=b.new_page(viewport={'width':1000,'height':562});err=[];pg.on('pageerror',lambda e:(err.append(str(e)),print('ERR',str(e)[:500])));req=[];pg.on('request',lambda r:req.append(r.url[:80]) if not r.url.startswith(('data:','blob:')) else None)
pg.goto(url,wait_until='commit');pg.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000)
E=pg.evaluate;T=lambda q:E(f"(document.querySelector('{q}')||{{}}).textContent")
pg.click('#start');pg.wait_for_timeout(2500)
xy=E("(()=>{for(const c of [...G.Ctx.all])for(const t of c.th)if(t.text&&t.text.includes('Стани начело'))return G.px(t.g.position)})()");pg.mouse.move(*xy,steps=4);pg.wait_for_timeout(500);pg.mouse.down();pg.wait_for_timeout(80);pg.mouse.up();pg.wait_for_timeout(700)
print('name box:',T('#res h2'));pg.fill('.nm','');pg.type('.nm','Памучна страна');pg.keyboard.press('Enter')
pg.wait_for_function("!!document.querySelector('#sheet.on')",timeout=60000);pg.wait_for_timeout(300);print('sheet:',T('#sheet .goal'));pg.click('#sheet .go');pg.wait_for_timeout(2500);print('lock',E("!!document.pointerLockElement"),T('#line')[:90])
for i in range(40):
    if E("G.X.ctl&&!G.X.dlg&&G.sv().land.seen==1"): break
    pg.keyboard.press('KeyE');pg.wait_for_timeout(500)
pg.wait_for_timeout(1500);print('hud:',T('#hud h1'),'|',T('#hud p'),'| goal',T('#mk b'))
pg.keyboard.press('KeyM');pg.wait_for_timeout(3000);print('map',E("document.querySelectorAll('.mz').length"));bx=E("(()=>{const r=[...document.querySelectorAll('.mz')].find(q=>q.textContent.includes('Здраве')).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");pg.mouse.click(*bx);pg.wait_for_timeout(1500)
E("(()=>{const q=G.E.Z[4],u=q.ped.find(u=>u.x.id=='lunch'),g=u.g.position,[a,b]=[g.x-q.ux*1.5,g.z-q.uz*1.5];G.P.p.set(a,G.P.p.y,b);G.P.yaw=Math.atan2(a-g.x,b-g.z);G.P.pitch=-.2})()");pg.wait_for_timeout(700);print('prompt:',T('#pr'));pg.keyboard.press('KeyE');pg.wait_for_timeout(1500);print('says:',T('#line')[:120],E("JSON.stringify(G.sv().land.task)"),T('#stat')[-60:])
E("(()=>{const q=G.E.Z[4],u=q.ped.find(u=>u.x.id=='amort'),g=u.g.position,[a,b]=[g.x-q.ux*1.5,g.z-q.uz*1.5];G.P.p.set(a,G.P.p.y,b);G.P.yaw=Math.atan2(a-g.x,b-g.z);G.P.pitch=-.2})()")
E("(()=>{const q=G.E.Z[0],u=q.ped.find(u=>u.x.id=='media'),g=u.g.position,[a,b]=[g.x-q.ux*1.5,g.z-q.uz*1.5];G.P.p.set(a,G.P.p.y,b);G.P.yaw=Math.atan2(a-g.x,b-g.z);G.P.pitch=-.2})()");pg.wait_for_timeout(900);print('locked prompt:',T('#pr'));pg.keyboard.press('KeyF');pg.wait_for_timeout(5000);print('F leads to:',E("G.R.m.id"),T('#line')[:100])
for i in range(8): pg.keyboard.press('KeyE');pg.wait_for_timeout(300)
E("document.exitPointerLock()");pg.wait_for_timeout(600);print('pause:',T('#res .alt'));pg.click('#res .alt');pg.wait_for_timeout(4000);print('back:',E("G.R.m.id"),T('#hud h1'))
pg.keyboard.press('Tab');pg.wait_for_timeout(500);print('book:',E("[...document.querySelectorAll('#book nav button')].map(b=>b.textContent).join(' | ')"));pg.screenshot(path='r6_book.jpg',type='jpeg');pg.keyboard.press('Tab')
print('requests',req,'errors',err);b.close();p.stop()
