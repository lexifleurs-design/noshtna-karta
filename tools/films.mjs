// The film narration as speech requests, one voice for each teacher, a few films to a request: node tools/films.mjs out.json
import fs from'fs';import{ALL}from'../src/course/index.js';import{FILM}from'../src/course/films.js';import{spoken}from'../src/say.js';
const V={owl:'3c2b83c0-2e0a-5ae8-998a-a5fe71b7eccd',badger:'30fc8796-ceb6-4a66-b3a7-4a145ef7f346',lamb:'0c51919f-0756-5f8d-8169-026a339d8fd7',mole:'e5666b9c-99a2-4fac-8b4e-abee078b186d'};
const say=r=>{r=r.replace(/[*„“”]/g,'').replace(/\s+/g,' ').trim();return /\d{4}|(?<![А-Я])(ЕС|БВП|МВР|ПРОЗа)(?![А-Я])|\dг\.|А3|\d\d-|Теория Y|XXI|Г-7|цяло|,\d/.test(r)?spoken(r):r};const R=[],[,,out,vlad]=process.argv;
// with a second number: Vlad (the old man) reads the films that are not his yet, in lesson order, up to that many characters; a third number skips the films already recorded
if(vlad){let n=0,k=0,c=null;const skip=+process.argv[4]||0;for(const{l}of ALL){if(l.who=='mole')continue;if(k++<skip)continue;const L=FILM[l.id].map((c,i)=>({id:l.id,i,raw:c[c.length-1].replace(/\*/g,''),text:say(c[c.length-1])})),m=L.reduce((a,x)=>a+x.text.length,0);if(n+m>+vlad)break;n+=m;if(!c||c.n+m>5700){c={w:'mole',n:0,L:[]};R.push(c)}c.n+=m;c.L.push(...L)}console.log('films',R.reduce((a,c)=>a+new Set(c.L.map(x=>x.id)).size,0),R.map(c=>[...new Set(c.L.map(x=>x.id))].join()).join(' | '))}
else for(const w in V){let c=null;for(const{l}of ALL)if(l.who==w){const L=FILM[l.id].map((c,i)=>({id:l.id,i,raw:c[c.length-1].replace(/\*/g,''),text:say(c[c.length-1])})),n=L.reduce((a,x)=>a+x.text.length,0);if(!c||c.n+n>5600){c={w,n:0,L:[]};R.push(c)}c.n+=n;c.L.push(...L)}}
const cap=s=>s[0].toUpperCase()+s.slice(1);
fs.writeFileSync(process.argv[2],JSON.stringify({plan:R,requests:R.map((c,i)=>({index:i,params:{model:'elevenlabs_v4_turbo',prompt:`Кота филми ${i+1}`,dialogue:c.L.map(x=>({text:cap(x.text),voice_type:'preset',voice_id:V[c.w]}))}}))}));
console.log(R.length,R.map(c=>c.w[0]+c.n).join(' '),R.reduce((a,c)=>a+c.n,0));
