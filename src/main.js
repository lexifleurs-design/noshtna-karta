import {Ctx,Card,Thing,H,initHand,updateHand,V,THREE,W,TY,S,ui,burst,tween,screenOf,felt,mat,mesh} from './engine.js';
import {buildWorld,updateWorld,resize,own,SEC,H as HT} from './world.js';
import {btn} from './parts.js';
import {spinBlds} from './build.js';
import {empire,E,openMap} from './empire.js';
import {setPile} from './core.js';
import {loadCraft} from './core.js';
import {audioStart,mute} from './audio.js';
import {voice,has as hasVoice} from './voice.js';
import {UI} from './ui_text.js';
import {NOS} from './content_nos.js';
import {OOS} from './content_oos.js';
import {GS} from './content_gs.js';
import {ISL} from './geo.js';
import {initWalk,resizeWalk,stepWalk,initInput,clearWorld,X,P,act as actWalk} from './walk.js';
import {begin,R,autoMove} from './kit.js';
import {LES} from './les/index.js';
import {state,stateBook} from './state.js';
import {quiz,qMeta} from './quiz.js';
import {fresh} from './rules.js';
import {QS,W1,known,where} from './words.js';
// Всеки нов файл = нов обект тук. lang решава езика на играта.
const TOPICS=[NOS,OOS,GS];const slots=ISL.length;
let T=NOS,sv={},hub=null,gen=0;const KEY='nightmap1';
const total=()=>TOPICS.reduce((a,t)=>{const s=sv[t.id];return a+(s?Object.values(s.d||{}).reduce((x,y)=>x+y,0)+(s.f||0):0)},0);
const load=()=>{try{sv=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){sv={}}},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
const st=()=>sv[T.id]||(sv[T.id]={d:{},b:[]});
const power=()=>Object.values(st().d).reduce((a,b)=>a+b,0)+(st().f||0);
const colors={};const cols=()=>{T.missions.forEach(m=>colors[m.sec]=m.color);colors[T.final.sec]=T.final.color};
const leave=()=>{if(!X.on)return;X.on=false;X.unl=true;try{document.exitPointerLock?.()}catch(e){}ui.walk(false);R.sol=null;X.dlg=null;clearWorld();X.pause=false};
const stop=()=>{gen++;leave();pause=0;ui.closeSheet?.();ui.closeRes?.();ui.cut?.();ui.hush();ui.ask('');ui.stat('');for(const c of[...Ctx.all])c.kill();H.free=null;H.onEmpty=null;H.custom=null;H.hide=false;W.U.hot.value=0;W.setMood('night');W.flick=false;ui.title('');ui.fade(false)};
const inLand=()=>X.on&&(R.m.id=='state'||R.m.q);const curB=()=>inLand()?stateBook(sv):[...T.book,...(T.lang=='bg'?stateBook(sv).slice(1,3):[])];const bookT=()=>ui.book(curB());const bookW=()=>{if(X.on){if(!ui.bookOpen()){X.unl=true;try{document.exitPointerLock?.()}catch(e){}}ui.book(curB());if(!ui.bookOpen()){X.unl=false;X.lock()}}else bookT()};
// ---------- atlas
function atlas(first){stop();T.missions.forEach(m=>own(m.sec,'#fff',0));own(9,'#fff',0);W.atlasT=1;W.reliefT=0;if(first)W.setCam([-.7,3.1,3.7],[-1.45,1.25,-.5]);else W.setCam([0,3.5,3.6],[0,1,-.25]);ui.lang(UI[T.lang]);voice.lang(T.lang);ui.titleScreen(!!first);W.lines.forEach(l=>l.set('off',''));const c=hub=new Ctx();const U=UI[T.lang];
 ui.btn({file:null,back:null,book:false});if(first){ui.btn({book:false});const s=ui.$('#start');s.onclick=()=>{audioStart();S.page();ui.titleScreen(false);show()}}else show();
 for(let i=0;i<slots;i++){const t=TOPICS.find(q=>q.isl==i),[x,z,r]=ISL[i];if(i==6)continue;if(!t){const p=W.puff();const s=1.2+r*1.1;p.scale.setScalar(s);p.position.set(x,TY+.3,z);p.rotation.x=-.5;c.add(p);const ph=i*1.3;c.every(()=>{p.position.y=TY+.3+Math.sin(c.t*1.1+ph)*.03;p.position.x=x+Math.sin(c.t*.5+ph)*.04})}}
 function show(){W.setCam([0,3.5,3.6],[0,1,-.25]);ui.title(U.pick,U.pickSub,U.game);if(total())ui.stat(`${U.power}: <b>${total()}</b>`);
  for(let i=0;i<slots;i++){const t=TOPICS.find(q=>q.isl==i),[x,z,r]=ISL[i];if(i==6)continue;if(t){const k=new Card(t.title,{w:2.0,h:.62,style:'gold'});k.click=()=>{S.wood();T=t;enter()};k.text=`${t.sub} · ${UI[t.lang].lang}${sv[t.id]?` · ${UI[t.lang].empire} ${Object.keys(sv[t.id].d||{}).length} / ${t.missions.length}`:''}`;c.add(k);k.at(x,TY+1.6,z+.1).go(x,TY+.34,z+.1).rot(.6,0,0,true);c.hint=()=>({click:k})}else{const k=new Card(U.wait,{w:.98,h:.28,style:'grey'});k.hit=null;c.add(k);k.at(x,TY+1.4,z+.42).go(x,TY+.3,z+.42).rot(.6,0,0,true)}}
  {const L=sv.land,k=new Card(L?L.name:'Твоята държава',{w:2.5,h:.66,style:'green'});k.text=L?`${L.fin?'управлявай нататък':`година ${Math.floor(L.y/4)+1} от 4`} · думи: ${known(sv).size} от ${Object.keys(W1).length}`:'Стани начело. Думите от темите отключват задачите.';k.click=()=>{S.wood();enterLand()};c.add(k);k.at(-.15,TY+1.8,1.72).go(-.15,TY+.36,1.72).rot(.6,0,0,true)}
  if(total()||sv.land){const b=btn(c,U.reset,2.25,TY+.2,1.62,async()=>{const v=await ui.result({k:U.game,h:U.resetQ,btns:[[U.no,0],[U.yes,1]]});if(v){sv={_s:sv._s,_q:sv._q,_v:sv._v,_k:sv._k};save();atlas()}},{w:1.35,h:.34,style:'wood'})}}}
