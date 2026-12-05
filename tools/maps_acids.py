"""Builds the surface maps for lesson 2 (Acid Clouds and Alkaline Oceans) in maps/acids-<tier>.js. Run once, after
downloading the images:

    python3 tools/maps_acids.py <folder with the downloaded images> [<folder with the lesson 1 images>]

The images (all public domain or free to use with credit; see THIRD-PARTY-NOTICES.md):
  Venus_Magellan_C3-MDIR_Global_Mosaic_2025m.tif   Venus, Magellan radar mosaic of the surface (USGS Astrogeology; NASA/JPL)
  Mars_Viking_MDIM21_ClrMosaic_1km.jpg              Mars, Viking colorized global mosaic MDIM 2.1, 1 km reduction
                                                     (USGS Astrogeology; NASA/JPL; NASA Ames), from Wikimedia Commons
  world.topo.bathy.200404.3x5400x2700.jpg           Earth, Blue Marble Next Generation with topography and bathymetry,
                                                     April 2004 (NASA Earth Observatory, Reto Stockli)
  PIA18435.jpg (lesson 1 folder)                    Enceladus, global colour map (NASA/JPL-Caltech/SSI/LPI)
  uvi_*_365_l3b_v21.nc (optional)                    Venus cloud tops, Akatsuki UVI 365 nm longitude-latitude maps
                                                     (JAXA/ISAS DARTS, CC BY 4.0); used only if present

What is changed from the originals, so the maps say no more than the images do:
  - every map is resized to the tier's width;
  - the Magellan mosaic is radar brightness, not colour; it stays grey (the About box says so), with the rows
    that have no data near the poles filled with the grey of the nearest rows that have data;
  - the Mars and Earth maps are turned so longitude 0 sits where the lesson 1 maps put it (the left edge at
    180° W), which they already do; they are only resized;
  - the Venus cloud map, when the Akatsuki files are present, is pieced together from several maps of the
    sunlit side (see venus_clouds below).
Writes classic scripts that set window.SSC_MAPS_ACIDS[<tier>]. The Low tier uses the Medium file.
Needs Pillow and NumPy (and h5py for the Akatsuki files).
"""
import json, pathlib, sys
import numpy as np
from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from maps import data_url, big, tiger_stripes, TIERS  # noqa: E402  (the lesson 1 helpers)

Image.MAX_IMAGE_PIXELS = None
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'maps-source'
SRC1 = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else SRC
OUT = ROOT / 'maps'


def venus_surface(path):
    im = big(path)
    a = np.asarray(im).astype(np.float32)
    valid = a > 2
    good = valid.mean(1) > 0.6
    rows = np.where(good)[0]
    for y in range(a.shape[0]):
        if valid[y].all():
            continue
        src = y if good[y] else rows[np.argmin(np.abs(rows - y))]
        a[y][~valid[y]] = np.median(a[src][valid[src]])
    lo, hi = np.percentile(a, 0.5), np.percentile(a, 99.7)
    g = (np.clip((a - lo) / (hi - lo), 0, 1) * 235 + 10).astype(np.uint8)
    return Image.fromarray(g, 'L').convert('RGB')


def venus_clouds(files, width=2048):
    """Cloud tops at 365 nm, pieced together from Akatsuki maps of the sunlit side. The clouds circle Venus in about
    four days, so each map is shifted to follow them (a solid-body turn, an approximation) and the maps are blended,
    each pixel weighted by how squarely the Sun lit it and the camera saw it. Returns None if there are no files."""
    if not files:
        return None
    import h5py
    acc = None
    for fn in files:
        f = h5py.File(fn, 'r')
        r = f['radiance'][0].astype(np.float64)
        def ang(k):
            d = f[k][0].astype(np.float64)
            return np.where(d == -32768, np.nan, d * f[k].attrs['scale_factor'][0] + f[k].attrs['add_offset'][0])
        inc, emi = ang('inangle'), ang('emangle')
        ok = (r > -1e30) & (inc < 75) & (emi < 70)
        mu0 = np.cos(np.radians(np.where(ok, inc, 90)))
        refl = np.where(ok, r / np.maximum(mu0, 0.05), 0)
        w = np.where(ok, mu0 * np.cos(np.radians(np.where(ok, emi, 90))), 0)
        hours = f['time'][0]
        if acc is None:
            acc = [np.zeros_like(r), np.zeros_like(r), hours]
        shift = (hours - acc[2]) / 24 / 4.0 * 360          # degrees the clouds have turned since the first map
        px = int(round(shift / 360 * r.shape[1]))
        acc[0] += np.roll(refl * w, px, axis=1)
        acc[1] += np.roll(w, px, axis=1)
    m = np.where(acc[1] > 1e-3, acc[0] / np.maximum(acc[1], 1e-6), np.nan)
    have = ~np.isnan(m)
    if have.mean() < 0.5:
        return None                                        # too little lit cloud to make a globe
    lo, hi = np.nanpercentile(m, 1), np.nanpercentile(m, 99.5)
    v = np.clip((np.nan_to_num(m, nan=np.nanmedian(m)) - lo) / (hi - lo), 0, 1)
    v = v[::-1]                                            # the files run from south to north
    rgb = np.stack([200 + 50 * v, 180 + 60 * v, 120 + 80 * v], -1)
    im = Image.fromarray(rgb.clip(0, 255).astype(np.uint8), 'RGB')
    return im.resize((width, width // 2), Image.LANCZOS)


def main():
    OUT.mkdir(exist_ok=True)
    print('reading the images...')
    ven = venus_surface(SRC / 'Venus_Magellan_C3-MDIR_Global_Mosaic_2025m.tif')
    mars = big(SRC / 'Mars_Viking_MDIM21_ClrMosaic_1km.jpg')
    earth = big(SRC / 'world.topo.bathy.200404.3x5400x2700.jpg')
    enc = big(SRC1 / 'PIA18435.jpg')
    clouds = venus_clouds(sorted(SRC.glob('uvi_*_365_l3b_v21.nc')))
    stripes = tiger_stripes(enc)
    for tier, s in TIERS.items():
        m = s['moon']
        maps = {
            'venus': data_url(ven.resize((m, m // 2), Image.LANCZOS)),
            'mars': data_url(mars.resize((m, m // 2), Image.LANCZOS)),
            'earth': data_url(earth.resize((m, m // 2), Image.LANCZOS)),
            'enceladus': data_url(enc.resize((m, m // 2), Image.LANCZOS)),
            'stripes': stripes,
        }
        if clouds is not None:
            maps['venus_clouds'] = data_url(clouds.resize((min(m, 2048), min(m, 2048) // 2), Image.LANCZOS))
        js = ('// Surface maps for lesson 2, ' + tier + ' graphics tier, written by tools/maps_acids.py from NASA, USGS and\n'
              '// JAXA images (credits in THIRD-PARTY-NOTICES.md). Generated file: do not edit.\n'
              'window.SSC_MAPS_ACIDS=window.SSC_MAPS_ACIDS||{};window.SSC_MAPS_ACIDS[' + json.dumps(tier) + ']=' + json.dumps(maps) + ';\n')
        (OUT / f'acids-{tier}.js').write_text(js)
        print(f'maps/acids-{tier}.js', round(len(js) / 1e6, 2), 'MB', '(with cloud map)' if clouds is not None else '(no cloud map)')


if __name__ == '__main__':
    main()
