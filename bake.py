import json,base64
from playwright.sync_api import sync_playwright
names={"map":[["Дунева",-.62,-.62,86],["Острел",-.7,1.0,96],["Карсен",-1.78,-.42,76],["Ярлен",1.62,-.55,82],["Бриста",2.02,.4,80],["Светлин",-2.06,.62,66],["Златар",.82,1.0,92],["Морена",-2.72,.06,58],["Велмора",.45,-.36,82]],"sea":[["Тихо море",-.55,1.72,84],["Северни води",-2.62,-1.35,60]]}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://127.0.0.1:8123/bake.html');g.wait_for_function("document.title=='ready'")
    r=g.evaluate('n=>bake(n)',names);b.close()
open('src/baked.js','w').write('export const BAKED='+json.dumps(r))
for k,v in r.items():
    h,d=v.split(',',1);open(f'build/{k}.'+('png' if 'png' in h else 'webp'),'wb').write(base64.b64decode(d));print(k,len(d)//1024,'KB')
