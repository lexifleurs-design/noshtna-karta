import sys,time,json
from t import G
# plays the whole topic in one go, with the building phase after each land; watches memory
g=G(1280,720,.6);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,nos:{d:{},b:[],seen:1}})");g.js("G.enter()");g.step(4)
ids=sys.argv[1].split(',') if len(sys.argv)>1 else ['archive','roof','watch','shop','staff','power','bank','light','final'];wrong=float(sys.argv[2]) if len(sys.argv)>2 else 0
import random
for L in ids:
    t0=time.time();g.js(f"void G.walk('{L}')");g.step(6,.03);n=0;idle=0;ok=False;w=0
    while n<1400 and time.time()-t0<150:
        n+=1
        if wrong and random.random()<wrong:
            r=g.js("G.chaosW()");w+=1
        else: r=g.js("G.auto()")
        idle=idle+1 if r=='idle' else 0
        if g.js("!!G.ui.sheetOpen"): ok=True;break
        if idle>110: print('  IDLE',g.js("JSON.stringify([G.R.i,document.querySelector('#hud p').textContent])"));g.shot(f'c_{L}_idle.jpg');break
    mist=g.js("G.R.mist")
    if ok:
        g.g.click('#sheet .go');time.sleep(.1);g.step(30,.04)
        for i in range(400):
            if g.js("!!document.querySelector('#tap.on')"): g.g.click('#tap')
            if g.js("G.hint()?1:0") and g.js("document.querySelector('#hud p').textContent.includes('фигури')"): g.act()
            g.step(5,.05)
            if g.js("document.querySelector('#hud h1').textContent=='Избери случай'"): break
        else: print('  BUILD STUCK')
    print(L,'ok' if ok else 'FAIL','steps',n,'wrong',w,'mist',mist,'sec',round(time.time()-t0,1),g.js("JSON.stringify({g:G.W.r.info.memory.geometries,t:G.W.r.info.memory.textures,p:G.W.r.info.programs.length,b:(G.sv().nos||{}).b.length,d:G.sv().nos.d,f:G.sv().nos.f||0})"),flush=True)
g.step(10);g.shot('c_hub.jpg');print('errors',g.err);g.close()
