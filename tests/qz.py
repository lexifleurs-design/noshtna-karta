import sys,time,json
from t import G
g=G(960,540,.4);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:2})");g.js("G.newLand('Кадифия')")
for n in range(int(sys.argv[1]),int(sys.argv[2])+1):
    g.js(f"void G.quiz({n})");g.step(6,.03);t0=time.time();ok=0;idle=0
    for i in range(700):
        r=g.js("G.auto()");idle=idle+1 if r=='idle' else 0
        if g.js("G.ui.sheetOpen||false"): ok=1;break
        if idle>60: break
    print(n,'OK' if ok else 'STUCK step %s %s'%(g.js("G.R.i"),g.js("document.querySelector('#hud p').textContent")),i,'miss',g.js("G.R.mist"),round(time.time()-t0,1),flush=True)
    if not ok: g.shot(f'qz_{n}.jpg')
print('errors',len(g.err));g.close()
