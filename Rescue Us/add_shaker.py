#!/usr/bin/env python3
"""Cascabeles/shaker tenue y constante (corcheas a 100 BPM), sin las sirenas.
Corre después de base_gradual.py. Sin argumentos lee audio/backing_track_with_intro.wav
y reemplaza ese archivo y audio/backing_track_base.wav (el núcleo, sin los 5 s de sirena
a cada lado). Correrlo dos veces suma los cascabeles dos veces.
Uso: python3 add_shaker.py [entrada.wav salida.wav]  (entrada de 130 s con sirenas)"""
import os
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SIREN = 5.0      # segundos de ambulancia al inicio y al final
STEP = 60 / 100 / 2
LEVEL_DB = -20   # pico de cada golpe respecto del RMS de la base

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
n = int(0.11 * r)
t = np.arange(n) / r
env = np.minimum(t / 0.018, 1) * np.exp(-np.maximum(t - 0.018, 0) / 0.028)
bp = butter(4, [5000, 11000], 'bandpass', fs=r, output='sos')
shaker = np.zeros_like(core)
for i in range(int(len(core) / r / STEP)):
    a = int(i * STEP * r)
    hit = np.stack([sosfilt(bp, rng.standard_normal(n)) for _ in range(2)], 1) * env[:, None]
    hit /= np.abs(hit).max()
    accent = 1.0 if i % 2 == 0 else 0.65
    e = min(a + n, len(core))
    shaker[a:e] += hit[:e - a] * accent * rng.uniform(0.9, 1.1)
fade = int(2 * r)
ramp = np.ones(len(core))
ramp[:fade] = np.linspace(0, 1, fade)
core += shaker * ramp[:, None] * rms * 10 ** (LEVEL_DB / 20) * 2.5
x *= min(1, 0.95 / np.abs(x).max())
pcm = (x * 32767).astype(np.int16)
wavfile.write(dst, r, pcm)
if len(sys.argv) <= 2:
    wavfile.write(os.path.join(AUDIO, 'backing_track_base.wav'), r, pcm[int(SIREN * r):len(pcm) - int(SIREN * r)])
