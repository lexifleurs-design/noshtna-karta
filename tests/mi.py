# plays missions with the bot. mi.py ids|all wrongShare [kinds] ; prints problems
import sys,time
from t import G
wr=float(sys.argv[2]) if len(sys.argv)>2 else 0;frm=sys.argv[3] if len(sys.argv)>3 else 'case'
g=G(1280,720,.1);g.js(open('bot.js').read());g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1,_v:0})")
ids=g.js("G.ALL.map(x=>x.l.id)") if sys.argv[1]=='all' else sys.argv[1].split(',')
g.js("""0;window.K1={};window.W1=async(i,frm,wr)=>{void G.play(i,frm);let n=0,idle=0,last='',f=0;const L=[],t0=performance.now();while(n++<4000){if(G.FL.on){if(G.FL.end){G.FL.at(3);G.FL.end();G.FL.end=null}else await new Promise(r=>setTimeout(r,20));continue}
if(G.ui.sheetOpen){const p=document.querySelector('#sheet .paper'),h=document.querySelector('#sheet h2').textContent;if(p.scrollHeight>p.clientHeight+4)L.push('SHEET '+h);const b=[...p.querySelectorAll('button.go')][0];if(document.querySelector('#sheet .stars'))return[1,n,G.Mi.mist,G.Mi.fails||0,h,L,Math.round(performance.now()-t0)];b.click();await new Promise(r=>setTimeout(r,5));continue}
if(G.Mi.on){K1[G.Mi.kind]=(K1[G.Mi.kind]||0)+1;const a=document.querySelector('#ask');if(a.classList.contains('on')&&a.scrollWidth>a.clientWidth+4)L.push('ASK wide')}
if(B.state()=='ask'){await B.ans(true);await new Promise(r=>setTimeout(r,0));continue}
if(G.Mi.on&&G.Mi.bad&&!G.X.dlg&&Math.random()<wr){G.Mi.bad();await G.step(3,.04);continue}
const r=await G.auto();idle=r=='idle'?idle+1:0;if(idle>160)return[0,n,G.Mi.kind,G.R.i,document.querySelector('#hud p').textContent,'dlg'+!!G.X.dlg+' ctl'+G.X.ctl+' pause'+G.X.pause,L]}return[0,n,'long '+G.Mi.kind,document.querySelector('#hud p').textContent,L]};0""")
bad=0;t0=time.time()
for i in ids:
    r=g.js(f"W1('{i}','{frm}',{wr})");lg=g.js("B.log.splice(0)");bad+=not r[0]
    if not r[0] or lg or r[5] or 1: print(i,r[:4],r[5] if len(r)>5 else r,lg,flush=True)
    if time.time()-t0>int(sys.argv[4]) if len(sys.argv)>4 else time.time()-t0>100: print('time at',i);break
print('bad',bad,'errors',len(g.err),g.err[:3],g.js("K1"),'done',g.js("Object.keys(G.sv().c||{}).length"));g.close()
