#!/usr/bin/env python3
"""Cascabel tradicional muy tenue, un golpe por segundo (60 pulsos/min), sin las sirenas.
Corre después de base_gradual.py. Sin argumentos lee audio/backing_track_with_intro.wav
y reemplaza ese archivo y audio/backing_track_base.wav (el núcleo, sin los 5 s de sirena
a cada lado). Correrlo dos veces suma el cascabel dos veces.
Uso: python3 add_shaker.py [entrada.wav salida.wav]  (entrada de 130 s con sirenas)"""
import os
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SIREN = 5.0      # segundos de ambulancia al inicio y al final
STEP = 1.0       # el pulso real de la base: notas cada 0,5 s, acordes cada 2 s
LEVEL_DB = -29.5   # pico de cada golpe respecto del RMS de la base

AUDIO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio')
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(AUDIO, 'backing_track_with_intro.wav')
dst = sys.argv[2] if len(sys.argv) > 2 else src
r, x = wavfile.read(src)
x = x.astype(float) / 32768
if x.ndim == 1:
    x = np.stack([x, x], 1)
core = x[int(SIREN * r):len(x) - int(SIREN * r)]
rms = np.sqrt(np.mean(core ** 2))
rng = np.random.default_rng(7)
# cascabel grabado: nota 83 (Jingle Bell) del soundfont FluidR3_GM (licencia MIT), en cascabel.wav
sr, hit = wavfile.read(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cascabel.wav'))
hit = hit.astype(float) / 32768
PITCH = 2 ** (-2 / 12)                       # 2 semitonos más grave
pos = np.arange(0, len(hit) - 1, PITCH * sr / r)
hit = np.stack([np.interp(pos, np.arange(len(hit)), hit[:, c]) for c in (0, 1)], 1)
hit = sosfilt(butter(3, 7500, fs=r, output='sos'), hit, axis=0)
hit /= np.abs(hit).max()
# más "cascabeleo": una sacudida son varias campanitas casi juntas y apenas desafinadas
def variant(semi):
    p = np.arange(0, len(hit) - 1, 2 ** (semi / 12))
    return np.stack([np.interp(p, np.arange(len(hit)), hit[:, c]) for c in (0, 1)], 1)
# humanizado: cada "chin" son varias campanitas que suenan unas antes y otras después,
# distintas en cada golpe, con un pequeño rebote como al sacudir un cascabel en la mano
cache = {}
def bell(semi):
    semi = round(float(semi) * 4) / 4
    if semi not in cache:
        cache[semi] = variant(semi)
    return cache[semi]

def chin():
    out = np.zeros((len(hit) + int(0.3 * r), 2))
    strokes = [(0.0, 1.0, 7), (rng.uniform(0.11, 0.14), 0.4, 4)]   # sacudida y rebote
    for start, level, bells in strokes:
        for _ in range(bells):
            v = bell(rng.uniform(-1.5, 2.0))
            d = int((start + rng.uniform(0, 0.055)) * r)
            pan = rng.uniform(0.3, 0.7)
            e = min(d + len(v), len(out))
            out[d:e] += v[:e - d] * level * rng.uniform(0.35, 1.0) * np.array([1 - pan, pan]) * 2
    return out

hits = [chin() for _ in range(int(len(core) / r / STEP))]
ref = np.median([np.abs(h).max() for h in hits])
shaker = np.zeros_like(core)
for i, h in enumerate(hits):
    a = max(0, int((i * STEP + rng.uniform(-0.012, 0.012)) * r))   # nunca exactamente a tiempo
    e = min(a + len(h), len(core))
    shaker[a:e] += h[:e - a] / ref * rng.uniform(0.82, 1.08)
fade = int(2 * r)
ramp = np.ones(len(core))
ramp[:fade] = np.linspace(0, 1, fade)
core += shaker * ramp[:, None] * rms * 10 ** (LEVEL_DB / 20)
x *= min(1, 0.95 / np.abs(x).max())
pcm = (x * 32767).astype(np.int16)
wavfile.write(dst, r, pcm)
if len(sys.argv) <= 2:
    wavfile.write(os.path.join(AUDIO, 'backing_track_base.wav'), r, pcm[int(SIREN * r):len(pcm) - int(SIREN * r)])
