import sys,json,random
from t import G
g=G(480,270,.5);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,oos:{d:{},b:[],seen:1},nos:{d:{},b:[],seen:1}})");g.js("G.topic('oos')")
for L in sys.argv[1].split(','):
    g.js(f"void G.walk('{L}')");g.step(6,.03);ok=0
    for i in range(2200):
        g.js("G.chaosW()" if random.random()<.45 else "G.auto()")
        if i%5==0 and g.js("G.ui.sheetOpen||false"): ok=1;break
    print(L,'finished' if ok else 'STUCK',i,g.js("JSON.stringify([G.R.i,G.R.mist,document.querySelector('#hud p').textContent])"),flush=True)
print('errors',len(g.err),g.err[:4]);g.close()
