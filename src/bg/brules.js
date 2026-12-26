// Rules of the Bulgarian table, without drawing. Numbers are a game; the plan for defence spending is real.
import {PRJ,EVT,SITES,YR} from './data.js';import {CARDS,CARD} from './cards.js';import {LE} from '../course/kazus.js';
import {OBL} from './geo_bg.js';
export const AX=[['stab','Стабилност','#8f5ce0','Политическо измерение: хората вярват на държавата.'],['prot','Защитимост','#2fae6a','Отбранително измерение: можем да се защитим.'],['eff','Ефективност','#f2a62c','Икономическо измерение: работи се и парите стигат.'],['coh','Кохезия','#ee6a94','Социално измерение: никой не е изоставен.']];
export const TURNS=16,LOW=22,FALL=10,U=80;
export const when=t=>({y:2027+Math.floor(t/4),h:t%4});
export const plan=y=>(YR.find(r=>r[0]==y)||YR[YR.length-1])[1];
export const LINES=[['def','Отбрана','#2fae6a','Стъпка: 0,29% от БВП'],['soc','Здраве, пенсии и грижа','#ee6a94','Повече кохезия'],['edu','Образование и наука','#3f8fe8','Кохезия и ефективност'],['inf','Пътища и икономика','#f2a62c','Повече ефективност'],['res','По-малък дефицит','#8f5ce0','Всяка точка сваля 0,3%']];
export const share=n=>+(1.5+.29*n).toFixed(2);
const LV={'22':3,'16':2,'03':2,'02':2,'24':2,'18':1,'23':2,'04':1,'07':1,'01':1};
export const fresh=pm=>({v:2,pm,t:0,mon:380,m:{stab:44,prot:41,eff:43,coh:42},ally:55,def:2.6,gap:20.5,dsp:2.37,pop:6.4,done:{},run:[],lvl:{...LV},w:Object.fromEntries(OBL.map(o=>[o.id,30+(LV[o.id]||0)*9+(['05','12','06'].includes(o.id)?-8:0)])),hand:[],gone:{},que:[],notes:[],con:[],un:{},cn:{good:0,bad:0,proj:0,cri:0,fix:0,reg:0},ev:[],phase:0,ok:0,n:0,hint:3,hist:[],led:[]});
const cl=v=>Math.max(0,Math.min(100,v)),big=v=>Math.abs(v)<10?v*55:v;
// what: a line for the ledger, so that the player can see where every change came from
export const add=(S,fx,k=1,what='',o='')=>{const L={};for(const a in fx){let v=fx[a];if(a in S.m){v=v>0?v*k*Math.max(.35,1.3-S.m[a]/120):v*(k<1?k*.68:1)*(S.m[a]<34?.45+S.m[a]*.016:1);const b=S.m[a];S.m[a]=cl(b+v);L[a]=+(S.m[a]-b).toFixed(1)}else if(a=='ally'){const b=S.ally;S.ally=cl(b+v*(k<1?.7:1));L.ally=+(S.ally-b).toFixed(1)}else if(a=='mon')S.mon=Math.max(0,S.mon+big(v));else if(a=='def')S.def=Math.max(0,+(S.def+v*(k<1?.6:1)).toFixed(2));else if(a=='gap')S.gap=Math.max(4,+(S.gap+v).toFixed(1));else if(a=='pop')S.pop=+(S.pop+v).toFixed(3);else if(a=='cap')S.lead=1;else if(a=='cut')S.cut=1}
 if(o&&S.w){const d=(fx.coh||0)*1.6+(fx.eff||0)*1.1+(fx.stab||0)*.5+(fx.prot||0)*.4;S.w[o]=cl((S.w[o]||35)+d)}if(what&&Object.keys(L).length){S.led.push({t:S.t,x:what,fx:L});if(S.led.length>140)S.led.shift()}return L};
