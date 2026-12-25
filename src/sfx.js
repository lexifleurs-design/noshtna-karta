// Every button, card, slip and paper answers with a sound of its own: by what it is, where it is on the screen and its place in the row.
import{S}from'./audio.js';import{voice}from'./voice.js';
const HIT='button,.tz,.tc,.pin button,.ts,[role=button]';let over=null,dn=null,lx=0,ly=0,lt=0;
const pan=e=>e.clientX/innerWidth*1.6-.8,idx=n=>n.parentNode?[...n.parentNode.children].indexOf(n):0;
const kind=n=>n.matches('#sl,.slip')?'paper':n.matches('.tz')?'plush':n.matches('.tc,.hc,.ch')?'card':n.matches('.qo')?'wood':n.matches('.go')?'go':'ui';
export function initSfx(){addEventListener('pointerover',e=>{const n=e.target.closest?.(HIT+',#sl');if(n==over)return;over=n;if(!n||n.disabled||e.buttons)return;S.at(pan(e),()=>S.hov(idx(n)))},true);
 addEventListener('pointerdown',e=>{const n=e.target.closest?.(HIT+',#sl');if(!n||n.disabled)return;dn=n;lx=e.clientX;ly=e.clientY;const k=kind(n),i=idx(n);S.at(pan(e),()=>k=='paper'?S.lift():k=='plush'?S.squish(i):k=='card'?S.paper():k=='wood'?S.wood():k=='go'?S.snap(4):0)},true);
 addEventListener('pointermove',e=>{if(!dn||!e.buttons)return;const t=performance.now();if(t-lt<55)return;const d=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;lt=t;if(d>5&&dn.matches('#sl,.tc,.dr'))S.at(pan(e),()=>S.slide(d))},true);
 addEventListener('pointerup',e=>{if(dn&&dn.classList.contains('dr'))S.at(pan(e),()=>S.snap(2));dn=null},true);
 // whoever is speaking moves with the voice
 let sm=0;const st=document.documentElement.style;let was=0;const f=()=>{const v=voice.level();sm+=(v-sm)*.4;if(sm>.01||was){st.setProperty('--mou',sm.toFixed(3));was=sm>.01}requestAnimationFrame(f)};requestAnimationFrame(f)}
