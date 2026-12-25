let A=null,mg,sg,on=true;const N=[0,3,5,7,10];const f=n=>146.83*Math.pow(2,n/12);
export function audioStart(){if(A){A.resume?.();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cp=A.createDynamicsCompressor();cp.connect(A.destination);mg=A.createGain();mg.gain.value=.16;sg=A.createGain();sg.gain.value=.5;const d=A.createDelay(1);d.delayTime.value=.38;const fb=A.createGain();fb.gain.value=.34;d.connect(fb);fb.connect(d);mg.connect(cp);mg.connect(d);d.connect(cp);sg.connect(cp);music()}
export function mute(v){on=v===undefined?!on:!v;if(A){mg.gain.setTargetAtTime(on?.16:0,A.currentTime,.05);sg.gain.setTargetAtTime(on?.5:0,A.currentTime,.05)}return on}
function tone(fr,t,dur,{type='sine',vol=.3,to=null,dest=sg,a=.005}={}){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.02)}
function hiss(t,dur,{vol=.2,fr=1200,q=1,to=null}={}){if(!A)return;const n=A.sampleRate*dur|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=A.createBufferSource();s.buffer=b;const F=A.createBiquadFilter();F.type='bandpass';F.frequency.setValueAtTime(fr,t);if(to)F.frequency.exponentialRampToValueAtTime(to,t+dur);F.Q.value=q;const g=A.createGain();g.gain.value=vol;s.connect(F);F.connect(g);g.connect(sg);s.start(t)}
const T=()=>A?A.currentTime:0;
export const S={
 grab(){hiss(T(),.06,{vol:.25,fr:900});tone(220,T(),.07,{vol:.12,to:300})},
 drop(){hiss(T(),.09,{vol:.35,fr:420});tone(150,T(),.09,{type:'triangle',vol:.25,to:90})},
 wood(){tone(420,T(),.05,{type:'triangle',vol:.3,to:240});hiss(T(),.04,{vol:.3,fr:1800})},
 ok(){[12,15,19,24].forEach((n,i)=>tone(f(n+12),T()+i*.07,.5,{type:'triangle',vol:.2}))},
 bad(){tone(196,T(),.22,{type:'sawtooth',vol:.09,to:140});tone(150,T()+.12,.28,{type:'sawtooth',vol:.09,to:100})},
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
