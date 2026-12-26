import {CARDS} from '../src/bg/cards.js';import {ALL} from '../src/course/index.js';
const S=new Set(CARDS.map(c=>c.id));for(const c of CARDS){const x=ALL.find(x=>x.l.id==c.l);const h=x&&x.l.ch[c.h];if(!h){console.log('NO',c.id,c.l,c.h);continue}for(const t of c.terms)if(!h.T.some(y=>y[1]==t))console.log('TERM',c.id,t,'|',h.t,h.T.map(y=>y[1]).join('; '));if(c.o.length!=3)console.log('opts',c.id);for(const o of c.o)if(o.d&&o.d.go&&!S.has(o.d.go))console.log('go',c.id)}
console.log(CARDS.length,CARDS.filter(c=>!c.fo).length)
