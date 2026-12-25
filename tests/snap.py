import sys,time,json
from t import G
# snap.py land:step[:extraActions[:x,z,yaw,pitch]] ... plays until a step, then takes a picture
g=G(1280,720,1);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,nos:{d:{},b:[],seen:1},oos:{d:{},b:[],seen:1}})")
for n,a in enumerate(sys.argv[1:]):
    q=a.split(':');les=q[0];st=int(q[1]);ex=int(q[2]) if len(q)>2 else 2
    g.js("G.topic('%s')"%('nos' if les in('archive','roof','watch','shop','staff','power','bank','light') else 'oos'));g.js(f"void G.walk('{les}')");g.step(6,.03)
    for i in range(500):
        if g.js("G.R.i")>=st: break
        g.js("G.auto()")
    for i in range(ex): g.js("G.auto()")
    if g.js("!!G.X.dlg"): g.js("G.X.dlg()")
    if len(q)>3:
        x,z,y,p=q[3].split(',');g.js(f"G.P.p.set({x},G.X.ground({x},{z})+.1,{z}),G.P.v.set(0,0,0),G.P.yaw={y},G.P.pitch={p}")
    g.step(12,.04);g.shot(f'n_{n:02d}.jpg')
g.close()
