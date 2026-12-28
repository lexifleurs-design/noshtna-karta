import {THREE,V,seed,rnd,noise,fbm,sst,h2,fur,wood,felt,mat,mesh,ell,button,textTex,critter,tint} from './core.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {TY,MW,MH,H,land,SEC} from './geo.js';
import {BAKED} from './baked.js';
import * as gfx from './gfx.js';
export {TY,MW,MH,H,SEC};
export const W={};
export const F=(px,w=700)=>`${w} ${px}px Philosopher, Georgia, serif`;
export const lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const img=src=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=e;i.src=src});
export const wd=(g,c,p,ro,par,o={})=>{const m=wood(tint(g,typeof c=='string'?()=>c:c),{color:'#fff',paint:.8,scale:3,...o});if(p)m.position.set(...p);if(ro)m.rotation.set(...ro);par&&par.add(m);return m};
export const gold=()=>mat('#d6a546',{metalness:1,roughness:.3,envMapIntensity:2.6});
export const glow=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
const MOODS={night:{lamp:50,face:34,hemi:1.15,red:9,blue:1.3,lan:0,exp:1.12},dark:{lamp:2.2,face:4,hemi:.42,red:3,blue:.55,lan:46,exp:1.1},storm:{lamp:26,face:24,hemi:.8,red:26,blue:1.2,lan:0,exp:1.08},sea:{lamp:0,face:0,hemi:1.9,red:1.5,blue:1.25,lan:0,exp:1.15},dawn:{lamp:62,face:44,hemi:1.9,red:0,blue:1.1,lan:0,exp:1.2}};
export async function buildWorld(canvas,onp){
 const r=W.r=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;gfx.init(r);
 const s=W.scene=new THREE.Scene();s.background=new THREE.Color('#0a1320');const pm=new THREE.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.09;
 const cam=W.cam=new THREE.PerspectiveCamera(61,16/9,.05,200);s.add(cam);onp(.1);
 const L=W.L={};L.hemi=new THREE.HemisphereLight('#7d9ccc','#3a2620',1.15);
 L.lamp=new THREE.SpotLight('#ffc684',50,14,.72,.85,1.6);L.lamp.position.set(-1.7,5,-1);L.lamp.target.position.set(-.05,1,.25);L.lamp.castShadow=true;L.lamp.shadow.mapSize.set(2048,2048);L.lamp.shadow.radius=4;L.lamp.shadow.bias=-.0005;L.lamp.shadow.normalBias=.018;
 L.face=new THREE.SpotLight('#ffd9a8',34,12,.62,.9,1.6);L.face.position.set(.5,4.2,3.2);L.face.target.position.set(0,1.7,-2.4);
 L.red=new THREE.PointLight('#ff3b25',9,7,1.8);L.red.position.set(4.6,2.9,-2.2);L.blue=new THREE.DirectionalLight('#6f9fe0',1.3);L.blue.position.set(-6,5,-6);
 L.lan=new THREE.SpotLight('#ffe2ad',0,9,.27,.55,1.2);L.lan.position.set(0,3.4,2);
 s.add(L.hemi,L.lamp,L.lamp.target,L.face,L.face.target,L.red,L.blue,L.lan,L.lan.target);W.mood='night';W.setMood=m=>W.mood=m;
 const room=W.room=new THREE.Group();s.add(room);
 // --- map
 const[mi,ii,ai]=await Promise.all([img(BAKED.map),img(BAKED.id),img(BAKED.atlas)]);onp(.3);
 const tx=(i,o={})=>{const t=new THREE.Texture(i);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;Object.assign(t,o);t.needsUpdate=true;return t};
 const c=document.createElement('canvas');c.width=ii.width;c.height=ii.height;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(ii,0,0);const idd=cx.getImageData(0,0,c.width,c.height).data;
 W.sectorAt=(x,z)=>{const i=Math.floor((x/MW+.5)*c.width),j=Math.floor((z/MH+.5)*c.height);if(i<0||j<0||i>=c.width||j>=c.height)return 0;return Math.round(idd[(j*c.width+i)*4]/25)};
 const idN=tx(ii,{colorSpace:THREE.NoColorSpace,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false}),idL=tx(ii,{colorSpace:THREE.NoColorSpace,minFilter:THREE.LinearFilter,generateMipmaps:false});
 const U=W.U={tN:{value:idN},tL:{value:idL},own:{value:Array.from({length:10},()=>new THREE.Vector4(1,1,1,0))},cen:{value:SEC.map(q=>q?new THREE.Vector2(q.x,q.z):new THREE.Vector2())},hot:{value:0},dim:{value:.74},tm:{value:0}};
 const g=new THREE.PlaneGeometry(MW,MH,330,196);g.rotateX(-Math.PI/2);{const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)))}g.computeVertexNormals();onp(.5);
 const m=new THREE.MeshStandardMaterial({map:tx(mi),roughness:.9,envMapIntensity:.5});m.onBeforeCompile=q=>{Object.assign(q.uniforms,U);q.vertexShader='varying vec3 vP;varying vec2 vQ;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=uv;');
  q.fragmentShader='varying vec3 vP;varying vec2 vQ;uniform sampler2D tN,tL;uniform vec4 own[10];uniform vec2 cen[10];uniform float hot,dim,tm;\n'+q.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  int sid=int(texture2D(tN,vQ).r*255./25.+.5);vec4 ow=own[sid];vec2 ed=texture2D(tL,vQ).gb;float ds=distance(vP.xz,cen[sid]);float on=sid>0?smoothstep(ow.w*1.7,ow.w*1.7-.12,ds)*step(.001,ow.w):0.;
  float lum=dot(diffuseColor.rgb,vec3(.3,.5,.2));diffuseColor.rgb=mix(diffuseColor.rgb*dim,ow.rgb*(.2+lum*1.12),on*.92*step(.5,ed.y));float ringE=on*(1.-on)*4.;float bord=exp(-ed.x*10.)*on;float hh=(abs(hot-float(sid))<.5&&sid>0)?1.:0.;`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  float Hh=vP.y*38.;float w=fwidth(Hh);float l=1.-smoothstep(.2,1.5,abs(fract(Hh-.5)-.5)/max(w,.002));l*=smoothstep(.8,.2,w)*smoothstep(.085,.12,vP.y);totalEmissiveRadiance+=vec3(1.,.42,.08)*l*.7;
  totalEmissiveRadiance+=vec3(1.,.5,.12)*(bord*.55*step(.5,ed.y)+ringE*1.2)+diffuseColor.rgb*hh*(.35+.12*sin(tm*4.))+vec3(1.,.6,.2)*hh*exp(-ed.x*14.)*.8;`)};
 const map=W.map=mesh(g,m,[0,TY,0],null,room);map.castShadow=false;
 const atlas=W.atlas=mesh(new THREE.PlaneGeometry(MW,MH).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:tx(ai),roughness:.9,transparent:true,envMapIntensity:.5}),[0,TY+.045,0],null,room);atlas.castShadow=false;
 // forests
 seed(77);{const tr=[];for(let i=0;i<150&&tr.length<74;i++){const q=i%5,x=[-.05,-2.15,1.95,.5,2.75][q]+(rnd()-.5)*[.8,.5,.7,.5,.5][q],z=[-1.42,-.95,-1.35,-1.45,-.75][q]+(rnd()-.5)*.36;if(land(x,z)<.08||H(x,z)>.2)continue;tr.push([x,z,.12+rnd()*.09,i%3])}
  const cg=new THREE.ConeGeometry(.05,1,6).toNonIndexed();cg.computeVertexNormals();const im=new THREE.InstancedMesh(cg,mat('#ffffff',{roughness:.7}),tr.length);const M=new THREE.Matrix4();tr.forEach(([x,z,h,k],i)=>{M.makeScale(1,h,1).setPosition(x,H(x,z)+h/2,z);im.setMatrixAt(i,M);im.setColorAt(i,new THREE.Color(['#4e6b3d','#5f7d43','#3d5a45'][k]))});im.castShadow=im.receiveShadow=true;W.trees=im;const pg=W.props=new THREE.Group();pg.position.y=TY;pg.add(im);room.add(pg)}
 // table
 const rim={color:'#6b3f25',flat:false,scale:.35,rough:.45};const bx=(w,h,d,p,ro)=>{const a=wood(new THREE.BoxGeometry(w,h,d),rim);a.position.set(...p);if(ro)a.rotation.set(...ro);room.add(a);return a};
 for(const q of[-1,1])bx(.26,.2,MH+.5,[q*(MW/2+.13),TY+.02,0]);bx(MW+.52,.2,.24,[0,TY+.02,-MH/2-.12]);bx(MW+.52,.2,.62,[0,TY-.13,MH/2+.24],[.62,0,0]);mesh(new THREE.BoxGeometry(MW+.3,1,MH+.3),mat('#2c1a12'),[0,.44,0],null,room);
 // seven lines on the rim
 W.lines=[];const rg=new THREE.Group();rg.position.set(0,TY+.006,MH/2+.24);rg.rotation.x=-Math.PI/2+.62;room.add(rg);W.rim=rg;const tw=5.05/7,th=.323;
 for(let i=0;i<7;i++){const cv=document.createElement('canvas');cv.width=514;cv.height=230;const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const me=new THREE.Mesh(new THREE.PlaneGeometry(tw,th),new THREE.MeshStandardMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.75,roughness:.7}));me.position.x=(i-3)*tw;rg.add(me);
  const o={me,i,txt:'',st:'',set(st,txt=o.txt,num){if(st==o.st&&txt==o.txt)return;o.st=st;o.txt=txt;const x=cv.getContext('2d');x.fillStyle='#24140d';x.fillRect(0,0,514,230);x.fillStyle={off:'#2c1a11',on:'#3b2415',bad:'#7a1c12',hot:'#5c3a1c',ok:'#3f5a2c'}[st];x.beginPath();x.roundRect(12,16,490,198,30);x.fill();x.fillStyle={off:'#5a4636',on:'#ffc257',bad:'#ff4a2c',hot:'#ffd98a',ok:'#c6f08a'}[st];x.beginPath();x.arc(62,115,24,0,7);x.fill();x.fillStyle=st=='off'?'#8f7a62':'#ffe8c4';x.textAlign='left';let f=92;do{f-=2;x.font=F(f)}while(x.measureText(txt).width>380);x.fillText(txt,104,115+f*.31);t.needsUpdate=true}};W.lines.push(o)}
 onp(.62);
 // room
 const wallT=textTex(1024,1024,(x,w)=>{x.fillStyle='#26314a';x.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.save();x.translate(i*256+128,j*256+128);const g=x.createRadialGradient(-14,-20,6,0,0,165);g.addColorStop(0,'#6078a4');g.addColorStop(1,'#34425f');x.fillStyle=g;x.fillRect(-126,-126,252,252);x.restore()}});wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;wallT.repeat.set(26/3.2,8/3.2);
 mesh(new THREE.PlaneGeometry(26,8),new THREE.MeshStandardMaterial({map:wallT,roughness:1}),[0,3,-3.6],null,room);mesh(new THREE.PlaneGeometry(40,14),mat('#3a2c2e',{roughness:1}),[0,0,0],[-Math.PI/2,0,0],room);
 {const br=gold();const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.2,.24,.06,40),br,[0,.03,0],null,g);mesh(new THREE.CylinderGeometry(.022,.022,.75,16),br,[0,.4,0],null,g);const sh=new THREE.MeshStandardMaterial({color:'#17705a',side:2,roughness:.3,emissive:'#0c3b2d',emissiveIntensity:.5});mesh(new THREE.CylinderGeometry(.15,.36,.28,40,1,true),sh,[.04,.82,.06],[.15,0,-.08],g);W.bulb=mesh(ell(.1,.1,.1,20),glow('#ffe2ae'),[.04,.73,.07],null,g);g.position.set(-3.22,TY+.12,-2.0);room.add(g)}
 // officers
 const cap=(o,c)=>{const g=mesh(new THREE.SphereGeometry(.31,30,16,0,6.3,0,1.45),felt(c),[0,.27,-.02],[-.1,0,0],o.head);g.scale.set(1.12,.62,1.12);mesh(new THREE.CylinderGeometry(.33,.33,.08,40),felt('#1f2a3a'),[0,.29,-.01],[-.1,0,0],o.head);mesh(ell(.24,.03,.17,28),mat('#141519',{roughness:.2}),[0,.25,.31],[.25,0,0],o.head);const b=button(.055,'#e8b24a');b.position.set(0,.37,.31);b.rotation.x=-.2;o.head.add(b)};
 const Y=.72;const owl=critter('owl','plush',{layers:11,k:.9});owl.position.set(-1.85,Y,-2.62);owl.rotation.y=.42;{const m=mat('#23262d',{roughness:.35});mesh(new THREE.TorusGeometry(.44,.028,10,40,Math.PI),m,[0,.1,0],null,owl.head);for(const q of[-1,1])mesh(ell(.07,.13,.13,24),felt('#c1493a'),[q*.45,.05,0],null,owl.head);mesh(new THREE.TorusGeometry(.29,.075,16,40),felt('#c1493a'),[0,.86,.02],[Math.PI/2,0,0],owl)}onp(.72);
 const bad=critter('badger','plush',{layers:11,k:.75});bad.position.set(-.02,Y,-2.78);cap(bad,'#3d5872');for(const q of[-1,1])mesh(ell(.13,.05,.09,20),felt('#e8b24a'),[q*.32,.78,.08],[0,0,-q*.45],bad);onp(.8);
 const lam=critter('lamb','plush',{layers:11,k:.75,wool:14});lam.position.set(1.85,Y+.02,-2.6);lam.rotation.y=-.42;mesh(new THREE.TorusGeometry(.27,.07,16,40),felt('#e8b24a'),[0,.86,.04],[Math.PI/2+.1,0,0],lam);onp(.86);
 W.off={owl,badger:bad,lamb:lam};let k=0;for(const n in W.off){const o=W.off[n];o.scale.setScalar(1.12);room.add(o);o.eyes=[];o.head.traverse(e=>{if(e.userData.eye)o.eyes.push(e)});Object.assign(o,{by:o.position.y,bry:o.rotation.y,jump:0,no:0,talk:0,ph:k++*1.7,bl:2+k,hx:0,hy:0})}
 W.look=V(0,1,0);
 // fog puffs
 const pf=fur(tint(mergeEll([[0,0,0,.2,.15,.17],[-.17,-.02,.02,.13,.1,.12],[.18,-.03,.01,.14,.1,.12],[.05,.09,-.02,.12,.1,.11]]),()=>'#8f94a3'),{len:.07,den:26,curl:.6,layers:8});W.puff=()=>{const g=new THREE.Group();const b=pf.clone();g.add(b);for(const q of[-1,1])mesh(ell(.024,.03,.014,12),mat('#1b1c22',{roughness:.3}),[q*.06,.03,.19],null,g);mesh(ell(.03,.01,.01,10),mat('#5a5d68'),[0,-.035,.195],null,g);return g};
 W.cur={...MOODS.night};
 W.camT={p:V(0,3.35,3.72),l:V(0,1,-.3)};W.camP=V(0,4.2,5.2);W.camL=V(0,1.4,-1);W.mx=W.my=0;W.shake=0;W.t=0;W.reliefT=0;W.relief=0;W.atlasT=1;W.at=1;
 W.setCam=(p,l,snap)=>{W.camT={p:V(...p),l:V(...l)};if(snap){W.camP.copy(W.camT.p);W.camL.copy(W.camT.l)}};
 onp(.95);return W}
