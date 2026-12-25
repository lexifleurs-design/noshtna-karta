import sys,time,json
from t import G
# plays a whole topic from an empty save through the empire island, like a person: walk to the citizen, lesson, build, next
T=sys.argv[1];g=G(960,540,.5);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1})");g.js(f"G.topic('{T}')");g.js("void G.enter()");g.step(20,.04);t0=time.time();last=None;idle=0;n=0
for i in range(9000):
    if g.js("G.ui.sheetOpen||false"):
        s=g.js("[...document.querySelectorAll('#sheet button')].map(b=>b.textContent).join('|')+' '+(document.querySelector('#sheet h2')||{}).textContent");print(round(time.time()-t0),'SHEET',s,g.js("JSON.stringify([G.R.m.id,G.R.mist])"),flush=True);g.js("document.querySelector('#sheet button').click()");g.step(20,.04);continue
    r=g.js("G.auto()");st=g.js("JSON.stringify([G.R.m.id,document.querySelector('#hud h1').textContent.slice(0,40),G.sv()[G.T().id]&&Object.keys(G.sv()[G.T().id].d).length])")
    idle=idle+1 if r=='idle' else 0
    if st!=last: last=st;print(i,r,st,flush=True)
    if idle>90:
        d=g.js("JSON.stringify([G.sv()[G.T().id].f||0,G.R.m.id])");print('idle',d)
        g.shot(f'c_{T}_idle.jpg');break
g.shot(f'c_{T}_end.jpg');print(g.js("JSON.stringify(G.sv())"),'errors',len(g.err),g.err[:3]);g.close()
