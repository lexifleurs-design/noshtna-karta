# plays lessons by itself: les.py all | id,id [shots]
import sys,time,json
from t import G
g=G(1280,720,.75);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1})")
ids=g.js("G.ALL.map(x=>x.l.id)") if sys.argv[1]=='all' else sys.argv[1].split(',')
sh=len(sys.argv)>2;(g.step(40),g.shot('hub.jpg')) if sh else 0
bad=0
for i in ids:
    g.js(f"void G.play('{i}')");g.step(4,.03);idle=0;ok=0;n=0;t=time.time()
    if sh: g.step(3);g.shot(f'k_{i}_0.jpg')
    for q in range(700):
        r=g.js("G.auto()");n+=1;idle=idle+1 if r=='idle' else 0
        if sh and q in(6,16,30): g.shot(f'k_{i}_{q}.jpg')
        if g.js("G.ui.sheetOpen||false"): ok=1;break
        if idle>40: break
    print(i,'ok' if ok else 'STUCK',n,round(time.time()-t,1),g.js("G.R.mist"),flush=True);bad+=not ok
print('bad',bad,'errors',len(g.err),g.err[:3],g.js("Object.keys(G.sv().c||{}).length"));g.close()
