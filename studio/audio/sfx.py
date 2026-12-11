"""Synthesized sound design library. Each function returns a stereo clip (n, 2).

All names are reusable across films: Film Two uses the same library (plus road/rain/skid/tinnitus).
"""
import numpy as np
from dsp import *  # noqa


def room_tone(dur, level=-52):
    n = secs(dur)
    x = np.stack([lp(noise(n, 'pink'), 380), lp(noise(n, 'pink'), 380)], 1)
    x += np.stack([bp(noise(n), 900, 2400), bp(noise(n), 900, 2400)], 1) * 0.04
    return fade(x * db(level) * 3, 0.3, 0.3)


def mains_hum(dur, level=-44, buzz=0.25):
    n = secs(dur); t = np.arange(n) / SR
    h = np.sin(2 * np.pi * 60 * t) + 0.55 * np.sin(2 * np.pi * 120 * t) + 0.3 * np.sin(2 * np.pi * 180 * t)
    h += buzz * np.sign(np.sin(2 * np.pi * 120 * t)) * 0.08
    h = lp(h.astype(np.float32), 1400)
    wob = 1 + 0.06 * np.sin(2 * np.pi * 0.21 * t)
    return fade(pan(h * wob * db(level), 0.35), 0.05, 0.08)


def click(f=3200, dur=0.012, level=-22, p=0.0):
    n = secs(dur)
    x = bp(noise(n), f * 0.6, min(f * 1.8, 20000)) * env_ad(n, 0.0005, dur, 6)
    return pan(x * db(level) * 4, p)


def relay(level=-26, p=0.0):
    a = click(2600, 0.01, level, p); b = click(4200, 0.008, level - 6, p)
    out = np.zeros((secs(0.04), 2), np.float32)
    place(out, a, 0); place(out, b, 0.011)
    return reverb(out, 0.18, decay=0.5, damp=7000)


def thump(f0=70, f1=40, dur=0.5, level=-12):
    n = secs(dur)
    body = sweep(f0, f1, dur) * env_ad(n, 0.003, dur, 5)
    knock = lp(noise(n), 900) * env_ad(n, 0.001, 0.05, 6)
    return mono((body + knock * 0.5) * db(level))


def ballast_on(level=-14):
    """Fluorescent/ballast strike: clunk, then flicker ticks with a faint tube ping."""
    out = np.zeros((secs(1.6), 2), np.float32)
    place(out, thump(110, 55, 0.25, level), 0)
    place(out, click(1800, 0.02, level - 2), 0)
    rng = np.random.default_rng(3)
    t = 0.08
    for _ in range(7):
        place(out, click(rng.uniform(2500, 6000), 0.006, level - 10 - rng.uniform(0, 8), rng.uniform(-0.4, 0.4)), t)
        t += rng.uniform(0.04, 0.16)
    ping = tone(1760, 0.8, (1, 0.2)) * env_ad(secs(0.8), 0.002, 0.8, 7)
    place(out, pan(ping * db(level - 30), 0.2), 0.05)
    return reverb(out, 0.22, decay=0.9, damp=5000)


def ballast_off(level=-16):
    out = np.zeros((secs(1.2), 2), np.float32)
    place(out, thump(90, 45, 0.3, level), 0)
    place(out, click(1500, 0.025, level - 3), 0)
    return reverb(out, 0.3, decay=1.1, damp=4000)


def impact(gain=1.0, level=-6, tail=3.5):
    """Cinematic low hit: sub drop + body + air, long hall tail."""
    n = secs(tail)
    sub = sweep(58, 31, tail) * env_ad(n, 0.004, tail, 4.5)
    body = lp(noise(n), 320) * env_ad(n, 0.001, 0.35, 5)
    air = hp(noise(n), 3000) * env_ad(n, 0.002, 0.25, 6) * 0.15
    x = mono(sub * 0.9 + body * 0.6 + air)
    return reverb(x * db(level) * gain, 0.35, decay=3.2, damp=3500)


