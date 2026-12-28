import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let sd=7;export const seed=s=>sd=s;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const h2=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
export {h2};
export function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);
 return (h2(i,j)*(1-f)+h2(i+1,j)*f)*(1-g)+(h2(i,j+1)*(1-f)+h2(i+1,j+1)*f)*g}
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+11;y=y*2.03+5;a*=.5}return s};
export const sst=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export function vor(x,z,S,sdx=0){const ci=Math.floor(x/S),cj=Math.floor(z/S);let b=null,bd=1e9,L=[];
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const a=ci+i,c=cj+j,p=[(a+.15+.7*h2(a+sdx,c))*S,(c+.15+.7*h2(c+sdx+31,a))*S,a*57+c*131];L.push(p);const d=(p[0]-x)**2+(p[1]-z)**2;if(d<bd){bd=d;b=p}}
 let e=1e9,al=0;for(const p of L){if(p===b)continue;const nx=p[0]-b[0],nz=p[1]-b[1],l=Math.hypot(nx,nz);const d=((b[0]+p[0])/2-x)*nx/l+((b[1]+p[1])/2-z)*nz/l;if(d<e){e=d;al=(x*-nz+z*nx)/l}}
 return{id:b[2],c:b,e,al}}
// ---------- handmade materials: felt, clay, paper, wood and knit, projected from three sides (the look of Pocketlight)
import tFelt from './tex/felt.webp';import tClay from './tex/clay.webp';import tPaper from './tex/paper.webp';import tWood from './tex/wood.webp';import tKnit from './tex/knit.webp';
const SRC={felt:tFelt,clay:tClay,paper:tPaper,wood:tWood,knit:tKnit};export const CT={};for(const k in SRC)CT[k]={value:null};CT.woodv=CT.wood;
export const loadCraft=(aniso=8)=>Promise.all(Object.keys(SRC).map(k=>new Promise((r,e)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=aniso;t.needsUpdate=true;CT[k].value=t;r()};i.onerror=e;i.src=SRC[k]})));
const DEF={felt:{scale:.95,bump:1.05,fuzz:.7,rough:1,contrast:.5},clay:{scale:1.15,bump:1.05,fuzz:0,rough:.56,contrast:.3},paper:{scale:1.1,bump:.8,fuzz:0,rough:.95,contrast:.16},wood:{scale:.9,bump:.5,fuzz:0,rough:.7,contrast:.6},woodv:{scale:.9,bump:.5,fuzz:0,rough:.7,contrast:.6},knit:{scale:.8,bump:.95,fuzz:.4,rough:1,contrast:.7}};
const CV='varying vec3 vCp,vCn;\n',CF='varying vec3 vCp,vCn;uniform sampler2D cT;uniform vec4 cK;uniform mat3 normalMatrix;vec3 cO;float cH;\n';
// clay kneaded from two shades of the same colour, with a few darker grains
const MARB=`p=vCp*.62+vec3(.31,.17,.53);float mz=texture2D(cT,p.xy+p.z*.37).b+texture2D(cT,p.zy*1.7-p.x*.29).b;float mv=smoothstep(.72,1.28,mz);diffuseColor.rgb*=mix(vec3(.86,.85,.9),vec3(1.09,1.07,1.02),mv);vec3 gq=floor(vCp*46.);float gr=fract(sin(dot(gq,vec3(12.9,78.2,37.7)))*43758.5);diffuseColor.rgb*=1.-.2*step(.988,gr);`;
// a big cushion: panels, a dent along the seams and thick white stitches across them
const QUILT=`float qa=atan(vCp.z,vCp.x)*11./6.28318,qr=length(vCp.xz),qf=fract(qa),qd=(.5-abs(qf-.5))*6.28318/11.*qr,qs=sign(qf-.5);float qe=min(1.,qr*.35);float qp=mod(floor(qa),2.);diffuseColor.rgb*=mix(1.,.93+.12*qp,qe);diffuseColor.rgb*=mix(1.,mix(.66,1.,smoothstep(.0,.62,qd)),qe);cO+=normalize(vec3(-vCp.z,0.,vCp.x)+1e-4)*qs*exp(-qd*2.6)*.34*qe;float sv=(fract(vCp.y*2.+floor(qa)*.37)-.5)*.5,sd=length(vec2(max(0.,qd-.17),sv))-.062,sa=fwidth(sd)*.8+.004;float st=(1.-smoothstep(-sa,sa,sd))*step(1.2,qr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.95,.86),st*.88);float sh=(1.-smoothstep(0.,.07,sd))*(1.-st)*step(1.2,qr);diffuseColor.rgb*=1.-.22*sh;`;
export function craftify(m,kind,o={}){const D={...DEF[kind],...o},v=kind=='woodv';const K={value:new THREE.Vector4(D.scale,D.bump,D.fuzz,D.contrast)};m.onBeforeCompile=s=>{s.uniforms.cT=CT[kind];s.uniforms.cK=K;s.vertexShader=CV+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCp=position;vCn=normal;');
 const A=v?'p.yz':'p.zy',B=v?'p.zx':'p.xz',C=v?'p.yx':'p.xy';const O=v?'vec3(0.,a.r-.5,a.g-.5)*w.x+vec3(b.g-.5,0.,b.r-.5)*w.y+vec3(c.g-.5,c.r-.5,0.)*w.z':'vec3(0.,a.g-.5,a.r-.5)*w.x+vec3(b.r-.5,0.,b.g-.5)*w.y+vec3(c.r-.5,c.g-.5,0.)*w.z';
 s.fragmentShader=CF+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 w=pow(abs(normalize(vCn)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vCp*cK.x;vec3 a=texture2D(cT,${A}).rgb,b=texture2D(cT,${B}).rgb,c=texture2D(cT,${C}).rgb;cH=a.b*w.x+b.b*w.y+c.b*w.z;cO=${O};
 ${kind=='knit'?'':`p*=2.9;a=texture2D(cT,${A}).rgb;b=texture2D(cT,${B}).rgb;c=texture2D(cT,${C}).rgb;cH=mix(cH,a.b*w.x+b.b*w.y+c.b*w.z,.42);cO=cO*.78+(${O})*.6;`}
 float f=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.4)*cK.z;diffuseColor.rgb*=mix(1.-cK.w,1.+cK.w*.55,cH)+f;${kind=='clay'?MARB:''}${D.quilt?QUILT:''}}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor*mix(1.22,.74,cH),.04,1.);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize(normal-(normalMatrix/length(normalMatrix[0]))*cO*cK.y*2.);').replace('#include <aomap_fragment>','#include <aomap_fragment>\n reflectedLight.indirectDiffuse*=mix(1.,smoothstep(0.,.45,cH),.45);')};
 m.customProgramCacheKey=()=>'craft'+(kind=='clay'||kind=='knit'?kind:v?'v':'')+(D.quilt?'q':'')+(D.key||'');m.userData.craft=K;return m}
