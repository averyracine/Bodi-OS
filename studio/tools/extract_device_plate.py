"""Extract the real FunSculpting device from the ExtraRoom ad frame (t=9.9s) into an RGBA plate.
The device pixels are never redrawn or altered: only an alpha matte is computed.
Usage: python3 extract_device_plate.py <frame.png> <out_dir>"""
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
x0, y0, x1, y1 = 100, 730, 1010, 1895          # device bbox in the 1080x1920 frame
rgb = np.asarray(im).astype(np.float32)[y0:y1, x0:x1] / 255.0
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
mx, mn = rgb.max(-1), rgb.min(-1)
sat = (mx - mn) / (mx + 1e-4)
# background: navy (b > r) and dark; glow: orange but low value and soft
navy = (b > r * 1.05) & (lum < 0.16)
bright = lum > 0.20
orange_panel = (r > 0.30) & (sat > 0.45)       # the orange side panels / bezels
H = rgb.shape[0]
yy = np.arange(H)[:, None] * np.ones((1, rgb.shape[1]))
orange_panel &= yy < 850                       # below this only legs/wheels: floor glow is not device
core = (bright | orange_panel) & ~navy
core = ndi.binary_opening(core, iterations=1)
core = ndi.binary_closing(core, iterations=6)
core = ndi.binary_fill_holes(core)
lab, n = ndi.label(core)
sizes = ndi.sum(core, lab, range(1, n + 1))
keep = np.zeros_like(core)
for i, s in enumerate(sizes, 1):
    if s > 2500: keep |= lab == i
keep = ndi.binary_fill_holes(ndi.binary_closing(keep, iterations=3))
# carve back background seen through gaps (navy-blue, dark) and floor glow (dark orange under the cart)
navy_strong = (b > r * 1.2) & (b > g * 1.02) & (lum < 0.15)
floor_glow = (yy > 850) & (sat > 0.28)          # legs/wheels are neutral white-gray; anything saturated down there is floor light
xx = np.arange(rgb.shape[1])[None, :] * np.ones((H, 1))
body = ((xx > 250) & (xx < 555) & (yy > 300) & (yy < 900)) | ((xx > 78) & (xx < 228) & (yy > 575) & (yy < 915))   # cabinet column + canister: never carve
carve = ndi.binary_opening(navy_strong, iterations=2) | ndi.binary_dilation(floor_glow, iterations=2)
keep &= ~(carve & ~body)
keep = ndi.binary_opening(keep, iterations=1)
lab, n = ndi.label(keep); sizes = ndi.sum(keep, lab, range(1, n + 1))
keep = np.isin(lab, [i for i, s_ in enumerate(sizes, 1) if s_ > 400])
# soft edge: erode 1px then gaussian feather
alpha = ndi.gaussian_filter(ndi.binary_erosion(keep, iterations=1).astype(np.float32), 1.2)
# keep the dark internal parts (canister cap, label band) opaque
alpha = np.clip(alpha * 1.15, 0, 1)
rgba = np.dstack([rgb, alpha])
Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA').save(f'{out}/device_plate.png')
# raw plate (no matte) for dark-on-dark compositing, with its original navy surround
Image.fromarray((rgb * 255).astype(np.uint8)).save(f'{out}/device_plate_raw.jpg', quality=96)
# preview over mid-gray to inspect matte edges
bg = np.full_like(rgb, 0.45)
comp = rgb * alpha[..., None] + bg * (1 - alpha[..., None])
Image.fromarray((comp * 255).astype(np.uint8)).save(f'{out}/_matte_check.png')
print('plate', rgba.shape, 'coverage', round(float(alpha.mean()), 3))
