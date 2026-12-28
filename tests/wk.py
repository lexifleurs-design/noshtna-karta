# the game in WebKit (Safari's engine): prints every error with its place
import gi,sys,time,cairo
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2 as WK,GLib
LES=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '0').split(',')];f=sys.argv[1];W,H=(int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '395x580').split('x'))
st=WK.Settings();st.set_enable_webgl(True);st.set_enable_write_console_messages_to_stdout(True);st.set_hardware_acceleration_policy(WK.HardwareAccelerationPolicy.ALWAYS);st.set_enable_developer_extras(True)
try: st.set_media_playback_requires_user_gesture(False)
except Exception as e: print(e)
ucm=WK.UserContentManager()
ucm.add_script(WK.UserScript.new("window.addEventListener('error',e=>console.log('@@ERR '+e.message+' | '+e.lineno+':'+e.colno+' | '+(e.error&&e.error.stack||'').slice(0,700)));window.addEventListener('unhandledrejection',e=>console.log('@@REJ '+(e.reason&&(e.reason.message+' '+e.reason.stack)||e.reason).toString().slice(0,500)));",WK.UserContentInjectedFrames.ALL_FRAMES,WK.UserScriptInjectionTime.START,None,None))
v=WK.WebView(user_content_manager=ucm,settings=st);w=Gtk.OffscreenWindow() if 0 else Gtk.Window();w.set_default_size(W,H);w.add(v);w.show_all()
v.get_context().set_cache_model(WK.CacheModel.DOCUMENT_VIEWER);v.load_uri(f'http://127.0.0.1:8123/build/{f}?v={int(time.time())}')
tap="(()=>{const q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&!e.disabled);const a=[...q('#sheet .go'),...q('#res button'),...q('#lb .bt .go'),...q('#ask button'),...q('#lb .bm *').filter(e=>getComputedStyle(e).cursor=='pointer'),...q('#lb .bm button')];const e=a[Math.random()*Math.min(a.length,8)|0];if(e){const r=e.getBoundingClientRect(),o={bubbles:true,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0,pointerId:1};for(const t of['pointerover','pointerdown','pointerup'])e.dispatchEvent(new PointerEvent(t,o));e.click()}})()"
S=lambda i:f"document.querySelectorAll('#stg button')[{i}].click();console.log('@@ stage {i} '+document.querySelector('#stg').textContent)"
steps=[(35,"console.log('@@ ready '+document.body.dataset.ready+' '+innerWidth+'x'+innerHeight)"),(2,"document.querySelector('#start').click();console.log('@@ start')"),(5,"document.querySelector('#sheet .go')?.click()")]
if LES==[99]:
  steps+=[(1,"document.querySelector('#sm').click();void 0")]
  for c in range(int(sys.argv[4]),int(sys.argv[5])):steps+=[(3.5,f"(()=>{{const h=document.querySelectorAll('#hb .hc')[{c}];if(!h.classList.contains('on'))h.click()}})()"),(1,f"(()=>{{const h=document.querySelectorAll('#hb .hc')[{c}],g=h.nextElementSibling,b=[...g.querySelectorAll('button')];console.log('@@ topic {c} '+h.textContent.slice(0,40)+' buttons '+b.length);b[0].click()}})()"),(4,S(1)),(4.5,"console.log('@@ board '+document.body.className+' '+(document.querySelector('#lb h2')||{}).textContent)")]+[(.4,tap)]*4+[(.5,S(2)),(5,"document.querySelector('#sheet .go')?.click()"),(3,"console.log('@@ mission '+document.body.className)"),(.5,"document.querySelector('#bBack').click()"),(2,"[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/Към уроците/.test(b.textContent))?.click();console.log('@@ back')")]
else:
 for n in LES:steps+=[(2,f"document.querySelectorAll('#hb .hg button')[{n}].click();console.log('@@ film {n}')"),(7,S(1)),(6,"console.log('@@ board '+document.body.className+' '+(document.querySelector('#lb h2')||{}).textContent)")]+[(.6,tap)]*14+[(1,S(2)),(9,"document.querySelector('#sheet .go')?.click()"),(5,"console.log('@@ mission '+document.body.className)")]+[(.6,tap)]*4+[(1,S(3)),(6,"document.querySelector('#sheet .go')?.click()"),(2,"console.log('@@ exam '+document.body.className)")]+[(.7,tap)]*8+[(1,"document.querySelector('#bBack').click()"),(1.5,"[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/Към уроците/.test(b.textContent))?.click();console.log('@@ back')")]
steps+=[(3,"console.log('@@ end')")]
def snap(n):
    def cb(o,r):
        try:o.get_snapshot_finish(r).write_to_png(n)
        except Exception as e:print('snap',e)
    v.get_snapshot(WK.SnapshotRegion.VISIBLE,WK.SnapshotOptions.NONE,None,cb)
def nxt(i=0):
    if i>=len(steps):
        snap('wk_end.png');GLib.timeout_add(1500,Gtk.main_quit);return False
    d,js=steps[i]
    def go():
        v.evaluate_javascript(js,-1,None,None,None,None);GLib.timeout_add(300,lambda:(snap(f'wk_{i}.png'),False)[1]);nxt(i+1);return False
    GLib.timeout_add(int(d*1000),go);return False
nxt();GLib.timeout_add(10**9,lambda:False);Gtk.main()