const kc={};export function craft(kind,color,o){const k=kind+color+(o?JSON.stringify(o):'');if(kc[k])return kc[k];const{scale,bump,fuzz,contrast,rough,vc,quilt,cc,ccr,...r}=o||{};const q={};for(const[a,b]of Object.entries({scale,bump,fuzz,contrast,quilt}))if(b!==undefined)q[a]=b;const phy=kind=='clay'&&!r.metalness||cc;const M=kc[k]=craftify(new THREE[phy?'MeshPhysicalMaterial':'MeshStandardMaterial']({color,roughness:rough??DEF[kind].rough,envMapIntensity:1,vertexColors:!!vc,...(kind=='clay'&&!r.metalness?{clearcoat:cc??.55,clearcoatRoughness:ccr??.22}:cc?{clearcoat:cc,clearcoatRoughness:ccr??.2}:{}),...r}),kind,q);M.userData.k=[kind,color,o];coat(M);return M}
// glaze: a thin hard layer over the paint. Weak computers draw without it
const GL=[];let glaze=true;const coat=m=>{if(m.isMeshPhysicalMaterial&&m.clearcoat>0){m.userData.cc=m.clearcoat;GL.push(m);if(!glaze)m.clearcoat=0}};export const setGlaze=v=>{if(v==glaze)return;glaze=v;for(const m of GL)m.clearcoat=v?m.userData.cc:0};
const HN=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
export function tint(geo,fn){const p=geo.attributes.position,c=new Float32Array(p.count*3),k=new THREE.Color();
 for(let i=0;i<p.count;i++){k.set(fn(p.getX(i),p.getY(i),p.getZ(i)));c[i*3]=k.r;c[i*3+1]=k.g;c[i*3+2]=k.b}
 geo.setAttribute('color',new THREE.BufferAttribute(c,3));return geo}