function mergeEll(a){const gs=a.map(([x,y,z,rx,ry,rz])=>{const g=ell(rx,ry,rz,34);g.translate(x,y,z);return g.toNonIndexed()});const n=gs.reduce((s,g)=>s+g.attributes.position.count,0),P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of gs){P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);o+=g.attributes.position.array.length}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}
const q0=V(0,0,0);
export function updateWorld(dt){W.t+=dt;W.U.tm.value=W.t;const M=MOODS[W.mood],C=W.cur;for(const k in M)C[k]=damp(C[k],M[k],3,dt);const L=W.L;L.lamp.intensity=C.lamp*(W.flick?(.75+.25*Math.sin(W.t*31)*Math.sin(W.t*17)):1);L.face.intensity=C.face;L.hemi.intensity=C.hemi;L.red.intensity=C.red*(W.mood=='storm'?.6+.4*Math.sin(W.t*5):1);L.blue.intensity=C.blue;L.lan.intensity=C.lan;W.r.toneMappingExposure=C.exp;
 W.relief=damp(W.relief,W.reliefT,W.reliefT<W.relief?14:4,dt);const k=Math.max(.02,W.relief);W.map.scale.y=k;W.props.scale.y=k;W.props.visible=k>.05;W.at=damp(W.at,W.atlasT,5,dt);W.atlas.material.opacity=W.at;W.atlas.visible=W.at>.01;W.atlas.position.y=TY+.045+(1-W.at)*.25;
 for(const n in W.off){const o=W.off[n];const br=Math.sin(W.t*1.7+o.ph);o.jump=Math.max(0,o.jump-dt*1.5);o.no=Math.max(0,o.no-dt*1.4);o.talk=Math.max(0,o.talk-dt);const j=o.jump;o.position.y=o.by+Math.abs(Math.sin(j*Math.PI*2.5))*.16*Math.min(1,j*2);o.scale.set(1.12*(1-.012*br),1.12*(1+.014*br),1.12*(1-.012*br));
  const dx=W.look.x-o.position.x,dz=W.look.z-o.position.z,yw=Math.atan2(dx,dz)-o.bry;const ty=Math.max(-.7,Math.min(.7,Math.atan2(Math.sin(yw),Math.cos(yw))))*.75,tx=Math.max(-.12,Math.min(.14,(o.position.y+1.1-W.look.y)/Math.hypot(dx,dz)*.55-.08));o.hx=damp(o.hx,tx,5,dt);o.hy=damp(o.hy,ty,5,dt);
  o.head.rotation.set(o.hx+(o.talk>0?Math.sin(W.t*15)*.05:0),o.hy+(o.no>0?Math.sin(o.no*22)*.28*Math.min(1,o.no*2):0),Math.sin(W.t*.9+o.ph)*.03);
  o.bl-=dt;if(o.bl<-.12)o.bl=2+Math.random()*4;for(const e of o.eyes)e.scale.y=o.bl<0?.12:1}
 W.shake=Math.max(0,W.shake-dt*2.2);const kk=1-Math.exp(-3.2*dt);W.camP.lerp(W.camT.p,kk);W.camL.lerp(W.camT.l,kk);const c=W.cam;c.position.copy(W.camP);c.position.x+=W.mx*.1+Math.sin(W.t*40)*W.shake*.03;c.position.y+=Math.sin(W.t*.8)*.012+Math.cos(W.t*47)*W.shake*.03;const l=W.camL.clone();l.x+=W.mx*.3;l.y+=W.my*.12;c.lookAt(l)}
export function resize(){const w=innerWidth,h=innerHeight,a=w/h;W.r.setPixelRatio(Math.min(devicePixelRatio||1,W.q||1.5));W.r.setSize(w,h,false);W.cam.aspect=a;const base=Math.tan(61/2*Math.PI/180);W.cam.fov=2*Math.atan(a<16/9?base*(16/9)/a:base)*180/Math.PI;W.cam.updateProjectionMatrix();document.documentElement.style.setProperty('--u',Math.min(w/1920,h/1080)+'px')}
export function own(i,color,amt){const c=new THREE.Color(color);W.U.own.value[i].set(c.r,c.g,c.b,amt)}
