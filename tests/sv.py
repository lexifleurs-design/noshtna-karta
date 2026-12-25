# saving: a real browser profile that is closed and opened again
import shutil,json,os
from playwright.sync_api import sync_playwright
shutil.rmtree('/tmp/prof',ignore_errors=True);p=sync_playwright().start();U='http://127.0.0.1:8123/build/game.html?dry=1'
def op():
    c=p.chromium.launch_persistent_context('/tmp/prof',viewport={'width':1600,'height':900},accept_downloads=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=c.new_page();g.goto(U);g.wait_for_function("document.body.dataset.ready==1",timeout=110000);return c,g
c,g=op();g.click('#start');g.wait_for_timeout(400);g.keyboard.press('Enter');g.wait_for_timeout(400)
print('line',g.inner_text('#hb .svl'))
g.evaluate("(()=>{const s=G.sv();s.c={k1:3,k2:2};s.le={k1:1,k2:.75};s.mi={k1:1,k2:1};G.set(s)})()")
g.evaluate("void G.play('k3','case')");g.wait_for_timeout(1500);print('at',g.evaluate("JSON.stringify(G.sv().at)"));c.close()
c,g=op();g.click('#start');g.wait_for_timeout(500);print('after reopening:',g.inner_text('#hb .hg button'),'| k1',g.evaluate("G.sv().c.k1"))
with g.expect_download() as d: g.locator('#hb .svl button').first.click()
d.value.save_as('/tmp/copy.json');print('file',d.value.suggested_filename,os.path.getsize('/tmp/copy.json'));c.close()
shutil.rmtree('/tmp/prof');c,g=op();g.click('#start');g.wait_for_timeout(400);g.keyboard.press('Enter');g.wait_for_timeout(300)
open('/tmp/bad.json','w').write('{"a":1}')
for f in('/tmp/bad.json','/tmp/copy.json'):
    with g.expect_file_chooser() as fc: g.locator('#hb .svl button').nth(1).click()
    fc.value.set_files(f);g.wait_for_timeout(1200);
    if 'bad' in f: print('bad file:',g.inner_text('#hb .svl span'))
g.wait_for_function("document.body.dataset.ready==1",timeout=110000);print('other computer: k1',g.evaluate("G.sv().c&&G.sv().c.k1"),g.evaluate("JSON.stringify(G.sv().at)"));c.close();p.stop()