// a small block of soft noise shared by all furs: one lookup instead of dozens of hashes
let n3t;const N3T=()=>{if(n3t)return n3t;const n=32,d=new Uint8Array(n*n*n*4);let q=9;for(let i=0;i<d.length;i++){q=(q*16807)%2147483647;d[i]=q%256}n3t=new THREE.Data3DTexture(d,n,n,n);n3t.format=THREE.RGBAFormat;n3t.minFilter=n3t.magFilter=THREE.LinearFilter;n3t.wrapS=n3t.wrapT=n3t.wrapR=THREE.RepeatWrapping;n3t.needsUpdate=true;return n3t};
// plush: a felt body with a short dense pile. Crisp up close and light enough to draw at full sharpness
export const FQ={n:3};
export function fur(geo,o={}){const{color='#fff',curl=0,vc=!!geo.attributes.color,knit}=o;const g=new THREE.Group(),wool=curl>.3;if(wool)geo=woolly(geo,o.len||.1);
 const m=craft(knit?'knit':'felt',color,{vc,fuzz:.85,scale:o.fs||(wool?1.2:1.5),bump:wool?.8:.7,contrast:.55});const base=new THREE.Mesh(geo,m);base.castShadow=base.receiveShadow=true;g.add(base);
 const n=o.pile===0?0:FQ.n;if(!n||wool||knit)return g;const len=Math.min(.03,(o.len||.05)*.42),p=pile(vc,color,len,o.den?Math.min(150,o.den*2.6):110);const ig=geo.clone(),im=new THREE.InstancedMesh(ig,p,n),L=new Float32Array(n),I=new THREE.Matrix4();for(let i=0;i<n;i++){L[i]=(i+1)/n;im.setMatrixAt(i,I)}ig.setAttribute('layer',new THREE.InstancedBufferAttribute(L,1));im.receiveShadow=true;im.computeBoundingSphere();im.boundingSphere.radius=im.boundingSphere.radius*1.04+len;g.add(im);return g}
