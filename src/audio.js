// All sounds are made here from the materials of the world: felt, clay, wood, paper, water and a small kalimba. No beeps.
let A=null,mg,sg,vg,rv,on=true,pn=0,str=0;const N=[0,3,5,7,10],MV=.13,SV=.8,VV=1.5;const f=n=>146.83*Math.pow(2,n/12);
export function audioStart(){if(A){if(A.state=='suspended')A.resume?.();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cp=A.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=4;cp.attack.value=.004;cp.release.value=.18;cp.connect(A.destination);mg=A.createGain();mg.gain.value=MV;sg=A.createGain();sg.gain.value=SV;const d=A.createDelay(1);d.delayTime.value=.38;const fb=A.createGain();fb.gain.value=.3;d.connect(fb);fb.connect(d);mg.connect(cp);mg.connect(d);d.connect(cp);
 const soft=A.createBiquadFilter();soft.type='lowpass';soft.frequency.value=7600;soft.Q.value=.3;sg.connect(soft);soft.connect(cp);
 // a small room, so that nothing sounds glued to the ear
 rv=A.createConvolver();const L=A.sampleRate*.42|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);let y=0;for(let i=0;i<L;i++){y+=((Math.random()*2-1)-y)*.35;q[i]=y*Math.pow(1-i/L,3.2)}}rv.buffer=ir;const rg=A.createGain();rg.gain.value=.16;soft.connect(rv);rv.connect(rg);rg.connect(cp);
 vg=A.createGain();vg.gain.value=VV;vg.connect(cp);if(!on){mg.gain.value=sg.gain.value=vg.gain.value=0}music()}
