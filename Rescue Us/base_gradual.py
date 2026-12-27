#!/usr/bin/env python3
"""
Gradual mix pass for the backing track (runs after normalize_loudness.py).

normalize_loudness.py levels every section to the same RMS, which made the
synth "Dame Luz" layer jump out much louder than the rest, above all in the
bridge. This pass keeps the same notes and arrangement and only changes how
the sounds sit together:

- section gains change in a short 60 ms crossfade right at each boundary,
  so there are no long ramps that caused spikes or sudden drops,
- chords and bass (2 s notes) get a short attack and release, so there are
  no gaps between them,
- a gentle leveler (0.3 s window, at most +7 dB / -4 dB) fills dips and
  holds back spikes,
- the bridge is set about 2 dB under the median, the Dame Luz layer there is
  capped about 3 dB under the rest, and in the choruses it is set to 60 %,
- Dame Luz is low-passed at 3 kHz so it is less harsh,
- one shared stereo reverb glues all layers together,
- the ambulance siren intro and outro (audio/ambulance_*.wav) are added back.

It reads audio/backing_track_base.wav (output of normalize_loudness.py) and
REPLACES audio/backing_track_base.wav and audio/backing_track_with_intro.wav.
Run it once per regeneration, right after normalize_loudness.py; running it
twice in a row would apply the pass twice.

Usage: python3 base_gradual.py [path/to/Rescue Us]
"""
import os
import sys,numpy as np
ROOT=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))
sys.path.append(ROOT)
from scipy.io import wavfile
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.ndimage import minimum_filter1d
import generate_backing_track as g
_adsr=g.apply_adsr_envelope
def adsr(w,a,d,s,rel):
    # chords and bass (2 s notes): short attack and release so there are no gaps between them
    if len(w)>=int(1.5*g.SAMPLE_RATE): return _adsr(w,0.03,0.4,0.85,0.03)
    return _adsr(w,a,d,s,rel)
g.apply_adsr_envelope=adsr
A=os.path.join(ROOT,'audio')+'/'
r=g.SAMPLE_RATE
def L(n):
    sr,x=wavfile.read(A+n); assert sr==r; x=x.astype(float)/32767
    return x.mean(1) if x.ndim>1 else x
def synth(dl_scale):
    orig=g.gen_dame_luz_hit; secs=[]; dls=[]
    for k,d in g.SECTIONS:
        layers=g.build_section(k,d).astype(float)
        hit=orig(d,0.35 if k in('bridge','chorus_final') else 0.3) if k in ('chorus','bridge','chorus_final') else np.zeros(len(layers))
        secs.append(layers-hit); dls.append(hit)
    return np.concatenate(secs),np.concatenate(dls)
rest,dl=synth(1)
k=0.95/np.abs(rest+dl).max(); rest*=k; dl*=k
n=len(rest)
def fit(x): return np.pad(x,(0,max(0,n-len(x))))[:n]
bass=fit(L('bass_arpeggio_render.wav'))*0.6; cello=fit(L('strings_bridge_render.wav'))*0.7
full=rest+dl+bass+cello
if np.abs(full).max()>1: s=0.97/np.abs(full).max(); full*=s; rest*=s; dl*=s; bass*=s; cello*=s
rms=lambda x:np.sqrt(np.mean(x**2))
bounds=[];t=0
for kd,d in g.SECTIONS: bounds.append((t*r,(t+d)*r,kd)); t+=d
target=np.median([rms(full[a:b]) for a,b,_ in bounds])
gains=np.array([min(target/rms(full[a:b]),3) for a,b,_ in bounds])
orig=np.concatenate([full[a:b]*gn for (a,b,_),gn in zip(bounds,gains)])
ref=L('backing_track_base.wav')
print('match with repo base: corr',np.corrcoef(orig,ref)[0,1], 'gains',dict(zip([b[2]+str(i) for i,b in enumerate(bounds)],gains.round(2))))
# new mix: same notes
genv=np.zeros(n);dlg=np.ones(n)
for (a,b,kd),gn in zip(bounds,gains):
    if kd=='bridge':
        others=[x for (_,_,q),x in zip(bounds,gains) if q!='bridge']
        gn=target/rms(full[a:b]-dl[a:b])*10**(-2/20)
        gn=min(gn,gains.max())
        hit=np.abs(dl[a:b])>1e-4
        dlg[a:b]=min(1,(target*10**(-3/20))/(rms(dl[a:b][hit])*gn))
        print('bridge gain',gn,'dame luz scale',dlg[a])
    genv[a:b]=gn
# the level changes right where the section changes (60 ms), so there are no gaps or bumps
win=np.hanning(int(0.06*r));win/=win.sum()
genv=fftconvolve(np.pad(genv,len(win),mode='edge'),win,'same')[len(win):-len(win)]

for (a,b,kd) in bounds:
    if kd in('chorus','chorus_final'): dlg[a:b]=0.6  # Dame Luz also jumped out in the choruses
soft=sosfilt(butter(2,3000,fs=r,output='sos'),dl)
mix=(rest+bass+cello+soft*dlg)*genv
# gentle leveler: fills dips and holds back spikes (0.3 s window, at most +7 / -4 dB)
from scipy.ndimage import uniform_filter1d, median_filter
p=np.sqrt(uniform_filter1d(mix**2,int(0.3*r))+1e-12)
lref=median_filter(p[::4800],size=61,mode='nearest'); lref=np.interp(np.arange(n),np.arange(len(lref))*4800,lref)
lv=np.clip((lref/p)**0.8,10**(-4/20),10**(7/20))
mix=mix*uniform_filter1d(lv,int(0.15*r))
rng=np.random.default_rng(3);tt=np.arange(int(1.4*r))/r
ir=rng.standard_normal((len(tt),2))*np.exp(-tt/0.25)[:,None];ir[:int(.02*r)]=0
ir=sosfilt(butter(2,[200,5000],'bandpass',fs=r,output='sos'),ir,axis=0);ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(mix,ir[:,c])[:n] for c in (0,1)],1)
new=np.stack([mix,mix],1)+0.14*wet
# ambulance sirens (same audio as the first/last 5 s of the old backing_track_with_intro.wav)
st=lambda x:np.stack([x,x],1)
intro=st(L('ambulance_intro.wav'));outro=st(L('ambulance_outro.wav'))
w=np.concatenate([intro,st(fit(ref)),outro])  # old mix, for the level report below
scale=rms(fit(ref))/rms(orig)
new*=scale
out=np.concatenate([intro,new,outro])
pk=np.abs(out).max(); g_=min(1,0.95/pk); out*=g_
pcm=np.round(np.clip(out,-1,1)*32767).astype(np.int16)
wavfile.write(A+'backing_track_with_intro.wav',r,pcm)
wavfile.write(A+'backing_track_base.wav',r,pcm[len(intro):len(intro)+n])
print('wrote',A+'backing_track_with_intro.wav','and',A+'backing_track_base.wav')
print('level per 2 s around the bridge (dB): t, old, new')
for t in range(80,104,2):
    f=lambda x:round(20*np.log10(rms(x[t*r:(t+2)*r])+1e-9),1)
    print(t,f(w),f(out))
