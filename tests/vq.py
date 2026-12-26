# answers every question right and wrong and checks that verdict, colours, labels and answer agree
import sys,json
from t import G
g=G(1600,900,.1);A,B=int(sys.argv[1]),int(sys.argv[2])
g.js("void G.ask") 
g.js("""void(window.VQ=async(a,b)=>{const out=[],st={n:0};const $=s=>document.querySelector('#bgq '+s),$$=s=>[...document.querySelectorAll('#bgq '+s)];let bx=document.querySelector('#bgq');if(!bx){bx=document.createElement('div');bx.id='bgq';document.body.append(bx)}const sl=ms=>new Promise(r=>setTimeout(r,ms));const L=G.POOL.filter(q=>q.k!='f').slice(a,b);const tx=e=>e.textContent.trim();
for(const q of L)for(const good of[true,false]){const p=G.ask(q,{rec:false});const k=q.k||'c',O=$$('.qo');const lab=b=>tx(b.querySelector('span'));
 if(k=='c'){(O.find(b=>(lab(b)==q.a[0].replace(/<[^>]+>/g,'').trim())==good)||O[0]).click()}
 else if(k=='t')O[good==q.a?0:1].click();
 else if(k=='w'){const n={ns:'Народно събрание',pres:'Президент',ms:'Министерски съвет',mo:'Министър на отбраната',nod:'Началник на отбраната'}[q.a];O.find(b=>(lab(b)==n)==good).click()}
 else if(k=='m'){const Y=O.filter(b=>q.a.y.map(t=>t.trim()).includes(lab(b))),N=O.filter(b=>!Y.includes(b));(good?Y:[N[0],...Y.slice(1)]).forEach(b=>b.click());$('.qf .go').click()}
 else if(k=='o'){let s=q.a.map(t=>O.find(b=>lab(b)==t.trim()));if(!good){[s[0],s[1]]=[s[1],s[0]]}s.forEach(b=>b.click());await sl(440)}
 else if(k=='p'){const Lb=$$('.pl .qo'),Rb=$$('.pr2 .qo');const us=new Set();const plan=Lb.map(l=>{const a=q.a.find(x=>x[0].trim()==tx(l));const r=Rb.find(r=>!us.has(r)&&tx(r)==a[1].trim());us.add(r);return[l,r]});if(!good){const j=plan.findIndex((x,i)=>i&&tx(x[1])!=tx(plan[0][1]));[plan[0][1],plan[j][1]]=[plan[j][1],plan[0][1]]}for(const[l,r]of plan){l.click();r.click()}await sl(400)}
 const v=tx($('.qe>b')),ok=$('.qp').classList.contains('ok'),n=$$('.qo.n').length,m=$$('.qo.miss').length,y=$$('.qo.y').length,E=[];st.n++;st[k+(good?'+':'-')]=(st[k+(good?'+':'-')]||0)+1;
 if(ok!=good)E.push('verdict '+ok);if(ok?v!='Точно така!':v!='Грешно.')E.push('words '+v);if(ok&&(n||m))E.push('red on a right answer');if(!ok&&!n&&!m)E.push('nothing red');if(!ok&&'ctw'.includes(k)&&(n!=1||y!=1||$$('.tg3').length!=2))E.push('labels');
 if(!ok&&k=='o'){const R=$$('.qo.rt span').map(tx);if(R.join('|')!=q.a.map(t=>t.trim()).join('|'))E.push('right order '+R.join('|'));$$('.qo:not(.rt)').forEach((b,i)=>{if((lab(b)==q.a[i].trim())!=b.classList.contains('y'))E.push('mark '+i)})}
 const e=tx($('.qe'));if(!ok&&k=='c'&&!e.includes(q.a[0].replace(/[„“]/g,'').slice(0,20).trim())&&!e.includes(q.a[0].slice(0,20)))E.push('answer not named: '+e);if(/undefined|null|NaN/.test($('.qp').textContent))E.push('undefined');
 const P=$('.qp');if(P.scrollHeight>P.clientHeight+3)E.push('scroll '+k+(good?'+':'-')+(P.scrollHeight-P.clientHeight));$$('.qo').forEach(b=>{if(b.scrollWidth>b.clientWidth+3)E.push('wide '+tx(b).slice(0,40))});
 if(E.length)out.push(q.id+' '+(good?'right':'wrong')+': '+[...new Set(E)].join('; '));$('.qf .go').click();await p}
return[st,out]})""")
T={};bad=[]
for i in range(A,B,120):
    st,o=g.js(f"VQ({i},{min(B,i+120)})")
    for k in st:T[k]=T.get(k,0)+st[k]
    bad+=o
    if not st['n']:break
print(T);print(len(bad),'problems');[print(' ',b[:260]) for b in bad[:40]];print('js',g.err[:5]);g.close()
