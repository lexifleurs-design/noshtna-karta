import sys
from t import G
g=G(1600,900,.5);g.js("G.ui.titleScreen(false)")
for a in sys.argv[2:]:
    i=a.split(':')[0];g.js(f"G.film('{i}')");g.g.wait_for_function("G.FL.end&&document.querySelector('#flm.on')",timeout=60000)
    D=g.js("G.FL.s.D")
    t=0
    for k,d in enumerate(D):
        g.js(f"G.FL.at({t+d*.86})");g.g.wait_for_timeout(60);g.g.screenshot(path=f'fl_{i}_{k}.jpg',type='jpeg',quality=80);t+=d
    g.js("G.FL.end&&G.FL.end()");g.js("G.FL.end=null")
print('err',g.err);g.close()
