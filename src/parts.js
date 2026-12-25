// small shared parts: a gear and a sign button for the map room
import {THREE,wd,Card,S,TILT} from './engine.js';
export function gear(col){const s=new THREE.Shape(),n=10;for(let i=0;i<n*4;i++){const a=i/(n*4)*6.2832,r=(i%4<2)?.24:.185;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const h=new THREE.Path();h.absarc(0,0,.06,0,7);s.holes.push(h);const g=new THREE.Group();const e=new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});e.rotateX(-Math.PI/2);wd(e,col,null,null,g);return g}
const place=(t,x,y,z,o={})=>{t.home=[x,y,z];t.rh=o.rx??TILT;t.at(o.fx??x,o.fy??y+1.1,o.fz??z);t.go(x,y,z);t.rot(o.rx??TILT,0,o.rz??0,true);return t};
export function btn(c,text,x,y,z,f,o={}){const b=new Card(text,{w:o.w||1.5,h:o.h||.42,style:o.style||'red'});b.click=()=>{b.sv=-3;S.wood();f(b)};b.cap=o.cap;if(o.cap===undefined)b.cap=false;c.add(b);place(b,x,y,z,{rx:o.rx});return b}
