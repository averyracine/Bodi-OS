"""Minimal WAV I/O on scipy (no extra dependencies)."""
import numpy as np
from scipy.io import wavfile


def read(path):
    sr, x = wavfile.read(path)
    if x.dtype == np.int16: x = x.astype(np.float32) / 32768
    elif x.dtype == np.int32: x = x.astype(np.float32) / 2147483648
    if x.ndim == 1: x = np.stack([x, x], 1)
    return x.astype(np.float32)


def write(path, x, sr=48000):
    y = np.clip(x, -1, 1)
    wavfile.write(path, sr, (y * 32767).astype(np.int16))