export const ctx=()=>A,voiceBus=()=>vg;
// everything can come from a side: where the thing is on the screen
const out=d=>{if(!pn||d!=sg||!A.createStereoPanner)return d;const p=A.createStereoPanner();p.pan.value=Math.max(-.7,Math.min(.7,pn));p.connect(d);return p};
export function mute(v){on=v===undefined?!on:!v;if(A){mg.gain.setTargetAtTime(on?MV:0,A.currentTime,.05);sg.gain.setTargetAtTime(on?SV:0,A.currentTime,.05);vg.gain.setTargetAtTime(on?VV:0,A.currentTime,.05)}return on}
function tone(fr,t,dur,{type='sine',vol=.3,to=null,dest=sg,a=.005}={}){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out(dest));o.start(t);o.stop(t+dur+.02)}
let nb=null;const noise=()=>{if(!nb||nb.sampleRate!=A.sampleRate){const n=A.sampleRate*2;nb=A.createBuffer(1,n,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}return nb};
function air(t,dur,{vol=.2,fr=1200,q=.7,to=null,ty='bandpass',a=.006}={}){if(!A)return;const s=A.createBufferSource();s.buffer=noise();const F=A.createBiquadFilter();F.type=ty;F.Q.value=q;F.frequency.setValueAtTime(fr,t);if(to)F.frequency.exponentialRampToValueAtTime(to,t+dur);const g=A.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(a,dur*.5));g.gain.exponentialRampToValueAtTime(.0006,t+dur);s.connect(F);F.connect(g);g.connect(out(sg));s.start(t,Math.random()*1.2);s.stop(t+dur+.02)}
const T=()=>A?A.currentTime:0,R=(k=.06)=>1-k+Math.random()*2*k;
// ---- materials
const felt=(t,v=.3,k=1)=>{air(t,.09,{vol:v,fr:620*k*R(),ty:'lowpass',a:.012});air(t+.01,.06,{vol:v*.16,fr:2600*k,q:.5,a:.015})};
const clay=(t,v=.4,k=1)=>{const r=R();tone(178*k*r,t,.11,{vol:v,to:78*k,a:.002});air(t,.05,{vol:v*.7,fr:420*k,ty:'lowpass',a:.002})};
const wood=(t,v=.35,k=1)=>{const r=R(.05)*k;tone(430*r,t,.075,{vol:v,a:.001});tone(1130*r,t,.04,{vol:v*.42,a:.001});tone(2270*r,t,.018,{vol:v*.2,a:.001});air(t,.014,{vol:v*.5,fr:1900*k,q:.9,a:.001})};
const paper=(t,v=.22,n=5,d=.03)=>{for(let i=0;i<n;i++)air(t+i*d*R(.3),.045,{vol:v*(.5+Math.random()*.6),fr:(2300+Math.random()*1900),q:.6,a:.008})};
const kal=(n,t,v=.2,d=.8)=>{const h=f(n);tone(h,t,d,{vol:v,a:.003});tone(h*2,t,d*.4,{vol:v*.16,a:.003});tone(h*5.4,t,.05,{vol:v*.07,a:.001});air(t,.012,{vol:v*.18,fr:1500,a:.001})};
const drop=(t,v=.14,k=1)=>{const h=(420+Math.random()*420)*k;tone(h,t,.09,{vol:v,to:h*1.9,a:.004})};
// a plush animal's little sound: soft, round, sung with a closed mouth
const hum=(h,t,d,v,to)=>{tone(h,t,d,{vol:v,to:h*to,a:d*.28});tone(h*2,t,d,{vol:v*.22,to:h*2*to,a:d*.3});tone(h*3,t,d*.8,{vol:v*.06,to:h*3*to,a:d*.3})};
export const S={
 grab(){felt(T(),.34);clay(T()+.02,.12,1.5)},
 drop(){clay(T(),.34);felt(T()+.015,.22,.8)},
 wood(){wood(T(),.34)},
 ok(){const u=[0,2,4,5,7,9,11,12][Math.min(7,str++)];[12,16,19].forEach((n,i)=>kal(n+u,T()+i*.085,.2,1));felt(T(),.12)},
 bad(){str=0;const t=T();clay(t,.3,.8);kal(7,t+.02,.2,.45);kal(4,t+.17,.19,.7)},
 win(){[0,7,12,16,19,24].forEach((n,i)=>kal(n+(i>3?0:12),T()+i*.12,.17,1.4))},
 stamp(){const t=T();clay(t,.6,.75);wood(t+.006,.16,.6);air(t+.05,.09,{vol:.08,fr:2400,a:.02})},
 tick(){wood(T(),.13,1.35)},
 coin(){const t=T();kal(31,t,.1,.35);kal(36,t+.07,.1,.7)},
 whoosh(){air(T(),.42,{vol:.2,fr:300,to:1300,q:.5,a:.16})},
 alarm(){const t=T();for(let i=0;i<2;i++){kal(24,t+i*.34,.17,.4);kal(19,t+.17+i*.34,.17,.5)}},
 crash(){const t=T();clay(t,.6,.6);air(t,.45,{vol:.34,fr:700,to:150,ty:'lowpass',a:.004});[.07,.13,.22,.3].forEach((d,i)=>wood(t+d,.2-.03*i,.7+Math.random()*.5))},
 sew(i=0){const t=T();air(t,.05,{vol:.12,fr:2600,q:.8,a:.015});kal(12+N[i%5]+12*(i/5|0),t+.03,.1,.4)},
 page(){const t=T();air(t,.2,{vol:.13,fr:1500,to:3200,q:.5,a:.07});paper(t+.1,.09,3,.03)},
 // while the text is being written and nobody speaks: a soft pat, not a beep
 voice(who,i){if(i%12)return;felt(T(),.09,{badger:.6,mole:.6,lamb:1.5}[who]||1)}};
let nx=0,k=0;function music(){nx=A.currentTime+.2;setInterval(()=>{if(A.state!='running')return;while(nx<A.currentTime+.6){const bar=Math.floor(k/8)%4,root=[0,-4,-2,-5][bar],b=k%8;
 if(b==0){for(const n of[root,root+7,root+12+(bar==0||bar==3?3:4)])tone(f(n),nx,3.6,{type:'sine',vol:.28,a:.9,dest:mg});tone(f(root-12),nx,3.2,{type:'triangle',vol:.35,a:.05,dest:mg})}
 if([0,3,5,6].includes(b)&&Math.random()<.72)tone(f(24+N[Math.random()*5|0]),nx+Math.random()*.02,1.6,{type:'sine',vol:.3,dest:mg});nx+=.46;k++}},150)}
