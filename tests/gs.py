# the same five places every time: gs.py <build> <prefix> [names]
import sys,time
from playwright.sync_api import sync_playwright
f,pre=sys.argv[1:3];want=sys.argv[3].split(',') if len(sys.argv)>3 else ['map','close','land','sea','village','mountain','nuke']
W,H,q=1280,720,1
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':H});E=[]
g.on('pageerror',lambda e:(E.append(str(e)),print('ERR',str(e)[:500],flush=True)));g.on('console',lambda m:print('CON',m.text[:1500],flush=True) if m.type in('error','warning') and 'TUNNEL' not in m.text and 'GPU stall' not in m.text else None)
g.goto(f'http://127.0.0.1:8123/build/{f}.html?test=1&q={q}',wait_until='commit');g.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000)
J=lambda s:g.evaluate(s)
def shot(n):
    t=time.time();J('G.render()');g.screenshot(path=f'{pre}_{n}.jpg',type='jpeg',quality=88,timeout=100000);print(n,round(time.time()-t,1),flush=True)
LV=sys.argv[4] if len(sys.argv)>4 else "0"
if f!="t0": J(f"G.lvl({LV})")
J("G.ui.titleScreen(false)");J("G.set({_k:1,cK:1,_v:0,bgK2:1,mK:1})")
hide="(()=>{const s=document.createElement('style');s.id='hh';s.textContent='#hud,#say,#ask,#mk,#line,#hb,#sheet,#cap,#top,#stg,#dot,#pr,#held{display:none!important}';document.head.append(s)})()"
J(hide)
if 'map' in want: J("G.step(30,.05)");shot('map')
if 'close' in want:
    J("(()=>{const T=window.G.M3?.to;if(T){T.x=6;T.z=.5;T.d=11}})()");J('G.step(60,.05)');shot('close')
P={'land':('n5','drive'),'sea':('a3','drive'),'village':('y1','escort'),'mountain':(None,'drone'),'nuke':(None,'tower')}
for n,(l,kd) in P.items():
    if n not in want: continue
    sc=n;l=J(f"G.ALL.find(x=>x.l.sc=='{sc}')?.l.id")
    J(f"0;G.acts=[{{k:'{kd}',c:G.ALL.find(x=>x.l.id=='{l}').l.ch[0]}}];void G.play('{l}','case');0")
    for _ in range(600):
        g.wait_for_timeout(5);J("G.step(1,.04)")
        if J("G.ui.sheetOpen"): J("document.querySelector('#sheet .go').click()");break
    for _ in range(600):
        g.wait_for_timeout(10);J("G.step(1,.04)")
        if J("G.Mi.on&&!G.X.pause&&!!G.X.dlg"):break
    J("G.step(20,.04)");shot(n)

if 'fx' in want:
    # motion blur: turn the head and drive; sparks
    J("G.render(.016);G.P.yaw+=.09;G.step(1,.016)");J("G.render(.016)");g.screenshot(path=f'{pre}_blur.jpg',type='jpeg',quality=88)
    J("G.step(3,.03)");J("G.boom&&G.boom()");J("G.step(6,.04)");shot('sparks')
if 'crisis' in want:
    J("void G.atlas?.()");J("G.newLand();G.sv().bgK2=1;void G.land()")
    for _ in range(12): J("G.step(6,.05)");g.wait_for_timeout(30)
    J("(()=>{const w={};for(let i=1;i<=28;i++)w[String(i).padStart(2,'0')]=i%3?70:12;G.life(w,1);const T=G.M3.to;T.x=-4;T.z=1;T.d=13;document.querySelectorAll('#bgq').forEach(b=>b.remove())})()");J("G.step(90,.05)");shot('crisis');print(J("(()=>{const k=G.M3.smk;return JSON.stringify([!!k,!!k?.parent,k?.visible,Array.from(k.geometry.attributes.s.array.slice(0,30)),k.material.uniforms.t.value,k.material.uniforms.px.value,Array.from(k.geometry.attributes.at.array.slice(0,3))])})()"))
print('errors',E[:3]);b.close();p.stop()
