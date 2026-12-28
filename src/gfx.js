// The picture: the world is drawn in high dynamic range, then light shafts, motion blur, bloom and film tone are laid over it.
// Labels are drawn last, straight on the screen, so letters stay sharp.
import * as THREE from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
let R=null,A=null,B=null,HV=[],MIP=[],MR=null,ok=true;const HF=THREE.HalfFloatType,LF=THREE.LinearFilter;
// what the picture may cost: ms edge smoothing, rf mirror size, vs steps of the light shafts, mb motion blur, bl bloom, pt particles
export const Q={ms:4,rf:.5,vs:14,mb:1,bl:1,pt:1};
export const D={value:null},RS={value:new THREE.Vector2(1,1)};// depth of the finished picture, for labels
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fs=(fragmentShader,uniforms,o={})=>new FullScreenQuad(new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 u;\n'+fragmentShader,uniforms,depthTest:false,depthWrite:false,toneMapped:false,...o}));
const tx=()=>({value:null}),v2=()=>({value:new THREE.Vector2()}),v3=()=>({value:new THREE.Vector3()}),m4=()=>({value:new THREE.Matrix4()}),n1=(v=0)=>({value:v});
// a broken point (not a number) must not spread over the whole picture
const FX='vec3 fx(vec3 c){return vec3(c.r>=0.&&c.r<6e4?c.r:0.,c.g>=0.&&c.g<6e4?c.g:0.,c.b>=0.&&c.b<6e4?c.b:0.);}\n';
const IGN='float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n';
// ---------- light in the air: the view ray walks through the shadow map of the sun; the disc in the sky sends its own rays
const vol=fs(`#include <packing>
${IGN}uniform sampler2D tD,sM;uniform mat4 inv,sX;uniform vec3 cp,sd,sc,dc;uniform vec2 dp;uniform float de,far,hf,y0,N,da,as;
void main(){float d=texture2D(tD,u).r;vec4 w=inv*vec4(u*2.-1.,d*2.-1.,1.);w/=w.w;vec3 r=w.xyz-cp;float L=min(length(r),far);r=normalize(r);float j=ign(gl_FragCoord.xy),a=0.,T=1.,b=0.;
 if(N>.5&&de>0.){float st=L/N;for(float i=0.;i<18.;i++){if(i>=N)break;vec3 p=cp+r*st*(i+j);vec4 s=sX*vec4(p,1.);float li=.55;vec2 e=abs(s.xy-.5);float o=smoothstep(.5,.42,max(e.x,e.y));if(o>0.&&s.z<1.)li=mix(li,step(s.z-.0025,unpackRGBAToDepth(texture2D(sM,s.xy))),o);float q=de*exp(-max(p.y-y0,0.)*hf);a+=T*li*q*st;b+=T*q*st;T*=exp(-q*st*.6);}}
 float c=dot(r,sd),g=.55,ph=.3+.7*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.35;vec3 k=sc*ph*a*.13;T=1.-min(.4,(b-a)*1.6*step(.5,N));
 if(da>0.){vec2 dl=(dp-u)/14.;vec2 q=u+dl*j;float s=0.,f=1.;for(int i=0;i<14;i++){float z=texture2D(tD,clamp(q,0.,1.)).r;vec2 m=(q-dp)*vec2(as,1.);s+=step(.99999,z)*f*smoothstep(.34,.0,length(m));f*=.95;q+=dl;}vec2 m=(u-dp)*vec2(as,1.);k+=dc*da*s/14.*pow(smoothstep(.95,.0,length(m)),1.6);}
 gl_FragColor=vec4(k,T);}`,{tD:tx(),sM:tx(),inv:m4(),sX:m4(),cp:v3(),sd:v3(),sc:v3(),dc:v3(),dp:v2(),de:n1(),far:n1(40),hf:n1(.12),y0:n1(),N:n1(12),da:n1(),as:n1(1.7)});
const vbl=fs(`uniform sampler2D tC,tD;uniform vec2 px;void main(){float z=texture2D(tD,u).r;vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){vec2 q=u+px*float(i);float d=texture2D(tD,q).r,k=exp(-float(i*i)*.14)*exp(-abs(d-z)*900.);s+=texture2D(tC,q)*k;w+=k;}gl_FragColor=s/w;}`,{tC:tx(),tD:tx(),px:v2()});
// ---------- motion blur from the movement of the camera: every point knows where it stood a moment ago. What the player holds stays sharp
const mbl=fs(`${IGN}${FX}uniform sampler2D tC,tD,tV;uniform mat4 inv,pv;uniform vec3 cp;uniform vec2 nr;uniform float k,hv;
void main(){vec2 v=vec2(0.);float d=texture2D(tD,u).r;if(k>0.){vec4 h=vec4(u*2.-1.,d*2.-1.,1.),w=inv*h;w/=w.w;vec4 p=pv*w;v=(h.xy-p.xy/p.w)*.5*k;float l=length(v);v*=min(1.,.045/max(l,1e-5))*smoothstep(nr.x,nr.y,length(w.xyz-cp));}
 vec3 c=fx(texture2D(tC,u).rgb);if(dot(v,v)>1e-6){float j=ign(gl_FragCoord.xy)-.5;vec3 s=c;float n=1.;for(int i=0;i<9;i++){vec2 q=u+v*((float(i)+j+.5)/9.-.5);s+=min(fx(texture2D(tC,q).rgb),vec3(9.));n++;}c=s/n;}
 if(hv>.5){vec4 f=texture2D(tV,u);c=c*mix(1.,f.a,.8)+f.rgb;}gl_FragColor=vec4(c,1.);}`,{tC:tx(),tD:tx(),tV:tx(),inv:m4(),pv:m4(),cp:v3(),nr:v2(),k:n1(),hv:n1()});
// ---------- bloom: only what is brighter than paper white spills over, in five sizes
const pre=fs(`${FX}uniform sampler2D tC;uniform vec2 px;uniform float th;vec3 g(vec2 o){vec3 c=min(fx(texture2D(tC,u+o*px).rgb),vec3(24.));float l=max(c.r,max(c.g,c.b)),s=clamp(l-th+.25,0.,.5);s=s*s*2.;c*=max(s,l-th)/max(l,1e-4);return c/(1.+max(c.r,max(c.g,c.b))*.35);}void main(){gl_FragColor=vec4((g(vec2(-.5,-.5))+g(vec2(.5,-.5))+g(vec2(-.5,.5))+g(vec2(.5,.5)))*.25,1.);}`,{tC:tx(),px:v2(),th:n1(1)});
const dwn=fs(`uniform sampler2D tC;uniform vec2 px;void main(){vec3 s=texture2D(tC,u).rgb*4.;s+=texture2D(tC,u+px*vec2(-1.,-1.)).rgb+texture2D(tC,u+px*vec2(1.,-1.)).rgb+texture2D(tC,u+px*vec2(-1.,1.)).rgb+texture2D(tC,u+px*vec2(1.,1.)).rgb;gl_FragColor=vec4(s/8.,1.);}`,{tC:tx(),px:v2()});
const upp=fs(`uniform sampler2D tC;uniform vec2 px;uniform float w;void main(){vec3 s=texture2D(tC,u+px*vec2(-2.,0.)).rgb+texture2D(tC,u+px*vec2(2.,0.)).rgb+texture2D(tC,u+px*vec2(0.,2.)).rgb+texture2D(tC,u+px*vec2(0.,-2.)).rgb;s+=2.*(texture2D(tC,u+px*vec2(-1.,1.)).rgb+texture2D(tC,u+px*vec2(1.,1.)).rgb+texture2D(tC,u+px*vec2(1.,-1.)).rgb+texture2D(tC,u+px*vec2(-1.,-1.)).rgb);gl_FragColor=vec4(s/12.*w,1.);}`,{tC:tx(),px:v2(),w:n1(1)},{blending:THREE.AdditiveBlending,transparent:true});
// ---------- film tone, a breath of vignette and fine grain against banding
const fin=fs(`${IGN}${FX}uniform sampler2D tC,tB;uniform float bs,vg,sa,gm;void main(){vec3 c=fx(texture2D(tC,u).rgb)+texture2D(tB,u).rgb*bs;float l=dot(c,vec3(.25,.6,.15));c=max(vec3(0.),mix(vec3(l),c,sa));c*=pow(max(l,1e-4)/.3,gm);vec2 q=u-.5;c*=1.-vg*smoothstep(.12,.62,dot(q,q)*1.5);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(ign(gl_FragCoord.xy)-.5)/255.;}`,{tC:tx(),tB:tx(),bs:n1(.5),vg:n1(.16),sa:n1(1.16),gm:n1(.12)},{toneMapped:true});
const rt=(w,h,o={})=>new THREE.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),{type:HF,minFilter:LF,magFilter:LF,depthBuffer:false,...o});
export function init(r){R=r;const g=r.getContext();ok=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'));
 // some cards promise this kind of picture and cannot make it: try a tiny one first
 if(ok)try{const t=rt(4,4,{depthBuffer:true,samples:Q.ms});t.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);r.setRenderTarget(t);r.clear();ok=g.checkFramebufferStatus(g.FRAMEBUFFER)==g.FRAMEBUFFER_COMPLETE;r.setRenderTarget(null);t.depthTexture.dispose();t.dispose()}catch(e){ok=false;r.setRenderTarget(null)}if(!ok)nodepth()}
