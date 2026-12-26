// Puts the cut film clips (lesson_caption.mp3) into one pack: node tools/packfilms.mjs films.json clips_dir out.mp3
import fs from'fs';import{key}from'../src/say.js';
const[, ,j,d,o]=process.argv,P=JSON.parse(fs.readFileSync(j,'utf8')).plan.flatMap(c=>c.L),B=[],I=[],S=new Set();let n=0,miss=[];
for(const x of P){const k=key('♪'+x.raw);if(S.has(k))continue;const f=`${d}/${x.id}_${x.i}.mp3`;if(!fs.existsSync(f)){miss.push(f);continue}S.add(k);const b=fs.readFileSync(f);B.push(b);I.push(k+':'+b.length);n+=b.length}
const t=Buffer.from(I.join(','));fs.writeFileSync(o,Buffer.concat([...B,t]));console.log('PACK',I.length,n,n+t.length,'missing',miss.length,miss.slice(0,5));
