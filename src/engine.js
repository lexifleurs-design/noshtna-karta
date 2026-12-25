import {THREE,V,fur,wood,felt,mat,mesh,ell,textTex,paw,tint,critter} from './core.js';
import {W,F,TY,damp,lerp,gold,wd,glow} from './world.js';
import {S} from './audio.js';
import {ui} from './ui.js';
export const ease=t=>t*t*(3-2*t);
const ST={paper:['#f3e6c4','#2a1a10','#b98a45'],wood:['#3a2114','#ffe8c4','#c9983f'],red:['#4f1712','#ffe7cf','#ff7a55'],blue:['#1f4a60','#eaf6f4','#8cc3cf'],green:['#3d5a2a','#f3f8df','#b9d58a'],gold:['#d9a13a','#2a1a10','#fff0c4'],grey:['#5c606c','#f1f2f5','#b9bdc9'],plum:['#5a3a66','#f6eafa','#c79bd6']};
const slabs={};function slab(w,h){const k=w.toFixed(2)+h.toFixed(2);if(slabs[k])return slabs[k];const r=Math.min(.07,h*.25),s=new THREE.Shape();const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
 const g=new THREE.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:5});g.translate(0,0,-.035);return slabs[k]=g}
export function drawText(x,t,w,h,{pad=34,max=64,min=20,color='#000',weight=700,align='center'}={}){let f=max,L;const wrap=()=>{x.font=F(f,weight);const o=[];for(const para of t.split('\n')){let l='';for(const q of para.split(' ')){const n=l?l+' '+q:q;if(x.measureText(n).width>w-pad*2&&l){o.push(l);l=q}else l=n}o.push(l)}return o};
 for(;;f-=2){L=wrap();if(f<=min)break;if(L.length*f*1.14<=h-pad*1.3&&Math.max(...L.map(l=>x.measureText(l).width))<=w-pad*2)break}
 x.fillStyle=color;x.textAlign=align;x.textBaseline='middle';const ax=align=='center'?w/2:pad;L.forEach((l,i)=>x.fillText(l,ax,h/2+(i-(L.length-1)/2)*f*1.14+f*.03));x.textBaseline='alphabetic'}
export function faceTex(w,h,text,style,o={}){const[bg,fg,bd]=ST[style];return textTex(w,h,x=>{const R=h*.2;x.clearRect(0,0,w,h);x.fillStyle=bg;x.beginPath();x.roundRect(2,2,w-4,h-4,Math.min(36,h*.24));x.fill();
 if(style=='paper'){x.globalAlpha=.06;for(let i=0;i<90;i++){x.fillStyle=i%2?'#7a4a20':'#fff';x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,1.5)}x.globalAlpha=1}
 x.strokeStyle=bd;x.lineWidth=5;x.setLineDash([18,11]);x.beginPath();x.roundRect(13,13,w-26,h-26,Math.min(28,h*.18));x.stroke();x.setLineDash([]);
 if(o.num){x.fillStyle=bd;x.beginPath();x.arc(58,h/2,34,0,7);x.fill();x.fillStyle=bg;x.font=F(48);x.textAlign='center';x.fillText(o.num,58,h/2+16)}
 x.save();if(o.num)x.translate(76,0);drawText(x,text,o.num?w-76:w,h,{color:fg,max:o.max||62,pad:o.num?22:32});x.restore()})}
