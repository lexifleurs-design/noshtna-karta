# Records every sentence of lines.tsv with a Piper voice and packs them: recordings first, then the contents "key:length,...".
# python3 record.py lines.tsv out.mp3 [bg_BG-dimitar-medium.onnx]   needs: pip install piper-tts lameenc numpy
import sys,time,numpy as np,lameenc
from piper import PiperVoice
from piper.config import SynthesisConfig
L=[l.rstrip('\n').split('\t') for l in open(sys.argv[1],encoding='utf8')]
v=PiperVoice.load(sys.argv[3] if len(sys.argv)>3 else 'bg_BG-dimitar-medium.onnx')
c=SynthesisConfig(length_scale=1.2,noise_scale=.45,noise_w_scale=.35)
def enc(a):
    e=lameenc.Encoder();e.set_bit_rate(32);e.set_in_sample_rate(22050);e.set_channels(1);e.set_quality(2);e.silence();return bytes(e.encode(a.tobytes())+e.flush())
def clean(a): # cut the silence, even out the loudness
    f=a.astype(np.float32)/32768;w=220;n=len(f)//w
    if n<2:return a
    r=np.sqrt((f[:n*w].reshape(n,w)**2).mean(1));q=np.where(r>.006)[0]
    if len(q)==0:return a
    f=f[max(0,q[0]*w-660):min(len(f),(q[-1]+1)*w+1800)];p=np.sort(np.abs(f))[-max(1,len(f)//500)];l=np.sqrt((f[np.abs(f)>.02]**2).mean()) if (np.abs(f)>.02).any() else .1
    f=np.tanh(f*min(.115/l,.9/max(p,1e-3),4));k=min(len(f)//4,200);f[:k]*=np.linspace(0,1,k);f[-k:]*=np.linspace(1,0,k);return (f*32767).astype(np.int16)
ix=[];n=0
with open(sys.argv[2],'wb') as w:
    for k,x in L:
        y=x[0].upper()+x[1:]
        if y.endswith(':'):y=y[:-1]+','
        m=enc(clean(np.concatenate([q.audio_int16_array for q in v.synthesize(y,syn_config=c)])));w.write(m);ix.append(f'{k}:{len(m)}');n+=len(m)
    t=','.join(ix).encode();w.write(t)
print(f"['address',{n},{n+len(t)}]")
