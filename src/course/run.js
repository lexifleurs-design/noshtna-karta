// One lesson: open the ideas on a table (or put them on a line), then a first-person mission, then a short exam.
import * as k from '../kit.js';
import{build}from'./scene.js';
import{board,timeline,closeBoard,BD}from'./boards.js';import{FMT}from'./kazus.js';import{paper}from'./pool.js';import{ask,X3}from'../bg/exam.js';import{ui}from'../ui.js';import{mission}from'./mission.js';
const{X,R,sleep,every}=k;
const boardOn=on=>{X.board=on;X.ctl=!on;X.unl=on;if(on){try{document.exitPointerLock?.()}catch(e){}ui.title('');ui.ask('');ui.stat('');ui.line()}else X.lock()};
export const exam=async(l,o={})=>{let b=document.querySelector('#bgq');b&&b.remove();b=document.createElement('div');b.id='bgq';document.body.append(b);X3.sv=o.sv;X3.save=o.save;const L=paper(l.id,4),bad=[];let ok=0;for(let i=0;i<L.length;i++){const y=await ask(L[i],{head:`Изпит · ${i+1} от ${L.length}`,next:i<L.length-1?'Следващ въпрос':'Оценката ми'});if(y)ok++;else bad.push(L[i])}b.remove();return{ok,n:L.length,bad}};
export const lesson=l=>({N:l.ch.length,fmt:FMT[l.id]||'d',build:()=>build(l),async run(o={}){const w=l.who,f=FMT[l.id]||'d',st=o.stage||(()=>{});BD.mist=0;BD.sol=null;await sleep(.2);k.look(0,-4);const op={who:w,jump(){},fast:o.fast};
 if(o.from!='exam'){if(o.from!='case'){st(1);boardOn(true);for(const c of l.ch)c.o?await timeline(c,op):await board(f,c,op)}
 st(2);X.board=false;X.ctl=true;X.unl=true;const m=await mission(l,o);if(o.sv){(o.sv.mi||(o.sv.mi={}))[l.id]=1;o.save()}R.mm=m}else R.mm=null;
 st(3);boardOn(true);const r=await exam(l,o);X.board=false;return r}});
