// The characters speak Bulgarian. A Bulgarian voice of the computer is used when there is one; otherwise the game brings its own:
// eSpeak NG (GPL-3.0, see src/tts/COPYING), tuned to each animal. Everything runs on the player's computer.
import{ctx,voiceBus,musicVol}from'./audio.js';
import ES from'./tts/espeak.mjs';import gz from'./tts/bg.gz';
let list=[],lang='bg',on=false,cb=null,eng=null,st=0,pr=null,tok=0,Q=[],end=0,busy=0,an=null,buf=null,held=null,last=null;
const syn=()=>{try{return window.speechSynthesis||null}catch(e){return null}};
const good=v=>/natural|online|google|premium|enhanced/i.test(v.name)?1:0,male=v=>/borislav|ivan|male|guy|david|mark|george|ryan/i.test(v.name)&&!/female/i.test(v.name);
const pick=who=>{const L=list.filter(v=>(v.lang||'').toLowerCase().startsWith(lang)).sort((a,b)=>good(b)-good(a));if(!L.length)return null;const g=L.filter(v=>good(v)==good(L[0])),m=who=='badger'||who=='mole';return g.find(v=>male(v)==m)||g[0]};
const load=()=>{try{list=syn()?.getVoices()||[]}catch(e){list=[]}cb&&cb(has(),on)};
const sys=()=>list.some(v=>(v.lang||'').toLowerCase().startsWith(lang));
export const has=()=>sys()||st>=0;
// voice, speed of the tape, words a minute, pitch, melody
const CH={owl:['Annie',1.02,150,50,62],badger:['Andy',.86,148,40,48],lamb:['Annie',1.26,152,58,70],mole:['Andy',1.04,138,46,55],dog:['Andy',1.12,155,52,60],cat:['Annie',1.12,155,46,60],bunny:['Annie',1.34,158,60,70],duck:['Andy',1.28,160,58,66],mouse:['Annie',1.4,160,62,70],sheep:['Andy',.95,140,50,55]};
const SAY=[[/Г-(\d+)/g,'Ге $1'],[/\bF-16\b/g,'еф шестнайсет'],[/г-н\s/g,'господин '],[/т\.\s?е\./g,'тоест'],[/(\d)\s?ч\./g,'$1 часа'],[/доц\./g,'доцент'],[/проф\./g,'професор'],[/полк\./g,'полковник'],[/млрд\./g,'милиарда'],[/ал\.\s/g,'алинея '],[/\//g,' '],[/[„“«»"*]/g,''],[/→/g,', '],[/[–—]/g,', '],[/<[^>]+>/g,' ']];
export const spoken=t=>SAY.reduce((s,[a,b])=>s.replace(a,b),t).replace(/\s+/g,' ').trim();
const parts=t=>{const L=[];for(const s of t.split(/(?<=[.!?…:;])\s+(?=[А-ЯA-Zа-я0-9])/)){if(L.length&&(L[L.length-1].length<22||s.length<14))L[L.length-1]+=' '+s;else L.push(s)}return L};
// the engine wakes up with the first click
export function wake(){if(pr||sys())return pr;return pr=(async()=>{try{if(typeof DecompressionStream=='undefined')throw 0;const d=await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const m=await ES({getPreloadedPackage:()=>d,print(){},printErr(){}});const w=new m.eSpeakNGWorker();w.set_voice('bg');eng=w;st=1}catch(e){st=-1;cb&&cb(has(),on)}})()}
export function synth(text,who){const[v,k,r,p,g]=CH[who]||CH.dog;if(!eng)return null;eng.set_voice('bg+'+v);eng.set_rate(Math.round(r/k));eng.set_pitch(p);eng.set_range(g);const C=[];let n=0;eng.synthesize(text,a=>{if(a&&a.byteLength!==0){const q=new Int16Array(a.slice?a.slice(0):a);C.push(q);n+=q.length}return false});const o=new Float32Array(n);let i=0;for(const c of C){for(let j=0;j<c.length;j++)o[i++]=c[j]/32768}return[o,Math.round(22050*k)]}
function chain(A,radio){const i=A.createGain(),h=A.createBiquadFilter(),l=A.createBiquadFilter();l.type='lowshelf';l.frequency.value=260;l.gain.value=3;h.type='lowpass';h.frequency.value=5200;h.Q.value=.4;if(radio){l.type='highpass';l.frequency.value=420;h.frequency.value=2600;h.Q.value=1.2}if(!an||an.context!=A){an=A.createAnalyser();an.fftSize=512;buf=new Float32Array(512);an.connect(voiceBus())}i.connect(l);l.connect(h);h.connect(an);return i}
const quiet=()=>{for(const s of Q)try{s.stop()}catch(e){}Q=[];busy=0;end=0};
function own(who,text,o){const A=ctx();if(!A||A.state!='running')return;const id=++tok;quiet();busy=1;musicVol(.4);const go=async()=>{if(!eng){await wake();if(id!=tok||!eng){if(id==tok)busy=0;return}}const L=parts(spoken(text)),c=chain(A,o.radio);end=A.currentTime+.04;for(const s of L){await new Promise(r=>setTimeout(r,8));if(id!=tok)return;let q;try{q=synth(s,who)}catch(e){break}if(!q||!q[0].length)continue;const b=A.createBuffer(1,q[0].length,q[1]);b.copyToChannel(q[0],0);const n=A.createBufferSource();n.buffer=b;n.connect(c);const t=Math.max(end,A.currentTime+.02);n.start(t);end=t+b.duration+.06;Q.push(n)}if(id==tok)busy=0};go()}
export const voice={init(f,start){cb=f;on=!!start;load();try{syn()?.addEventListener?.('voiceschanged',load)}catch(e){}},lang(l){lang=l;cb&&cb(has(),on)},toggle(){on=!on;if(!on)voice.stop();cb&&cb(has(),on);return on},active:()=>on&&has(),can:()=>has(),force(v){if(on!=v)voice.toggle()},
 talking(){const A=ctx();if(busy||A&&A.currentTime<end)return true;try{return sys()&&!!syn()?.speaking}catch(e){return false}},
 // how open the mouth is, 0 to 1
 level(){const A=ctx();if(!A||!an||A.currentTime>=end)return sys()&&voice.talking()?.4+.4*Math.abs(Math.sin(performance.now()/70)):0;an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;return Math.min(1,Math.sqrt(s/512)*5)},
 say(who,text,o={}){if(!on||!text)return;last=[who,text,o];const s=syn(),v=pick(who);if(!s||!v)return own(who,text,o);try{s.cancel();const u=new SpeechSynthesisUtterance(spoken(text));u.voice=v;u.lang=v.lang;u.pitch={owl:1.05,badger:.72,lamb:1.45,mole:.88}[who]||1.2;u.rate=1.04;s.speak(u)}catch(e){}},
 pause(p){if(p){held=voice.talking()?last:null;voice.stop()}else if(held){const h=held;held=null;voice.say(...h)}},
 stop(){tok++;quiet();try{syn()?.cancel()}catch(e){}if(ctx())musicVol(1)}};
