let A=null,mg,sg,vg,on=true,pn=0,str=0;const N=[0,3,5,7,10];const f=n=>146.83*Math.pow(2,n/12);
export function audioStart(){if(A){A.resume?.();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cp=A.createDynamicsCompressor();cp.connect(A.destination);mg=A.createGain();mg.gain.value=.16;sg=A.createGain();sg.gain.value=.5;const d=A.createDelay(1);d.delayTime.value=.38;const fb=A.createGain();fb.gain.value=.34;d.connect(fb);fb.connect(d);mg.connect(cp);mg.connect(d);d.connect(cp);sg.connect(cp);vg=A.createGain();vg.gain.value=1.15;vg.connect(cp);if(!on){mg.gain.value=sg.gain.value=vg.gain.value=0}music()}
export const ctx=()=>A,voiceBus=()=>vg;
// everything can come from a side: where the thing is on the screen
const out=d=>{if(!pn||d!=sg||!A.createStereoPanner)return d;const p=A.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pn));p.connect(d);return p};
export function mute(v){on=v===undefined?!on:!v;if(A){mg.gain.setTargetAtTime(on?.16:0,A.currentTime,.05);sg.gain.setTargetAtTime(on?.5:0,A.currentTime,.05);vg.gain.setTargetAtTime(on?1.15:0,A.currentTime,.05)}return on}
function tone(fr,t,dur,{type='sine',vol=.3,to=null,dest=sg,a=.005}={}){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out(dest));o.start(t);o.stop(t+dur+.02)}
function hiss(t,dur,{vol=.2,fr=1200,q=1,to=null}={}){if(!A)return;const n=A.sampleRate*dur|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=A.createBufferSource();s.buffer=b;const F=A.createBiquadFilter();F.type='bandpass';F.frequency.setValueAtTime(fr,t);if(to)F.frequency.exponentialRampToValueAtTime(to,t+dur);F.Q.value=q;const g=A.createGain();g.gain.value=vol;s.connect(F);F.connect(g);g.connect(out(sg));s.start(t)}
const T=()=>A?A.currentTime:0;
export const S={
 grab(){hiss(T(),.06,{vol:.25,fr:900});tone(220,T(),.07,{vol:.12,to:300})},
 drop(){hiss(T(),.09,{vol:.35,fr:420});tone(150,T(),.09,{type:'triangle',vol:.25,to:90})},
 wood(){tone(420,T(),.05,{type:'triangle',vol:.3,to:240});hiss(T(),.04,{vol:.3,fr:1800})},
 ok(){const u=[0,2,4,5,7,9,11,12][Math.min(7,str++)];[12,16,19,24].forEach((n,i)=>tone(f(n+8+u),T()+i*.065,.5,{type:'triangle',vol:.2}));if(str>3)hiss(T()+.2,.3,{vol:.06,fr:6000})},
 bad(){str=0;tone(196,T(),.22,{type:'sawtooth',vol:.09,to:140});tone(150,T()+.12,.28,{type:'sawtooth',vol:.09,to:100})},
 win(){[0,5,7,12,17,19,24].forEach((n,i)=>tone(f(n+12),T()+i*.1,.9,{type:'triangle',vol:.2}));},
 stamp(){hiss(T(),.12,{vol:.8,fr:180});tone(95,T(),.18,{vol:.6,to:50})},
 tick(){tone(1200,T(),.03,{vol:.08})},
 coin(){tone(1568,T(),.12,{vol:.12});tone(2093,T()+.06,.25,{vol:.12})},
 whoosh(){hiss(T(),.35,{vol:.3,fr:400,to:1800})},
 alarm(){tone(660,T(),.16,{type:'square',vol:.06});tone(520,T()+.18,.2,{type:'square',vol:.06})},
 crash(){hiss(T(),.6,{vol:.8,fr:300,to:80});tone(110,T(),.5,{type:'triangle',vol:.4,to:40})},
 sew(i){tone(f(12+N[i%5]+12*(i/5|0)),T(),.16,{type:'triangle',vol:.12})},
 page(){hiss(T(),.22,{vol:.22,fr:2600,to:900})},
 voice(who,i){const b={owl:330,badger:165,lamb:440,mole:128}[who]||300;tone(b*(1+.22*Math.sin(i*2.7)),T(),.06,{type:who=='badger'?'sawtooth':'triangle',vol:who=='badger'?.05:.09})}};
let nx=0,k=0;function music(){nx=A.currentTime+.2;setInterval(()=>{if(A.state!='running')return;while(nx<A.currentTime+.6){const bar=Math.floor(k/8)%4,root=[0,-4,-2,-5][bar],b=k%8;
 if(b==0){for(const n of[root,root+7,root+12+(bar==0||bar==3?3:4)])tone(f(n),nx,3.6,{type:'sine',vol:.28,a:.9,dest:mg});tone(f(root-12),nx,3.2,{type:'triangle',vol:.35,a:.05,dest:mg})}
 if([0,3,5,6].includes(b)&&Math.random()<.72)tone(f(24+N[Math.random()*5|0]),nx+Math.random()*.02,1.6,{type:'sine',vol:.3,dest:mg});nx+=.46;k++}},150)}
