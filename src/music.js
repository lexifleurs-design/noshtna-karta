// The band: tambura, plucked strings, marimba, bass, a clay drum, sticks, a shaker and snapping fingers. Everything is made here, nothing is downloaded.
// Every place has its own tune. A tune is written in scale steps (0-9, a-f; 7 is the home note), one character for each step of a bar.
const MAJ=[0,2,4,5,7,9,11],MIX=[0,2,4,5,7,9,10],MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10];
const rep=(s,n)=>Array(n).fill(s);
export const TUNES={
 // the learning map: a walk through the mountains
 hub:{st:.127,n:16,key:62,sc:MAJ,v:1,
  A:{ch:[0,4,5,3,0,4,3,4],mel:['b..b.c.b..9.7...','8..8.9.8..6.4...','9..9.a.9..7.5.7.','a.9.7...5.7.a...','b..b.c.b..9.7...','d..d.c.b..8.b...','c.b.a...7.a.c...','b.a.9.8.6.8.....']},
  B:{ch:[3,4,0,5,3,4,0,4],mel:['c..a..c.e..c.a..','d..b..d.d.c.b...','b..9..b.e..b.9..','c..9..c.b.a.9...','c..a..c.e..c.a..','d.c.b.8.b.c.d...','e...b...9...7...','..7.8.9.b.......']},
  p:{b:'R..R..F.R..R.F..',p:'..x...x...x..x..',o:'0..2..3.4..3..2.',k:'x.......x.x.....',s:'....x.......x..o',h:'x.xox.xox.xox.xo',t:'....x.......x...'},
  form:[['A','kshbp'],['A','kshbpm'],['B','kshbpol'],['A','kshbptlm'],['B','shpom'],['A','kshbptl'],['B','kshbptolm']]},
 // the film: snapping fingers, room for the voice
 film:{st:.134,n:16,key:60,sc:MIX,v:.95,
  A:{ch:[0,0,3,3,0,0,6,3],mel:['........b.9.b...','................','........c.a.c...','................','........b.c.b.9.','7...............','........a.8.a...','..c.a.7.........']},
  B:{ch:[5,5,3,3,1,1,4,4],mel:['9...c.b.9.......','................','a...c.b.a.......','................','8...a.9.8.......','................','b.a.9.8.b.......','....d...d.......']},
  p:{b:'R..R..O.F..R..O.',p:'..x..x..x.x..x..',o:'0.2.3.2.4.2.3.2.',k:'x.....x...x.....',s:'....x.......x...',h:'..x...x...x...x.',t:'............o.o.'},
  form:[['A','ksbp'],['A','kshbpm'],['B','kshbpo'],['A','kshbpml'],['B','ksbpom']]},
 // the lesson: a steady, clear pulse to read by
 lesson:{st:.14,n:16,key:67,sc:MAJ,v:.85,
  A:{ch:[0,3,0,4,5,3,0,4],mel:['7...9...b.......','................','b...9...7.......','................','9...7...5.......','................','7.8.9.b.........','................']},
  B:{ch:[5,3,0,4,5,3,4,4],mel:['................','a.c.a.7.........','................','b.d.b.8.........','................','a.c.e.c.........','................','8.9.b...........']},
  p:{b:'R.....R.F...R...',p:'....x.....x.x...',o:'0..2..3.0..2..4.',k:'x.......x.......',s:'....o.......o...',h:'x.o.x.o.x.o.x.o.',t:''},
  form:[['A','khbo'],['B','kshbop'],['A','kshbom'],['B','khbpol'],['A','shbop']]},
 // the mission: a ръченица in seven, two short steps and a long one
 mission:{st:.086,n:14,key:57,sc:DOR,v:1,
  A:{ch:[0,0,6,6,0,0,6,0],mel:['7.8.9.8.7.9.8.','7...b...9.8.7.','a.9.8.9.a.8.6.','8...a...a.8.6.','7.8.9.8.7.9.b.','e...b...9.a.b.','a.8.a.b.a.8.6.','7...7...7.....']},
  B:{ch:[2,2,6,6,3,3,4,4],mel:['d.b.9.b.d.b.9.','d...b...9.a.b.','d.a.8.a.d.a.8.','a...8...a.9.8.','e.c.a.c.e.c.a.','c...e...c.b.a.','b.9.8.b.d.b.8.','b.a.b.8.6.8...']},
  p:{b:'R...F...R...F.',p:'..x...x...x.x.',o:'0.2.3.2.4.3.2.',k:'x.......x.....',s:'....x.......x.',h:'x.x.x.x.x.xox.',t:'x...x...x.....'},
  form:[['A','kshbp'],['A','kshbpl'],['B','kshbpol'],['A','kshbptlm'],['B','kshbo'],['A','khbpm'],['B','kshbptlm']]},
 // the exam: curious and awake, no tune to pull the mind away
 exam:{st:.138,n:16,key:64,sc:MIN,v:.95,
  A:{ch:[0,0,5,5,3,3,4,4],mel:rep('',8)},
  B:{ch:[5,6,0,0,5,6,4,4],mel:['c.......9.......','','b...a...9.......','','c.......9.......','','b...............','']},
  p:{b:'R.......R.....F.',p:'x.....x.....x...',o:'0.3.2.3.0.3.2.4.',k:'x...............',s:'....o.......o...',h:'x...o...x...o.o.',t:''},
  form:[['A','kho'],['A','kshbo'],['B','kshbpo'],['A','shbop'],['B','kshbpom']]},
 // running the country: a march; bright when it goes well, dark when it does not
 map:{st:.132,n:16,key:62,sc:MIX,bad:MIN,v:1.05,
  A:{ch:[0,3,0,4,0,3,4,0],mel:['7...b...b.a.9...','a...c...c.b.a...','b...9...7.8.9...','8...8.9.8.6.4...','7...b...b.a.9...','a...e...e.d.c...','d...b...8.a.9...','7...7...7.......']},
  B:{ch:[5,3,0,4,5,3,4,4],mel:['c.c.b.c.e...c...','c.c.b.c.a...c...','b.b.a.b.e...b...','b.b.a.b.d...8...','c.c.b.c.e...c...','e.d.c.e.d.c.a.c.','b.c.d.b.d...b...','b.a.9.8.6.8.b...']},
  p:{b:'R...F...R...F.R.',p:'..x...x...x...x.',o:'0.2.0.3.0.2.0.4.',k:'x.......x.......',s:'o..ox.o.o..ox.oo',h:'..x...x...x...x.',t:'x.......x.......',c:'x..x..x.........'},
  form:[['A','kshbp'],['A','kshbpm'],['B','khbpo'],['A','kshbptl'],['B','kshbpolc'],['A','khbom'],['B','kshbptolmc']]}};