// ---------- the country: everything learned is used here
async function enterLand(){if(!sv.land){const n=await ui.name({k:'Нова държава',h:'Как се казва твоята държава?',p:'Тя ще има осем министри, четири страни и един стратег: ти.',v:'Кадифия',ok:'Поемам властта'});if(!n)return;sv.land=fresh(n);save()}T=TOPICS.find(t=>t.lang=='bg');S.whoosh();landScene()}
async function landScene(q={}){stop();ui.lang(UI.bg);voice.lang('bg');const g=gen;if(!await begW(g))return;const run=await state({sv,save,home:()=>atlas(),at:q.at,won:q.won,quiz:n=>quizPlay(n),learn:id=>{const w=where(id);if(w.q)quizPlay(w.q);else{T=TOPICS.find(t=>t.id==w.land[0]);cols();const m=T.missions.find(m=>m.id==w.land[1]);m?walkPlay(m):empireScene()}},fresh:()=>{const n=sv.land.name;sv.land=fresh(n);sv.land.seen=1;save();landScene()}});ui.btn({book:true,back:{t:ui.U.pause,f:pauseMenu},map:()=>{X.map?E.close():E.map()}});await warm();if(g!=gen)return;ui.fade(false);if(!sv._k){X.unl=true;try{document.exitPointerLock?.()}catch(e){}await ui.sheet({k:ui.U.game,h:ui.U.how,goal:'Ти управляваш държава от плюш и глина. Даваш задачи, учиш думи и посрещаш ударите.',learn:ui.U.howL,ok:ui.U.ready});if(g!=gen)return;sv._k=2;save();X.unl=false;X.lock()}X.pause=false;await run()}
async function quizPlay(n){stop();ui.lang(UI.bg);voice.lang('bg');const g=gen,L=quiz(n),M=qMeta(n);if(!await begW(g))return;begin(M.T,M.m);R.N=3;R.ph=L.ph;L.build();ui.path(0);ui.btn({book:true,back:{t:ui.U.pause,f:pauseMenu}});await warm();if(g!=gen)return;ui.fade(false);X.pause=false;await L.run();if(g!=gen)return;ui.path(4);X.goal=null;X.ctl=false;S.win();const s=R.mist<=1?3:R.mist<=4?2:1,first=!(sv.q&&sv.q[n]);(sv.q||(sv.q={}))[n]=Math.max(sv.q[n]||0,s);save();X.unl=true;try{document.exitPointerLock?.()}catch(e){}X.pause=true;const Q=QS[n-1];await ui.learned({k:'Въпрос '+n,h:Q.t,stars:s,list:Q.o,src:Q.lec?'По лекциите от дисциплина 1210 „Глобална сигурност и геополитика“.':'Обща справка. Сред файловете още няма лекция по този въпрос.',extra:`Нови думи: <b>${Q.w.map(w=>w.t).join(', ')}</b>`,btns:[['Обратно в държавата',1]]});if(g!=gen)return;landScene({at:n,won:first})}
async function enter(){S.whoosh();stop();cols();ui.lang(UI[T.lang]);voice.lang(T.lang);empireScene()}
// ---------- the empire island: everything starts and ends here
const begW=async g=>{X.sens=sv._s||1;X.on=true;X.pause=true;X.unl=false;X.wantLock=true;X.had=false;X.lock();ui.fade(true);ui.title('');ui.btn({book:false});await wait(420);if(g!=gen)return false;clearWorld();ui.walk(true);X.onUnlock=()=>{if(!X.unl)pauseMenu()};return true};
const warm=async()=>{for(let i=0;i<4;i++)stepWalk(.03);if(!man){W.r.compile(X.scene,X.cam);W.r.render(X.scene,X.cam);await wait(60)}};
async function empireScene({won=null,from=null}={}){stop();const g=gen;if(!await begW(g))return;const U=ui.U;const run=await empire({T,st,save,go:m=>walkPlay(m),won,from,home:()=>atlas(),land:sv.land&&T.lang=='bg'?()=>landScene():null,power});const back={t:U.pause,f:pauseMenu};ui.btn({book:true,back,map:()=>{X.map?E.close():E.map()}});await warm();if(g!=gen)return;ui.fade(false);if(!sv._k){X.unl=true;try{document.exitPointerLock?.()}catch(e){}await ui.sheet({k:U.game,h:U.how,goal:U.howP,learn:U.howL,ok:U.ready});if(g!=gen)return;sv._k=2;save();X.unl=false;X.lock()}X.pause=false;await run()}
const say=(w,t)=>ui.say(w,T.cast[w],t);
ui.onTalk=w=>{if(W.off[w])W.off[w].talk=.12};
// ---------- walking into a case
const wait=ms=>man?Promise.resolve():new Promise(r=>setTimeout(r,ms));
const pow=()=>power();
async function pauseMenu(){if(X.map){E.close();return}if(!X.on||X.pause||ui.sheetOpen||ui.resOpen||ui.bookOpen())return;const emp=R.m.id=='empire'||R.m.id=='state';X.pause=true;X.unl=true;try{document.exitPointerLock?.()}catch(e){}const g=gen;const v=await ui.pause({back:emp?ui.U.world:R.m.q?'Към държавата':ui.U.back,qual:{get:()=>sv._q||0,set:i=>{sv._q=i;save();quality(true)}},toggles:[[ui.U.sound,()=>sndOn,()=>ui.$('#bSnd').onclick({currentTarget:ui.$('#bSnd')})],...(hasVoice()?[[ui.U.voice,()=>!!sv._v,()=>ui.$('#bVoc').onclick({currentTarget:ui.$('#bVoc')})]]:[])],k:R.m.name,sens:X.sens||1,onSens:q=>{X.sens=q;sv._s=q;save()}});if(g!=gen)return;X.pause=false;if(v){X.unl=false;X.lock()}else emp?atlas():R.m.q?landScene({at:R.m.q}):empireScene({from:R.m})}
async function walkPlay(m){stop();const U=UI[T.lang],g=gen,L=LES[T.id][m.id];if(!await begW(g))return;begin(T,m);R.N=L.N;R.ph=L.ph;L.build();ui.path(0);ui.btn({book:true,back:{t:U.pause,f:pauseMenu}});await warm();if(g!=gen)return;ui.fade(false);X.pause=false;
 await L.run();if(g!=gen)return;ui.path(4);X.goal=null;X.ctl=false;S.win();const s=R.mist<=2?3:R.mist<=6?2:1,fin=m==T.final,first=fin?!st().f:!st().d[m.id];if(fin)st().f=Math.max(st().f||0,R.lands||9);else st().d[m.id]=Math.max(st().d[m.id]||0,s);save();X.unl=true;try{document.exitPointerLock?.()}catch(e){}X.pause=true;
 ui.cap('');const pw=power();const v=await ui.learned({k:`${T.sec[m.sec]} · ${fin?T.finK||U.years:U.won}`,h:fin?T.ranks.filter(q=>pw>=q[0]).pop()[1]:U.stars[s-1],stars:s,list:L.learn,src:T.src,think:L.think,extra:`${fin?`${U.lands}: <b>${R.lands||9} / 9</b> · `:''}${U.power}: <b>${pw}</b> · ${U.mist}: ${R.mist}`,btns:[...(first?[[U.build,1]]:[[U.back,1],[U.again,2]]),...(sv.land&&T.lang=='bg'?[['Към моята държава',3]]:[])]});if(g!=gen)return;if(v==3){landScene();return}
 if(v==2){walkPlay(m);return}empireScene(first?{won:m,from:m}:{from:m})}
