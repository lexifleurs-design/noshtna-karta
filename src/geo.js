import {noise,fbm,sst,vor,h2} from './core.js';
export const TY=1.0,MW=6.9,MH=4.1,S=1.3;
export const land=(x,z)=>{const e=Math.hypot(x/2.95,z/1.62);const isl=.5-Math.hypot((x-2.75)/.6,(z-1.25)/.45)*.6;return Math.max(1.0-e*.95+(fbm(x*.95+20,z*.95+4,5)-.47)*1.2,isl+(fbm(x*1.9,z*1.9,4)-.47)*.7)};
const PK=[[-1.35,-.95,.30,.42],[-.85,-1.12,.36,.36],[.95,-1.05,.34,.40],[1.5,-.8,.24,.34],[-2.0,-.35,.2,.36],[2.15,.15,.16,.3]];
export const H=(x,z)=>{const f=land(x,z);let y=.045*sst(0,.05,f)+.05*sst(.1,.7,f)*fbm(x*1.6+3,z*1.6);for(const[a,b,h,w]of PK){const d=Math.hypot(x-a,z-b)/w;y+=h*.8*Math.exp(-d*d*1.6)*(.72+.6*(fbm(x*5+a,z*5,3)))*sst(0,.12,f)}return y};
export const wv=(X,Z)=>vor(X+.13*(noise(X*4,Z*4)-.5),Z+.13*(noise(X*4+9,Z*4)-.5),S,2);
// sector order: index 1..9 -> voronoi id
export const SEC=[null,{v:-188,x:-.65,z:-.92},{v:-57,x:-.76,z:.66},{v:-245,x:-1.86,z:-.67},{v:-74,x:1.62,z:-.88},{v:57,x:2.14,z:.36},{v:-114,x:-2.04,z:.56},{v:0,x:.79,z:.66},{v:-302,x:-2.79,z:-.17},{v:-131,x:.45,z:-.64}];
export const ISL=[[-1.55,.1,1.0],[.35,-1.0,.62],[1.95,-.95,.74],[.75,.62,.72],[2.45,.75,.62],[-2.75,-1.35,.42],[-.55,1.45,.42]];
