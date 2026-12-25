import{NOS,OOS}from'./a.js';import{GS}from'./b.js';import{LD}from'./c.js';import{RES}from'./d.js';
import{EXTRA}from'./e.js';import{KON,NAT,NOSX}from'./f.js';import{KRI,VS,GLO,IMG}from'./g.js';import{WAR}from'./h.js';import{ARM,LOG,NFM}from'./j.js';
GS.l.push(...GLO);
for(const c of[NOS,GS,LD])for(const[a,l]of[...EXTRA,...NOSX]){const i=c.l.findIndex(x=>x.id==a);if(i>=0)c.l.splice(i+1,0,l)}
LD.l.push(...IMG);RES.l.push(...LOG);NAT.l.push(...NFM);
export const CO=[KON,WAR,NOS,OOS,ARM,KRI,NAT,GS,VS,LD,RES];
export const PL={'София':[23.32,42.70],'Министерство на отбраната':[23.32,42.70],'Карлово':[24.81,42.64],'Граф Игнатиево':[24.71,42.30],'Варна':[27.92,43.19],'Козлодуй':[23.77,43.72],'Бургас':[27.50,42.47],'Русе':[25.96,43.82],'Кабиле':[26.49,42.56],'Велико Търново':[25.63,43.05],'Видин':[22.88,43.96],'Капитан Андреево':[26.30,41.74],'Смолян':[24.70,41.58],'Перник':[23.04,42.60],'Пловдив':[24.75,42.15],'Плевен':[24.62,43.42],'Стара Загора':[25.63,42.43],'Хасково':[25.55,41.93]};
export const CAST={owl:'Веда',badger:'Капитан Рошко',lamb:'Пухи',mole:'Къртичко'};
export const ALL=CO.flatMap(c=>c.l.map((l,i)=>({c,l,i})));