def riser(dur=1.6, level=-18):
    """Reverse swell: noise through a rising band, exponential build, hard stop."""
    n = secs(dur); t = np.arange(n) / SR
    env = (t / dur) ** 3
    x = noise(n)
    # rising band by mixing three fixed bands with moving weights (cheap and smooth)
    lo, mid, hi = bp(x, 200, 700), bp(x, 700, 2500), bp(x, 2500, 9000)
    k = t / dur
    y = lo * (1 - k) + mid * np.sin(np.pi * k) + hi * k
    s = sweep(110, 440, dur) * 0.35
    y = (y + s) * env
    st = np.stack([y, np.roll(y, 37)], 1)
    rev = reverb(st[::-1].copy(), 0.6, decay=1.5)[::-1][-n:]
    return (rev * db(level) * 3).astype(np.float32)


def shimmer(dur=3.0, level=-26):
    n = secs(dur); t = np.arange(n) / SR
    fs = [1174.7, 1760.0, 2960.0, 2349.3]
    x = sum(np.sin(2 * np.pi * f * t + i) * (1 + 0.4 * np.sin(2 * np.pi * (5 + i) * t)) for i, f in enumerate(fs)) / len(fs)
    x *= env_ad(n, 0.25, dur, 3)
    return reverb(pan(x * db(level), 0.0), 0.55, decay=3.5, damp=9000)


def servo(dur=2.5, level=-34, p=0.3):
    n = secs(dur)
    s = signal.sawtooth(2 * np.pi * np.cumsum(np.linspace(160, 230, n)) / SR).astype(np.float32)
    s = bp(s, 300, 1800) * np.sin(np.linspace(0, np.pi, n)) ** 2
    return pan(s * db(level), p)


def oscillation(dur, hz=1.25, level=-28):
    """Mechanical reciprocation: a soft air swish on every stroke plus a felt-damped tick at each reversal."""
    n = secs(dur); t = np.arange(n) / SR
    stroke = np.abs(np.sin(2 * np.pi * hz * t)) ** 2
    sw = bp(noise(n), 500, 3200) * stroke
    x = pan(sw * db(level), 0.1)
    for k in range(int(dur * hz * 2) + 1):
        place(x, click(900, 0.02, level - 6, -0.1 if k % 2 else 0.25), k / (2 * hz))
    motor = tone(hz * 48, dur, (1, 0.3, 0.1)) * 0.12 * db(level)
    return x + pan(lp(motor, 600), 0)


def pillar(level=-12):
    """A pillar rising: air whoosh into a low tom with sub, warm room."""
    out = np.zeros((secs(2.6), 2), np.float32)
    n = secs(0.5)
    wh = bp(noise(n), 400, 4000) * np.linspace(0, 1, n) ** 2
    place(out, pan(wh * db(level - 14), 0), 0)
    n2 = secs(1.2)
    tom = sweep(98, 62, 1.2) * env_ad(n2, 0.003, 1.2, 6) + lp(noise(n2), 500) * env_ad(n2, 0.001, 0.06, 6) * 0.4
    place(out, mono(tom * db(level)), 0.5)
    return reverb(out, 0.3, decay=2.2, damp=4000)


def tick(level=-30, p=0.0):
    return click(5200, 0.006, level, p)


def counter(dur=1.4, level=-34):
    out = np.zeros((secs(dur + 0.1), 2), np.float32)
    t, k = 0.0, 0
    while t < dur:
        place(out, tick(level, 0.2 * np.sin(k)), t)
        t += 0.035 + 0.12 * (t / dur) ** 2; k += 1
    return out


def fan_hiss(dur, level=-50):
    n = secs(dur)
    x = np.stack([bp(noise(n), 1500, 7000), bp(noise(n), 1500, 7000)], 1)
    return fade(x * db(level) * 2.5, 0.5, 0.05)


# Film Two additions -------------------------------------------------------

def road(dur, level=-30, speed=1.0):
    n = secs(dur)
    rumble = lp(noise(n, 'brown'), 160)
    tyre = bp(noise(n), 300, 1400) * 0.4
    x = np.stack([rumble + tyre, np.roll(rumble, 211) + tyre], 1)
    return fade(x * db(level) * 2 * speed, 0.4, 0.05)


