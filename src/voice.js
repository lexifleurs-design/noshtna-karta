// The films are read by recorded voices: Vlad reads the first 33 (and all of the mole's), the rest still have one voice for each teacher. Everything else is read by a natural Bulgarian voice of the computer
// when there is one (Microsoft Edge brings Kalina and Borislav); otherwise by the older recordings, one for every sentence (tools/lines.mjs).
// The recordings are online and are fetched line by line. Without them there is only text.
import{ctx,voiceBus,musicVol,audioStart}from'./audio.js';import{parts,spoken,key}from'./say.js';import{PACKS}from'./packs.js';
let list=[],on=false,cb=null,ready=0,ask=null,tok=0,Q=[],end=0,busy=0,an=null,buf=null,pend=null,last=null,low=0,stopped=0;const IX=new Map(),CL=new Map();
const syn=()=>{try{return window.speechSynthesis||null}catch(e){return null}};
const nat=()=>list.filter(v=>(v.lang||'').toLowerCase().startsWith('bg')&&/natural|online|google|premium|enhanced|daria/i.test(v.name));
const load=()=>{try{list=syn()?.getVoices()||[]}catch(e){list=[]}tell()},tell=()=>cb&&cb(has(),on);
export const has=()=>ready>=0||nat().length>0;
const part=async(u,a,b)=>{const r=await fetch(u,{headers:{Range:`bytes=${a}-${b-1}`}});if(!r.ok)throw 0;const d=await r.arrayBuffer();return r.status==206?d:d.slice(a,b)};
// the contents of the packs: sentence, place, length
export function wake(){return ask||(ask=(async()=>{let n=0;for(const[u,a,b]of PACKS){try{const t=new TextDecoder().decode(await part(u,a,b));let o=0;for(const q of t.split(',')){const[k,l]=q.split(':');IX.set(k,[u,o,o+=+l]);n++}}catch(e){}}ready=n?1:-1;tell()})())}
const clip=k=>{let c=CL.get(k);if(c){CL.delete(k);CL.set(k,c);return c}const i=IX.get(k);if(!i)return null;c=part(...i).then(d=>ctx().decodeAudioData(d));c.catch(()=>CL.delete(k));CL.set(k,c);if(CL.size>140)CL.delete(CL.keys().next().value);return c};
// how each animal sounds: one voice, a little higher or lower
const CH={owl:1.03,badger:.93,lamb:1.13,mole:.97,dog:1,cat:1.09,bunny:1.16,duck:1.07,mouse:1.18,sheep:.95};
function chain(A,radio){const i=A.createGain(),h=A.createBiquadFilter(),l=A.createBiquadFilter();l.type='highpass';l.frequency.value=radio?300:75;h.type='lowpass';h.frequency.value=radio?3900:9500;h.Q.value=.5;if(!an||an.context!=A){an=A.createAnalyser();an.fftSize=512;buf=new Float32Array(512);an.connect(voiceBus())}i.connect(l);l.connect(h);h.connect(an);return i}
const quiet=()=>{for(const s of Q)try{s.stop()}catch(e){}Q=[];busy=0;end=0};
const FK=t=>key('♪'+t);
async function own(who,P,o,raw){const A=ctx(),id=tok;busy=1;low=1;musicVol(.35);try{if(A.state!='running'&&!stopped)await A.resume();if(!ready)await wake();if(id!=tok)return;const fc=o.film?clip(FK(raw)):null;if(!fc&&nat().length&&say2(who,P.join(' '),o)){busy=0;return}const C=fc?[[fc,raw]]:P.map(s=>[clip(key(s)),s]),r=fc?1:CH[who]||1;if(!C.some(c=>c[0])){busy=0;if(typeof window.VMISS=='object')window.VMISS.push(...P);return}const c=chain(A,o.radio&&!fc);end=A.currentTime+.03;for(const[q,s]of C){if(!q){window.VMISS?.push(s);continue}let b;try{b=await q}catch(e){continue}if(id!=tok)return;const n=A.createBufferSource();n.buffer=b;n.playbackRate.value=r;n.connect(c);const t=Math.max(end,A.currentTime+.02);n.start(t);end=t+b.duration/r+(s.endsWith(':')?.1:.24);Q.push(n)}}catch(e){}if(id==tok)busy=0}
// the natural voice of the computer: a man's or a woman's
const FEM={owl:1,lamb:1,cat:1,bunny:1,sheep:0,badger:0,mole:0,dog:0,duck:0,mouse:0};
function say2(who,t,o={}){const L=nat(),s=syn();if(!L.length||!s)return false;const f=o.f??FEM[who]??0,v=L.find(v=>/kalina|daria|female/i.test(v.name)==!!f)||L[0];try{s.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=1.02;u.pitch={lamb:1.12,mole:.94,badger:.95,bunny:1.08,mouse:1.1}[who]||1;s.speak(u);return true}catch(e){return false}}
const sysOn=()=>{try{return nat().length>0&&(!!syn()?.speaking||!!syn()?.pending)}catch(e){return false}};
export const voice={init(f,start){cb=f;on=!!start;if(!PACKS.length)ready=-1;load();try{syn()?.addEventListener?.('voiceschanged',load)}catch(e){}if(on&&PACKS.length)wake()},lang(){tell()},toggle(){on=!on;if(!on)voice.stop();else if(PACKS.length)wake();tell();return on},active:()=>on&&has(),can:()=>has(),force(v){if(on!=v)voice.toggle()},
 talking(){const A=ctx();return!!(busy||A&&A.currentTime<end||sysOn())},
 // how open the mouth is, 0 to 1; also starts the line that waits and brings the music back
 level(){const A=ctx(),t=voice.talking();if(!t){if(pend){const p=pend;pend=null;voice.say(...p)}else if(low&&A){low=0;musicVol(1)}return 0}if(!an||A.currentTime>=end)return sysOn()?.4+.4*Math.abs(Math.sin(performance.now()/70)):0;an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;return Math.min(1,Math.sqrt(s/512)*5)},
 // wait: let the line before it finish first
 say(who,text,o={}){if(!on||!text)return;window.VLOG?.push(text);if(o.wait&&voice.talking()){pend=[who,text,{...o,wait:0}];return}pend=null;tok++;quiet();try{syn()?.cancel()}catch(e){}if(!ctx())audioStart();const P=parts(text);if(!ctx()||!P.length)return;if(ready<0)return void say2(who,P.join(' '),o);own(who,P,o,text)},
 // bring the recordings that will be needed soon
 nat:()=>on&&nat().length>0,
 async prep(T,film){if(!on||!PACKS.length)return;await wake();if(!ctx())return;for(const t of T){const c=film&&clip(FK(t));if(c){try{await c}catch(e){}continue}if(nat().length)continue;for(const p of parts(t)){const c=clip(key(p));if(c)try{await c}catch(e){}}}},
 pause(p){stopped=p;const A=ctx();if(!A)return;p?A.suspend():A.resume();try{p?syn()?.pause():syn()?.resume()}catch(e){}},
 stop(){tok++;pend=null;quiet();if(stopped)voice.pause(false);try{syn()?.cancel()}catch(e){}}};
export{spoken};
