// The characters read their lines aloud when the computer has a voice for the language of the topic.
let list=[],lang='bg',on=false,cb=null;const syn=()=>{try{return window.speechSynthesis||null}catch(e){return null}};
const good=v=>/natural|online|google|premium|enhanced/i.test(v.name)?1:0,male=v=>/borislav|ivan|male|guy|david|mark|george|ryan/i.test(v.name)&&!/female/i.test(v.name);
const pick=who=>{const L=list.filter(v=>(v.lang||'').toLowerCase().startsWith(lang)).sort((a,b)=>good(b)-good(a));if(!L.length)return null;const g=L.filter(v=>good(v)==good(L[0])),m=who=='badger'||who=='mole';return g.find(v=>male(v)==m)||g[0]};
const load=()=>{try{list=syn()?.getVoices()||[]}catch(e){list=[]}cb&&cb(has(),on)};
export const has=()=>list.some(v=>(v.lang||'').toLowerCase().startsWith(lang));
export const voice={init(f,start){cb=f;on=!!start;load();try{syn()?.addEventListener?.('voiceschanged',load)}catch(e){}},lang(l){lang=l;cb&&cb(has(),on)},toggle(){on=!on;if(!on)voice.stop();cb&&cb(has(),on);return on},active:()=>on&&has(),can:()=>has(),force(v){if(on!=v)voice.toggle()},talking:()=>{try{return!!syn()?.speaking}catch(e){return false}},
 say(who,text){if(!on)return;const s=syn(),v=pick(who);if(!s||!v)return;try{s.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[„“]/g,'"'));u.voice=v;u.lang=v.lang;u.pitch={owl:1.05,badger:.72,lamb:1.45,mole:.88}[who]||1.15;u.rate=1.04;s.speak(u)}catch(e){}},stop(){try{syn()?.cancel()}catch(e){}}};
