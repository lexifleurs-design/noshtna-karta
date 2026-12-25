import sys,time,json
from t import G
# plays level 2 lands by itself: l2.py land [shot every n]
g=G(1280,720,.75);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,nos:{d:{},b:[],seen:1},oos:{d:{},b:[],seen:1},gs:{d:{},b:[],seen:1}})")
ev=int(sys.argv[2]) if len(sys.argv)>2 else 0
for les in sys.argv[1].split(','):
    tp='gs' if les in('thr','lvl','time','swan','trans','net','crime','coin','gsf') else 'oos' if les in('border','wheel','keys','army','civil','layers','road','forge','oosf') else 'nos'
    if les in('gsf','oosf'): les='final'
    g.js(f"G.topic('{tp}')")
    t0=time.time();g.js(f"void G.walk('{les}')");g.step(6,.03);last=None;kk=0;idle=0;ok=False
    for i in range(900):
        r=g.js("G.auto()");st=g.js("JSON.stringify([G.R.i,document.querySelector('#hud p').textContent.slice(0,70),G.R.mist,G.ui.sheetOpen||false])");idle=idle+1 if r=='idle' else 0
        if st!=last: print(i,r,st,g.js("[G.P.p.x.toFixed(1),G.P.p.z.toFixed(1)].join()"),flush=True);last=st;
        if ev and i%ev==ev-1: g.shot(f'q_{les}_{kk:02d}.jpg');kk+=1
        if json.loads(st)[3]: ok=True;print(les,'FINISHED at',i,round(time.time()-t0,1),'s',flush=True);break
        if idle>60: print(les,'IDLE stuck');g.shot(f'q_{les}_stuck.jpg');break
    if not ok: print(les,'NOT FINISHED')
print('errors',len(g.err));g.close()
