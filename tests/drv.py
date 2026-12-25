# real keys, real time: drive and fly through the right gates like a player
import sys,time,math
from playwright.sync_api import sync_playwright
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1600,'height':900});E=[];g.on('pageerror',lambda e:E.append(str(e)))
g.goto('file:///home/claude/game/build/game.html?dry=1');g.wait_for_function("document.body.dataset.ready==1",timeout=100000);g.wait_for_timeout(500);g.click('#start');g.wait_for_timeout(300);g.keyboard.press('Enter')
def run(les,ch,kd):
    g.evaluate(f"0;G.acts=[{{k:'{kd}',c:G.ALL.find(x=>x.l.id=='{les}').l.ch[{ch}]}}];void G.play('{les}','case')")
    g.wait_for_selector('#sheet.on',timeout=60000);g.wait_for_timeout(300);g.click('#sheet .go');g.wait_for_function("G.Mi.on&&!G.X.pause&&!!G.X.dlg",timeout=60000)
    while g.evaluate("!!G.X.dlg"): g.keyboard.press('e');g.wait_for_timeout(120)
    t=time.time();held=set()
    def key(k,on):
        if on and k not in held: g.keyboard.down(k);held.add(k)
        if not on and k in held: g.keyboard.up(k);held.discard(k)
    g.wait_for_timeout(300);last='';lt=time.time()
    while time.time()-t<150:
        s=g.evaluate("({d:!!G.X.dlg,on:G.Mi.on,sh:G.ui.sheetOpen,h:document.querySelector('#sheet h2')?.textContent,x:G.P.p.x,y:G.P.p.y,z:G.P.p.z,yaw:G.P.yaw,tg:G.Mi.tg,res:G.Mi.res,ok:G.Mi.ok,ask:document.querySelector('#ask').textContent})")
        if s['sh']: print(les,kd,'->',s['h'],'reserves',s['res'],'right',s['ok'],round(time.time()-t,1),'s');break
        if s['d']:
            for k in list(held): key(k,False)
            g.keyboard.press('e');g.wait_for_timeout(100);continue
        if time.time()-lt>6: lt=time.time();print(round(lt-t),[round(s[k],2) for k in('x','y','z','yaw')],[round(q,1) for q in s['tg'] or []],s['ok'],s['res'],held,g.evaluate('G.X.t.toFixed(1)'),flush=True)
        T=s['tg'];near=math.hypot(T[3]-s['x'],T[4]-s['z'])<5 or math.hypot(T[0]-s['x'],T[1]-s['z'])<9
        tx,tz=(T[0],T[1]) if near else (T[3],T[4])
        r=math.hypot(s['x'],s['z']);a=math.atan2(s['z'],s['x']);ta=math.atan2(tz,tx);da=(ta-a+math.pi*3)%(2*math.pi)-math.pi
        if da>.35: tx,tz=math.cos(a+.3)*42,math.sin(a+.3)*42
        want=math.atan2(s['x']-tx,s['z']-tz);d=(want-s['yaw']+math.pi*3)%(2*math.pi)-math.pi
        L,R=('ArrowLeft','ArrowRight') if kd=='drone' else ('a','d')
        key(L,d>.06);key(R,d<-.06);key('w',kd!='drone' or abs(d)<1.1)
        if kd=='drone': key(' ',s['y']<T[2]-.3);key('Shift',s['y']>T[2]+.3)
        g.wait_for_timeout(35)
    for k in list(held): key(k,False)
for a in sys.argv[1:]: run(*a.split(':'))
print('errors',E);b.close();p.stop()