Object.assign(S,{hop(){tone(300,T(),.12,{type:'triangle',vol:.1,to:520})},land(){tone(130,T(),.12,{type:'triangle',vol:.25,to:70});hiss(T(),.08,{vol:.14,fr:300})},step(r){hiss(T(),.05,{vol:r?.1:.065,fr:240+Math.random()*120,q:.8})},splash(v=1){hiss(T(),.4,{vol:.5*v,fr:900,to:300});tone(380,T()+.04,.2,{vol:.12*v,to:900})},thud(v=1){tone(120,T(),.12,{type:'triangle',vol:.3*v,to:60});hiss(T(),.06,{vol:.2*v,fr:260})},boing(){tone(190,T(),.32,{type:'triangle',vol:.24,to:620});tone(620,T()+.14,.22,{type:'triangle',vol:.12,to:240})},poof(){hiss(T(),.28,{vol:.45,fr:1500,to:260});tone(520,T(),.14,{vol:.1,to:180})},bell(f=440,v=.3){[1,2.01,2.76,4.1].forEach((k,i)=>tone(f*k,T(),1.7/(i*.6+1),{type:'sine',vol:v/(i*1.4+1)}))},hum(f=220,v=.1){tone(f,T(),.16,{type:'triangle',vol:v,a:.04})},ratchet(){hiss(T(),.03,{vol:.25,fr:2100,q:3});tone(260,T(),.03,{type:'square',vol:.04})},motor(k=1){tone(58+40*k,T(),.12,{type:'sawtooth',vol:.05,a:.02,to:52+42*k})},squeak(){tone(880,T(),.09,{type:'triangle',vol:.12,to:1320})},whistle(){tone(1750,T(),.16,{vol:.13});tone(2050,T()+.17,.32,{vol:.13})},drum(){tone(92,T(),.22,{type:'triangle',vol:.55,to:48});hiss(T(),.05,{vol:.2,fr:180})},horn(){tone(196,T(),.7,{type:'sawtooth',vol:.08,a:.05});tone(247,T(),.7,{type:'sawtooth',vol:.06,a:.05})},zap(){hiss(T(),.16,{vol:.3,fr:3200,to:700,q:4});tone(1400,T(),.12,{type:'square',vol:.05,to:200})},off(){tone(420,T(),.35,{type:'triangle',vol:.2,to:90})},on(){tone(260,T(),.2,{type:'triangle',vol:.18,to:520})},thunder(){hiss(T(),1.4,{vol:.8,fr:130,to:60});tone(60,T(),1.1,{type:'triangle',vol:.4,to:34})},paper(){hiss(T(),.12,{vol:.25,fr:3200,to:1400})}});
export const musicVol=v=>{if(mg&&on)mg.gain.setTargetAtTime(.16*v,A.currentTime,.4)};

// ---------- sounds that answer to what is touched
let hv=0;const PEN=[0,2,4,7,9,12,14,16,19,21,24];
Object.assign(S,{at(x,fn){pn=x;try{fn()}finally{pn=0}},streak(){return str},
 hov(i=0){const t=T();if(t-hv<.05)return;hv=t;tone(f(24+PEN[((i%11)+11)%11]),t,.13,{type:'triangle',vol:.055})},
 squish(i=0){tone(260+i*22,T(),.1,{type:'triangle',vol:.16,to:420+i*30});hiss(T(),.05,{vol:.12,fr:700})},
 lift(){tone(300,T(),.14,{type:'triangle',vol:.14,to:560});hiss(T(),.07,{vol:.1,fr:2200})},
 slide(v){hiss(T(),.05,{vol:Math.min(.12,.02+v*.0022),fr:900+Math.min(2600,v*26),q:1.4})},
 snap(i=0){hiss(T(),.03,{vol:.4,fr:2600,q:2});tone(180+i*30,T(),.09,{type:'triangle',vol:.3,to:90});tone(f(24+PEN[i%11]),T()+.04,.25,{type:'triangle',vol:.1})},
 near(i=0){tone(f(12+PEN[i%11]),T(),.2,{vol:.07})},
 scrib(){for(let i=0;i<4;i++)hiss(T()+i*.055,.05,{vol:.13,fr:2400+i%2*900,q:2})},
 lever(){hiss(T(),.05,{vol:.4,fr:1500,q:3});tone(150,T()+.05,.16,{type:'triangle',vol:.35,to:70});hiss(T()+.12,.05,{vol:.3,fr:700})},
 ring(){for(const t of[0,.09,.18,.27,.36,.7,.79,.88,.97,1.06])tone(t*10%2<1?1180:1400,T()+t,.08,{type:'triangle',vol:.1})},
 radio(){hiss(T(),.16,{vol:.16,fr:2300,q:1.2});tone(1500,T()+.03,.07,{type:'square',vol:.03})},
 lost(){hiss(T(),.9,{vol:.45,fr:2600,to:500,q:.6});tone(700,T(),.7,{type:'square',vol:.05,to:90})},
 gate(){tone(523,T(),.5,{type:'triangle',vol:.18});tone(784,T()+.07,.6,{type:'triangle',vol:.16});hiss(T(),.4,{vol:.2,fr:900,to:4200})},
 flare(){hiss(T(),.7,{vol:.3,fr:600,to:3400});tone(300,T(),.7,{vol:.12,to:1500})},
 cheer(){for(let i=0;i<9;i++)tone(300+Math.random()*420,T()+Math.random()*.35,.16,{type:'triangle',vol:.06,to:500+Math.random()*500})},
 water(){for(let i=0;i<5;i++)tone(300+Math.random()*500,T()+i*.05,.08,{vol:.08,to:700+Math.random()*500})},
 purr(){for(let i=0;i<5;i++)tone(92,T()+i*.06,.05,{type:'sawtooth',vol:.06})},
 // the little voice of a plush animal, two or three syllables
 chirp(who){const b={owl:360,badger:170,lamb:520,mole:150,dog:230,bunny:560,cat:430,duck:300,mouse:680,sheep:240}[who]||330;for(let i=0;i<3;i++)tone(b*(1+Math.random()*.35),T()+i*.085,.08,{type:who=='badger'||who=='duck'?'sawtooth':'triangle',vol:.08,to:b*(1.1+Math.random()*.4)})}});
