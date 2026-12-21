"""Builds the surface maps in maps/ from NASA and USGS images. Run once, after downloading the images:

    python3 tools/maps.py <folder with the downloaded images>

The images (all from NASA or USGS; see THIRD-PARTY-NOTICES.md):
  PIA18435.jpg   Enceladus, global colour map (NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute)
  Europa_Voyager_GalileoSSI_global_mosaic_500m.tif   Europa, global mosaic (USGS Astrogeology; NASA/JPL)
  PIA07782.tif   Jupiter, Cassini cylindrical map (NASA/JPL/Space Science Institute)
  PIA11142.tif   Saturn's rings, Cassini natural-colour scan from the C ring to the F ring (NASA/JPL/Space Science Institute)
  jpegPIA06193.jpg   Saturn, Cassini natural-colour portrait of October 2004 (NASA/JPL/Space Science Institute)

Writes maps/maps-ultra.js, maps/maps-high.js and maps/maps-medium.js: classic scripts that hold the pictures as
data: URLs, so a double-clicked index.html can use them (a browser will not hand a picture read from a folder
to WebGL, but it will hand over one written into a page). The Low tier uses the Medium file.

What is changed from the originals, so the maps say no more than the images do:
  - every map is resized to the tier's width;
  - Europa's mosaic is black and white; its greys are coloured from a reddish brown (darkest) to a cream (lightest),
    a choice made for the drawing (the About box says "colour added"), and its rows with no data near the poles
    are filled with the grey of the nearest rows that have data;
  - Saturn has no published flat map, so the colour of each latitude is measured from the lit, southern part of the
    2004 portrait, and the northern hemisphere repeats it (the About box says so);
  - the rings are one row of colour and opacity measured across the scan, placed by radius using two ring edges
    from the NASA Saturnian Rings Fact Sheet (data/worlds.json).
Needs Pillow and NumPy.
"""
import base64, io, json, pathlib, sys
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'maps-source'
OUT = ROOT / 'maps'
W = json.loads((ROOT / 'data/worlds.json').read_text(encoding='utf-8'))
SAT = W['saturn']
R_EQ = SAT['equatorial_radius']['value']
R_POLAR = SAT['polar_radius']['value']
C_IN = SAT['ring_c_inner']['value']
A_OUT = SAT['ring_a_outer']['value']
RING_OUT = SAT['ring_f']['value']

TIERS = {'ultra': {'moon': 4096, 'giant': 2048}, 'high': {'moon': 2048, 'giant': 2048}, 'medium': {'moon': 1024, 'giant': 1024}}


def data_url(img, fmt='JPEG', quality=86):
    buf = io.BytesIO()
    if fmt == 'JPEG':
        img.save(buf, 'JPEG', quality=quality, optimize=True, progressive=True)
        mime = 'image/jpeg'
    else:
        img.save(buf, 'PNG', optimize=True)
        mime = 'image/png'
    return f'data:{mime};base64,' + base64.b64encode(buf.getvalue()).decode('ascii')


