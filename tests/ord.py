# opens every question of the bank and counts how often the right answer stands straight across / where it stands
from t import G
g=G(1280,720,.1);g.js("G.ui.titleScreen(false)")
print(g.js("""(async()=>{const o={pairs:0,facing:0,ord:0,inplace:0,pos:{},rep:0,inst:{}};let last=-1;const bx=document.createElement('div');bx.id='bgq';document.body.append(bx);const Q=G.POOL.filter(q=>q.k!='f'&&q.k!='t'&&q.k!='m');for(const q of Q){void G.ask(q);if(!document.querySelector('#bgq .qp'))return'no ask '+Object.keys(G.BGA);const L=s=>[...document.querySelectorAll('#bgq '+s)].map(b=>(b.querySelector('span')||b).textContent.trim());
if(q.k=='p'){const l=L('.pl .qo'),r=L('.pr2 .qo');o.pairs++;if(l.some((t,i)=>q.a.some(a=>a[0].trim()==t&&a[1].trim()==r[i])))o.facing++}
else if(q.k=='o'){const l=L('.qo');o.ord++;if(l.some((t,i)=>q.a[i].trim()==t))o.inplace++}
else if(q.k=='c'){const l=L('.qo'),i=l.indexOf(q.a[0].trim());o.pos[i]=(o.pos[i]||0)+1;if(i==last)o.rep++;last=i}
document.querySelector('#bgq').innerHTML=''}return o})()"""));print(g.err[:3]);g.close()
