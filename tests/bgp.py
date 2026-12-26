# plays the country with a simple player: share of right decisions, then pictures
import sys,json
from t import G
good=float(sys.argv[1]);pic=sys.argv[2] if len(sys.argv)>2 else '';N=int(sys.argv[3]) if len(sys.argv)>3 else 16
g=G(1600,900,.12);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1,_v:0,bgK2:1})");g.js("G.newLand('Лъчезара Компасова')");g.js("void G.land({})")
def pump(n=1):
    g.js(f"G.step({n},.1)");g.g.wait_for_timeout(3)
g.js("""0;window.LOG=[];window.P1=(good,qok)=>{const q=document.querySelector('#bgq'),s=G.sv().bg;if(!q||!G.BG.on)return'off';if(q.classList.contains('on')&&q.querySelector('.qp')){const p=q.querySelector('.qp');if(p.scrollHeight>p.clientHeight+6)LOG.push('SCROLL '+p.querySelector('h2')?.textContent.slice(0,40)+' '+(p.scrollHeight-p.clientHeight));
 if(p.classList.contains('pn')){const B=[...p.querySelectorAll('.bs button')];if(p.classList.contains('ev')){const h=p.querySelector('h2').textContent;const c=G.CARDS.find(c=>c.n==h);const v=B.filter(b=>+b.dataset.v>=0&&!b.disabled);let b;if(c){b=Math.random()<good?v.find(b=>b.dataset.v=='0'):v.find(b=>b.dataset.v!='0');b=b||v[Math.random()*v.length|0]||B.find(b=>b.dataset.v=='-1')}else b=v[Math.random()*v.length|0];b.click();return 'ev'}
  const bu=p.querySelector('.bu');if(bu){let n=0;while(B[0].disabled&&n++<30){const pl=[...bu.querySelectorAll('[aria-label^="Повече"]')].filter(b=>!b.disabled);if(!pl.length)break;pl[Math.random()*pl.length|0].click()}}
  (B.length>1&&Math.random()<.4&&/въпрос/.test(B[1].textContent)?B[1]:B[0]).click();return 'pn'}
 const go=p.querySelector('.qf .go');if(p.classList.contains('ok')||p.classList.contains('no')){go&&go.click();return 'q'}
 const Q=G.BGA.X3.q;if(B.ans2(Q,Math.random()<qok))return 'ans'}
 if(!G.BG.on||!G.BG.G)return 'off';if(G.BG.G.busy)return 'wait';if(s.phase)return 'wait';
 const h=s.hand.find(h=>h.c==null&&!h.sk);if(h){h.sk=1;G.BGA.openCard(h);return 'open'}
 const L=G.BGA.LIST();if(L.length&&s.mon>120&&Math.random()<.8){const p=L[Math.random()*L.length|0];G.BGA.launch(p,G.BGA.OBL[Math.random()*28|0].id);return 'launch'}
 if(s.un.fund&&s.mon>150){G.BGA.pick({o:G.BGA.OBL[Math.random()*28|0].id});const b=[...document.querySelectorAll('#bg .sd .st')].find(b=>/Вложи/.test(b.textContent)&&!b.disabled);if(b){b.click();G.BGA.pick(null)}}
 G.BGA.endHalf();return 'end'};
B.ans2=(q,ok)=>{const O=[...document.querySelectorAll('#bgq .qo')];const T=b=>(b.querySelector('span')||b).textContent.trim();if(q.k=='c'){const r=O.find(b=>T(b)==q.a[0].trim());(ok?r:O.find(b=>b!=r)).click();return 1}if(q.k=='t'){O[(q.a?0:1)^(ok?0:1)].click();return 1}if(q.k=='w'){const n=G.BGA.INST;O[0].click();return 1}if(q.k=='m'){q.a.y.forEach(t=>{const b=O.find(b=>T(b)==t.trim());b&&b.click()});if(!ok)O.find(b=>q.a.n.includes(T(b)))?.click();document.querySelector('#bgq .qf .go').click();return 1}if(q.k=='o'){const L=ok?q.a:[...q.a].reverse();L.forEach(t=>O.find(b=>T(b)==t.trim()&&!b.classList.contains('sel'))?.click());return 1}if(q.k=='p'){const L=[...document.querySelectorAll('#bgq .pl .qo')],R=[...document.querySelectorAll('#bgq .pr2 .qo')],u=new Set();q.a.forEach(([a,c])=>{L.find(x=>T(x)==a.trim()).click();const j=R.findIndex((x,k)=>!u.has(k)&&(!ok||T(x)==c.trim()));u.add(j);R[j].click()});return 1}if(q.k=='f'){G.BGA.X3.find(q.a[0]);return 1}return 0};0""".replace('B.ans2=','window.B=window.B||{};B.ans2='))
last=-1;n=0;st=0
while n<9000:
    n+=1;r=g.js(f"P1({good},{max(.3,good)})")
    pump(1)
    if n%6==0:
        a=g.js("[G.sv().bg.t,G.sv().bg.fin?1:0,G.sv().bg.phase]")
        if a[1]:print('FIN',g.js("JSON.stringify([G.sv().bg.fin.p,G.sv().bg.fin.i,G.sv().bg.fin.tot,G.sv().bg.fell||0,G.sv().bg.cn])"),flush=True)
        if a[0]!=last:
            last=a[0];print(last,g.js("(s=>Object.values(s.m).map(v=>Math.round(v)).join(' ')+' mon '+s.mon+' notes '+s.notes.length+' un '+Object.keys(s.un)+' run '+s.run.length+' que '+s.que.length)(G.sv().bg)"),flush=True)
        if a[1] or (a[0]>=N and N<16):break
print('steps',n,'log',list(dict.fromkeys(g.js("LOG")))[:12],g.err[:3])
if pic:
    for _ in range(60):pump(1)
    g.shot(pic+'.jpg')
g.close()