const OB={radio:'radio',walkie:'radio',phone:'ring',bell:'bell',clock:'ratchet',engine:'motor',wheels:'ratchet',gear:'ratchet',tow:'motor',ambul:'alarm',cannon:'thunder',sword:'zap',spy:'near',coin:'coin',piggy:'coin',pct:'coin',heart:'drum',drum:'drum',cloud:'thunder',robot:'zap',radar:'near',lock:'lever',key:'lever',stamp:'stamp',page:'paper',scroll:'paper',folder:'page',rulebook:'page',plan:'paper',chart:'sew',home:'wood',tent:'page',crate:'thud',planks:'wood',pile:'thud',bridge:'wood',ladder:'wood',sign:'wood',road:'step',target:'zap',shield:'lever',helmet:'thud',star:'gate',medal:'coin',badge:'coin',dove:'whoosh',orb:'near',globe:'whoosh',flagp:'whoosh',shake:'squish',ball:'boing',buoy:'water',tea:'water',pot:'water',medkit:'snap',plug:'zap',lantern:'on',bed:'poof',bread:'poof',bag:'poof',egg:'squish',dumbbell:'thud',wrench:'ratchet',crew:'cheer',battle:'thunder',soupcart:'water'};
export const objSnd=(k,i=0)=>{if(k&&k[0]=='@')return S.chirp(k.slice(1));const n=OB[k];n=='step'?S.step(1):n=='thud'?S.thud(.8):n=='sew'?S.sew(i):n=='bell'?S.bell(560,.18):n?S[n](i):S.squish(i)};
// a steady sound that follows speed: truck, boat, drone, fire
export function loop(kind){if(!A)return{set(){},stop(){}};const t=T(),g=A.createGain();g.gain.value=0;g.connect(sg);const P={truck:[[42,'sawtooth',.5],[63,'triangle',.7],[21,'square',.18]],boat:[[34,'sawtooth',.45],[51,'triangle',.7]],drone:[[148,'sawtooth',.3],[151.5,'sawtooth',.3],[299,'triangle',.25]]}[kind]||[];const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind=='drone'?1500:420;lp.connect(g);const O=P.map(([f,ty,v])=>{const o=A.createOscillator(),q=A.createGain();o.type=ty;o.frequency.value=f;q.gain.value=v;o.connect(q);q.connect(lp);o.start(t);return[o,f]});const n=A.sampleRate*2|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;s.loop=true;const bf=A.createBiquadFilter();bf.type='bandpass';bf.frequency.value={fire:700,boat:600,drone:2600,truck:300}[kind]||800;const ng=A.createGain();ng.gain.value=kind=='fire'?.5:.12;s.connect(bf);bf.connect(ng);ng.connect(g);s.start(t);let dead=0;
 return{set(k,v=.2){if(dead)return;const t=T();O.forEach(([o,f])=>o.frequency.setTargetAtTime(f*(1+k*1.15),t,.12));bf.frequency.setTargetAtTime(({fire:700,boat:600,drone:2600,truck:300}[kind]||800)*(1+k*.8),t,.15);g.gain.setTargetAtTime(v,t,.15)},stop(){if(dead)return;dead=1;const t=T();g.gain.setTargetAtTime(0,t,.12);O.forEach(([o])=>o.stop(t+.8));s.stop(t+.8)}}}
