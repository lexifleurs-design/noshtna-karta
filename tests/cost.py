import sys
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
for f in('t0','t'):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1280,'height':720});g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.goto(f'http://127.0.0.1:8123/build/{f}.html?test=1&q=1',wait_until='commit');g.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000);J=g.evaluate
    J("G.ui.titleScreen(false)");J("G.set({_k:1,cK:1,_v:0,bgK2:1,mK:1})")
    T="(async()=>{const c=document.querySelector('#c').getContext('webgl2'),px=new Uint8Array(4);const r=[];for(let i=0;i<7;i++){await G.step(1,.016);const t=performance.now();G.render(.016);c.readPixels(0,0,1,1,c.RGBA,c.UNSIGNED_BYTE,px);r.push(performance.now()-t)}r.sort((a,b)=>a-b);return Math.round(r[3])})()"
    L=[None] if f=='t0' else [0,1,2,3,4,5]
    o=[]
    for l in L:
        if l is not None:J(f"G.lvl({l})")
        J("G.step(2,.03)");o.append(J(T))
    print(f,'map',o,flush=True)
    l=J("G.ALL.find(x=>x.l.sc=='village')?.l.id");J(f"0;G.acts=[{{k:'escort',c:G.ALL.find(x=>x.l.id=='{l}').l.ch[0]}}];void G.play('{l}','case');0")
    for _ in range(600):
        g.wait_for_timeout(5);J("G.step(1,.04)")
        if J("G.ui.sheetOpen"): J("document.querySelector('#sheet .go').click()");break
    for _ in range(600):
        g.wait_for_timeout(10);J("G.step(1,.04)")
        if J("G.Mi.on&&!G.X.pause&&!!G.X.dlg"):break
    o=[]
    for l in L:
        if l is not None:J(f"G.lvl({l})")
        J("G.step(2,.03)");o.append(J(T))
    print(f,'village',o,flush=True)
    if f=='t':
        g.evaluate("(()=>{document.body.innerHTML='';const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#8d8cf6;display:grid;grid-template-columns:repeat(7,1fr);z-index:99';for(const k of ['@owl','@badger','@mole','@dog+helmet','globe','key','bell','scale','coin','#sofia','#tank','#air','#nuke','medal','shield','cannon','radio','lamp','home','crown','book']){try{const i=new Image();i.src=G.url(k);i.style.width='175px';d.append(i)}catch(e){}}document.body.append(d)})()");g.wait_for_timeout(900);g.screenshot(path='spr.jpg',type='jpeg',quality=85)
    b.close()
p.stop()
