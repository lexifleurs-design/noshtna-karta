import sys,time
from t import G
from PIL import Image
g=G(1280,720,1);g.js("G.ui.titleScreen(false)");fs=[]
def sh(n): g.shot(f'sm_{n}.jpg');fs.append(f'sm_{n}.jpg')
g.js("G.H&&(G.H.ndc.set(-1,-1))");
g.js("G.set({_k:2,q:{%s},nos:{d:{watch:3,roof:3,shop:2},b:[],seen:1},gs:{d:{coin:3,thr:3},b:[],seen:1}})"%','.join(f'{i}:3' for i in range(1,21)));g.js("G.newLand('Кадифия')")
g.js("Object.assign(G.sv().land,{seen:1,y:6,c:14,done:{school:1,library:1,base:1,reserv:1,factory:1,divers:1,hosp:1,lunch:1,amort:1,tax:1,fund:1,patrol:1,visit:1,treaty:1,trust:1,eserv:1,hold:1,green:1},m:{stab:66,prot:71,eff:58,coh:63}})")
g.js("G.atlas()");g.step(50,.05);sh('atlas');g.js("void G.land()");g.step(40,.05);sh('start')
g.js("G.E.map()");g.step(100,.05);sh('map');g.js("G.E.close()");g.step(60,.05)
g.js("(()=>{const q=G.E.Z[5],[a,b]=q.at(4,10);G.P.p.set(a,1.4,b);G.P.yaw=Math.atan2(a-q.x,b-q.z);G.P.pitch=.02})()");g.step(20);sh('dist')
g.js("G.P.p.set(-13.8,1.2,3),G.P.yaw=-1.9,G.P.pitch=-.12");g.step(20);sh('garden')
# ask
for i in range(300):
    if g.js("G.X.dlg&&document.querySelector('#line span').textContent.includes('Преди да тръгна')"): break
    g.js("G.auto()")
g.js("G.X.dlg()");g.step(4);
if g.js("!!G.X.dlg"): g.js("G.X.dlg()")
g.step(40);g.js("(()=>{const q=G.E.Z.map(q=>[Math.hypot(q.x-G.P.p.x,q.z-G.P.p.z),q]).sort((a,b)=>a[0]-b[0])[0][1],[a,b]=q.at(0,5.2);G.P.p.set(a,1.4,b);const[c,d]=q.at(0,9.3);G.P.yaw=Math.atan2(a-c,b-d);G.P.pitch=.06})()");g.step(20);sh('ask')
g.js("G.sv().land.y=7;G.sv().land.next='gas'")
for i in range(500):
    if g.js("G.ui.resOpen||false"): time.sleep(.5);sh('box');g.js("document.querySelector('#res button').click()");break
    g.js("G.auto()")
for i in range(80):
    if g.js("G.X.uses.length&&document.querySelector('#hud p').textContent.includes('спорят')") and i>40: break
    if g.js("!!G.X.dlg"): g.js("G.X.dlg()")
    g.step(4,.05)
g.step(30,.04);sh('debate')
im=Image.new('RGB',(1600,450*((len(fs)+1)//2)))
for i,p in enumerate(fs): im.paste(Image.open(p).resize((800,450)),((i%2)*800,(i//2)*450))
im.save('sheet.jpg',quality=85);print('errors',g.err[:3]);g.close()