const PX=440;
export class Thing{constructor(g){this.g=g;this.p=V(0,0,0);this.v=V(0,0,0);this.to=V(0,0,0);this.r=new THREE.Euler();this.rt=V(0,0,0);this.s=.01;this.sv=0;this.st=1;this.en=true;g.userData.th=this;this.k=150}
 at(x,y,z){this.p.set(x,y,z);this.to.set(x,y,z);this.v.set(0,0,0);this.g.position.copy(this.p);return this}
 go(x,y,z){this.to.set(x,y,z);return this}
 rot(x,y=0,z=0,snap){this.rt.set(x,y,z);if(snap)this.r.set(x,y,z);return this}
 hitbox(w,h,d,y=0,rx=0){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),HB);b.position.y=y;b.rotation.x=rx;b.userData.th=this;this.g.add(b);this.hit=b;return this}
 upd(dt){if(this.drift&&!this.held)this.drift(this,dt);const n=dt>.02?2:1,d=dt/n;for(let i=0;i<n;i++){const k=this.held?260:this.k,c=2*Math.sqrt(k)*.82;for(const a of['x','y','z']){this.v[a]+=(k*(this.to[a]-this.p[a])-c*this.v[a])*d;this.p[a]+=this.v[a]*d}this.sv+=(220*(this.st*(this.hov&&!this.held?1.05:1)-this.s)-22*this.sv)*d;this.s+=this.sv*d}
  const q=1-Math.exp(-11*dt);this.r.x=lerp(this.r.x,this.rt.x,q);this.r.y=lerp(this.r.y,this.rt.y,q);this.r.z=lerp(this.r.z,this.rt.z+(this.held?Math.max(-.35,Math.min(.35,-this.v.x*.05)):0),q);
  this.g.position.copy(this.p);if(this.hov&&!this.held)this.g.position.y+=.035;if(this.shk>0){this.shk-=dt;this.g.position.x+=Math.sin(this.shk*60)*.05*this.shk*2}this.g.rotation.copy(this.r);this.g.scale.setScalar(Math.max(.001,this.s));
  if(this.fm){this.fm.emissiveIntensity=damp(this.fm.emissiveIntensity,this.held?.62:this.hov?.6:this.hint?.55+.3*Math.sin(W.t*7):this.em??.4,12,dt)}}
 shake(){this.shk=.45}
 dispose(){this.g.parent?.remove(this.g);if(this.fm){this.fm.map.dispose();this.fm.dispose()}}}
const HB=new THREE.MeshBasicMaterial({visible:false});
export class Card extends Thing{constructor(text,o={}){super(new THREE.Group());const{w=1.4,h=.42,style='paper',num,max}=o;this.text=text;this.w=w;this.h=h;this.style=style;const b=mesh(slab(w,h),mat(style=='paper'?'#9a6c3c':'#23130b'),null,[-Math.PI/2,0,0],this.g);
  const t=faceTex(Math.round(w*PX),Math.round(h*PX),text,style,{num,max});this.fm=new THREE.MeshStandardMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.4,roughness:.8,transparent:true});const f=new THREE.Mesh(new THREE.PlaneGeometry(w,h),this.fm);f.rotation.x=-Math.PI/2;f.position.y=.011;f.receiveShadow=true;this.g.add(f);this.hitbox(w,.09,h);this.em=o.em??.4}
 restyle(style){const old=this.fm.map;const t=faceTex(Math.round(this.w*PX),Math.round(this.h*PX),this.text,style);this.fm.map=this.fm.emissiveMap=t;old.dispose();this.style=style}
 setText(tx,style=this.style){this.text=tx;this.restyle(style)}}
export const TILT=.42;
// slot visual
export function slotMark(w,h,text='',color='#ffd98a'){const t=textTex(Math.round(w*300),Math.round(h*300),(x,a,b)=>{x.clearRect(0,0,a,b);x.fillStyle='rgba(10,16,26,.42)';x.beginPath();x.roundRect(6,6,a-12,b-12,26);x.fill();x.strokeStyle=color;x.lineWidth=6;x.setLineDash([22,14]);x.beginPath();x.roundRect(9,9,a-18,b-18,24);x.stroke();if(text)drawText(x,text,a,b,{color,max:58,pad:24})});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.8}));return m}
export class Ctx{constructor(){this.g=new THREE.Group();W.scene.add(this.g);this.th=[];this.slots=[];this.fns=[];this.w=[];this.t=0;this.alive=true;Ctx.all.add(this)}
 add(o){if(o instanceof Thing){this.th.push(o);this.g.add(o.g)}else this.g.add(o);return o}
 del(t){t.en=false;this.th=this.th.filter(q=>q!=t);if(H.held==t)H.held=null;t.dispose()}
 slot(o){o.r=o.r||.12;o.on=true;this.slots.push(o);return o}
 every(f){this.fns.push(f);return f}
 until(f){return new Promise(r=>this.w.push([f,r]))}
 sleep(s){const e=this.t+s;return this.until(()=>this.t>=e)}
 tick(dt){this.t+=dt;for(const f of[...this.fns])if(f(dt)===false)this.fns=this.fns.filter(q=>q!=f);for(const t of this.th)t.upd(dt);const w=this.w;this.w=[];for(const q of w){if(q[0]())q[1]();else this.w.push(q)}}
 async leave(){for(const t of this.th){t.en=false;t.drift=null;t.st=0;t.to.y+=.4;S.t}this.slots=[];await this.sleep(.35);this.kill()}
 kill(){this.alive=false;this.w=[];this.fns=[];if(H.held&&this.th.includes(H.held))H.held=null;for(const t of this.th)t.dispose();W.scene.remove(this.g);Ctx.all.delete(this)}}