// ---------- loop and keys
const reA=()=>{resize();resizeWalk(innerWidth/innerHeight)};
// picture quality: the game first gives up soft extras (plush pile, grass, shadow size) and only then a little sharpness, never below a clear picture
const dpr=()=>devicePixelRatio||1,area=()=>innerWidth*innerHeight;let lv=0;const LV=[{r:1,s:2048,p:1,g:1},{r:1,s:1024,p:1,g:1},{r:1,s:1024,p:0,g:1},{r:.85,s:1024,p:0,g:.4},{r:.72,s:1024,p:0,g:0}];
function applyQ(){const L=LV[lv],top=sv._q==1?Math.min(dpr(),2):Math.min(dpr(),1.75,Math.max(1,Math.sqrt(3.4e6/area())));W.q=Math.max(.7,top*L.r);X.q=lv>2?.7:.9;setPile(!!L.p);X.gq=L.g;for(const l of[W.L.lamp,X.sunL])if(l.shadow.mapSize.width!=L.s){l.shadow.mapSize.set(L.s,L.s);l.shadow.map?.dispose();l.shadow.map=null}reA()}
function quality(user){if(user)lv=sv._q==2?4:0;applyQ()}
let sndOn=true;let qk='h';let last=0,acc=[],man=false,dry=new URLSearchParams(location.search).has('dry');function frame(dt){if(X.on){const o=ui.bookOpen()||ui.sheetOpen||ui.resOpen;if(o&&!X.pause){for(const k in X.K)X.K[k]=0}if(!X.pause&&!o){stepWalk(dt);const nl=!man&&document.pointerLockElement!=ui.$('#c')&&!X.dlg&&!ui.sheetOpen;X.nlT=nl?(X.nlT||0)+dt:0;ui.cap(X.nlT>1.4?(X.noPL?ui.U.dragHint:ui.U.lookHint):'')}else ui.cap('');W.r.toneMappingExposure=X.exp||1;return}if(!pause&&!ui.bookOpen()){for(const c of[...Ctx.all])c.tick(dt)}updateHand(dt);spinBlds(dt);updateWorld(dt)}
function loop(t){if(!man)requestAnimationFrame(loop);const raw=(t-last)/1000,dt=Math.min(.05,raw||.016);last=t;const k2=X.on?'w':'h';if(k2!=qk){qk=k2;acc=[]}frame(dt);if(X.grass)X.grass.visible=(X.gq??1)>0;if(dry){(X.on?X.scene:W.scene).updateMatrixWorld()}else X.on?W.r.render(X.scene,X.cam):W.r.render(W.scene,W.cam);
 if(document.visibilityState=='visible'&&!dry&&!sv._q){acc.push(raw);if(acc.length>=70){const a=acc.slice(10).sort((x,y)=>x-y)[30];acc=[];if(a>.027&&lv<LV.length-1){lv=Math.min(LV.length-1,lv+(a>.06?2:1));applyQ()}}}}
