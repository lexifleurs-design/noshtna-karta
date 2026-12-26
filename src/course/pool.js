// Exam questions made from every lesson, and which lesson each question belongs to
import{ALL,CO}from'./index.js';import{LB}from'./kazus.js';import{BANK,BY,TOP}from'../bg/bank.js';
TOP.kon=['Концепции и стратегии','#b0637a'];TOP.res=['Ресурси и логистика','#2f9f8f'];TOP.war=['Войната','#d8432f'];TOP.kri=['Управление при кризи','#e0703a'];TOP.vs=['Вътрешна сигурност','#5a4fc8'];
const cap=s=>s[0].toUpperCase()+s.slice(1),dot=s=>/[.!?“…]$/.test(s)?s:s+'.',cut=s=>s.length<92?s:s.slice(0,88).replace(/[\s,;:]+\S*$/,'')+'…',one=s=>s.split(/(?<=[^\s.]{3})\. /)[0];
export const num=id=>{const x=ALL.find(x=>x.l.id==id);return x?`${CO.indexOf(x.c)+1}.${x.i+1}`:''};
export const les=id=>ALL.find(x=>x.l.id==id);
export const name=id=>{const x=les(id);return x?`Урок ${num(id)} · ${x.l.n.replace(/^Занятие \d+\. /,'')}`:''};
for(const q of BANK)q.l=LB[q.id];
export const GEN=[];
for(const{c,l}of ALL)l.ch.forEach((h,i)=>{const t=c.id,s=`${c.t}, ${l.n}`,T=h.T,P=(k,q,a,e)=>GEN.push({id:`${l.id}.${i}.${k}`,t,l:l.id,k:k[0]=='d'||k[0]=='s'?'c':k[0],q,a,e,s});
 if(h.o){P('o',`${h.t}: подреди.`,T.map(x=>x[1]),T.map(x=>x[1]).join(' → ')+'.');return}
 if(T.length>2){const W=T.slice(0,4).map(x=>[x[1],cut(cap(one(x[3]).replace(/\.$/,'')))]);if(W.every(x=>W.filter(y=>y[1]==x[1]).length<=W.length/2))P('p',`${h.t.replace(/\.$/,'')}. Свържи.`,W,'')}
 if(T.length>2)T.forEach((x,j)=>{let y=one(x[3]);if(y.length<14||T.some(z=>z!=x&&one(z[3])==y))y=x[3];if(j<6&&x[3].length>12&&!T.some(z=>z!=x&&z[3]==x[3]))P('d'+j,`${h.t.replace(/\.$/,'')}. За какво става дума? „${cap(y).replace(/\.$/,'')}.“`,[x[1],...[1,2,3].map(d=>T[(j+d)%T.length]).filter((y,z,A)=>y!=x&&A.indexOf(y)==z).map(y=>y[1])],`${x[1]}: ${dot(x[3])}`)});
 h.C.forEach((x,j)=>{const a=T.find(y=>y[0]==x[0]),r=T.filter(y=>y!=a);P('s'+j,`${h.q||'Кое е това?'} ${/^„/.test(x[1])?x[1]:`„${x[1]}“`}`,[a[1],...r.slice(0,3).map(y=>y[1])],x[2]||`${a[1]}: ${dot(a[3])}`)})});
export const POOL=[...BANK,...GEN];
export const ofL=id=>POOL.filter(q=>q.l==id);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// six questions for the exam of one lesson: a real exam question or two, one to arrange, the rest cases and definitions from different chapters
export const paper=(id,n=6)=>{const L=ofL(id),A=[],B=shuf(L.filter(q=>!q.id.includes('.')&&q.k!='f')),G=shuf(L.filter(q=>q.id.includes('.')));A.push(...B.slice(0,2));const e=G.find(q=>'op'.includes(q.k));e&&A.push(e);const ch=new Map();for(const q of G)if(!A.includes(q)&&q.k=='c'){const c=q.id.split('.')[1];ch.has(c)||ch.set(c,[]);ch.get(c).push(q)}const Q=shuf([...ch.values()]);let i=0;while(A.length<n&&Q.some(x=>x.length)){const x=Q[i++%Q.length];x.length&&A.push(x.pop())}return shuf(A).slice(0,n)};