const pc={};let pileOn=true;export const setPile=v=>{pileOn=v;for(const k in pc)pc[k].visible=v};function pile(vc,color,len,den){const k=[vc,color,len.toFixed(3),den|0].join();if(pc[k])return pc[k];const m=pc[k]=new THREE.MeshStandardMaterial({color,vertexColors:vc,roughness:1,envMapIntensity:1,visible:pileOn});m.onBeforeCompile=s=>{s.uniforms.uL={value:len};s.uniforms.uD={value:den};s.vertexShader='attribute float layer;varying float vL;varying vec3 vP;uniform float uL;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*layer*uL;transformed.y-=.3*uL*layer*layer;vL=layer;vP=position;');
 s.fragmentShader='varying float vL;varying vec3 vP;uniform float uD;\nvec4 h43(vec3 p){vec4 q=fract(vec4(p.xyzx)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q=vP*uD;vec4 rh=h43(floor(q)+200.);float d=length(fract(q)-.5-(rh.xyz-.5)*.4);if(d>.66*(1.-vL*.55)||vL>.45+.6*rh.w)discard;diffuseColor.rgb*=.82+.34*vL*rh.w+.08;`).replace('#include <opaque_fragment>',`float rr=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),2.4);outgoingLight+=diffuseColor.rgb*rr*.28;
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'pile';return m}
// curls of wool are real bumps, pressed like little balls of clay
function woolly(geo,len){let g=geo.clone();if(!g.index){g.deleteAttribute('uv');g=mergeVertices(g,1e-3);g.computeVertexNormals()}const p=g.attributes.position,n=g.attributes.normal,a=Math.min(.06,len*.55),f=1/Math.max(.09,len*1.35);for(let i=0;i<p.count;i++){const x=p.getX(i)*f,y=p.getY(i)*f,z=p.getZ(i)*f;let b=9;const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);for(let q=0;q<27;q++){const A=X+q%3-1,B=Y+(q/3|0)%3-1,C=Z+(q/9|0)-1,s=A*127.1+B*311.7+C*74.7,r=k=>{const v=Math.sin(s+k*17.3)*43758.5;return v-Math.floor(v)};const d=(A+.2+.6*r(1)-x)**2+(B+.2+.6*r(2)-y)**2+(C+.2+.6*r(3)-z)**2;if(d<b)b=d}const h=(1-Math.min(1,Math.sqrt(b)*1.15))*a;p.setXYZ(i,p.getX(i)+n.getX(i)*h,p.getY(i)+n.getY(i)*h,p.getZ(i)+n.getZ(i)*h)}g.computeVertexNormals();return g}
export function wood(geo,o={}){const{color='#c89a62',paint=0,scale=1,rough=.6}=o;const me=new THREE.Mesh(geo,craft(paint>.5?'clay':'wood',color,{vc:!!geo.attributes.color,rough,scale:paint>.5?scale*.8:scale*1.1,bump:.5,contrast:paint>.5?.24:.6}));me.castShadow=me.receiveShadow=true;return me}
export const ell=(x,y,z,d=40)=>{const g=new THREE.SphereGeometry(1,d,Math.round(d*.7));g.scale(x,y,z);g.computeVertexNormals();return g};
const mc={};export function mat(color,o={}){const k=color+JSON.stringify(o);if(!mc[k]){mc[k]=new THREE[o.clearcoat?'MeshPhysicalMaterial':'MeshStandardMaterial']({color,roughness:o.roughness??.8,metalness:o.metalness||0,side:o.side||0,envMapIntensity:o.envMapIntensity??1,...(o.clearcoat?{clearcoat:o.clearcoat,clearcoatRoughness:o.clearcoatRoughness??.06}:{})});coat(mc[k])}return mc[k]}
export function mesh(geo,m,p,r,par){const k=new THREE.Mesh(geo,m);if(p)k.position.set(...p);if(r)k.rotation.set(...r);k.castShadow=k.receiveShadow=true;par&&par.add(k);return k}
export const felt=(color,o)=>craft('felt',color,{side:2,scale:1.3,...o});
export function stitches(pts,o={}){const {color='#fff',r=.012,gap=.6,n=24}=o;const c=new THREE.CatmullRomCurve3(pts,!!o.closed);const L=c.getLength()/n;const g=new THREE.CapsuleGeometry(r,L*gap,3,6);const m=felt(color);const G=new THREE.Group();
 for(let i=0;i<n;i++){const t=(i+.5)/n,p=c.getPointAt(t),d=c.getTangentAt(t);const k=new THREE.Mesh(g,m);k.position.copy(p);k.quaternion.setFromUnitVectors(V(0,1,0),d);k.castShadow=true;G.add(k)}return G}
