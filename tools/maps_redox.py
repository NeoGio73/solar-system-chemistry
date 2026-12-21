"""Builds the surface maps for lesson 3 (redox) in maps/redox-<tier>.js. Run once, after downloading the images:

    python3 tools/maps_redox.py <folder with the downloaded images>

The images (public domain; credits in THIRD-PARTY-NOTICES.md):
  Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif   Io, Galileo SSI / Voyager colour-merged global mosaic, 1 km
                                                          (USGS Astrogeology Science Center; NASA/JPL), from
                                                          planetarymaps.usgs.gov/mosaic/
  Titan_ISS_P19658_Mosaic_Global_4km.tif                 Titan, Cassini ISS global mosaic at 938 nm, 4 km, PIA 19658
                                                          (Cassini ISS Team; NASA/JPL-Caltech/SSI; USGS Astrogeology)

What is changed from the originals, so the maps say no more than the images do:
  - every map is resized to the tier's width;
  - the Io mosaic is false colour (violet, green and near-infrared), as published; its colours are kept, and the
    world's map credit says it is false colour;
  - the Titan mosaic is near-infrared brightness seen through the haze, not colour; it stays grey (the world's map credit
    says so), and any rows with no data near the poles are filled with the grey of the nearest rows that have data.
Mars and Europa come from the lesson 2 and lesson 1 map files. Writes classic scripts that set
window.SSC_MAPS_REDOX[<tier>]. The Low tier uses the Medium file. Needs Pillow and NumPy.
"""
import json, pathlib, sys
import numpy as np
from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from maps import data_url, big, TIERS  # noqa: E402  (the lesson 1 helpers)

Image.MAX_IMAGE_PIXELS = None
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'maps-source'
OUT = ROOT / 'maps'


def fill_empty_rows(im, floor=2):
    """Rows that are almost all empty (no data) take the grey of the nearest row that has data."""
    a = np.asarray(im).astype(np.float32)
    good = (a > floor).mean(axis=tuple(range(1, a.ndim))) > 0.6
    idx = np.where(good)[0]
    if len(idx) == 0 or good.all():
        return im
    for r in np.where(~good)[0]:
        near = idx[np.argmin(np.abs(idx - r))]
        a[r] = a[near]
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def main():
    OUT.mkdir(exist_ok=True)
    print('reading the images...')
    io = big(SRC / 'Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif')
    titan = fill_empty_rows(big(SRC / 'Titan_ISS_P19658_Mosaic_Global_4km.tif'))
    for tier, s in TIERS.items():
        m = s['moon']
        maps = {
            'io': data_url(io.resize((m, m // 2), Image.LANCZOS)),
            'titan': data_url(titan.resize((min(m, 4040), min(m, 4040) // 2), Image.LANCZOS)),
        }
        js = ('// Surface maps for lesson 3, ' + tier + ' graphics tier, written by tools/maps_redox.py from NASA and USGS\n'
              '// images (credits in THIRD-PARTY-NOTICES.md). Generated file: do not edit.\n'
              'window.SSC_MAPS_REDOX=window.SSC_MAPS_REDOX||{};window.SSC_MAPS_REDOX[' + json.dumps(tier) + ']=' + json.dumps(maps) + ';\n')
        (OUT / f'redox-{tier}.js').write_text(js, encoding='utf-8')
        print(f'maps/redox-{tier}.js', round(len(js) / 1e6, 2), 'MB')


if __name__ == '__main__':
    main()