def big(path, width=8192):
    im = Image.open(path)
    im = im.convert('L') if im.mode in ('L', 'I', 'I;16', 'F') else im.convert('RGB')
    if im.size[0] > width:
        im = im.resize((width, width // 2), Image.LANCZOS)
    return im


def europa_colour(im):
    a = np.asarray(im).astype(np.float32)
    valid = a > 3
    # rows with little data near the poles take the grey of the nearest row with data
    good = valid.mean(1) > 0.6
    rows = np.where(good)[0]
    for y in range(a.shape[0]):
        if valid[y].all():
            continue
        src = y if good[y] else rows[np.argmin(np.abs(rows - y))]
        fill = np.median(a[src][valid[src]])
        a[y][~valid[y]] = fill
    lo, hi = np.percentile(a, 1), np.percentile(a, 99.5)
    v = np.clip((a - lo) / (hi - lo), 0, 1)[..., None]
    dark, mid, light = np.array([134, 90, 64.]), np.array([212, 192, 164.]), np.array([248, 245, 238.])
    rgb = np.where(v < 0.5, dark + (mid - dark) * (v / 0.5), mid + (light - mid) * ((v - 0.5) / 0.5))
    return Image.fromarray(rgb.clip(0, 255).astype(np.uint8), 'RGB')


def saturn_bands(path):
    """Colour by latitude, measured on the lit part of the planet in the October 2004 portrait."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    lum = a.mean(2) > 25
    cols = np.where(lum.any(0))[0]
    L, R = cols.min(), cols.max()
    yl, yr = np.where(lum[:, L])[0].mean(), np.where(lum[:, R])[0].mean()
    cx, cy = (L + R) / 2, (yl + yr) / 2
    ang = np.arctan2(yr - yl, R - L)
    A = (R - L) / 2 / np.cos(ang)                       # the ring tips: the A ring's outer edge
    # the ring's half-height a little way in from each tip gives the opening angle
    bs = []
    for f in (-0.75, -0.6, 0.6, 0.75):
        x = int(cx + f * A)
        nz = np.where(lum[:, x])[0]
        bs.append((nz.max() - nz.min()) / 2 / np.sqrt(1 - f * f))
    B = -np.arcsin(np.median(bs) / A)                   # seen from south of the rings
    req = A * R_EQ / A_OUT
    rp = req * R_POLAR / R_EQ
    lats = np.arange(-89, 90, 1.0)
    prof = []
    for phi in np.radians(lats):
        got = []
        for lam in np.radians(np.arange(10, 46, 1.0)):
            x, y, z = req * np.cos(phi) * np.sin(lam), rp * np.sin(phi), req * np.cos(phi) * np.cos(lam)
            if y * np.sin(B) + z * np.cos(B) <= 0:
                continue
            X, U = x, y * np.cos(B) - z * np.sin(B)
            zr = -U / np.sin(B)
            rr = np.hypot(X, zr) / req * R_EQ
            if zr > 0 and C_IN * 0.99 < rr < RING_OUT * 1.01:
                continue                                 # the rings pass in front here
            px = cx + X * np.cos(ang) + U * np.sin(ang)
            py = cy - (-X * np.sin(ang) + U * np.cos(ang))
            c = a[int(round(py)), int(round(px))]
            if c.mean() > 30:
                got.append(c)
        prof.append(np.median(got, 0) if len(got) > 5 else [np.nan] * 3)
    prof = np.array(prof)
    south = lats <= 0
    # near the pole the portrait's samples run onto the limb and the sky, so they are not used
    ok = ~np.isnan(prof[:, 0]) & south & (lats >= -72)
    # fill missing southern latitudes from the nearest measured one; the north repeats the south
    idx = np.where(ok)[0]
    for i in np.where(south)[0]:
        if not ok[i]:
            prof[i] = prof[idx[np.argmin(np.abs(idx - i))]]
    for i in np.where(~south)[0]:
        prof[i] = prof[np.where(lats == -lats[i])[0][0]]
    # take out the slow fall of sunlight towards the poles, keeping the bands
    lumv = prof.mean(1)
    k = np.ones(21) / 21
    trend = np.convolve(np.pad(lumv, 10, mode='edge'), k, mode='valid')
    prof = prof * (lumv.mean() / trend)[:, None] ** 0.6
    img = np.repeat(prof[::-1][:, None, :], 4, axis=1)   # top row = north
    return Image.fromarray(img.clip(0, 255).astype(np.uint8), 'RGB').resize((4, 512), Image.BICUBIC)


def rings(path):
    """One row of colour and opacity from the inner edge of the C ring out past the F ring."""
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    lit = a.mean(2) > 2
    rows = np.where(lit.any(1))[0]
    mid = (rows.min() + rows.max()) // 2                 # the ring arcs are radial at mid-height
    band = np.median(a[mid - 20:mid + 21], axis=0)
    lum = band.mean(1)
    on = np.where(lum > 2)[0]
    x_in = on.min()                                      # the C ring's inner edge
    tail = np.where(lum[:on.max()] > 60)[0]
    # the A ring's outer edge: the last steep drop before the Encke and Keeler gaps' region ends
    x_aout = tail[tail < on.max() - 200].max()
    def x_of(r):
        return x_in + (r - C_IN) / (A_OUT - C_IN) * (x_aout - x_in)
    N = 1024
    radii = C_IN + (RING_OUT * 1.004 - C_IN) * (np.arange(N) + 0.5) / N
    xs = np.clip(np.round(x_of(radii)).astype(int), 0, band.shape[0] - 1)
    # average over each output pixel's span so thin gaps survive as faint dips
    span = max(1, int((x_of(radii[1]) - x_of(radii[0])) / 2))
    cs = np.cumsum(np.pad(band, ((1, 0), (0, 0))), axis=0)
    lo, hi = np.clip(xs - span, 0, len(band) - 1), np.clip(xs + span + 1, 1, len(band))
    col = (cs[hi] - cs[lo]) / (hi - lo)[:, None]
    l = col.mean(1)
    alpha = np.clip(l / np.percentile(l, 98), 0, 1) ** 0.8
    rgb = col / np.maximum(l, 1)[:, None] * 200 * np.clip(l / np.percentile(l, 98), 0.25, 1)[:, None]
    rgba = np.concatenate([rgb.clip(0, 255), (alpha * 255)[:, None]], 1).astype(np.uint8)
    return Image.fromarray(np.repeat(rgba[None], 4, axis=0), 'RGBA')


def tiger_stripes(enc, n=900):
    """Points on the four south-polar cracks, found in the colour map itself (they are the bluest-green lines
    within about 17° of the south pole), so the spray rises exactly where the map shows the cracks. Returned
    as [map longitude from the left edge, latitude] in degrees."""
    im = enc.resize((4096, 2048), Image.LANCZOS)
    a = np.asarray(im).astype(float)
    H, Wd = a.shape[:2]
    lat = 90 - (np.arange(H) + 0.5) / H * 180
    cyan = (a[..., 1] + a[..., 2]) / 2 - a[..., 0]
    rows = lat < -73
    sub = cyan[rows]
    ys, xs = np.where(sub > np.percentile(sub, 94))
    ys = ys + np.where(rows)[0][0]
    pick = np.random.default_rng(7).choice(len(ys), size=min(n, len(ys)), replace=False)
    return [[round(float((xs[i] + 0.5) / Wd * 360), 2), round(float(lat[ys[i]]), 2)] for i in pick]


def main():
    OUT.mkdir(exist_ok=True)
    print('reading the images...')
    enc = big(SRC / 'PIA18435.jpg')
    eur = europa_colour(big(SRC / 'Europa_Voyager_GalileoSSI_global_mosaic_500m.tif'))
    jup = big(SRC / 'PIA07782.tif')
    sat = data_url(saturn_bands(SRC / 'jpegPIA06193.jpg'), 'PNG')
    rng = data_url(rings(SRC / 'PIA11142.tif'), 'PNG')
    stripes = tiger_stripes(enc)
    for tier, s in TIERS.items():
        m, g = s['moon'], s['giant']
        maps = {
            'enceladus': data_url(enc.resize((m, m // 2), Image.LANCZOS)),
            'europa': data_url(eur.resize((m, m // 2), Image.LANCZOS)),
            'jupiter': data_url(jup.resize((g, g // 2), Image.LANCZOS)),
            'saturn': sat,
            'rings': rng,
            'stripes': stripes,
        }
        js = ('// Surface maps for the ' + tier + ' graphics tier, written by tools/maps.py from NASA and USGS images\n'
              '// (credits in THIRD-PARTY-NOTICES.md). Generated file: do not edit.\n'
              'window.SSC_MAPS=window.SSC_MAPS||{};window.SSC_MAPS[' + json.dumps(tier) + ']=' + json.dumps(maps) + ';\n')
        (OUT / f'maps-{tier}.js').write_text(js, encoding='utf-8')
        print(f'maps/maps-{tier}.js', round(len(js) / 1e6, 2), 'MB')


if __name__ == '__main__':
    main()
