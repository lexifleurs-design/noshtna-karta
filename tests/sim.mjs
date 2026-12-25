import * as R from '../src/rules.js';import {W1} from '../src/words.js';
for(const x of R.ORD)for(const w of x.w)if(!W1[w])console.log('missing word',x.id,w);for(const x of[...R.EV,...R.DEB])for(const c of x.ch)if(c.w&&!W1[c.w])console.log('missing word',x.id,c.w);
const tags=new Set(R.ORD.flatMap(x=>x.tg));for(const e of R.EV)for(const t of e.tg)if(!tags.has(t))console.log('no order against',e.id,t);
const all=new Set(Object.keys(W1));
function play(kn,smart){const S=R.fresh('x');let low=0;for(let t=0;t<R.TERM;t++){for(let g=0;g<9;g++){let L=R.ORD.filter(x=>!R.canGive(S,kn,x)&&S.c-R.cost(S,x)>=0);if(!L.length)break;let x;if(smart){const mn=Object.entries(S.m).sort((a,b)=>a[1]-b[1]);x=L.sort((a,b)=>val(b)-val(a))[0];function val(o){return mn.reduce((s,[k],i)=>s+(o.fx[k]||0)*[2,1.2,.7,.3][i],0)/R.cost(S,o)+(o.fx.inc||0)*3/(t+1)+(o.fx.cut||0)*2/(t+1)}}else x=L[Math.random()*L.length|0];R.give(S,x,smart&&Math.random()<.7);if(!smart&&Math.random()<.4)break}
 if(t%4==3){const d=R.DEB[(t/4|0)*2%8];const c=d.ch.filter(c=>!c.w||kn.has(c.w));R.add(S,(smart?c[c.length-1]:c[Math.random()*c.length|0]).fx)}
 const e=R.EB[R.nextEvent(S)];S.ev.push(e.id);const c=e.ch.filter(c=>!c.w||kn.has(c.w));R.strike(S,e,smart?c[0]:c[Math.random()*c.length|0]);const r=R.season(S);if(r.warn.length)low++}return[R.score(S),Object.keys(S.done).length,low,S.c]}
const avg=(k,s)=>{let a=[0,0,0,0];for(let i=0;i<400;i++)play(k,s).forEach((v,j)=>a[j]+=v/400);return a.map(v=>+v.toFixed(1))};
const half=new Set([...all].filter((_,i)=>i%3==0));
console.log('no words, careful',avg(new Set(),1),'random',avg(new Set(),0));console.log('third of the words, careful',avg(half,1),'random',avg(half,0));console.log('all words, careful',avg(all,1),'random',avg(all,0));
