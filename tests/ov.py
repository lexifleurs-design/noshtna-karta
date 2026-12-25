# every board of every lesson: open all, look for overflow of text and pieces; shots on request
import sys,json
from t import G
ids=sys.argv[1].split(',');sh='s' in sys.argv[2:]
g=G(1600,900,.2);g.js("G.ui.titleScreen(false)");g.js("G.set({_k:1,cK:1})")
g.js("document.head.insertAdjacentHTML('beforeend','<style>.bx,.bx *{animation:none!important;transition:none!important}</style>')")
CH="""()=>{const o=[],B=document.querySelector('#lb');if(!B)return o;const bt=B.querySelector('.bt').getBoundingClientRect();for(const e of B.querySelectorAll('.tz,.ts,.slip:not(.out),article,section,.tc:not(.gone)')){const r=e.getBoundingClientRect();if(r.bottom>bt.top+4+(e.classList.contains('slip')?14:0)||r.left<-4||r.right>innerWidth+4||r.top<60)o.push(e.className+' '+(e.querySelector('b')?.textContent||e.textContent.slice(0,25))+' '+[r.left,r.top,r.right,r.bottom].map(Math.round));if(e.scrollHeight>e.clientHeight+6)o.push('IN '+e.className+' '+e.textContent.slice(0,30)+' '+[e.scrollWidth,e.clientWidth,e.scrollHeight,e.clientHeight])}const s=B.querySelector('.slip:not(.out)');if(s){const a=s.getBoundingClientRect();for(const e of B.querySelectorAll('.tz')){const q=[...e.querySelectorAll('b,em')].map(x=>x.getBoundingClientRect());const y=Math.max(...q.map(r=>r.bottom));if(B.className.match(/f-[dcvb]/)&&a.top<y-3&&a.left<q[0].right&&a.right>q[0].left)o.push('COVER '+e.querySelector('b').textContent+' '+Math.round(y-a.top))}}return o}"""
for i in ids:
    if g.js(f"G.FMT['{i}']")=='m': g.js(f"void G.play('{i}','case')")
    else: g.js(f"void G.play('{i}','lesson')")
    for q in range(80):
        g.step(1)
        if g.js("G.BD.on"):break
    seen=set();k=0
    for n in range(150):
        if g.js("document.body.classList.contains('asking')"):break
        r=g.js(CH)
        for x in r:
            if x[:26] not in seen: seen.add(x[:26]);print(i,g.js("document.querySelector('#lb h2').textContent"),x,flush=True)
        if sh and n%6==5: g.g.wait_for_timeout(300);g.g.screenshot(path=f'ov_{i}_{n}.jpg',type='jpeg',quality=80)
        g.js("(()=>{G.BD.sol&&G.BD.sol()})()");g.g.wait_for_timeout(12)
    else: print(i,'no exam')
print('done',g.err);g.close()
