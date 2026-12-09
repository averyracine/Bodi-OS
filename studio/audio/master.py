"""Loudness (ITU-R BS.1770-4 integrated + EBU R128 LRA) and a true-peak-aware lookahead limiter."""
import numpy as np
from scipy import signal
from dsp import SR, db


def _kweight(x):
    # BS.1770 pre-filter (high shelf) + RLB high-pass, coefficients for 48 kHz
    b1, a1 = [1.53512485958697, -2.69169618940638, 1.19839281085285], [1.0, -1.69065929318241, 0.73248077421585]
    b2, a2 = [1.0, -2.0, 1.0], [1.0, -1.99004745483398, 0.99007225036621]
    return signal.lfilter(b2, a2, signal.lfilter(b1, a1, x, axis=0), axis=0)


def _block_loudness(x, win=0.4, hop=0.1):
    y = _kweight(x)
    n, h = int(win * SR), int(hop * SR)
    ms = np.array([np.mean(y[i:i + n] ** 2, axis=0).sum() for i in range(0, max(1, len(y) - n + 1), h)])
    return -0.691 + 10 * np.log10(ms + 1e-12), ms


def integrated(x):
    L, ms = _block_loudness(x)
    keep = L > -70
    if not keep.any(): return -70.0
    rel = -0.691 + 10 * np.log10(ms[keep].mean()) - 10
    keep &= L > rel
    return float(-0.691 + 10 * np.log10(ms[keep].mean()))


def lra(x):
    L, ms = _block_loudness(x, 3.0, 1.0)
    keep = L > -70
    if keep.sum() < 2: return 0.0
    rel = -0.691 + 10 * np.log10(ms[keep].mean()) - 20
    v = L[keep & (L > rel)]
    return float(np.percentile(v, 95) - np.percentile(v, 10)) if len(v) > 1 else 0.0


def true_peak(x):
    up = signal.resample_poly(x, 4, 1, axis=0)
    return float(20 * np.log10(np.max(np.abs(up)) + 1e-12))


def limit(x, ceiling_db=-1.2, look=0.005, release=0.08):
    up = signal.resample_poly(x, 4, 1, axis=0)
    pk = np.max(np.abs(up), axis=1).reshape(-1, 4).max(axis=1)[: len(x)]
    pk = np.pad(pk, (0, len(x) - len(pk)), constant_values=0)
    c = db(ceiling_db)
    g = np.minimum(1.0, c / (pk + 1e-12))
    la = int(look * SR)
    # lookahead: gain must already be down when the peak arrives (running min over the next la samples)
    from scipy.ndimage import minimum_filter1d
    g = minimum_filter1d(g, size=2 * la + 1, origin=0)
    # smooth release (attack is instant thanks to the min-filter)
    a = np.exp(-1 / (release * SR))
    out = np.empty_like(g); prev = 1.0
    for i in range(len(g)):  # simple one-pole release
        prev = g[i] if g[i] < prev else a * prev + (1 - a) * g[i]
        out[i] = prev
    return (x.T * out).T.astype(np.float32)


def master(mix, target=-14.0, ceiling=-1.2):
    """Return (mastered, gain_db). Gain is applied identically to stems by the caller."""
    g = target - integrated(mix)
    y = mix * db(g)
    for _ in range(3):  # limiting lowers loudness slightly; converge
        z = limit(y, ceiling)
        d = target - integrated(z)
        if abs(d) < 0.15: break
        y *= db(d); g += d
    return z, g


def report(x):
    return {'lufs_i': round(integrated(x), 2), 'true_peak_db': round(true_peak(x), 2), 'lra': round(lra(x), 2)}
