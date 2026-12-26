// plays the strategy map through its buttons, like a person would. window.B
window.B={log:[],stat:{},async w(n=2){await G.step(n,.05)},
 vis(q){return[...document.querySelectorAll(q)].filter(b=>!b.disabled&&b.offsetParent)},
 txt:b=>b.querySelector('span')?b.querySelector('span').textContent.trim():b.textContent.trim(),
 async ans(right){const q=G.BGA.X3.q,b=B.vis('#bgq .qo');const by=t=>b.find(x=>B.txt(x)==t.trim());B.stat[q.k]=(B.stat[q.k]||0)+1;const K=q.k||'c';
  if(K=='c'){(right?by(q.a[0]):by(q.a[1])).click()}
  else if(K=='t'){by((q.a==right)?'Вярно':'Невярно').click()}
  else if(K=='w'){const N={ns:'Народно събрание',pres:'Президент',ms:'Министерски съвет',mo:'Министър на отбраната',nod:'Началник на отбраната'};by(right?N[q.a]:N[q.a=='ns'?'ms':'ns']).click()}
  else if(K=='m'){(right?q.a.y:q.a.n.slice(0,1)).forEach(t=>by(t).click());B.vis('#bgq .qf .go')[0].click()}
  else if(K=='o'){const L=right?q.a:[...q.a].reverse();for(const t of L)by(t).click();await new Promise(r=>setTimeout(r,480))}
  else if(K=='p'){const L=[...document.querySelectorAll('#bgq .pl .qo')],R=[...document.querySelectorAll('#bgq .pr2 .qo')],used=new Set();q.a.forEach(([a,c],i)=>{L.find(x=>x.textContent.trim()==a.trim()).click();let j=right?R.findIndex((x,k)=>!used.has(k)&&x.textContent.trim()==c.trim()):(i+1)%R.length;if(!right){j=R.findIndex((x,k)=>!used.has(k)&&(x.textContent.trim()!=c.trim()||i==q.a.length-1))}if(j<0)j=R.findIndex((x,k)=>!used.has(k));used.add(j);R[j].click()});await new Promise(r=>setTimeout(r,440))}
  else if(K=='f'){await B.w(2);if(right)G.BGA.X3.find(q.a[0]);else B.vis('#bgq .qf .alt')[0].click()}
  const e=document.querySelector('#bgq .qe');if(!e){B.log.push('NO ANSWER '+K+' '+q.q);return}
  const ok=document.querySelector('#bgq .qp').classList.contains('ok');if(ok!=!!right&&!(K=='p'&&!right))B.log.push('WRONG MARK '+K+' '+right+' '+q.q);
  const p=document.querySelector('#bgq .qp');B.fit=B.fit||[];if(p.scrollHeight>p.clientHeight+3)B.log.push('SCROLL '+K+' '+q.q);
  B.shot&&await B.shot(K);B.vis('#bgq .qf .go')[0].click()},
 state(){const q=document.querySelector('#bgq');if(q&&q.classList.contains('on'))return q.querySelector('.qh')?'ask':'panel';return G.BG.on&&G.BG.G&&!G.BG.G.busy?'plan':'wait'},
 async turn1(o){const st=B.state();if(st=='wait'){await B.w(3);await new Promise(r=>setTimeout(r,4));return st}
  if(st=='ask'){await B.ans(Math.random()<o.right);return st}
  if(st=='panel'){const p=document.querySelector('#bgq .qp');if(p.scrollHeight>p.clientHeight+3&&!p.classList.contains('fi'))B.log.push('SCROLL panel '+p.querySelector('h2').textContent);
   if(p.querySelector('.bu')){const s=G.sv().bg,want=o.smart?{def:s.t<5?4:5,soc:2,edu:1,inf:s.t<5?1:1,res:s.t<5?2:1}:{def:2+Math.random()*3|0,soc:2,edu:2,inf:1,res:1};const row=()=>[...document.querySelectorAll('#bgq .bl')];const cur=()=>row().map(r=>r.querySelectorAll('em .y').length);const W=Object.values(want);for(let k=0;k<60;k++){const c=cur();let i=c.findIndex((v,j)=>v>W[j]);if(i>=0){row()[i].querySelectorAll('button')[0].click();continue}i=c.findIndex((v,j)=>v<W[j]);const u=c.reduce((a,b)=>a+b,0);if(i>=0&&u<10){row()[i].querySelectorAll('button')[1].click();continue}if(u<10){row()[3].querySelectorAll('button')[1].click();continue}break}await new Promise(r=>setTimeout(r,5))}
   const b=B.vis('#bgq .bs button');if(p.classList.contains('fi')){B.end=1;return'end'}
   if(p.classList.contains('ev')){const e=G.BGA.EV(G.sv().bg.cur);const i=o.smart?b.findIndex(x=>x.textContent.includes(e.ch[0].t)):Math.random()*b.length|0;b[i].click()}else{if(!b.length){B.log.push('STUCK '+p.innerText.slice(0,80));B.end=1;return'stuck'}b[0].click()}return st}
  const s=G.sv().bg,L=G.BGA.LIST();if(!L.length||(!o.smart&&Math.random()<.2)){document.querySelector('#bg .end').click();await B.w(1);return'end half'}
  let p;if(o.smart){const od=Object.entries(s.m).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);const val=q=>od.reduce((v,a,i)=>v+(q.fx[a]||0)*[2,1.3,.8,.4][i],0)/q.c+(q.fx.cap?4:0)+(q.fx.cut?3:0)-(q.fx.def||0)*3;L.sort((a,b)=>val(b)-val(a));p=L[0]}else p=L[Math.random()*L.length|0];
  G.BGA.tab('cab');[...document.querySelectorAll('#bg .cm')].find(b=>b.textContent.includes(G.BGA.PPL[p.m][1])).click();const c=[...document.querySelectorAll('#bg .pj')].find(x=>x.querySelector('h4').textContent==p.n);const b=c.querySelector('.st');if(b.disabled){B.log.push('disabled '+p.id);return}b.click();await B.w(1);
  if(p.at=='any'){const o2=G.BGA.OBL.slice().sort((a,b)=>(s.lvl[a.id]||0)-(s.lvl[b.id]||0));const id=o.smart?o2[0].id:G.BGA.OBL[Math.random()*28|0].id;G.BGA.launch(p,id)}return'launch '+p.id},
 async run(o){B.end=0;let n=0,last='';const T=Date.now();while(!B.end&&n<1500&&Date.now()-T<(o.ms||50000)){const r=await B.turn1(o);n++;if(o.trace&&r!='wait')B.log.push(r)}return{n,end:B.end,log:B.log.splice(0),stat:B.stat,s:(({t,m,ok,n,def,ally,mon,fin,done,ev,hint})=>({t,m,ok,n,def,ally,mon,fin,done:Object.keys(done).length,ev:ev.length,hint}))(G.sv().bg)}}};
