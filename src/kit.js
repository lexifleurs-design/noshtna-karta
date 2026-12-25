// Lesson helpers: teachers who talk, tasks, right and wrong answers that the world reacts to, and a self-playing tester.
import {THREE,V,X,S,W,ui,P,TAU,rnd,clamp,damp,lerp,ease,every,stopF,until,sleep,tween,use,unuse,item,spot,delSpot,delItem,arc,goHome,take,release,tag,burst,floorAt,look,placeP,clearWorld,theme,island,eyeP,fwd,shuffle,pickOne,act} from './walk.js';
export * from './walk.js';export * from './folk.js';
import {folk} from './folk.js';
import {prop,place,bake} from './props.js';
import {M as k_M} from './walk.js';
export * from './props.js';
export const R={};ui.kindOf=w=>R.cast?.[w]?.kind;
export function begin(T,m){Object.assign(R,{T,m,i:0,N:0,mist:0,cast:{},names:{...T.cast},U:ui.U,sol:null,tok:0,lk:0});X.sol=()=>R.sol&&R.sol();X.ctl=true;X.dlg=null;X.spk=null;X.goal=null}
export const steps=n=>{R.N=n};
export const step=(h,p)=>{R.i++;ui.path(R.N?(R.ph?R.ph[R.i-1]:R.i==1?1:R.i>=R.N?3:2):null);ui.title(h,p||'',`${R.m.name}${R.N?` · ${R.i} / ${R.N}`:''}`);ui.stat('')};
export const task=p=>{const e=ui.$('#hud p');e.textContent=p||''};
export const pips=(n,N,t='')=>ui.stat(N?`<span class="pp">${Array.from({length:N},(_,i)=>`<i class="${i<n?'y':''}"></i>`).join('')}</span>${t}`:t);
export const goal=o=>{X.goal=o||null};
// ---------- people
export const cast=(id,kind,x,z,o={})=>R.cast[id]=folk(kind,x,z,{look:1,...o});
export function face(o,sec=.55,dl=false){const a=o.g?o.g.position:o.isObject3D?o.getWorldPosition(V(0,0,0)):o,h=o.top?o.top*(o.s||1)*.78:.8,k0=++R.lk;const ty=Math.atan2(P.p.x-a.x,P.p.z-a.z),tp=clamp(Math.atan2(a.y+h-P.p.y-P.h,Math.max(.8,Math.hypot(P.p.x-a.x,P.p.z-a.z))),-.9,.6),y0=P.yaw,p0=P.pitch,d=Math.atan2(Math.sin(ty-y0),Math.cos(ty-y0));const dx=P.p.x-a.x,dz=P.p.z-a.z,dd=Math.hypot(dx,dz)||1,tx=a.x+dx/dd*2.15,tz=a.z+dz/dd*2.15,mvb=o.g&&dd<2.1&&floorAt(tx,tz,P.p.y+.5)>-.1&&Math.abs(floorAt(tx,tz,P.p.y+.5)-P.p.y)<.6,x0=P.p.x,z0=P.p.z;let t=0;every(dt=>{if(R.lk!=k0||dl&&!X.dlg)return false;t+=dt/sec;const k=ease(Math.min(1,t));if(mvb){P.p.x=lerp(x0,tx,k);P.p.z=lerp(z0,tz,k)}P.yaw=y0+d*k;P.pitch=p0+(tp-p0)*k;return t<1})}
const line=(w,t,o={})=>new Promise(res=>{const c=R.cast[w];X.ctl=false;X.spk=c;ui.line(w,R.names[w]||'',t);if(c)c.facep();sleep(0).then(()=>{if(c&&!o.still&&X.dlg&&c.p.distanceTo(P.p)<18)face(c,.55,true)});X.dlg=()=>{if(ui.typing){ui.lFull();return}S.tick();X.dlg=null;X.spk=null;X.ctl=true;ui.line();res()}});
export const say=(w,...ls)=>ls.reduce((p,t)=>p.then(()=>line(w,t)),Promise.resolve());
export const sayStill=(w,...ls)=>ls.reduce((p,t)=>p.then(()=>line(w,t,{still:1})),Promise.resolve());
export const tell=(w,t)=>{if(X.dlg)return;const c=R.cast[w];if(c)c.talk=2.2;ui.line(w,R.names[w]||'',t,true)};
export const cutTo=async f=>{ui.fade(true);await sleep(.45);f();await sleep(.12);ui.fade(false)};
// ---------- praise and mistakes
export const good=(at,w)=>{S.ok();if(at)burst((at.isVector3?at:at.p||at.getWorldPosition(V(0,0,0))).clone().add(V(0,.6,0)),'#ffd98a',18);const c=R.cast[w||R.m.who]||Object.values(R.cast)[0];c&&c.jump();if(!R.co&&Math.random()<.28)ui.flash(pickOne(R.U.good))};
export const miss=(why,w)=>{R.mist++;S.bad();X.shake=.5;w=w||R.m.who;if(!R.cast[w])w=Object.keys(R.cast)[0];why&&tell(w,pickOne(R.U.bad)+' '+why)};
// ---------- doing things
export const press=(at,prompt,o={})=>new Promise(r=>{const u=use(at,prompt,()=>{unuse(u);R.sol=null;if(X.goal==at)X.goal=null;r(u)},o);if(o.goal!==false)X.goal=at;R.sol=()=>({use:u})});
export const hold=(at,prompt,sec,during,o={})=>press(at,prompt,{hold:sec,during,...o});
export const near=(at,r=2.4)=>{const p=at.isVector3?at:at.p||at.position||V(at[0],0,at[1]);X.goal=at.isVector3||at.p||at.isObject3D?at:V(at[0],X.ground(at[0],at[1]),at[1]);R.sol=()=>({go:[p.x,p.z],r:r*.8});return until(()=>Math.hypot(P.p.x-p.x,P.p.z-p.z)<r).then(()=>{X.goal=null;R.sol=null})};
// teacher walks ahead, player follows
export const guide=async(w,x,z,r=3.4)=>{const c=R.cast[w];c.go(x,z,{sp:5});await near(V(x,X.ground(x,z),z),r);c.facep()};
// several things to try, in any order
export const tryAll=(L,o={})=>new Promise(r=>{let n=0;const left=new Set(L);for(const q of L){q.u=use(q.at,q.prompt,async()=>{if(q.busy)return;q.busy=1;const first=left.has(q);await q.f(q);q.busy=0;if(first&&left.delete(q)){n++;o.count!==false&&pips(n,L.length);if(q.once!==false)unuse(q.u);if(!left.size){L.forEach(k=>unuse(k.u));R.sol=null;X.goal=null;r()}else near1()}},{...q.o})}const near1=()=>{X.goal=[...left].filter(q=>!q.busy).sort((a,b)=>dst(a.at)-dst(b.at))[0]?.at};near1();if(o.count!==false)pips(0,L.length);R.sol=()=>{const q=[...left].find(q=>!q.busy);return q?{use:q.u}:null}});
const dst=a=>{const p=a.isVector3?a:a.isObject3D?a.getWorldPosition(V(0,0,0)):a.p;return Math.hypot(p.x-P.p.x,p.z-P.p.z)};
// one right answer among several real things in the world
export const choose=(L,o={})=>new Promise(r=>{for(const q of L)q.u=use(q.at,q.prompt||'Избери',async()=>{if(R.lockC)return;if(q.ok){L.forEach(k=>unuse(k.u));R.sol=null;X.goal=null;good(q.at,o.who);await q.f?.(q);r(q)}else{R.lockC=1;miss(q.why||o.why,o.who);await q.f?.(q);if(o.keep===false){unuse(q.u)}R.lockC=0;L.filter(k=>k.ok).forEach(k=>{if((o.n=(o.n||0)+1)>1)X.goal=k.at})}},{...q.o});R.lockC=0;R.sol=()=>({use:L.find(q=>q.ok).u})});
// carry things to where they belong. items: thing objects with .key .why ; to: {key:spot}
export const deliver=({items,to,put,bad,need,who,stack=true,eat,quiet,sc=1})=>new Promise(res=>{let n=0;const N=need||items.filter(t=>to[t.key]).length;pips(0,N);const near1=()=>{const t=P.item;if(t&&items.includes(t))X.goal=t.err&&to[t.key]?to[t.key]:null;else{const q=items.filter(k=>k.on&&!k.held&&to[k.key]).sort((a,b)=>dst(a.g)-dst(b.g))[0];X.goal=q?q.g:null}};const w=every(near1);
 for(const k in to){const s=to[k];s.key=k;s.n=0;s.f=async t=>{if(!t||s.busy)return;if(t.key!==k){t.err=(t.err||0)+1;miss(t.why,who);goHome(t);bad?.(t,s);return}t.on=false;const p=s.at?s.at(s.n,t):s.p.clone().add(V(((s.n%3)-1)*.55,.02+Math.floor(s.n/3)*.02,(s.n%2)*.3));s.n++;const e=eyeP().add(fwd().multiplyScalar(.9));release(t,e.x,e.y-.4,e.z);t.still=true;t.tag&&(t.tag.hide=true);S.whoosh();await arc(t.g,p,1.4,.55,3);S.drop();quiet?S.ok():good(p,who);if(eat){delItem(t)}else if(sc!=1)t.g.scale.multiplyScalar(sc);if(t.ok&&!put)tell(who||R.m.who,t.ok);n++;pips(n,N);await put?.(t,s,n);if(n>=N){stopF(w);R.sol=null;X.goal=null;items.forEach(q=>{q.on=false});for(const j in to)to[j].on=false;res()}}}
 R.sol=()=>{const t=P.item;if(t)return items.includes(t)&&to[t.key]?{put:to[t.key]}:{drop:1};const q=items.find(k=>k.on&&!k.held&&to[k.key]);return q?{take:q}:null}});
