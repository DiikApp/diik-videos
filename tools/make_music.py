# Generates audio/music.mp3: an original ambient pad + soft bells (no third-party samples, no licence issues).
# Run: cd /tmp && python3 <repo>/tools/make_music.py && ffmpeg -i music.wav -c:a libmp3lame -b:a 160k music.mp3
import numpy as np, subprocess
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
sr=44100; dur=75.0; n=int(sr*dur); t=np.arange(n)/sr
rng=np.random.default_rng(7)
def hz(m): return 440.0*2**((m-69)/12)
# slow, warm progression (Am9 - Fmaj7 - Cmaj9 - Gsus2/G), 12 s per chord
chords=[[57,60,64,67,71],[53,57,60,64,69],[48,55,60,64,67,71],[55,59,62,66,69]]
seg=12.0
pad=np.zeros(n)
def voice(f,tt):
    s=np.zeros_like(tt)
    for d,a in ((0.0,1.0),(0.0035,0.7),(-0.0035,0.7)):   # gentle detune chorus
        ff=f*(1+d)
        s+=a*(np.sin(2*np.pi*ff*tt)+0.35*np.sin(4*np.pi*ff*tt)+0.12*np.sin(6*np.pi*ff*tt))
    return s
nseg=int(np.ceil(dur/seg))
for i in range(nseg):
    ch=chords[i%4]; t0=i*seg; i0=int(t0*sr); i1=min(n,int((t0+seg+4)*sr))
    tt=np.arange(i1-i0)/sr
    env=np.minimum(1,tt/4.0)*np.minimum(1,(seg+4-tt)/4.0)   # 4s fades overlap neighbours
    env=env**1.5
    s=np.zeros(i1-i0)
    for k,m in enumerate(ch):
        lfo=0.85+0.15*np.sin(2*np.pi*(0.07+0.013*k)*tt+k)
        s+=voice(hz(m),tt)*lfo*(0.9 if k else 1.0)
    # sub bass root
    s+=1.6*np.sin(2*np.pi*hz(ch[0]-12)*tt)
    pad[i0:i1]+=s*env
pad/=np.max(np.abs(pad))
# sparse soft bell notes (pentatonic), decaying sines
bells=np.zeros(n)
scale=[69,72,74,76,79,81,84]
for ti in np.arange(3.0,dur-4,rng.uniform(3.2,5.5,size=40).cumsum()[0] if False else 1):
    pass
tcur=2.5
while tcur<dur-5:
    m=int(rng.choice(scale)); f=hz(m); i0=int(tcur*sr); L=int(3.5*sr)
    tt=np.arange(min(L,n-i0))/sr
    b=(np.sin(2*np.pi*f*tt)*np.exp(-tt*1.3)+0.25*np.sin(2*np.pi*2.01*f*tt)*np.exp(-tt*2.4))*(1-np.exp(-tt/0.02))
    bells[i0:i0+len(tt)]+=b*0.35
    tcur+=rng.uniform(3.0,6.0)
x=pad*0.8+bells*0.35
# reverb: exponentially decaying noise tail
ir_len=int(2.8*sr); ir=rng.standard_normal(ir_len)*np.exp(-np.arange(ir_len)/(0.7*sr))
ir/=np.sqrt(np.sum(ir**2))
wet=fftconvolve(x,ir)[:n]
y=0.55*x+0.75*wet
# warm lowpass + gentle highpass
sos=butter(2,5500,'low',fs=sr,output='sos'); y=sosfilt(sos,y)
sos=butter(2,40,'high',fs=sr,output='sos'); y=sosfilt(sos,y)
# loop-safe fades
f=int(2.0*sr); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
y/=np.max(np.abs(y))
# match old track loudness (mean about -15.5 dB): scale so RMS ~ -17 dBFS, peak safe
rms=np.sqrt(np.mean(y**2)); y*= (10**(-15.5/20))/rms*1.0
y=np.clip(y,-0.98,0.98)
st=np.stack([y,np.roll(y,int(0.011*sr))],axis=1)   # slight stereo width
wavfile.write('music.wav',sr,(st*32767).astype(np.int16))
