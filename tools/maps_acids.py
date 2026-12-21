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
  uvi_<date>_365_l3b_v21.nc, the 9 in CLOUD_FILES  Venus cloud tops, Akatsuki UVI 365 nm longitude-latitude maps
    (optional)                                        (JAXA/ISAS DARTS, CC BY 4.0), 29 Aug to 2 Sep 2023, 12 hours apart,
                                                     when Venus was nearly full as seen from Akatsuki (phase angle 3-12 deg);
                                                     from pub/pds3/extras/vco_uvi_l3_v1.1/vcouvi_7011/data/l3b/netcdf/r0257/;
                                                     used only if all are present

What is changed from the originals, so the maps say no more than the images do:
  - every map is resized to the tier's width;
  - the Magellan mosaic is radar brightness, not colour; it stays grey (the About box says so), with the rows
    that have no data near the poles filled with the grey of the nearest rows that have data;
  - the Mars and Earth maps are turned so longitude 0 sits where the lesson 1 maps put it (the left edge at
    180° W), which they already do; they are only resized;
  - the Venus cloud map, when the Akatsuki files are present, is pieced together from nine maps of the sunlit
    side, with each map's brightness trend divided out, the cloud features' contrast raised 2.5 times, the
    latitudes the maps do not see well filled with an even tone, and the ultraviolet brightness tinted pale
    yellow (see venus_clouds below).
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

# The Akatsuki maps used for the cloud tops: one turn of the clouds (about 4 days) seen nearly full. Maps from other
# dates do not line up with these (the cloud pattern changes over weeks), so only this set is used.
CLOUD_FILES = [f'uvi_{t}_365_l3b_v21.nc' for t in (
    '20230829_010444', '20230829_130446', '20230830_010445', '20230830_120445', '20230831_000444',
    '20230831_130445', '20230901_010443', '20230901_130445', '20230902_010443')]
# How long the cloud tops take to go once around Venus, in days. Measured from these maps: shifting each map
# westward by this much makes the small cloud features of neighbouring maps match best (4.2 d is about 106 m/s at
# the equator). A setting of the map, not a value shown in the lesson.
CLOUD_DAYS = 4.2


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


def venus_clouds(files, width=2048, contrast=2.5):
    """Cloud tops at 365 nm, pieced together from Akatsuki maps of the sunlit side. The clouds go once around Venus
    in CLOUD_DAYS, so each map is shifted to follow them (a solid-body turn, an approximation). Each map's slow change
    of brightness from the lit centre of the disk to its edge is divided out (smoothing over about 15 degrees), so only
    the cloud features are blended, each pixel weighted by how squarely the Sun lit it and the camera saw it. The
    features are then put back on the average brightness of each latitude, with their contrast raised CONTRAST times
    so they show on the globe. Beyond the latitudes the maps see well (about 60 degrees), the map fades to the
    average brightness of the last latitudes seen. Returns None if there are no files."""
    if not files:
        return None
    import h5py
    from scipy.ndimage import uniform_filter
    feat = wsum = low = None
    for fn in files:
        f = h5py.File(fn, 'r')
        r = f['radiance'][0].astype(np.float64)
        def ang(k):
            d = f[k][0].astype(np.float64)
            return np.where(d == -32768, np.nan, d * f[k].attrs['scale_factor'][0] + f[k].attrs['add_offset'][0])
        inc, emi = ang('inangle'), ang('emangle')
        ok = (r > -1e30) & (inc < 72) & (emi < 65)
        mu0 = np.cos(np.radians(np.where(ok, inc, 90)))
        mu = np.cos(np.radians(np.where(ok, emi, 90)))
        refl = np.where(ok, r / np.maximum(mu0, 0.05), 0)
        n = r.shape[1] * 15 // 360                                     # 15 degrees in pixels
        frac = uniform_filter(ok * 1.0, n, mode='wrap')                  # share of the 15-degree box that is seen
        smooth = uniform_filter(refl, n, mode='wrap') / np.maximum(frac, 1e-6)
        ratio = np.where(ok, refl / np.maximum(smooth, 1e-9), 1)
        edge = np.clip((frac - 0.6) / 0.4, 0, 1) ** 2                  # little weight near the edge of the seen disk
        w = np.where(ok, mu0 * mu * edge, 0)
        hours = f['time'][0]
        f.close()                                                      # all it needs has been read
        if feat is None:
            feat, wsum, low, t0 = np.zeros_like(r), np.zeros_like(r), np.zeros_like(r), hours
        px = int(round((hours - t0) / 24 / CLOUD_DAYS * r.shape[1]))   # the clouds have turned westward since the first map
        feat += np.roll(ratio * w, px, axis=1)
        low += np.roll(smooth * w, px, axis=1)
        wsum += np.roll(w, px, axis=1)
    if (wsum > 1e-3).mean() < 0.5:
        return None                                                    # too little lit cloud to make a globe
    rows = wsum.sum(1)
    seen = rows > 0.05 * rows.max()
    prof = low.sum(1) / np.maximum(rows, 1e-9)                         # average brightness of each latitude
    idx = np.where(seen)[0]
    prof = np.interp(np.arange(len(prof)), idx, prof[idx])             # held at the last latitudes seen
    from scipy.ndimage import uniform_filter1d
    k = r.shape[0] * 10 // 180                                         # smoothed over 10 degrees of latitude
    prof = uniform_filter1d(np.pad(prof, k, mode='edge'), k)[k:-k]
    hp = feat / np.maximum(wsum, 1e-9)
    trust = np.clip((wsum - 0.05) / 0.35, 0, 1) ** 2                   # fade out where the maps see little
    hp = 1 + (hp - 1) * contrast * trust
    m = prof[:, None] * hp
    lo, hi = np.percentile(m, 1), np.percentile(m, 99.5)
    v = np.clip((m - lo) / (hi - lo), 0, 1)
    v = v[::-1]                                                        # the files run from south to north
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
    clouds = venus_clouds([SRC / n for n in CLOUD_FILES]) if all((SRC / n).exists() for n in CLOUD_FILES) else None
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
        (OUT / f'acids-{tier}.js').write_text(js, encoding='utf-8')
        print(f'maps/acids-{tier}.js', round(len(js) / 1e6, 2), 'MB', '(with cloud map)' if clouds is not None else '(no cloud map)')


if __name__ == '__main__':
    main()