// without the full picture nothing hides the labels
const nodepth=()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;D.value=t};
// the simple picture, without effects, when the full one fails
export const plain=()=>{if(!ok)return false;ok=false;nodepth();MU.rA.value=0;R.setRenderTarget(null);return true};
let key='';const S=new THREE.Vector2();
function size(){R.getDrawingBufferSize(S);const k=[S.x,S.y,Q.ms].join();if(k==key)return;key=k;for(const t of[A,B,...HV,...MIP])t&&(t.depthTexture?.dispose(),t.dispose());const w=S.x,h=S.y;A=rt(w,h,{depthBuffer:true,samples:Q.ms});A.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);D.value=A.depthTexture;RS.value.set(w,h);B=rt(w,h);HV=[rt(w/2,h/2),rt(w/2,h/2)];MIP=[];for(let i=1;i<=6;i++)MIP.push(rt(w>>i,h>>i));MM.on=0}
const put=(q,t)=>{R.setRenderTarget(t);q.render(R)};
// ---------- the mirror: the world once more from under the water
export const MU={tR:{value:null},rM:m4(),rA:n1(0)};const vc=new THREE.PerspectiveCamera(),pl=new THREE.Plane(),cl=new THREE.Vector4(),qv=new THREE.Vector4(),a3=new THREE.Vector3(),b3=new THREE.Vector3(),c3=new THREE.Vector3(),rm=new THREE.Matrix4();
function mirror(scene,cam,o){const w=Math.round(S.x*Q.rf),h=Math.round(S.y*Q.rf);if(!MR||MR.width!=w||MR.height!=h){MR?.dispose();MR=rt(w,h,{depthBuffer:true,samples:0});MU.tR.value=MR.texture}cam.updateMatrixWorld();const y=o.y;a3.setFromMatrixPosition(cam.matrixWorld);if(a3.y<=y+.02)return MU.rA.value=0;rm.extractRotation(cam.matrixWorld);b3.set(0,0,-1).applyMatrix4(rm).add(a3);vc.position.set(a3.x,2*y-a3.y,a3.z);b3.y=2*y-b3.y;vc.up.set(0,1,0).applyMatrix4(rm);vc.up.y*=-1;vc.lookAt(b3);vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);
 MU.rM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 pl.setFromNormalAndCoplanarPoint(b3.set(0,1,0),c3.set(0,y-.03,0)).applyMatrix4(vc.matrixWorldInverse);cl.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const p=vc.projectionMatrix,e=p.elements;qv.set((Math.sign(cl.x)+e[8])/e[0],(Math.sign(cl.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cl.multiplyScalar(2/cl.dot(qv));e[2]=cl.x;e[6]=cl.y;e[10]=cl.z+1;e[14]=cl.w;vc.projectionMatrixInverse.copy(p).invert();
 const hid=o.hide.filter(m=>m&&m.visible);hid.forEach(m=>m.visible=false);const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(MR);R.render(scene,vc);R.shadowMap.autoUpdate=au;hid.forEach(m=>m.visible=true);MU.rA.value=o.a??1}
// gives a material the mirror. n is how much the waves bend the picture
export function wet(m,n=.05,f0=.05){const old=m.onBeforeCompile,ck=m.customProgramCacheKey?.bind(m);m.onBeforeCompile=(s,r)=>{old?.call(m,s,r);Object.assign(s.uniforms,MU);s.vertexShader='varying vec4 vRf;uniform mat4 rM;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvRf=rM*modelMatrix*vec4(transformed,1.);');s.fragmentShader='varying vec4 vRf;uniform sampler2D tR;uniform float rA;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`if(rA>0.){vec3 nw=inverseTransformDirection(normal,viewMatrix);vec2 ru=vRf.xy/vRf.w+nw.xz*${n.toFixed(3)};vec3 rf=min(texture2D(tR,clamp(ru,.002,.998)).rgb,vec3(6.));float fr=${f0.toFixed(3)}+${(1-f0).toFixed(3)}*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);outgoingLight=mix(outgoingLight,rf,clamp(fr*rA,0.,.92));}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>(ck?ck():'')+'wet'+n+f0;return m}
// labels: hidden behind things by reading the depth of the picture
export function label(o,top){o.layers.set(2);if(top)return o;const m=o.material;m.onBeforeCompile=s=>{s.uniforms.tDp=D;s.uniforms.rS=RS;s.fragmentShader='uniform sampler2D tDp;uniform vec2 rS;\n'+s.fragmentShader.replace('void main() {','void main() {\n if(gl_FragCoord.z>texture2D(tDp,gl_FragCoord.xy/rS).r+.00002)discard;')};m.customProgramCacheKey=()=>'label';return o}
// ---------- one finished picture
const MM={on:0,m:new THREE.Matrix4(),p:new THREE.Vector3(),q:new THREE.Quaternion(),c:null},vp=new THREE.Matrix4(),iv=new THREE.Matrix4(),dv=new THREE.Vector3(),wp=new THREE.Vector3(),wq=new THREE.Quaternion(),sz=new THREE.Vector3();
export function draw(scene,cam,o={}){if(!ok){cam.layers.enable(2);R.setRenderTarget(null);R.render(scene,cam);return}size();const old=R.getRenderTarget();
 if(o.mirror&&Q.rf&&o.mirror.on.visible)mirror(scene,cam,o.mirror);else MU.rA.value=0;
 R.setRenderTarget(A);R.render(scene,cam);
 cam.matrixWorld.decompose(wp,wq,sz);vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);iv.copy(vp).invert();
 // light in the air
 let hv=0;const sun=o.sun,sm=sun?.shadow?.map;let U=vol.material.uniforms;const disc=o.disc;U.da.value=0;if(disc){dv.copy(disc.d).multiplyScalar(100).add(wp).project(cam);const f=b3.set(0,0,-1).applyQuaternion(wq).dot(disc.d);if(f>.15&&Math.abs(dv.x)<1.7&&Math.abs(dv.y)<1.7){U.dp.value.set(dv.x*.5+.5,dv.y*.5+.5);U.da.value=(disc.a??.5)*Math.min(1,(f-.15)*4);U.dc.value.set(disc.c.r,disc.c.g,disc.c.b)}}
 if((sm&&Q.vs&&o.air)||U.da.value>0){hv=1;U.tD.value=A.depthTexture;U.inv.value.copy(iv);U.cp.value.copy(wp);U.as.value=S.x/S.y;U.N.value=sm&&o.air?Q.vs:0;if(sm&&o.air){U.sM.value=sm.texture;U.sX.value.copy(sun.shadow.matrix);U.sd.value.copy(sun.position).sub(sun.target.position).normalize();U.sc.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(sun.intensity);U.de.value=o.air.d;U.far.value=o.air.far;U.hf.value=o.air.h??.12;U.y0.value=o.air.y||0}put(vol,HV[0]);U=vbl.material.uniforms;U.tD.value=A.depthTexture;U.tC.value=HV[0].texture;U.px.value.set(1.3/HV[0].width,0);put(vbl,HV[1]);U.tC.value=HV[1].texture;U.px.value.set(0,1.3/HV[0].height);put(vbl,HV[0])}
 // motion blur
 let k=0;if(Q.mb&&o.dt>0&&MM.on&&MM.c==cam&&MM.p.distanceTo(wp)<(o.jump||2.5)&&MM.q.angleTo(wq)<.45)k=Math.min(1,.5*(1/60)/Math.max(o.dt,1/90))*(o.blur??1);
 let src=A;if(k||hv){U=mbl.material.uniforms;U.tC.value=A.texture;U.tD.value=A.depthTexture;U.tV.value=HV[0].texture;U.hv.value=hv;U.k.value=k;U.inv.value.copy(iv);U.pv.value.copy(MM.m);U.cp.value.copy(wp);U.nr.value.set(...(o.near||[1.1,2]));put(mbl,B);src=B}
 MM.m.copy(vp);MM.p.copy(wp);MM.q.copy(wq);MM.c=cam;MM.on=1;
 // bloom
 U=fin.material.uniforms;U.bs.value=0;if(Q.bl){let P=pre.material.uniforms;P.tC.value=src.texture;P.px.value.set(1/S.x,1/S.y);P.th.value=o.th??1;put(pre,MIP[0]);P=dwn.material.uniforms;for(let i=1;i<MIP.length;i++){P.tC.value=MIP[i-1].texture;P.px.value.set(1/MIP[i-1].width,1/MIP[i-1].height);put(dwn,MIP[i])}P=upp.material.uniforms;const ac=R.autoClear;R.autoClear=false;for(let i=MIP.length-1;i>0;i--){P.tC.value=MIP[i].texture;P.px.value.set(.5/MIP[i].width,.5/MIP[i].height);P.w.value=i>3?.8:.95;put(upp,MIP[i-1])}R.autoClear=ac;U.tB.value=MIP[0].texture;U.bs.value=o.bloom??.32}
 U.tC.value=src.texture;U.vg.value=o.vig??.16;put(fin,null);
 if(o.label){const bg=scene.background,ac=R.autoClear,au=R.shadowMap.autoUpdate,ms=cam.layers.mask;scene.background=null;R.autoClear=false;R.shadowMap.autoUpdate=false;cam.layers.set(2);R.render(scene,cam);cam.layers.mask=ms;scene.background=bg;R.autoClear=ac;R.shadowMap.autoUpdate=au}
 R.setRenderTarget(old)}
export function warm(scene,cam){if(ok){size();R.setRenderTarget(A)}R.compile(scene,cam);R.setRenderTarget(null)}
// ---------- light from a picture: the sky of the place, its sun, two soft lamps and the bounce from the ground, turned into an environment map
let pm=null,es=null,EC={};const EF=`varying vec3 d;uniform vec3 a,b,c,ht,hb,sc,sd;void main(){vec3 n=normalize(d);float y=n.y;vec3 k=mix(c,b,smoothstep(0.,.28,y));k=mix(k,a,smoothstep(.2,.9,y));k=mix(k,ht,.55);vec3 g=hb*(1.5+.5*max(dot(normalize(vec3(n.x,0.,n.z)+1e-4),normalize(vec3(sd.x,0.,sd.z))),0.));k=mix(g,k,smoothstep(-.12,.06,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,5.)*.45+pow(s,90.)*9.);
 vec3 l=normalize(vec3(-sd.z-.3*sd.x,.55,sd.x));vec3 r=normalize(cross(l,vec3(0.,1.,0.))),v=cross(r,l);vec2 q=vec2(dot(n,r),dot(n,v))/max(dot(n,l),.01);k+=step(0.,dot(n,l))*smoothstep(.42,.3,abs(q.x))*smoothstep(.3,.2,abs(q.y))*vec3(1.,.97,.92)*3.2;k+=vec3(1.,.95,.9)*smoothstep(.93,.98,y)*1.6;gl_FragColor=vec4(k,1.);}`;
export function sky(name,T){if(EC[name])return EC[name];pm=pm||new THREE.PMREMGenerator(R);if(!es){es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:EF,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()},c:{value:new THREE.Color()},ht:{value:new THREE.Color()},hb:{value:new THREE.Color()},sc:{value:new THREE.Color()},sd:v3()}})))}const u=es.children[0].material.uniforms;for(const k of['a','b','c','ht','hb'])u[k].value.set(T[k]);u.sc.value.set(T.sun).multiplyScalar(T.si/2.75);u.sd.value.set(...T.sd).normalize();return EC[name]=pm.fromScene(es,.015,.1,40).texture}
export const info=()=>{try{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return e?String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)):''}catch(e){return''}};
