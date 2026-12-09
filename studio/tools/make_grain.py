"""Procedural film-grain tiles: luminance grain with slight clumping (two-octave), mid-grey centred for overlay blending."""
import numpy as np, sys
from PIL import Image
from scipy import ndimage as ndi
out = sys.argv[1]
rng = np.random.default_rng(7)
for i in range(8):
    n = rng.normal(0, 1, (512, 512))
    clump = ndi.gaussian_filter(rng.normal(0, 1, (512, 512)), 1.1, mode='wrap') * 2.2
    g = ndi.gaussian_filter(n, 0.55, mode='wrap') + clump * 0.45
    g = g / g.std() * 34 + 128
    Image.fromarray(np.clip(g, 0, 255).astype(np.uint8), 'L').save(f'{out}/grain_{i}.png')
print('ok')
