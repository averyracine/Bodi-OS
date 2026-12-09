"""Small DSP kit for the studio sound engine. Everything here is synthesized: no samples, no licenses needed.

Conventions: 48 kHz, float32 stereo arrays shaped (n, 2), linear gain, seconds for time.
"""
import numpy as np
from scipy import signal

SR = 48000
RNG = np.random.default_rng(7)


def secs(n):
    return int(round(n * SR))


def silence(dur):
    return np.zeros((secs(dur), 2), np.float32)


def mono(x):
    return np.stack([x, x], 1).astype(np.float32)


def pan(x, p=0.0):
    """Equal-power pan of a mono signal. p in [-1, 1]."""
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1).astype(np.float32)


def db(v):
    return 10 ** (v / 20)


def env_ad(n, a, d, curve=4.0):
    """Attack (s) then exponential-ish decay over the rest of n samples."""
    t = np.arange(n) / SR
    att = np.clip(t / max(a, 1e-4), 0, 1)
    dec = np.exp(-np.maximum(t - a, 0) * curve / max(d, 1e-4))
    return att * dec


def fade(x, fi=0.01, fo=0.01):
    n = len(x)
    e = np.ones(n)
    a, b = min(secs(fi), n), min(secs(fo), n)
    if a: e[:a] = np.linspace(0, 1, a) ** 2
    if b: e[n - b:] = np.minimum(e[n - b:], np.linspace(1, 0, b) ** 2)
    return (x.T * e).T if x.ndim == 2 else x * e


def noise(n, color='white'):
    w = RNG.standard_normal(n)
    if color == 'pink':
        f = np.fft.rfft(w); k = np.arange(len(f)); k[0] = 1
        w = np.fft.irfft(f / np.sqrt(k), n)
    elif color == 'brown':
        w = np.cumsum(w); w -= signal.lfilter([1], [1, -0.995], w) * 0.0  # leak below
        w = signal.lfilter([1, -1], [1, -0.995], w)
    return (w / (np.max(np.abs(w)) + 1e-9)).astype(np.float32)


def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], 'band', fs=SR, output='sos')
    return signal.sosfilt(sos, x, axis=0).astype(np.float32)


def lp(x, f, order=2):
    sos = signal.butter(order, f, 'low', fs=SR, output='sos')
    return signal.sosfilt(sos, x, axis=0).astype(np.float32)


def hp(x, f, order=2):
    sos = signal.butter(order, f, 'high', fs=SR, output='sos')
    return signal.sosfilt(sos, x, axis=0).astype(np.float32)


def sweep(f0, f1, dur, shape='exp'):
    n = secs(dur); t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur) if shape == 'exp' else f0 + (f1 - f0) * t / dur
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32)


def tone(f, dur, harmonics=(1.0,)):
    n = secs(dur); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(harmonics)).astype(np.float32)


_IR = {}


def ir(decay=2.2, damp=6000, pre=0.012, width=1.0):
    key = (decay, damp, pre, width)
    if key not in _IR:
        n = secs(decay * 1.6)
        t = np.arange(n) / SR
        e = np.exp(-t * 6.9 / decay)
        l = noise(n) * e; r = noise(n) * e
        r = width * r + (1 - width) * l
        stereo = np.stack([l, r], 1)
        stereo = lp(stereo, damp)
        stereo[: secs(pre)] = 0
        stereo /= np.sqrt(np.sum(stereo ** 2) / 2) + 1e-9
        _IR[key] = stereo.astype(np.float32)
    return _IR[key]


def reverb(x, mix=0.25, **kw):
    h = ir(**kw)
    if x.ndim == 1: x = mono(x)
    wet = np.stack([signal.fftconvolve(x[:, c], h[:, c]) for c in range(2)], 1)[: len(x) + len(h) - 1]
    out = np.zeros_like(wet)
    out[: len(x)] += x * (1 - mix)
    out += wet * mix * 0.5
    return out.astype(np.float32)


def place(bus, clip, t, gain=1.0):
    """Mix clip into bus at time t (s). Negative t is allowed (clip is trimmed)."""
    if clip.ndim == 1: clip = mono(clip)
    s = secs(t)
    if s < 0: clip = clip[-s:]; s = 0
    e = min(len(bus), s + len(clip))
    if e > s: bus[s:e] += clip[: e - s] * gain


def peak_norm(x, target_db=-1.0):
    m = np.max(np.abs(x)) + 1e-9
    return x * (db(target_db) / m)
