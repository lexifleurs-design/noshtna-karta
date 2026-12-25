# real mouse and keyboard, real time, from the file. 3D drawing is off here (no graphics card), everything else is the delivered page
import time
from playwright.sync_api import sync_playwright
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1600,'height':900});E=[];g.on('pageerror',lambda e:E.append(str(e)))
g.goto('file:///home/claude/game/build/game.html?dry=1');g.wait_for_function("document.body.dataset.ready==1",timeout=90000);g.wait_for_timeout(900)
g.click('#start');g.wait_for_timeout(500);g.keyboard.press('Enter');g.wait_for_timeout(500)
g.click('#hb .hl .lr:nth-child(2) button:first-child');g.wait_for_selector('#flm.on',timeout=20000);t=time.time()
g.wait_for_selector('#flm',state='detached',timeout=70000);print('film ran',round(time.time()-t,1),'s')
g.wait_for_selector('#lb',timeout=30000);print('board',g.inner_text('#lb h2'))
def acts():
    n=0
    while g.evaluate("!!document.querySelector('#lb')") and n<140:
        n+=1
        if g.locator('#lb .bt .go').is_visible(): g.keyboard.press('Space') if n%2 else g.click('#lb .bt .go')
        elif g.locator('#lb .tz:not(.op)').count(): g.locator('#lb .tz:not(.op)').first.click()
        elif g.locator('#lb section').count(): g.locator('#lb section button:not(.n)').first.click()
        elif g.locator('#lb #sl').count():
            # drag the slip on every place until one is right
            for i in range(g.locator('#lb .tz').count()):
                a=g.locator('#lb #sl').bounding_box();c=g.locator('#lb .tz').nth(i).bounding_box()
                g.mouse.move(a['x']+a['width']/2,a['y']+a['height']/2);g.mouse.down();g.mouse.move(c['x']+c['width']/2,c['y']+60,steps=6);g.mouse.up();g.wait_for_timeout(760)
                if g.locator('#lb .bt .go').is_visible():break
        g.wait_for_timeout(90)
    return n
for r in range(6):
    acts();g.wait_for_timeout(300)
    if g.evaluate("document.body.classList.contains('asking')"):break
print('exam',g.evaluate("document.body.classList.contains('asking')"),g.locator('#stg .c').inner_text())
# pause in the middle of the exam and come back
g.keyboard.press('Escape');g.wait_for_timeout(400);print('pause',g.locator('#res.on').count());g.locator('#res button.go').first.click();g.wait_for_timeout(400)
for q in range(6):
    k=g.evaluate("[...document.querySelector('#bgq .qp').classList].find(c=>/^k.$/.test(c))")
    if k=='kp':
        for i in range(g.locator('#bgq .pl .qo').count()): g.locator('#bgq .pl .qo').nth(i).click();g.locator('#bgq .pr2 .qo').nth(i).click()
    elif k=='ko':
        for i in range(g.locator('#bgq .qo').count()): g.keyboard.press(str(i+1))
    elif k=='km': g.keyboard.press('1');g.locator('#bgq .qf .go').click()
    else: g.keyboard.press('1')
    g.wait_for_timeout(700);g.keyboard.press('Enter');g.wait_for_timeout(350)
g.wait_for_selector('#sheet.on',timeout=15000);print('mark',g.inner_text('#sheet h2'));print([x.inner_text() for x in g.locator('#sheet .bs button').all()])
g.locator('#sheet .bs button',has_text='Към картата').click();g.wait_for_timeout(900);print('hub',g.locator('#hb').count(),g.locator('#stg').count(),g.locator('#lb').count())
g.locator('#hb .fv').nth(3).click();g.wait_for_selector('#flm.on',timeout=20000);g.wait_for_timeout(500);g.click('#flm .p');g.click('#flm .r');g.click('#flm .p');g.keyboard.press('Space');g.wait_for_timeout(400);print('film closed',g.locator('#flm').count(),g.locator('#hb').count())
print('errors',E);b.close();p.stop()
