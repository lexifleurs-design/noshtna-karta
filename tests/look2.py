import sys,json
from t import G
from PIL import Image
# each: lesson, js predicate, cam [px,pz,lx,lz,pitch] or None, extra js, steps after
J=json.loads(open(sys.argv[1]).read());out=sys.argv[2]
g=G(1280,720,1);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,nos:{d:{archive:3,roof:3,watch:3,shop:3,staff:3,power:3,bank:3,light:3},b:[],seen:1}})");g.js("G.enter()");g.step(6)
F=[];cur=None
for i,(L,pred,cam,ex,n) in enumerate(J):
    if L!=cur: g.js(f"void G.walk('{L}')");g.step(8,.03);cur=L
    k=0
    while k<700 and not g.js(f"!!({pred})"): g.js("G.auto()");k+=1
    if ex: g.js(ex)
    if cam:
        g.js(f"G.X.bot=null;G.P.p.set({cam[0]},Math.max(G.X.ground({cam[0]},{cam[1]}),G.P.p.y>1.5&&'{L}'=='light'?1.15:-9)+.02,{cam[1]});G.P.v.set(0,0,0);G.P.yaw=Math.atan2({cam[0]}-({cam[2]}),{cam[1]}-({cam[3]}));G.P.pitch={cam[4]}")
    g.step(n or 3,.03);g.js("G.ui.lFull&&G.ui.typing&&G.ui.lFull()");f=f'k{i}.jpg';g.shot(f);F.append(f);print(L,k,g.js("document.querySelector('#hud p').textContent.slice(0,50)"),flush=True)
print(g.err);g.close()
W,H=960,540;im=Image.new('RGB',(W*2,H*((len(F)+1)//2)))
for i,f in enumerate(F): im.paste(Image.open(f).resize((W,H)),((i%2)*W,(i//2)*H))
im.save(out,quality=85);print(im.size)
