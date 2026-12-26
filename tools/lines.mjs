// Every sentence the game can say aloud, one per line: key <tab> sentence. Used to make the recordings.
import fs from'fs';import{ALL}from'../src/course/index.js';import{FILM}from'../src/course/films.js';import{KAZ}from'../src/course/kazus.js';import{MIS}from'../src/course/mis.js';import{parts,key}from'../src/say.js';
const M=new Map(),add=t=>{if(typeof t=='string')for(const p of parts(t))M.has(key(p))||M.set(key(p),p)};
const lit=f=>{const s=fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');for(const m of s.matchAll(/'((?:[^'\\\n]|\\.)*)'|`([^`$]*)[`$]|\}([^`${}]*)[`$]/g)){const t=m[1]||m[2]||m[3]||'';if(/[а-я]/.test(t)&&!/[<{}=;_()]|\w\.\w/.test(t))add(t)}};
add('Това няма да реши случая. Чуй и другите. Помисли: Преди нея има друга стъпка.');for(let i=1;i<13;i++)add(i+'. Да.');
for(const f of['course/run.js','course/mission.js','course/boards.js'])lit(f);
for(const{l}of ALL){for(const c of FILM[l.id])add(c[c.length-1].replace(/\*/g,''));
 for(const h of l.ch){add(h.p);add(h.q);h.T.forEach(([,n,,why],i)=>{add(`${n}: ${why}`);add(`Не е „${n}“. ${n}: ${why}`);if(h.o||h.seq||!h.C){add(`${i+1}. ${n}. ${why}`);add(`Не е сега „${n}“.`);if(i)add(`Досега: ${h.T.slice(0,i).map(q=>q[1]).join(', ')}.`)}});for(const e of h.C||[]){add(e[1]);add(e[2])}}
 const K=KAZ[l.id];add(K.s);for(const q of K.q){add(q.q);q.a.forEach(add);add(q.e)}for(const v of Object.values(MIS[l.id]))add(v)}
const x=process.argv[3];if(x)for(const t of JSON.parse(fs.readFileSync(x,'utf8')))add(t);
fs.writeFileSync(process.argv[2]||'lines.tsv',[...M].map(([k,s])=>k+'\t'+s).join('\n')+'\n');console.log(M.size,'sentences',[...M.values()].join('').length,'characters');
