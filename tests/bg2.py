from t import G
import time,sys,json
o=json.loads(sys.argv[1]);g=G(1280,720,.5);g.js(open('bot.js').read());g.js("G.newLand('Лъчезара Компасова')");g.js("(()=>{G.land()})()");t=time.time()
for i in range(12):
    r=g.js(f"B.run({json.dumps({**o,'ms':25000})})");print(round(time.time()-t),json.dumps(r,ensure_ascii=False),flush=True)
    if r['end']:break
g.shot('fin.jpg');print(g.err);g.close()