export const wrongMove=()=>{// used by the tester: carry the wrong thing or press the wrong answer
 const a=X.uses.filter(u=>u.on),b=X.spots.filter(s=>s.on),c=X.items.filter(t=>t.on&&!t.held);return{a,b,c}};
export const ringAt=(x,z,n,r,a0=0,a1=TAU)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*(n>1?i/(a1-a0>6.2?n:n-1):0);return[x+Math.cos(a)*r,z+Math.sin(a)*r]});
export const wrap=(t,n=26)=>{let L=[''];for(const w of t.split(' ')){if((L[L.length-1]+' '+w).trim().length>n)L.push('');L[L.length-1]=(L[L.length-1]+' '+w).trim()}return L.join('\n')};
// a row of glowing stitches between two points
export function stitches(a,b,c='*#ffcf7a',par=X.live){const n=Math.max(2,Math.round(a.distanceTo(b)/.55)),im=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.05,.28,3,8).rotateX(Math.PI/2),k_M(c),n),m=new THREE.Matrix4(),e=new THREE.Euler(0,Math.atan2(b.x-a.x,b.z-a.z),0);im.frustumCulled=false;for(let i=0;i<n;i++){const q=(i+.5)/n,x=lerp(a.x,b.x,q),z=lerp(a.z,b.z,q);m.makeRotationFromEuler(e).setPosition(x,Math.max(-.2,X.ground(x,z))+.12+(a.up||0),z);im.setMatrixAt(i,m)}im.count=0;par.add(im);im.userData.n=n;return im}
// ---------- the tester plays by itself with real walking
export async function autoMove(G,{walk=true}={}){const K=X.K;if(![P.p.x,P.p.y,P.p.z,P.yaw,P.pitch].every(isFinite))console.error('NAN '+R.m.id+' step '+R.i+' '+document.querySelector('#hud p').textContent);if(X.dlg){X.dlg();await G.step(1,.04);return'dlg'}if(R.bd&&R.bd()){await G.step(1,.04);return'bd'}let s=R.sol&&R.sol();if(s&&!s.do&&!s.go&&!s.use&&!s.take&&!s.put&&!s.drop)s=null;if(!s){await G.step(6,.05);return'idle'}
 if(s.do){s.do();await G.step(4,.04);return'do'}if(s.drop){X.dropItem?.();await G.step(4,.04);return'drop'}
 const o=s.use?s.use.at:s.take?s.take.g:s.put?s.put.p:null;const at=()=>s.go?V(s.go[0],0,s.go[1]):o.isVector3?o:o.isObject3D?o.getWorldPosition(V(0,0,0)):o.p;const r=s.go?(s.r||1.6):s.use?s.far?99:s.use.r>5?5.6:Math.min(1.7,(s.use.r||2.5)*.75):s.take?1.5:s.put.r>3?s.put.r*.7:Math.min(1.9,s.put.r+.4);
 let t=0,st=0,side=1,lx=P.p.x,lz=P.p.z;const far=()=>{const a=at();return Math.hypot(a.x-P.p.x,a.z-P.p.z)};K.ShiftLeft=1;
 while(far()>r&&t<900){const a=at();look(a.x,a.z);if(X.dlg)break;X.bot=st>0?[side,-.25]:[0,-1];if(st>0)st--;await G.step(1,.04);t++;if(t%14==0){if(Math.hypot(P.p.x-lx,P.p.z-lz)<.5){st=12;side=Math.random()<.5?-1:1;if(Math.random()<.4)K.Space=1}lx=P.p.x;lz=P.p.z}if(!walk&&t>3){const a=at();P.p.set(a.x+1,Math.max(0,X.ground(a.x+1,a.z))+.5,a.z);break}}
 X.bot=null;K.ShiftLeft=0;if(t>=900){console.error('STUCK '+R.m.id+' step '+R.i+' at '+[P.p.x.toFixed(1),P.p.z.toFixed(1)]+' to '+[at().x.toFixed(1),at().z.toFixed(1)]+' '+(s.use?(typeof s.use.prompt=='string'?s.use.prompt:'fn'):s.take?s.take.name:s.put?'put '+s.put.label:'go'));const a=at();P.p.set(a.x,X.ground(a.x,a.z)+.6,a.z+1.2)}
 if(s.go){await G.step(2,.04);return'go'}if(X.dlg)return'dlg';const a=at();look(a.x,a.z,a.y+.7);await G.step(2,.04);if(R.sol==null)return'gone';
 const want=s.use||s.take||s.put;if(X.foc!=want){R.miss_=(R.miss_||0)+1;if(R.miss_>6){console.error('NOFOCUS '+R.m.id+' step '+R.i+' want '+(want.name||want.label||want.prompt)+' got '+(X.foc&&(X.foc.name||X.foc.label||X.foc.prompt))+' '+JSON.stringify({p:P.p.toArray().map(v=>+v.toFixed(2)),a:at().toArray().map(v=>+v.toFixed(2)),ctl:X.ctl,dlg:!!X.dlg,item:P.item&&P.item.name,on:want.on,held:want.held,yaw:+P.yaw.toFixed(2),inv:X.items.includes(want),uses:X.uses.includes(want)}));R.miss_=0;X.foc=want}else{P.p.x+=rnd(-.5,.5);P.p.z+=rnd(-.5,.5);await G.step(2,.04);return'nofocus'}}R.miss_=0;
 if(s.use&&s.use.hold&&!s.tap){K.KeyE=1;let q=0;while(q++<s.use.hold/.04+8&&X.uses.includes(s.use)&&(!s.stop||!s.stop()))await G.step(1,.04);K.KeyE=0;await G.step(1,.04);return'hold'}
 if(s.when){let q=0;while(q++<90&&!(R.beat&&R.beat()))await G.step(1,.03)}act(s.alt?1:0);await G.step(3,.04);return s.use?'use':s.take?'take':'put'}

// rain that follows the player
export function rain(n=420){const g=new THREE.BufferGeometry(),a=new Float32Array(n*6),L=Array.from({length:n},()=>[rnd(-13,13),rnd(0,13),rnd(-13,13),rnd(13,19)]);g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.LineBasicMaterial({color:'#a9bdd8',transparent:true,opacity:0,fog:false}),o=new THREE.LineSegments(g,m);o.frustumCulled=false;X.live.add(o);const r={on:1,o};every(dt=>{m.opacity=damp(m.opacity,r.on?.42:0,2,dt);if(!r.on&&m.opacity<.01){X.live.remove(o);return false}L.forEach((q,i)=>{q[1]-=q[3]*dt;if(q[1]<0){q[1]+=13;q[0]=rnd(-13,13);q[2]=rnd(-13,13)}const x=P.p.x+q[0],y=P.p.y-1+q[1],z=P.p.z+q[2];a.set([x,y,z,x+.06,y+.42,z],i*6)});g.attributes.position.needsUpdate=true});return r}
export const killTags=L=>{for(const g of L){for(const t of[...X.tags]){let a=t.at;while(a&&a.isObject3D){if(a==g){t.kill();break}a=a.parent}}}};
