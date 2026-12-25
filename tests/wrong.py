import random,json,time
from t import G
g=G(1280,720,.5);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1})");t=time.time()
ids=g.js("G.ALL.map(x=>x.l.id)");random.shuffle(ids)
for i in ids[:14]:
    g.js(f"void G.play('{i}')");g.step(4)
    for q in range(500):
        if g.js("G.ui.sheetOpen||false"):break
        if random.random()<.35: g.js("(()=>{if(G.X.dlg)return;const u=G.X.uses.filter(u=>u.on);if(u.length){const x=u[Math.random()*u.length|0];x.f()}})()");g.step(2)
        else: g.js("G.auto()")
    print(i,q,g.js("[G.ui.sheetOpen,G.R.mist]"),flush=True)
    if time.time()-t>80:break
g.shot('w1.jpg')
print(g.err);
# leaving in the middle, then entering again
g.js("void G.play('l3')");g.step(10);g.js("G.atlas()");g.step(5);g.js("G.newLand();void G.land()");g.step(5);g.js("G.atlas(false,'ld')");g.step(30);g.shot('w2.jpg');print(g.err);g.close()