addEventListener('keydown',e=>{if(ui.sheetOpen&&e.code!='Tab')return;if(e.code=='Tab'){e.preventDefault();if(e.repeat)return;if(!ui.$('#bBook').hidden&&!ui.$('#ttl').classList.contains('on')&&!ui.resOpen)bookW();return}if(ui.bookOpen()){if(e.code=='Escape')bookW();return}if(X.on){if(e.code=='KeyM'&&ui.onMap&&!ui.resOpen&&!X.pause){ui.onMap();return}if(e.code=='Escape'&&!ui.resOpen&&!ui.sheetOpen)pauseMenu();return}if(e.code=='Escape'){ui.onBack?.();return}if(e.code=='Space'&&!ui.resOpen){e.preventDefault();ui.onFile?.();return}});
async function boot(){load();ui.lang(UI[T.lang]);voice.lang(T.lang);const U=UI[T.lang];const cv=ui.$('#c');try{const g=document.createElement('canvas').getContext('webgl2');if(!g)throw 0}catch(e){ui.$('#load').innerHTML=`<p style="max-width:700px;padding:20px">${U.gl}</p>`;return}
 try{await Promise.all([document.fonts.load('700 40px Philosopher','ДбRa'),document.fonts.load('400 40px Philosopher','ДбRa')])}catch(e){}
 const bar=ui.$('#load .bar i');await loadCraft();W.q=1;await buildWorld(cv,k=>{bar.style.width=k*100+'%'});initWalk();quality(true);addEventListener('resize',applyQ);initHand(cv);initInput(cv);
 ui.$('#bBook').onclick=e=>{e.currentTarget.blur();bookW()};ui.$('#bFile').onclick=e=>{e.currentTarget.blur();ui.onFile?.()};ui.$('#bBack').onclick=e=>{e.currentTarget.blur();ui.onBack?.()};voice.init((h,on)=>{const b=ui.$('#bVoc');b.hidden=!h;b.classList.toggle('off',!on)},!!sv._v);ui.$('#bVoc').onclick=e=>{e.currentTarget.blur();sv._v=voice.toggle()?1:0;save()};ui.$('#bSnd').onclick=e=>{e.currentTarget.blur();audioStart();sndOn=mute();ui.$('#bSnd').classList.toggle('off',!sndOn)};
 ui.$('#bMap').onclick=e=>{e.currentTarget.blur();ui.onMap?.()};atlas(true);const Q=new URLSearchParams(location.search);if(dry)window.G=api;if(Q.has('test')){man=true;W.q=+(Q.get('q')||.6);reA();window.G=api}else{for(let i=0;i<3;i++)frame(.05)}W.r.compile(W.scene,W.cam);W.r.render(W.scene,W.cam);ui.$('#load').classList.add('off');setTimeout(()=>ui.$('#load').remove(),700);if(!man)requestAnimationFrame(loop);document.body.dataset.ready=1}