Ctx.all=new Set();
// ---- the hand
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(0,-.2),pl=new THREE.Plane(V(0,1,0),-(TY+.1)),tmp=V(0,0,0),pv=new THREE.Plane(V(0,0,1),0);
export const H={ndc,held:null,hov:null,pt:V(1.4,TY+.1,.6),press:0,sticky:false,free:null,on:true,px:0,py:0};
const all=()=>[...Ctx.all].flatMap(c=>c.th);
export function planeAt(y){pl.constant=-y;ray.setFromCamera(ndc,W.cam);return ray.ray.intersectPlane(pl,V(0,0,0))||V(0,y,0)}
export function screenOf(p){tmp.copy(p).project(W.cam);return[tmp.x*W.cam.aspect,tmp.y,tmp.z]}
function nearSlot(){let b=null,bd=9;for(const c of Ctx.all)for(const s of c.slots){if(!s.on||(s.ok&&!s.ok(H.held)))continue;const q=screenOf(s.pos);const d=Math.hypot(q[0]-ndc.x*W.cam.aspect,q[1]-ndc.y)/2;const m=s.r;if(d<m&&d<bd){bd=d;b=s}}return b}
export function initHand(cv){const mv=e=>{ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight*2-1));H.px=e.clientX;H.py=e.clientY};
 addEventListener('pointermove',mv);cv.addEventListener('pointerdown',e=>{if(e.button)return;mv(e);cv.focus?.();down()});addEventListener('pointerup',e=>{if(e.button)return;mv(e);up()});
 const g=paw('#c98e5a','',{side:-1,long:3.4,layers:14,k:.8});g.scale.setScalar(.92);const A=g.children[0];g.remove(A);W.scene.add(g,A);H.paw=g;H.arm=A;A.scale.set(.86,.92,.86);
 const l=paw('#c98e5a','',{side:1,long:3.4,layers:14,k:.8});l.scale.setScalar(.92);const B=l.children[0];l.remove(B);W.scene.add(l,B);H.lp=l;H.la=B;B.scale.set(.86,.92,.86);H.pp=V(1.6,TY+.5,.9)}