Object.assign(S,{hop(){const t=T();felt(t,.2);tone(210,t,.13,{vol:.09,to:360,a:.02})},land(){clay(T(),.26,.75);felt(T(),.16,.7)},step(r){felt(T(),r?.13:.085,.45+Math.random()*.3)},
 splash(v=1){const t=T();air(t,.4,{vol:.26*v,fr:1500,to:380,q:.4,a:.02});for(let i=0;i<4;i++)drop(t+.05+i*.06,.07*v)},thud(v=1){clay(T(),.38*v,.7);felt(T(),.2*v,.6)},
 boing(){const t=T();hum(170,t,.16,.2,1.7);hum(290,t+.13,.2,.13,.62)},poof(){const t=T();air(t,.3,{vol:.3,fr:900,to:240,ty:'lowpass',a:.02});felt(t,.3,.8)},
 bell(h=440,v=.3){[1,2.01,2.76].forEach((k,i)=>tone(h*k,T(),1.5/(i*.8+1),{vol:v*.7/(i*2+1),a:.004}))},hum(h=220,v=.1){hum(h,T(),.2,v,1)},
 ratchet(){wood(T(),.16,1.5)},motor(k=1){tone(56+36*k,T(),.14,{type:'triangle',vol:.12,a:.03,to:50+38*k});felt(T(),.06,.5)},squeak(){hum(520,T(),.12,.09,1.35)},
 whistle(){const t=T();hum(880,t,.16,.07,1.02);hum(1040,t+.18,.3,.07,1)},drum(){clay(T(),.55,.55);felt(T(),.2,.5)},horn(){const t=T();hum(174,t,.65,.16,1);hum(220,t,.65,.1,1)},
 zap(){const t=T();air(t,.14,{vol:.16,fr:2600,to:700,q:1.2});wood(t+.03,.14,1.7)},off(){const t=T();kal(12,t,.15,.3);kal(5,t+.1,.15,.6)},on(){const t=T();wood(t,.2,1.1);kal(12,t+.05,.14,.4);kal(19,t+.13,.14,.6)},
 thunder(){const t=T();air(t,1.5,{vol:.5,fr:210,to:70,ty:'lowpass',a:.06});tone(58,t,1,{vol:.24,to:36,a:.05})},paper(){paper(T(),.17,4,.028)}});
// music and effects step back while somebody speaks
export const musicVol=v=>{if(mg&&on){mg.gain.setTargetAtTime(MV*v,A.currentTime,.3);sg.gain.setTargetAtTime(SV*(.45+.55*v),A.currentTime,.25)}};

// ---------- sounds that answer to what is touched
let hv=0;const PEN=[0,2,4,7,9,12,14,16,19,21,24];
Object.assign(S,{at(x,fn){pn=x;try{fn()}finally{pn=0}},streak(){return str},
 hov(){const t=T();if(t-hv<.09)return;hv=t;felt(t,.06,1.25)},
 squish(i=0){const t=T();felt(t,.3,.9);hum(190+i*12,t+.01,.1,.09,1.3)},
 lift(){const t=T();paper(t,.12,3,.025);felt(t,.12,1.2)},
 slide(v){air(T(),.07,{vol:Math.min(.07,.015+v*.0012),fr:900+Math.min(1500,v*14),q:.5,a:.025})},
 snap(i=0){const t=T();wood(t,.34,1.05);clay(t+.004,.26,1.1);kal(24+PEN[i%11]-12,t+.05,.09,.4)},
 near(i=0){kal(12+PEN[i%11],T(),.08,.4)},
 scrib(){for(let i=0;i<4;i++)air(T()+i*.07,.06,{vol:.08,fr:2100+i%2*700,q:.7,a:.02})},
 lever(){const t=T();wood(t,.26,.8);clay(t+.09,.4,.8);wood(t+.13,.14,.6)},
 ring(){for(const t of[0,.11,.22,.33,.75,.86,.97,1.08])kal(t*100%2<1?31:28,T()+t,.1,.16)},
 radio(){const t=T();air(t,.13,{vol:.09,fr:1900,q:.8,a:.02});wood(t+.1,.12,1.4)},
 lost(){const t=T();air(t,.8,{vol:.22,fr:2000,to:400,q:.4,a:.03});kal(12,t+.05,.16,.4);kal(7,t+.25,.16,.5);kal(0,t+.48,.18,.9)},
 gate(){const t=T();kal(12,t,.16,.9);kal(19,t+.09,.16,1.1);air(t,.35,{vol:.1,fr:600,to:2200,q:.4,a:.12})},
 flare(){const t=T();air(t,.7,{vol:.2,fr:400,to:2300,q:.4,a:.18});hum(260,t+.05,.5,.06,2)},
 cheer(){for(let i=0;i<7;i++)hum(230+Math.random()*260,T()+Math.random()*.4,.17,.05,1.25+Math.random()*.3);for(let i=0;i<6;i++)felt(T()+.1+i*.09*R(.3),.14,1.4)},
 water(){for(let i=0;i<5;i++)drop(T()+i*.07*R(.3),.08,.9)},
 purr(){for(let i=0;i<5;i++)air(T()+i*.065,.055,{vol:.2,fr:190,ty:'lowpass',a:.02})},
 // the little voice of a plush animal, two syllables
 chirp(who){const b={owl:290,badger:150,lamb:390,mole:135,dog:195,bunny:410,cat:340,duck:250,mouse:460,sheep:205}[who]||270,r=R(.08),t=T();hum(b*r,t,.13,.13,1.18);hum(b*r*1.12,t+.13,.17,.13,.86)}});