export function button(r,color='#17120f'){const g=new THREE.Group();const s=new THREE.Shape();s.absarc(0,0,r,0,7);
 for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const h=new THREE.Path();h.absarc(a*r*.24,b*r*.24,r*.12,0,7);s.holes.push(h)}
 const ge=new THREE.ExtrudeGeometry(s,{depth:r*.12,bevelEnabled:true,bevelSize:r*.12,bevelThickness:r*.16,bevelSegments:4,curveSegments:24});
 mesh(ge,mat(color,{roughness:.22,clearcoat:1}),null,null,g);return g}
export function eye(r,color='#120d0b'){const g=new THREE.Group();g.userData.eye=1;mesh(ell(r,r,r*.6),mat(color,{roughness:.08,clearcoat:1,envMapIntensity:1.4}),null,null,g);
 mesh(ell(r*.28,r*.28,r*.1,12),new THREE.MeshBasicMaterial({color:'#fff'}),[-r*.32,r*.38,r*.5],null,g);return g}
export function textTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
// character. kind: owl, badger, lamb. S: 'plush' | 'wood'
export function critter(kind,S='plush',o={}){const G=new THREE.Group(),H=new THREE.Group();const W=S=='wood';G.arms=[];G.feet=[];
 const sk=(geo,fn,op={})=>{if(W){geo=geo.toNonIndexed();const f=typeof fn=='string'?()=>fn:fn,p=geo.attributes.position;const c=[];for(let i=0;i<p.count;i+=3)c.push(f((p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3));let n=0;tint(geo,()=>c[(n++/3)|0]);return wood(geo,{color:'#fff',paint:.85,scale:1.2})}tint(geo,typeof fn=='string'?()=>fn:fn);return W?wood(geo,{color:'#fff',paint:.8,scale:1.2}):fur(geo,{layers:o.layers||18,...op})};
 const add=(par,ob,p,r)=>{if(p)ob.position.set(...p);if(r)ob.rotation.set(...r);par.add(ob);return ob};const Q=o.k||1,D=W?9:Math.round(44*Q),sg=n=>Math.max(10,Math.round(n*Q)),wl=o.wool||22;
 const fm=(c)=>W?new THREE.MeshPhysicalMaterial({color:c,roughness:.5,clearcoat:.3,flatShading:true,side:2}):felt(c);
 G.add(H);H.position.y=1.02;
 if(kind=='owl'){const c1='#8a6248',c2='#e9d6b8',c3='#5d4034';
  if(!W)add(G,sk(ell(.4,.5,.36,D),(x,y,z)=>z>.12&&Math.abs(x)<.27&&y<.3?(Math.sin(y*38+Math.abs(x)*22)>.35?'#a87a58':c2):c1,{len:.05,den:44}),[0,.48,0]);
  add(H,sk(ell(.44,.38,.36,D),(x,y,z)=>{const a=Math.hypot(Math.abs(x)-.17,y+.01);return z>0&&a<.19?c2:(z>0&&Math.abs(x)<.06&&y<.2?c2:c1)},{len:.05,den:46}),[0,.06,0]);
  for(const s of[-1,1]){add(H,eye(.085),[s*.17,.08,W?.33:.36],[0,s*.25,0]);add(H,sk(new THREE.ConeGeometry(.09,.26,D/2|0||5),c3,{len:.04}),[s*.3,.42,.02],[0,0,-s*.42]);
   if(!W)G.arms.push(add(G,sk(ell(.12,.32,.22,sg(30)),c3,{len:.05}),[s*.42,.5,.02],[0,0,s*.22]))
   if(!W)G.feet.push(mesh(ell(.13,.06,.17),felt('#e39a35'),[s*.17,.04,.26],null,G))}
  mesh(new THREE.ConeGeometry(.055,.15,W?4:16),fm('#e39a35'),[0,-.02,W?.37:.42],[2.6,0,0],H)}
 if(kind=='badger'){const g='#77787c',w='#f3efe7',k='#2b2a2e';
  if(!W)add(G,sk(ell(.42,.5,.38,D),(x,y,z)=>z>.15&&Math.abs(x)<.26?'#d9d3c8':g,{len:.055,den:42}),[0,.48,0]);
  const st=(x,y,z)=>{const a=Math.abs(x);return a>.1&&a<.24&&y>-.16?k:w};
  add(H,sk(ell(.4,.35,.38,W?16:sg(64)),st,{len:.045,den:50}),[0,.04,0]);add(H,sk(ell(.17,.13,.2,W?8:sg(40)),w,{len:.03,den:58}),[0,-.08,.32]);
  mesh(ell(.065,.05,.05,W?6:20),W?fm(k):mat('#1b1718',{roughness:.25,clearcoat:1}),[0,-.03,.53],null,H);
  for(const s of[-1,1]){add(H,eye(.055),[s*.17,.08,W?.33:.36],[0,s*.35,0]);add(H,sk(ell(.11,.11,.06,W?6:24),(x,y,z)=>z>.02&&Math.hypot(x,y)<.07?w:k,{len:.03}),[s*.3,.32,0]);
   if(!W){G.arms.push(add(G,sk(ell(.12,.27,.13,sg(30)),k,{len:.045}),[s*.42,.52,.1],[-.35,0,s*.35]));G.feet.push(add(G,sk(ell(.15,.1,.2,sg(30)),k,{len:.04}),[s*.2,.06,.2]))}}
  if(!W){const m=stitches([V(0,-.13,.535),V(0,-.17,.5),V(-.05,-.2,.46)],{color:k,r:.009,n:3,gap:.9});H.add(m)}}
 if(kind=='lamb'){const w='#f6f1e6',f='#e5bfa6';
  if(!W)add(G,sk(ell(.42,.48,.4,D),w,{len:.11,den:21,curl:.7,layers:wl}),[0,.5,0]);
  add(H,sk(ell(.31,.33,.31,W?9:sg(40)),f,{len:.018,den:70,layers:10}),[0,.0,.05]);
  add(H,sk(ell(.36,.27,.3,W?6:sg(40)),w,{len:.11,den:21,curl:.7,layers:wl}),[0,.24,-.06]);
  for(const s of[-1,1]){add(H,eye(.055),[s*.14,.02,W?.31:.335],[0,s*.3,0]);add(H,sk(ell(.19,.075,.05,W?6:24),f,{len:.02,den:60,layers:10}),[s*.42,.03,0],[0,0,-s*.45]);
   if(!W){mesh(ell(.05,.03,.012),felt('#e58f86'),[s*.21,-.09,.3],[0,s*.6,0],H);G.arms.push(add(G,sk(ell(.1,.22,.11,24),f,{len:.02,den:60,layers:10}),[s*.42,.55,.12],[-.5,0,s*.5]));G.feet.push(add(G,sk(ell(.12,.09,.16,24),'#7a5a4c',{len:.02,den:60,layers:10}),[s*.18,.06,.2]))}}
  mesh(ell(.04,.028,.02,W?6:16),fm('#a4584f'),[0,-.07,W?.36:.365],null,H)}
 G.head=H;return G}
export function paw(color,pad,o={}){const g=new THREE.Group();const n=v=>Math.max(8,Math.round(v*(o.k||1)));const F=(ge)=>{tint(ge,()=>color);return fur(ge,{len:.04,den:78,layers:20,...o})};
 const a=new THREE.CapsuleGeometry(.17,o.long||1.1,n(o.long?24:16),n(36));{const p=a.attributes.position;}const A=F(a);A.position.y=-.1-(o.long||1.1)/2;g.add(A);const p=F(ell(.225,.2,.17,n(40)));p.position.y=.08;g.add(p);
 for(let i=0;i<3;i++){const t=F(ell(.085,.105,.09,n(26)));t.position.set((i-1)*.135,.255-Math.abs(i-1)*.035,.02);g.add(t)}const th=F(ell(.075,.12,.08,n(26)));th.position.set(.215*(o.side||1),.06,.05);th.rotation.z=-.7*(o.side||1);g.add(th);
 return g}
