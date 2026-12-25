import sys,time,json
from playwright.sync_api import sync_playwright
class G:
    def __init__(s,w=1280,h=720,q=1):
        s.p=sync_playwright().start();s.b=s.p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        s.g=s.b.new_page(viewport={'width':w,'height':h});s.err=[];s.g.on('pageerror',lambda e:(s.err.append(str(e)),print('ERR',str(e)[:600],flush=True)));s.g.on('console',lambda m:print('CON',m.text[:900],flush=True) if m.type in('error',) else None)
        s.g.goto(f'http://127.0.0.1:8123/build/game.html?test=1&q={q}',wait_until='commit');s.g.wait_for_function('document.body&&document.body.dataset.ready==1',timeout=200000)
    def step(s,n=20,dt=.04): s.g.evaluate('([n,d])=>G.step(n,d)',[n,dt])
    def shot(s,f): s.g.evaluate('G.render()');s.g.screenshot(path=f,type='jpeg',quality=85,timeout=100000)
    def js(s,c): return s.g.evaluate(c)
    def act(s): return s.js('G.act()')
    def close(s): s.b.close();s.p.stop()