export function down(){if(!H.on)return;pick();H.t0=performance.now();H.sx=H.px;H.sy=H.py;if(H.held&&H.sticky){H.sticky=false;drop();return}const t=H.hov;H.press=1;if(!t){H.onEmpty?.(planeAt(TY+.08));return}if(t.drag){H.held=t;t.held=true;H.sticky=false;S.grab();t.onGrab?.()}else if(t.click){t.click(t)}}
export function up(){if(!H.held)return;if(performance.now()-H.t0<240&&Math.hypot(H.px-H.sx,H.py-H.sy)<8){H.sticky=true;return}if(!H.sticky)drop()}
export function drop(){const t=H.held;if(!t)return;const s=nearSlot();H.held=null;t.held=false;H.sticky=false;if(s){t.rh!=null&&t.rot(t.rh);s.take(t)}else if(H.free&&H.free(t,planeAt(TY+.08))){}else{S.drop();t.home&&(t.go(...t.home),t.rh!=null&&t.rot(t.rh))}}
function pick(){if(H.held){H.hov=H.held;return}ray.setFromCamera(ndc,W.cam);const L=all().filter(t=>t.en&&t.hit&&(t.drag||t.click));const h=ray.intersectObjects(L.map(t=>t.hit),false);const n=h.length?h[0].object.userData.th:null;if(n!=H.hov){if(H.hov)H.hov.hov=false;H.hov=n;if(n){n.hov=true;S.tick()}}return h[0]}
export function updateHand(dt){if(H.custom){H.custom(dt);return}const h=H.on?pick():null;if(!H.on&&H.hov){H.hov.hov=false;H.hov=null}
 let p;if(H.held){if(H.vz!=null){pv.constant=-H.vz;ray.setFromCamera(ndc,W.cam);p=ray.ray.intersectPlane(pv,V(0,0,0))||V(0,TY+.5,H.vz);p.y=Math.max(TY+.3,Math.min(TY+2.6,p.y))}else p=planeAt(TY+.5);p.x=Math.max(-3.4,Math.min(3.4,p.x));p.z=Math.max(-2,Math.min(2.2,p.z));const t=H.held;t.to.set(p.x,p.y,p.z);t.rot(H.vz!=null?1.05:.5);H.pt.copy(p)}else{p=h?h.point.clone():planeAt(TY+.12);p.x=Math.max(-3.6,Math.min(3.6,p.x));p.z=Math.max(-2.2,Math.min(2.4,p.z));H.pt.copy(p)}
 const s=H.held?nearSlot():null;if(s!=H.ns){H.ns&&H.ns.hov&&H.ns.hov(false);s&&s.hov&&s.hov(true);H.ns=s;s&&S.tick()}
 W.look.lerp(H.pt,1-Math.exp(-5*dt));W.mx=damp(W.mx,ndc.x,4,dt);W.my=damp(W.my,ndc.y,4,dt);H.press=Math.max(0,H.press-dt*4.5);
 const cap=H.held||H.hov;ui.cap(cap&&cap.text&&cap.cap!==false?cap.text:'');document.body.style.cursor=H.held?'grabbing':H.hov?'pointer':'default';
 // paw pose
 const gr=H.held?1:0;H.gr=damp(H.gr||0,gr,14,dt);const tgt=V(H.pt.x+(H.held?(H.held.w||.5)*.45:.05),H.pt.y+(H.held?.0:.13)-H.press*.12,H.pt.z+(H.held?.3:.17));H.pp.lerp(tgt,1-Math.exp(-22*dt));
 const g=H.paw;g.visible=H.arm.visible=H.lp.visible=H.la.visible=!H.hide;g.rotation.set(-.78-H.gr*.35-H.press*.35,.1,.42);g.position.copy(H.pp);armTo(g,H.arm,V(H.pp.x*.45+1.7,Math.min(1.8,W.camP.y-1.1),W.camP.z+.25));
 const r=H.lp;const lt=H.lt||[-3.25,TY+.3,1.95];H.lq=H.lq||V(...lt);H.lq.lerp(V(...lt),1-Math.exp(-5*dt));r.position.copy(H.lq);r.position.y+=Math.sin(W.t*1.3)*.012;r.rotation.set(-.85,0,-.5);armTo(r,H.la,V(-3.5,Math.min(1.75,W.camP.y-1.2),W.camP.z+.2))}
function armTo(q,A,sh){q.updateMatrixWorld(true);const w=V(0,-.02,-.02).applyMatrix4(q.matrixWorld),y=w.clone().sub(sh).normalize();const sy=Math.max(.92,(w.distanceTo(sh)+.9)/3.4);A.scale.y=sy;A.quaternion.setFromUnitVectors(V(0,1,0),y);A.position.copy(w).addScaledVector(y,-(3.74*sy/2-.1))}
// little effects
export function burst(c,p,color='#ffd98a',n=14){const m=glow(color),g=new THREE.TetrahedronGeometry(.028);const L=[];for(let i=0;i<n;i++){const k=new THREE.Mesh(g,m);k.position.copy(p);const a=Math.random()*6.28,v=.5+Math.random()*1.1;L.push([k,V(Math.cos(a)*v,1.2+Math.random()*1.2,Math.sin(a)*v*.7)]);c.g.add(k)}let t=0;c.every(dt=>{t+=dt;for(const[k,v]of L){v.y-=4.2*dt;k.position.addScaledVector(v,dt);k.rotation.x+=9*dt;k.scale.setScalar(Math.max(.01,1-t/.8))}if(t>.8){L.forEach(([k])=>c.g.remove(k));return false}})}
export function tween(c,d,f){let t=0;return new Promise(r=>c.every(dt=>{t=Math.min(d,t+dt);f(ease(t/d));if(t>=d){r();return false}}))}
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export {V,THREE,W,TY,S,ui,fur,wood,felt,mat,mesh,ell,tint,critter,gold,wd,glow,damp,lerp,F,textTex};