// test hooks, only with ?test
const api={X,P,R,LES,async chaosW(){if(X.dlg||!X.ctl){return autoMove(api)}const V3=THREE.Vector3;const c=[...X.uses.filter(u=>u.on&&(!P.item||u.carry)),...(P.item?X.spots.filter(s=>s.on):X.items.filter(t=>t.on&&!t.held))];if(!c.length)return autoMove(api);const u=c[Math.random()*c.length|0],o=u.item?u.g:u.at&&!X.spots.includes(u)?u.at:u.p,q=o.isVector3?o:o.isObject3D?o.getWorldPosition(new V3()):o.p;P.p.set(q.x+(Math.random()-.5),Math.max(X.ground(q.x,q.z),P.p.y-.5)+.4,q.z+1.3);P.v.set(0,0,0);X.foc=u;P.yaw=Math.atan2(P.p.x-q.x,P.p.z-q.z);if(u.hold){X.K.KeyE=1;await api.step(4+Math.random()*40|0,.04);X.K.KeyE=0}else{const f=X.foc;api.actW(u,Math.random()<.4)}await api.step(4,.04);return'chaos'},actW(u,alt){X.foc=u;actWalk(alt)},land:q=>landScene(q),quiz:n=>quizPlay(n),newLand(n){sv.land=fresh(n||'Кадифия');save()},walk:id=>walkPlay(id=='final'?T.final:T.missions.find(m=>m.id==id)),auto:(o)=>autoMove(api,o),W,H,Ctx,ui,T:()=>T,sv:()=>sv,emp:(o={})=>empireScene({won:o.won?T.missions.concat(T.final).find(q=>q.id==o.won):null}),E,topic:id=>{T=TOPICS.find(t=>t.id==id);cols()},tween,enter,atlas,set(s){sv=s;save()},
 async step(n=1,dt=.04){for(let i=0;i<n;i++){frame(dt);(X.on?X.scene:W.scene).updateMatrixWorld();if(i%2==0)await Promise.resolve();if(i%6==0)await new Promise(r=>setTimeout(r,0))}},render(){X.on?W.r.render(X.scene,X.cam):W.r.render(W.scene,W.cam)},
 hint(){for(const c of[...Ctx.all].reverse()){if(c.hint){const h=c.hint();if(h)return h}}return null},
 px(p){const q=screenOf(p);return[(q[0]/W.cam.aspect+1)/2*innerWidth,(1-q[1])/2*innerHeight]},
 hpx(){const h=api.hint();if(!h)return null;if(Array.isArray(h))return{a:api.px(h[0].g.position),b:api.px(h[1].pos),t:h[0].text};if(h.click)return{a:api.px(h.click.g.position),t:h.click.text};return null},
 chaos(){const cs=[...Ctx.all].reverse();for(const c of cs){const th=c.th.filter(t=>t.en&&(t.drag||t.click)),sl=c.slots.filter(s=>s.on);if(!th.length)continue;const t=th[Math.random()*th.length|0];if(t.drag&&sl.length){sl[Math.random()*sl.length|0].take(t);return 1}if(t.click){t.click(t);return 1}}return 0},
 act(){const h=api.hint();if(!h)return 0;if(Array.isArray(h)){h[1].take(h[0]);return 1}if(h.click){h.click.click?.(h.click);return 1}if(h.steer!==undefined){H.ndc.x=h.steer/6.2;return 2}if(h.look){const q=screenOf(h.look);H.ndc.set(q[0]/W.cam.aspect,q[1]);return 2}if(h.place){H.free(...h.place);return 1}return 0}};
boot();