const DEG='0123456789abcdef';

// ---- the instruments, drawn once into memory
function make(A){const sr=A.sampleRate,I={};const buf=(d,f)=>{const n=sr*d|0,b=A.createBuffer(1,n,sr),q=b.getChannelData(0);f(q,n);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(q[i]));for(let i=0;i<n;i++)q[i]=q[i]/m*Math.min(1,(n-i)/(sr*.02));return b};
 // a string that is plucked: noise that runs round a loop and grows softer
 const string=(q,n,fr,o)=>{const Q=sr/fr-o.dm/(1-o.dm),M=Math.ceil(Q),fc=M-Q,E=new Float32Array(M),D=new Float32Array(M);let y=0;for(let i=0;i<M;i++){y+=((Math.random()*2-1)-y)*o.br;E[i]=y}const pk=M*o.at|0;for(let i=0;i<M;i++)D[i]=E[i]-E[(i+pk)%M];let p=0,z=0;const g=Math.pow(.001,1/(fr*o.d));for(let i=0;i<n;i++){const v=D[p]*(1-fc)+D[(p+1)%M]*fc;z=v*(1-o.dm)+z*o.dm;D[p]=z*g;p=(p+1)%M;q[i]+=v*o.v}};
 const multi=(at,f)=>at.map(m=>[m,f(440*Math.pow(2,(m-69)/12))]);
 I.pizz=multi([50,56,62,68,74,80],h=>buf(.7,(q,n)=>{string(q,n,h,{br:.42,at:.22,d:.55,dm:.42,v:1});for(let i=0;i<n;i++){const t=i/sr;q[i]+=.35*Math.sin(6.283*h*t)*Math.exp(-t*9)}}));
 I.tamb=multi([57,62,67,72,77,82,87],h=>buf(1.3,(q,n)=>{string(q,n,h,{br:.8,at:.12,d:1.5,dm:.16,v:1});string(q,n,h*1.004,{br:.8,at:.17,d:1.3,dm:.18,v:.8})}));
 I.mar=multi([55,64,73,82,91],h=>buf(.8,(q,n)=>{for(let i=0;i<n;i++){const t=i/sr;q[i]=Math.sin(6.283*h*t)*Math.exp(-t*7.5)+.3*Math.sin(6.283*h*3.93*t)*Math.exp(-t*24)+.1*Math.sin(6.283*h*9.2*t)*Math.exp(-t*60)+(Math.random()*2-1)*.12*Math.exp(-t*260)}}));
 I.bass=multi([33,39,45,51],h=>buf(.75,(q,n)=>{string(q,n,h,{br:.3,at:.3,d:.9,dm:.35,v:.8});for(let i=0;i<n;i++){const t=i/sr,e=Math.exp(-t*4.2)*Math.min(1,t*260);q[i]+=e*(Math.sin(6.283*h*t)+.42*Math.sin(6.283*h*2*t)+.16*Math.sin(6.283*h*3*t))*.8}}));
 I.horn=multi([55,62,69,76],h=>buf(.3,(q,n)=>{for(let i=0;i<n;i++){const t=i/sr,e=Math.min(1,t*70)*Math.exp(-t*8);for(let k=1;k<9;k++)q[i]+=e*Math.sin(6.283*h*k*t)/k*Math.exp(-k*(.18+t*1.6))}}));
 const one=(d,f)=>buf(d,(q,n)=>{let a=0,b=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;a+=(w-a)*.5;b+=(w-b)*.12;q[i]=f(i/sr,w,w-a,a-b)}});
 let ph=0;I.k=one(.34,t=>{ph+=6.283*(50+95*Math.exp(-t*34))/sr;return Math.sin(ph)*Math.exp(-t*11)});I.k2=one(.05,(t,w,hi,mid)=>mid*Math.exp(-t*110));
 I.s=one(.13,(t,w,hi,mid)=>(mid*1.2+hi*.3)*Math.exp(-t*46)+.45*Math.sin(6.283*760*t)*Math.exp(-t*70));
 I.h=one(.075,(t,w,hi)=>hi*Math.min(1,t*160)*Math.exp(-t*62));
 I.t=one(.2,(t,w,hi)=>hi*Math.exp(-t*30)*(.6+.4*Math.sin(6.283*37*t))+.12*(Math.sin(6.283*6200*t)+Math.sin(6.283*7900*t))*Math.exp(-t*24));
 return I}

