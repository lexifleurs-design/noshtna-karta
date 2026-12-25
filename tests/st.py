import sys,time,json
from t import G
# st.py words(all|none) maxSeasons : plays the country by itself
mode=sys.argv[1];mx=int(sys.argv[2]);shots=len(sys.argv)>3
g=G(1280,720,1 if shots else .4);g.js("G.ui.titleScreen(false)")
q='{'+','.join(f'{i}:3' for i in range(1,32))+'}' if mode=='all' else '{}'
d='{}' if mode!='all' else None
def D(l): return '{'+','.join(x+':3' for x in l.split())+'}'
sv="{_k:2,q:%s}"%q if mode!='all' else "{_k:2,q:%s,nos:{d:%s,f:9,seen:1},oos:{d:%s,f:9,seen:1},gs:{d:%s,f:9,seen:1}}"%(q,D('archive roof watch shop staff power bank light'),D('border wheel keys army civil layers road forge'),D('thr lvl time swan trans net crime coin'))
g.js(f"G.set({sv})");g.js("G.newLand('Кадифия')");g.js("void G.land()");g.step(10,.04);t0=time.time();idle=0;ly=-1;n=0
for i in range(6000):
    if g.js("G.ui.resOpen||false"):
        s=g.js("(document.querySelector('#res h2')||{}).textContent+' | '+(document.querySelector('#res .ex')||{}).textContent");print('  BOX',s[:230],flush=True)
        if shots and n<40: g.shot(f's_box{n:02d}.jpg');n+=1
        fin=g.js("[...document.querySelectorAll('#res button')].length")>1
        g.js("document.querySelector('#res button').click()");g.step(6,.05)
        if fin: break
        continue
    r=g.js("G.auto()");idle=idle+1 if r=='idle' else 0
    y=g.js("G.sv().land.y")
    if y!=ly:
        ly=y;print(round(time.time()-t0),'season',y,g.js("JSON.stringify([G.sv().land.m,G.sv().land.c,Object.keys(G.sv().land.done).length])"),flush=True)
        if shots: g.step(6,.05);g.shot(f's_y{y:02d}.jpg')
        if y>=mx: break
    if idle>80: print('IDLE',g.js("JSON.stringify([document.querySelector('#hud p').textContent,G.sv().land.step,G.E.build,G.X.ctl])"));g.shot('s_idle.jpg');break
g.shot('s_end.jpg');print('errors',len(g.err),g.err[:3]);g.close()
