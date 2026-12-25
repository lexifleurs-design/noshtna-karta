import {THREE,noise,fbm,sst,vor,h2} from './core.js';
import {MW,MH,S,land,wv,SEC,ISL} from './geo.js';
const C=h=>{const k=new THREE.Color(h).convertLinearToSRGB();return[k.r*255,k.g*255,k.b*255]};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const F=(px,sz)=>`${px} ${sz}px Philosopher`;
export async function bake(names){await document.fonts.load('700 40px Philosopher','Дб');await document.fonts.load('italic 400 40px Philosopher','Дб');
 const W=2560,Hh=Math.round(W*MH/MW),c=mk(W,Hh),x=c.getContext('2d'),im=x.createImageData(W,Hh),d=im.data;
 const pap=C('#d6c59b'),sea=C('#173749'),sea2=C('#22505f'),ink=C('#2a1c14'),tn=['#a8b09c','#a4a8ae','#b8a79c','#bcae8b'].map(C);const ix=Object.fromEntries(SEC.map((s,i)=>s?[s.v,i]:['x',0]));
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const X=(i/W-.5)*MW,Z=(j/Hh-.5)*MH,f=land(X,Z),o=(j*W+i)*4;let q,g=.955+.07*h2(i*.7,j*.3);
  if(f>0){const v=wv(X,Z),t=tn[Math.floor(h2(v.id,4)*4)],a=sst(.4,0,v.e)*.4+.25;q=[0,1,2].map(k=>pap[k]*(1-a)+t[k]*a);
   if(v.e<.012)q=ink;else if(v.e>.03&&v.e<.039&&((v.al*11%1)+1)%1<.6)q=ink;if(f<.02)q=ink}
  else{const s=-f,b=s<.34&&((s*24)%1)<.17*(1-s*2.2),m=.5+.5*noise(X*2,Z*2);q=[0,1,2].map(k=>sea[k]*(1-m)+sea2[k]*m);if(b)q=q.map((k,n)=>k*.5+pap[n]*.42)}
  for(let k=0;k<3;k++)d[o+k]=q[k]*g;d[o+3]=255}
 x.putImageData(im,0,0);const u=W/3072;
 const frame=(x,W,Hh)=>{const u=W/3072;x.strokeStyle='#c9b88f';x.lineWidth=5*u;x.strokeRect(34*u,34*u,W-68*u,Hh-68*u);x.lineWidth=13*u;x.strokeRect(56*u,56*u,W-112*u,Hh-112*u)};
 const rose=(x,W,Hh,X,Z,r)=>{const u=W/3072*r;x.save();x.translate((X/MW+.5)*W,(Z/MH+.5)*Hh);x.scale(u,u);for(let i=0;i<8;i++){const l=i%2?80:135;for(const[k,c]of[[1,'#d8c79c'],[-1,'#c4543f']]){x.fillStyle=c;x.beginPath();x.moveTo(0,-l);x.lineTo(14*k,-20);x.lineTo(0,0);x.fill()}x.rotate(Math.PI/4)}x.restore()};
 frame(x,W,Hh);rose(x,W,Hh,2.95,-1.45,1);
 const T=(x,W,Hh,t,X,Z,sz,col,st='700',sp=2)=>{x.font=F(st,sz*W/3072);x.letterSpacing=sp+'px';x.textAlign='center';x.fillStyle=col;x.fillText(t,(X/MW+.5)*W,(Z/MH+.5)*Hh)};
 for(const[t,X,Z,z]of names.map)T(x,W,Hh,t,X,Z,z,'#24160e');for(const[t,X,Z,z]of names.sea)T(x,W,Hh,t,X,Z,z,'#c9d6cf','italic 400');
 // id + edge
 const w=1024,h=Math.round(w*MH/MW),c2=mk(w,h),y=c2.getContext('2d'),i2=y.createImageData(w,h),e=i2.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=((i+.5)/w-.5)*MW,Z=((j+.5)/h-.5)*MH,o=(j*w+i)*4,f=land(X,Z),v=wv(X,Z);e[o]=f>0?(ix[v.id]||0)*25:0;e[o+1]=Math.min(255,v.e/.4*255);e[o+2]=f>0?255:0;e[o+3]=255}y.putImageData(i2,0,0);
 // atlas
 const aw=2048,ah=Math.round(aw*MH/MW),c3=mk(aw,ah),z=c3.getContext('2d'),i3=z.createImageData(aw,ah),g3=i3.data;
 const al=(X,Z)=>{let m=-9,id=0;ISL.forEach(([a,b,r],i)=>{const q=.62-Math.hypot((X-a)/r,(Z-b)/(r*.78))*.75+(fbm(X*1.5+i*7,Z*1.5+i*3,5)-.47)*1.15;if(q>m){m=q;id=i}});return[m,id]};
 for(let j=0;j<ah;j++)for(let i=0;i<aw;i++){const X=(i/aw-.5)*MW,Z=(j/ah-.5)*MH,[f,id]=al(X,Z),o=(j*aw+i)*4,g=.955+.07*h2(i*.7,j*.3);let q;
  if(f>0){const v=vor(X+.1*(noise(X*5,Z*5)-.5),Z+.1*(noise(X*5+9,Z*5)-.5),.52,id);const on=id==0,t=(on?['#c98a34','#5f8f4d','#c04a38','#3f7f93','#b99a45']:['#9a9c98','#8f949b','#a39c95','#96978c','#a3a09a']).map(C)[Math.floor(h2(v.id,7)*5)];const a=on?.8:.72;q=[0,1,2].map(k=>pap[k]*(1-a)+t[k]*a);if(v.e<.008)q=ink;if(f<.022)q=ink}
  else{const s=-f,b=s<.4&&((s*20)%1)<.15*(1-s*1.9),m=.5+.5*noise(X*2,Z*2);q=[0,1,2].map(k=>sea[k]*(1-m)+sea2[k]*m);if(b)q=q.map((k,n)=>k*.5+pap[n]*.42)}
  for(let k=0;k<3;k++)g3[o+k]=q[k]*g;g3[o+3]=255}
 z.putImageData(i3,0,0);frame(z,aw,ah);rose(z,aw,ah,-2.95,1.4,1.05);
 return{map:c.toDataURL('image/webp',.84),id:c2.toDataURL('image/png'),atlas:c3.toDataURL('image/webp',.82)}}
window.bake=bake;document.title='ready';
