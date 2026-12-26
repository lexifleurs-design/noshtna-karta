# Cuts one long recording of several captions into one clip per caption and packs them.
# python3 cut.py films.json job_index audio.mp3 outdir
import sys,json,re,subprocess,difflib,numpy as np
d=json.load(open(sys.argv[1]));j=int(sys.argv[2]);src=sys.argv[3];out=sys.argv[4];L=d['plan'][j]['L']
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','24000','-f','s16le','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768;SR=24000;dur=len(a)/SR
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8')
z=lambda t:re.sub('[^а-я]','',t.lower())
W=[]
open('/tmp/c.wav','wb').close();subprocess.run(['ffmpeg','-y','-v','error','-i',src,'-ac','1','-ar','16000','/tmp/c.wav'])
for s in m.transcribe('/tmp/c.wav',language='bg',beam_size=2,word_timestamps=True,condition_on_previous_text=False)[0]:
    for w in s.words:W.append((z(w.word),w.start,w.end))
H='';T=[]
for w,s,e in W:
    for i,c in enumerate(w):H+=c;T.append(s+(e-s)*(i+.5)/max(1,len(w)))
R='';B=[]
for x in L:R+=z(x['text']);B.append(len(R))
sm=difflib.SequenceMatcher(None,R,H,autojunk=False);M=[-1]*(len(R)+1)
for p,q,n in sm.get_matching_blocks():
    for i in range(n):M[p+i]=q+i
def at(i): # time around character i
    for k in range(0,60):
        if i-1-k>=0 and M[i-1-k]>=0:
            t0=T[M[i-1-k]]+k*.06;break
    else:t0=0
    for k in range(0,60):
        if i+k<len(R) and M[i+k]>=0:
            t1=T[M[i+k]]-k*.06;break
    else:t1=dur
    return min(t0,t1),max(t0,t1)
w=240;n=len(a)//w;E=np.sqrt((a[:n*w].reshape(n,w)**2).mean(1));Q=E<.012
def cut(t0,t1):
    i0=max(0,int((t0-.25)*100));i1=min(n,int((t1+.35)*100));best=None;i=i0
    while i<i1:
        if Q[i]:
            k=i
            while k<n and Q[k]:k+=1
            if best is None or k-i>best[1]-best[0]:best=(i,k)
            i=k
        else:i+=1
    return ((best[0]+best[1])/2/100,(best[1]-best[0])/100) if best else ((t0+t1)/2,0)
C=[0.];S=[]
for b in B[:-1]:
    c,s=cut(*at(b));C.append(max(c,C[-1]+.2));S.append(round(s,2))
C.append(dur)
import os;os.makedirs(out,exist_ok=True);res=[]
sys.path.insert(0,'/home/user/py');import lameenc
for i,x in enumerate(L):
    f=a[int(C[i]*SR):int(C[i+1]*SR)];nn=len(f)//w;e=np.sqrt((f[:nn*w].reshape(nn,w)**2).mean(1));q=np.where(e>.012)[0]
    if len(q):f=f[max(0,q[0]*w-900):min(len(f),(q[-1]+1)*w+3000)]
    k=min(300,len(f)//4);f=f.copy();f[:k]*=np.linspace(0,1,k);f[-k:]*=np.linspace(1,0,k)
    v=np.abs(f)>.02;l=np.sqrt((f[v]**2).mean()) if v.any() else .1;f=np.tanh(f*min(.13/l,3))
    en=lameenc.Encoder();en.set_bit_rate(56);en.set_in_sample_rate(SR);en.set_channels(1);en.set_quality(2);en.silence();b=bytes(en.encode((f*32767).astype(np.int16).tobytes())+en.flush())
    open(f"{out}/{x['id']}_{x['i']}.mp3",'wb').write(b);res.append((x['id'],x['i'],round(len(f)/SR,1),round(len(x['text'])/(len(f)/SR),1)))
bad=[r for r in res if r[3]<7 or r[3]>24]
print('dur',round(dur),'clips',len(res),'short pauses',[(L[i]['id'],L[i]['i'],s) for i,s in enumerate(S) if s<.12],'odd speed',bad)