export const PB=Object.fromEntries(PRJ.map(p=>[p.id,p]));export const EB=Object.fromEntries(EVT.map(e=>[e.id,e]));
// ---------- features that successes unlock
export const UN=[
 ['an','Аналитичен център','Преди да решиш, виждаш какво ще се случи веднага.','Пет решения според лекциите',S=>[S.cn.good,5]],
 ['sh','Кризисен щаб','Виждаш следващото изпитание едно тримесечие по-рано. Ударът е по-слаб.','Едно изпитание, посрещнато правилно',S=>[S.cn.cri,1]],
 ['br','Още две строителни бригади','Строиш четири проекта едновременно вместо два.','Два завършени проекта',S=>[S.cn.proj,2]],
 ['fund','Фонд за областите','Кликни върху област и вложи 40 млн. направо там.','Кохезия поне 48',S=>[Math.round(S.m.coh),48]],
 ['dig','Държава без опашки','Всички твои решения струват с една пета по-малко.','Завърши проект „Електронни услуги“',S=>[S.done.eserv?1:0,1]],
 ['ally','Гореща линия със съюзниците','Веднъж годишно викаш помощ и ударът е наполовина.','Доверие на съюзниците поне 65',S=>[Math.round(S.ally),65]],
 ['ind','Износ','+45 млн. всяко тримесечие.','Ефективност поне 56',S=>[Math.round(S.m.eff),56]],
 ['trust','Широко мнозинство','Едно неразрешено решение на тримесечие вече не вреди.','Стабилност поне 58',S=>[Math.round(S.m.stab),58]],
 ['res','Национален резерв','Всяко изпитание удря с още една трета по-слабо.','Защитимост поне 58',S=>[Math.round(S.m.prot),58]],
 ['uni','Единна България','Нищо вече не се руши само. Измеренията спадат наполовина по-бавно.','И четирите измерения поне 56',S=>[Math.round(Math.min(...Object.values(S.m))),56]]];