export function band(A,out){const I=make(A);let cur=null,bus=null,next=null,nx=0,step=0,bar=0,mood=1,off=0;
 const hit=(b,t,v,r=1,pan=0)=>{const s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);if(pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus)}else g.connect(bus);s.start(Math.max(0,t))};
 const note=(k,m,t,v,pan)=>{let b=I[k][0];for(const q of I[k])if(Math.abs(q[0]-m)<Math.abs(b[0]-m))b=q;hit(b[1],t,v,Math.pow(2,(m-b[0])/12),pan)};
 const start=(k,t)=>{if(bus){const o=bus;o.gain.cancelScheduledValues(A.currentTime);o.gain.setTargetAtTime(0,A.currentTime,.13);setTimeout(()=>o.disconnect(),1500)}cur=k;bus=null;if(!k)return;bus=A.createGain();bus.gain.value=TUNES[k].v;bus.connect(out);nx=t;step=0;bar=0};
 // one step of a bar
 const play=(T,t)=>{const[sec,on]=T.form[(bar/8|0)%T.form.length],Q=T[sec],b=bar%8,sc=mood||!T.bad?T.sc:T.bad,P=T.p,i=step,c=Q.ch[b];const pit=(d,o=0)=>T.key+o+sc[((d%7)+7)%7]+12*Math.floor(d/7);const L=x=>on.includes(x),hu=()=>(Math.random()-.5)*.006,vel=.9+Math.random()*.16,last=b==7;
  // the last bar of eight: the drummer plays a little fill
  const fill=last&&i>=T.n-6&&i%2==0&&L('s');
  let e=P.k[i];if(L('k')&&e=='x'){hit(I.k,t,.5);hit(I.k2,t,.26)}
  e=P.s[i];if(L('s')&&(e=='x'||e=='o'||fill))hit(I.s,t+hu(),(e=='x'?.42:fill?.24+.05*(i-T.n+6):.13)*vel,e=='x'?1:1.25,.12);
  e=P.h[i];if(L('h')&&e&&e!='.')hit(I.h,t+hu(),(e=='x'?.2:.09)*vel,1,-.25);
  e=P.t[i];if(L('t')&&e&&e!='.')hit(I.t,t+hu(),(e=='x'?.17:.09)*vel,1,.3);
  e=P.b[i];if(L('b')&&e!='.'){let m=pit(c+(e=='F'?4:0),e=='O'?-12:-24);while(m<31)m+=12;while(m>52)m-=12;note('bass',m,t,.38*vel)}
  if(L('p')&&P.p[i]=='x')[0,2,4].forEach((d,j)=>{let m=pit(c+d);while(m<57)m+=12;while(m>76)m-=12;note('pizz',m,t+j*.007,.24*vel,-.22+j*.2)});
  e=P.o[i];if(L('o')&&e!='.'){const d=[0,2,4,7,9][+e];let m=pit(c+d);while(m<60)m+=12;while(m>84)m-=12;note('mar',m,t,(i%4?.17:.23)*vel,.28)}
  if(P.c&&L('c')&&P.c[i]=='x'&&b%2==0)[0,2,4].forEach(d=>{let m=pit(c+d);while(m<59)m+=12;while(m>75)m-=12;note('horn',m,t,.17,-.1)});
  e=Q.mel[b][i];const d=e&&e!='.'?DEG.indexOf(e):-1;if(d>=0){let m=pit(d);while(T.key+12>80&&m>86)m-=12;if(L('l')){note('tamb',m,t+hu(),.5*vel,-.08);
    // long notes on the tambura are repeated quickly, the way it is really played
    let g=1;while(i+g<T.n&&(Q.mel[b][i+g]||'.')=='.')g++;if(g>=4&&T.n==14)for(let j=1;j<g&&j<4;j++)note('tamb',m,t+j*T.st,.2*vel,-.08)}
   if(L('m'))note('mar',m+(L('l')?12:0),t,(L('l')?.22:.5)*vel,.12)}};
 const pump=()=>{if(A.state!='running')return;const now=A.currentTime;if(next!==cur&&!off){start(next,now+(cur?.28:.12))}if(!cur||off)return;const T=TUNES[cur],ah=typeof document!='undefined'&&document.hidden?2.4:.7;
  // after a long pause (a scene was loading) the beat goes on from here
  if(nx<now){const n=Math.ceil((now+.06-nx)/T.st);nx+=n*T.st;step+=n;bar+=Math.floor(step/T.n);step%=T.n}
  while(nx<now+ah){play(T,nx);nx+=T.st;if(++step==T.n){step=0;bar++}}};
 return{pump,set(k,m){next=k&&TUNES[k]?k:null;mood=m},off(v){off=v;if(v&&cur){start(null);cur=null}},now:()=>cur,at:()=>[bar,step],I,
 // for tests: write a tune into an offline recording
 roll(k,d,m=1,only){mood=m;start(k,0);while(nx<d){if(!only||(bar/8|0)==only)play(TUNES[k],nx);nx+=TUNES[k].st;if(++step==TUNES[k].n){step=0;bar++}}}}}
