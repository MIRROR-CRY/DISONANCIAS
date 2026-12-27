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
LEVEL_DB = -24   # pico de cada golpe respecto del RMS de la base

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
n = int(0.35 * r)
t = np.arange(n) / r
PARTIALS = [(2637, 1.0), (3322, 0.8), (3951, 0.7), (5274, 0.45), (6645, 0.3)]  # timbre metálico
def bell():
    out = np.zeros((n, 2))
    for ch in range(2):
        for k in range(3):  # tres bolitas que suenan casi juntas
            d = int((k * 0.012 + rng.uniform(0, 0.004)) * r)
            tone = sum(g * np.sin(2 * np.pi * f * rng.uniform(0.985, 1.015) * t + rng.uniform(0, 6.3))
                       for f, g in PARTIALS)
            env = np.minimum(t / 0.003, 1) * np.exp(-t / 0.07)
            out[d:, ch] += (tone * env)[:n - d] * (1 - 0.2 * k)
    return out / np.abs(out).max()
shaker = np.zeros_like(core)
for i in range(int(len(core) / r / STEP)):
    a = int(i * STEP * r)
    e = min(a + n, len(core))
    shaker[a:e] += bell()[:e - a] * rng.uniform(0.9, 1.1)
fade = int(2 * r)
ramp = np.ones(len(core))
ramp[:fade] = np.linspace(0, 1, fade)
core += shaker * ramp[:, None] * rms * 10 ** (LEVEL_DB / 20)
x *= min(1, 0.95 / np.abs(x).max())
pcm = (x * 32767).astype(np.int16)
wavfile.write(dst, r, pcm)
if len(sys.argv) <= 2:
    wavfile.write(os.path.join(AUDIO, 'backing_track_base.wav'), r, pcm[int(SIREN * r):len(pcm) - int(SIREN * r)])