export const unlock=S=>{const N=[];for(const u of UN)if(!S.un[u[0]]){const[a,b]=u[4](S);if(a>=b){S.un[u[0]]=S.t+1;S.mon+=30;N.push(u)}}return N};
// ---------- the steps of the country
export const STEP=[[0,'На ръба'],[30,'Стъпва на крака'],[42,'Държи се'],[54,'Расте'],[66,'Силна'],[78,'Водеща']];
export const step=S=>{const i=index(S);let n=0;STEP.forEach((s,j)=>{if(i>=s[0])n=j});return S.st>n&&i>=STEP[S.st][0]-3?S.st:n};
// ---------- money
export const cost=(S,p)=>Math.round(Math.max(1,p.c-(S.cut&&p.c>1?1:0))*U);
export const price=(S,o)=>Math.round((o.p||0)*(S.un.dig?1:1.25)/5)*5;
export const income=S=>Math.round(130+S.m.eff*2.2+(S.un.ind?45:0)-(S.def>3?(S.def-3)*60:0)-(S.loan||0)*18);
export const slots=S=>2+(S.un.br?2:0)+(S.lead?1:0);
export const loan=S=>{S.loan=(S.loan||0)+1;S.mon+=200;S.def=+(S.def+.4).toFixed(2);add(S,{stab:-1},1,'Нов заем')};
export const can=(S,p)=>S.done[p.id]?'done':S.run.some(r=>r.id==p.id)?'run':S.run.length>=slots(S)?'cap':S.mon<cost(S,p)?'mon':null;
export const start=(S,p,o,right,known)=>{S.mon-=cost(S,p);S.run.push({id:p.id,left:p.h*2,k:(right?1:.4)*(known?1.25:1),o})};
const minL=S=>Math.min(...OBL.map(o=>S.lvl[o.id]||0));
export const finish=(S,r)=>{const p=PB[r.id];S.done[p.id]={k:r.k,o:r.o};S.cn.proj++;add(S,p.fx,r.k*.85,'Проект: '+p.n);S.w[r.o]=cl((S.w[r.o]||35)+10*r.k);const poor=(S.lvl[r.o]||0)<=minL(S);S.lvl[r.o]=(S.lvl[r.o]||0)+1;if(p.at=='any'&&poor){add(S,{coh:2},1,'Помощ там, където е най-нужно');return true}return false};
export const invest=(S,o)=>{S.mon-=40;S.cn.reg++;S.lvl[o]=(S.lvl[o]||0)+1;S.w[o]=cl((S.w[o]||35)+13);add(S,{coh:1.2,eff:.6},1,'Фонд за областите')};
export const shields=(S,e)=>Object.keys(S.done).filter(i=>PB[i]&&PB[i].tg.some(t=>e.tg.includes(t)||t=='all'));
// ---------- the desk: what comes this quarter
export const PER=4;
export const deal=(S,r=Math.random)=>{const H=[];for(const i of S.next||[])if(!S.gone[i]&&!H.includes(i))H.push(i);S.next=[];const P=CARDS.filter(c=>!c.fo&&!S.gone[c.id]&&!H.includes(c.id)),M={};while(H.length<PER+(S.t%4==1?1:0)&&P.length){const W=P.map(c=>M[c.m]?.25:1);let q=r()*W.reduce((a,b)=>a+b,0),i=0;while((q-=W[i])>0&&i<P.length-1)i++;const c=P.splice(i,1)[0];M[c.m]=1;H.push(c.id)}S.hand=H.map(id=>({id}));for(const id of H)S.gone[id]=1};
const G=.52;// how strong a single decision is
export const fxOf=(c,o)=>{const f={};for(const a in o.fx)f[a]=o.fx[a];return f};
export const decide=(S,h,i)=>{const c=CARD[h.id],o=c.o[i];h.c=i;S.mon=Math.max(0,S.mon-price(S,o));const ob=c.at.startsWith('o:')?c.at.slice(2):'';add(S,o.fx,G,c.n+': „'+o.t+'“',ob);if(o.d)S.que.push({t:S.t+o.d.q,id:c.id,i,at:S.t});meet(S,c.l);if(i==0){S.cn.good++;return null}S.cn.bad++;return note(S,{k:'c',id:c.id,i,l:c.l,h:c.h,terms:c.terms})};
export const meet=(S,l)=>{if(l&&!S.con.includes(l))S.con.push(l);S.yr=S.yr||[];if(l&&!S.yr.includes(l))S.yr.push(l)};
export const note=(S,n)=>{n.t=S.t;n.u=(S.nu=(S.nu||0)+1);S.notes.unshift(n);return n};
// what comes back this quarter. A corrected mistake hurts half as much
export const due=S=>{const L=S.que.filter(q=>q.t<=S.t);S.que=S.que.filter(q=>q.t>S.t);return L.map(q=>{const c=CARD[q.id],o=c.o[q.i],d=o.d,k=q.half?.5:1,fx={};for(const a in d.fx)fx[a]=d.fx[a]<0||a=='def'&&d.fx[a]>0?d.fx[a]*k:d.fx[a];const bad=q.i>0&&Object.entries(d.fx).some(([a,v])=>a!='mon'&&a!='gap'&&(a=='def'?v>0:v<0));const ob=c.at.startsWith('o:')?c.at.slice(2):'';add(S,fx,G,'Последица: '+c.n,ob);if(d.go&&!S.gone[d.go])(S.next=S.next||[]).push(d.go);const n=S.notes.find(n=>n.k=='c'&&n.id==q.id);if(n){n.back=1}return{c,o,d,fx,bad,at:q.at,half:!!q.half,n}})};
// a mistake understood: half of the damage comes back, or the blow that is still on its way is halved
export const repair=(S,n)=>{n.fixed=1;S.cn.fix++;if(n.k=='c'){const q=S.que.find(q=>q.id==n.id&&q.i==n.i);if(q){q.half=1;return'half'}const o=CARD[n.id].o[n.i],F={};for(const f of[o.fx,n.back&&o.d?o.d.fx:{}])for(const a in f)if(a in S.m&&f[a]<0)F[a]=(F[a]||0)-f[a]*.5;add(S,F,G,'Поправена грешка: '+CARD[n.id].n);return'back'}const F={};for(const a in n.fx||{})if(a in S.m&&n.fx[a]<0)F[a]=-n.fx[a]*.5;add(S,F,1,'Поправена грешка: '+(n.x||''));return'back'};
export const undecided=S=>{const L=S.hand.filter(h=>h.c==null);const free=S.un.trust?1:0;L.slice(free).forEach(h=>add(S,{stab:-1.4,eff:-.6},1,'Без решение: '+CARD[h.id].n));for(const h of L){S.gone[h.id]=0}return L.length};
// ---------- blows
export const nextEv=(S,r=Math.random)=>{if(S.t==13&&!S.ev.includes('threat'))return'threat';let L=EVT.filter(e=>!S.ev.includes(e.id)&&e.id!='threat'&&(e.id!='edp'||S.def>3));if(S.def>3.6&&!S.ev.includes('edp')&&S.t>2)return'edp';if(S.t<4)L=L.filter(e=>e.pw<=10&&e.id!='kfor');return L.length?L[Math.floor(r()*L.length)].id:null};
export const hitAx=e=>e.tg.some(t=>['mil','sea','air'].includes(t))?['prot','stab']:e.tg.some(t=>['energy','econ','climate'].includes(t))?['eff','coh']:e.tg.some(t=>['crime','corr','elect','cyber'].includes(t))?['stab','eff']:['coh','stab'];
export const blow=(S,e,right,c,help)=>{const n=shields(S,e).reduce((a,i)=>a+(S.done[i]?.k||1),0);let d=Math.max(0,e.pw+S.t*.3-n*3.2-(right?2.5:0)-(S.ally-50)*.05-(S.un.sh?1.5:0));if(S.un.res)d*=.67;if(help)d*=.5;const h={};hitAx(e).forEach((a,i)=>h[a]=-Math.round(d*(i?.3:.52)*10)/10);const o=e.at.startsWith('o:')?e.at.slice(2):'';add(S,h,1,'Изпитание: '+e.n,o);const best=c==e.ch[0];add(S,c.fx,best?.8:.75,'Реакция: '+e.n,o);meet(S,LE[e.id]);if(best)S.cn.cri++;return{d:Math.round(d),h,best}};
export const budget=(S,b,y)=>{S.dsp=share(b.def);const P=plan(y),ok=S.dsp>=P-.005;add(S,{prot:(b.def-3)*1.5,coh:(b.soc-2)*1.6+(b.edu-1)*.7,eff:(b.inf-2)*1.6+(b.edu-1)*.8,ally:ok?4:-9},1,'Бюджет '+y);S.def=Math.max(0,+(S.def+.55-b.res*.3).toFixed(2));return ok};
export const tick=S=>{const fin=[],inc=income(S);S.mon+=inc;S.run.forEach(r=>r.left--);for(const r of S.run.filter(r=>r.left<=0))fin.push([r,finish(S,r)]);S.run=S.run.filter(r=>r.left>0);const dk=S.un.uni?.5:1;for(const a in S.m)S.m[a]=cl(S.m[a]-Math.max(0,S.m[a]/21-.75)*dk);const w=[];for(const a in S.m)if(S.m[a]<LOW){w.push(a);for(const b in S.m)if(b!=a)S.m[b]=cl(S.m[b]-.5)}if(S.def>3){S.m.stab=cl(S.m.stab-.8)}const av=Object.values(S.m).reduce((a,b)=>a+b,0)/4;for(const o of OBL)S.w[o.id]=cl(S.w[o.id]+(av-S.w[o.id])*.09);S.pop=+(S.pop+(av-46)*.00045).toFixed(3);S.hist.push(index(S));S.t++;return{fin,w,inc}};
// why a dimension fell or rose lately: the strongest entries in the ledger
export const reasons=(S,a,n=4)=>S.led.filter(l=>l.fx[a]&&l.t>=S.t-4).sort((x,y)=>Math.abs(y.fx[a])-Math.abs(x.fx[a])).slice(0,n);
export const index=S=>{const v=Object.values(S.m);return Math.round(.55*Math.min(...v)+.45*v.reduce((a,b)=>a+b,0)/4)};
// Bulgarian marks from 2 to 6
export const mark=p=>p<.5?2:Math.min(6,+(3+(p-.5)/.5*3).toFixed(2));
export const markT=m=>m>=5.5?'Отличен':m>=4.5?'Много добър':m>=3.5?'Добър':m>=3?'Среден':'Слаб';
export const RK=[[0,'Държава на ръба','Долният праг е близо. Следващия път започни от най-слабото измерение.'],[38,'Държава, която се държи','Стои, но всяка буря я клати.'],[50,'Стабилна България','Хората спят спокойно. Още малко баланс.'],[62,'Ефективна България','Парите, хората и съюзите работят заедно.'],[74,'Най-ефективната България','Нито едно измерение не е за сметка на другите. Такава държава другите идват да учат.']];
export const rankOf=n=>RK.filter(r=>n>=r[0]).pop();
