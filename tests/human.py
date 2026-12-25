import sys,random,math
from t import G
# holds every "hold" action from many different standing places and checks that it can be finished
g=G(640,360,.5);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,nos:{d:{archive:3,roof:3,watch:3,shop:3,staff:3,power:3,bank:3,light:3},b:[],seen:1}})");g.js("G.enter()");g.step(4)
for L in ['archive','roof','watch','shop','staff','power','light']:
    done=set()
    for rep in range(3):
        g.js(f"void G.walk('{L}')");g.step(6,.03)
        for i in range(620):
            h=g.js("(()=>{const s=G.R.sol&&G.R.sol();if(G.X.dlg||!s||!s.use||!s.use.hold||s.use.hold>1e6)return null;const o=s.use.at,p=o.isVector3?o:o.isObject3D?o.getWorldPosition(new G.P.p.constructor()):o.p;return [typeof s.use.prompt=='string'?s.use.prompt:'f',p.x,p.y,p.z,s.use.r,s.use.hold]})()")
            if h:
                a=random.random()*6.283;ok=False
                for k in range(14):
                    b=a+k*.9;x=h[1]+math.cos(b)*h[4]*.72;z=h[3]+math.sin(b)*h[4]*.72
                    if g.js(f"G.X.ground({x},{z})>-.1||'{L}'=='light'&&Math.abs({x})<3&&Math.abs({z})<9"): ok=True;break
                g.js(f"(()=>{{const P=G.P;P.p.set({x},G.X.ground({x},{z}),{z});P.p.y=Math.max(({h[2]})-.4,G.X.ground({x},{z}))+.3;P.v.set(0,0,0);P.yaw=Math.atan2(({x})-({h[1]}),({z})-({h[3]}));P.pitch=0}})()");g.step(5,.03)
                f0=g.js("G.X.foc&&G.X.foc.hold?1:0");g.js("G.X.K.KeyE=1");n=int(h[5]/.04)+30;g.step(n,.04);g.js("G.X.K.KeyE=0");g.step(3,.04)
                still=g.js(f"(()=>{{const s=G.R.sol&&G.R.sol();return !!(s&&s.use&&s.use.hold&&s.use.prompt=={h[0]!r}&&G.X.uses.includes(s.use)&&!G.X.dlg)}})()")
                key=(h[0]);done.add(key)
                if still: print('  PROBLEM',L,h[0],'from angle',round(b%6.28,2),'dist',round(h[4]*.72,2),'focus',f0,flush=True);g.js("G.auto()")
                continue
            g.js("G.auto()")
            if g.js("!!G.ui.sheetOpen"): break
    print(L,'hold actions tried:',sorted(done),flush=True)
print(g.err);g.close()
