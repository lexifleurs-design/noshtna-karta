import * as R from '../src/bg/brules.js';import {CARD} from '../src/bg/cards.js';import {PRJ,EVT} from '../src/bg/data.js';import {OBL} from '../src/bg/geo_bg.js';
function play(good,qok,seed,verb){const S=R.fresh('x');let un=[];let fell=0;for(let t=0;t<16;t++){S.hand=[];R.deal(S);if(t%4==0){const y=R.when(t).y;R.budget(S,good>.5?{def:Math.ceil((R.plan(y)-1.5)/.29-.01),soc:2,edu:1,inf:2,res:2}:{def:2,soc:3,edu:2,inf:2,res:1},y)}
 for(const h of S.hand){const c=CARD[h.id];let i=Math.random()<good?0:1+(Math.random()*2|0);let z=0;while(R.price(S,c.o[i])>S.mon&&z++<3)i=(i+1)%3;if(z>3)continue;R.decide(S,h,i)}
 const P=PRJ.filter(p=>!R.can(S,p)).sort((a,b)=>{const lo=Object.entries(S.m).sort((x,y)=>x[1]-y[1])[0][0];return(b.fx[lo]||0)/b.c-(a.fx[lo]||0)/a.c});for(const p of P){if(R.can(S,p)||S.mon-R.cost(S,p)<(good>.5?60:0))continue;R.start(S,p,OBL[Math.random()*28|0].id,Math.random()<qok,false)}
 if(S.un.fund&&S.mon>200)R.invest(S,OBL[Math.random()*28|0].id);
 if(t){const id=R.nextEv(S);if(id){const e=R.EB[id];S.ev.push(id);R.blow(S,e,Math.random()<qok,e.ch[Math.random()<good?0:1+(Math.random()*2|0)])}}
 R.unlock(S).forEach(u=>un.push(u[0]+t));R.tick(S);R.due(S);if(verb)console.log(t,Object.values(S.m).map(v=>v.toFixed(0)).join(' '),'mon',S.mon,'def',S.def,'ally',S.ally.toFixed(0),'pop',S.pop,'run',S.run.length,'done',Object.keys(S.done).length,'st',R.step(S));if(Math.min(...Object.values(S.m))<R.FALL&&!fell)fell=t+1}
 return[R.index(S),fell,un,S]}
for(const[g,q]of[[1,1],[.85,.8],[.7,.7],[.5,.5],[.34,.4],[.1,.3],[0,0]]){const L=[];let f=0,u=0,w=0;for(let i=0;i<60;i++){const r=play(g,q);L.push(r[0]);f+=!!r[1];u+=r[2].length;w+=Object.values(r[3].w).reduce((a,b)=>a+b)/28}console.log(g,q,'index',(L.reduce((a,b)=>a+b)/60).toFixed(0),Math.min(...L),Math.max(...L),'fell',f,'unlocks',(u/60).toFixed(1),'well',(w/60).toFixed(0))}
play(.8,.8,0,1)
