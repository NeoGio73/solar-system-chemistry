"""Builds the offline release of Ocean Worlds: one ZIP that teachers unzip and open by double-clicking index.html.

    python3 tools/release.py            -> dist/ocean-worlds-<version>.zip  (version from data/config.json)

The ZIP holds everything the four lessons need and nothing they do not: the landing page, each lesson folder with
its pre-lab, the shared style sheets, fonts, formulas (KaTeX), surface maps and recordings, the data files (CC BY
4.0, for anyone who wants the numbers and their sources), and the licenses and credits. The source code, tools and
tests stay in the repository. Run the build, check and browser test first; this script refuses to package a
build that is out of date.
"""
import json, pathlib, subprocess, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
VERSION = json.loads((ROOT / 'data/config.json').read_text(encoding='utf-8'))['version']
NAME = f'ocean-worlds-{VERSION}'
KEEP = ['index.html', 'home.js', 'home.css', 'styles.css', 'README.md', 'CITATION.cff', 'LICENSE', 'LICENSE-CONTENT.md',
        'THIRD-PARTY-NOTICES.md', 'katex', 'assets', 'maps', 'sounds', 'licenses', 'data', 'prelab',
        'salt', 'acids', 'redox', 'light']
# the landing page's four pictures, and the four the README shows
PICTURES = ['images/home-salt.jpg', 'images/home-acids.jpg', 'images/home-redox.jpg', 'images/home-light.jpg',
            'images/enceladus-spray.jpg', 'images/enceladus-cutaway.jpg', 'images/seafloor-closeup.jpg', 'images/europa-field.jpg']

# the built scripts must match the sources (tools/check.py rebuilds and compares)
if subprocess.run([sys.executable, str(ROOT / 'tools/check.py')], cwd=ROOT).returncode:
    sys.exit('check failed: fix it before making a release')

files = []
for k in KEEP + PICTURES:
    p = ROOT / k
    if not p.exists(): sys.exit(f'missing: {k}')
    files += [p] if p.is_file() else sorted(q for q in p.rglob('*') if q.is_file() and q.name != '.DS_Store')
out = ROOT / 'dist' / f'{NAME}.zip'
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for f in files:
        z.write(f, f'{NAME}/{f.relative_to(ROOT).as_posix()}')
print(f'{out.relative_to(ROOT)}: {len(files)} files, {out.stat().st_size / 1e6:.1f} MB')