const OB={radio:'radio',walkie:'radio',phone:'ring',bell:'bell',clock:'ratchet',engine:'motor',wheels:'ratchet',gear:'ratchet',tow:'motor',ambul:'alarm',cannon:'thunder',sword:'zap',spy:'near',coin:'coin',piggy:'coin',pct:'coin',heart:'drum',drum:'drum',cloud:'thunder',robot:'zap',radar:'near',lock:'lever',key:'lever',stamp:'stamp',page:'paper',scroll:'paper',folder:'page',rulebook:'page',plan:'paper',chart:'sew',home:'wood',tent:'page',crate:'thud',planks:'wood',pile:'thud',bridge:'wood',ladder:'wood',sign:'wood',road:'step',target:'zap',shield:'lever',helmet:'thud',star:'gate',medal:'coin',badge:'coin',dove:'whoosh',orb:'near',globe:'whoosh',flagp:'whoosh',shake:'squish',ball:'boing',buoy:'water',tea:'water',pot:'water',medkit:'snap',plug:'zap',lantern:'on',bed:'poof',bread:'poof',bag:'poof',egg:'squish',dumbbell:'thud',wrench:'ratchet',crew:'cheer',battle:'thunder',soupcart:'water'};
export const objSnd=(k,i=0)=>{if(k&&k[0]=='@')return S.chirp(k.slice(1));const n=OB[k];n=='step'?S.step(1):n=='thud'?S.thud(.8):n=='sew'?S.sew(i):n=='bell'?S.bell(560,.18):n?S[n](i):S.squish(i)};
// a steady sound that follows speed: truck, boat, drone, fire
export function loop(kind){if(!A)return{set(){},stop(){}};const t=T(),g=A.createGain();g.gain.value=0;g.connect(sg);const P={truck:[[44,'triangle',.9],[66,'triangle',.6],[88,'sine',.25]],boat:[[40,'triangle',.8],[60,'triangle',.5]],drone:[[112,'triangle',.5],[115,'triangle',.45],[224,'sine',.18]]}[kind]||[];const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind=='drone'?900:360;lp.connect(g);const O=P.map(([f,ty,v])=>{const o=A.createOscillator(),q=A.createGain();o.type=ty;o.frequency.value=f;q.gain.value=v;o.connect(q);q.connect(lp);o.start(t);return[o,f]});const n=A.sampleRate*2|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;s.loop=true;const bf=A.createBiquadFilter();bf.type='bandpass';bf.frequency.value={fire:700,boat:600,drone:1500,truck:300}[kind]||800;const ng=A.createGain();ng.gain.value=kind=='fire'?.5:.12;s.connect(bf);bf.connect(ng);ng.connect(g);s.start(t);let dead=0;
 return{set(k,v=.2){if(dead)return;const t=T();O.forEach(([o,f])=>o.frequency.setTargetAtTime(f*(1+k*1.15),t,.12));bf.frequency.setTargetAtTime(({fire:700,boat:600,drone:1500,truck:300}[kind]||800)*(1+k*.8),t,.15);g.gain.setTargetAtTime(v,t,.15)},stop(){if(dead)return;dead=1;const t=T();g.gain.setTargetAtTime(0,t,.12);O.forEach(([o])=>o.stop(t+.8));s.stop(t+.8)}}}
