# plays whole lessons with the bot: film, lesson, trial, exam. les2.py ids|all right wrongTries
import sys,time,json
from t import G
right=float(sys.argv[2]) if len(sys.argv)>2 else 1;wr=float(sys.argv[3]) if len(sys.argv)>3 else 0;frm=sys.argv[4] if len(sys.argv)>4 else ''
g=G(1600,900,.15);g.js(open('bot.js').read());g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1})")
ids=g.js("G.ALL.map(x=>x.l.id)") if sys.argv[1]=='all' else sys.argv[1].split(',')
g.js("""0;window.W1=async(i,frm,right,wr)=>{void G.play(i,frm);let n=0,idle=0;const L=[];while(n++<1500){if(G.FL.on){if(G.FL.end){G.FL.at(3);G.FL.end();G.FL.end=null}else await new Promise(r=>setTimeout(r,20));continue}if(G.ui.sheetOpen){const p=document.querySelector('#sheet .paper');if(p.scrollHeight>p.clientHeight+4)L.push('SHEET '+p.scrollHeight+'>'+p.clientHeight);return[1,n,G.R.mist,document.querySelector('#sheet h2').textContent,L]}if(B.state()=='ask'){const q=G.BGA.X3.q;if(q.l!=i)L.push('LESSON '+q.id);await B.ans(Math.random()<right);await new Promise(r=>setTimeout(r,0));continue}if(G.BD.on&&G.BD.bad&&Math.random()<wr){G.BD.bad();await new Promise(r=>setTimeout(r,5));continue}const r=await G.auto();idle=r=='idle'?idle+1:0;if(idle>60)return[0,n,G.R.mist,document.querySelector('#lb h2')?.textContent,L]}return[0,n,'long']};0""")
bad=0;t0=time.time()
for i in ids:
    r=g.js(f"W1('{i}','{frm}',{right},{wr})");lg=g.js("B.log.splice(0)");ok=r[0];bad+=not ok
    if not ok or lg or r[4] or len(ids)<9: print(i,r,lg,flush=True)
    if time.time()-t0>105: print('time at',i);break
print('bad',bad,'errors',len(g.err),g.err[:3],'done',g.js("Object.keys(G.sv().c||{}).length"),g.js("Object.values(G.sv().le||{}).join(' ')"));g.close()