def rain(dur, level=-34):
    n = secs(dur)
    x = np.stack([hp(noise(n), 2500), hp(noise(n), 2500)], 1) * 0.5
    rng = np.random.default_rng(11)
    for t in rng.uniform(0, dur, int(dur * 60)):
        place(x, click(rng.uniform(3000, 8000), 0.004, -24 - rng.uniform(0, 12), rng.uniform(-1, 1)), t)
    return fade(x * db(level) * 2, 0.6, 0.6)


def wipers(dur, period=1.3, level=-34):
    out = np.zeros((secs(dur), 2), np.float32)
    t = 0.2
    while t < dur:
        n = secs(0.45)
        s = bp(noise(n), 600, 2600) * np.sin(np.linspace(0, np.pi, n)) ** 2
        place(out, pan(s * db(level), -0.2 if int(t / period) % 2 else 0.2), t)
        t += period
    return out


def skid(dur=1.4, level=-16):
    n = secs(dur)
    f = np.linspace(1150, 820, n) + 40 * np.sin(np.linspace(0, 60, n))
    sq = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 + bp(noise(n), 700, 2200) * 0.8
    sq *= env_ad(n, 0.04, dur, 1.5)
    return reverb(pan(sq * db(level), 0.1), 0.15, decay=0.8)


def tinnitus(dur, f=7040, level=-34):
    n = secs(dur)
    x = np.sin(2 * np.pi * f * np.arange(n) / SR) * np.linspace(1, 0.0, n) ** 1.5
    return fade(pan(x * db(level), 0), 0.02, 0.5)


def heartbeat(level=-20):
    out = np.zeros((secs(0.9), 2), np.float32)
    place(out, thump(60, 38, 0.25, level), 0)
    place(out, thump(55, 35, 0.25, level - 5), 0.22)
    return out


def pen_scratch(dur, level=-34):
    n = secs(dur)
    x = bp(noise(n), 2000, 7000) * (0.5 + 0.5 * np.abs(np.sin(np.linspace(0, dur * 9, n))))
    return fade(pan(x * db(level), 0.25), 0.05, 0.1)


def iv_drip(level=-30):
    n = secs(0.25)
    x = np.sin(2 * np.pi * np.cumsum(np.linspace(900, 1700, n)) / SR) * env_ad(n, 0.001, 0.08, 6)
    return reverb(pan(x * db(level), -0.2), 0.4, decay=1.4, damp=6000)


def monitor_beep(level=-34):
    n = secs(0.12)
    x = np.sin(2 * np.pi * 1046.5 * np.arange(n) / SR) * env_ad(n, 0.003, 0.12, 4)
    return reverb(pan(x * db(level), 0.3), 0.3, decay=1.2)


def erratic(dur=2.4, level=-24):
    """A powered mechanism that never settles: irregular knocks, grinding band noise, stutters."""
    out = np.zeros((secs(dur), 2), np.float32)
    rng = np.random.default_rng(5)
    t = 0.0
    while t < dur:
        place(out, click(rng.uniform(500, 1600), 0.03, level - rng.uniform(0, 6), rng.uniform(-0.5, 0.5)), t)
        t += rng.uniform(0.05, 0.22)
    n = secs(dur)
    grind = bp(noise(n), 180, 900) * (0.5 + 0.5 * np.sign(np.sin(np.cumsum(rng.uniform(5, 25, n)) / SR * 2 * np.pi)))
    return out + pan(grind * db(level - 8), 0.1)


def resolve_tone(dur=4.0, level=-22, at=1.8):
    """Irregular buzz that settles into one clean, steady D (146.8 Hz) with its octave."""
    n = secs(dur); t = np.arange(n) / SR
    k = np.clip((t - 0.2) / at, 0, 1) ** 1.5
    buzz = bp(noise(n), 120, 1400) * (1 - k)
    tone_ = (np.sin(2 * np.pi * 146.83 * t) + 0.35 * np.sin(2 * np.pi * 293.66 * t)) * k * env_ad(n, 0.01, dur * 2, 1)
    return reverb(pan((buzz * 0.6 + tone_) * db(level), 0), 0.3, decay=2.5)
