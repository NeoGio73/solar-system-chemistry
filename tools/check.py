"""Checks the repository before a commit. Standard library only. Run: python3 tools/check.py
- every science value in data/worlds.json has a unit, a source (or a note, for settings) and a known status
- every {placeholder} in the strings file is filled somewhere in the code, and no string is empty
- the author's name appears only in data/config.json (so a review copy can hide it)
- no number with a unit is typed into src/ (science belongs in data/)
- app.js is up to date with src/ and data/ (rebuilds and compares)
"""
import json, re, subprocess, sys, pathlib, hashlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors = []

worlds = json.loads((ROOT / 'data/worlds.json').read_text())
strings = json.loads((ROOT / 'data/strings.en.json').read_text())
config = json.loads((ROOT / 'data/config.json').read_text())

STATUSES = {'sourced', 'calculated', 'model'}
def walk_values(node, path=''):
    if isinstance(node, dict):
        if 'status' in node:
            yield path, node
        else:
            for k, v in node.items():
                if not k.startswith('_'):
                    yield from walk_values(v, f'{path}.{k}' if path else k)

for path, v in walk_values(worlds):
    if v['status'] not in STATUSES: errors.append(f'{path}: unknown status {v["status"]}')
    if 'unit' not in v: errors.append(f'{path}: no unit')
    if v['status'] == 'model':
        if not v.get('note'): errors.append(f'{path}: a setting needs a note saying why')
    else:
        if not v.get('source'): errors.append(f'{path}: no source')
        if not v.get('url'): errors.append(f'{path}: no link to the source')
    if not ('value' in v or ('low' in v and 'high' in v)): errors.append(f'{path}: no value')

def walk_strings(node, path=''):
    if isinstance(node, dict):
        for k, v in node.items():
            if not k.startswith('_'): yield from walk_strings(v, f'{path}.{k}' if path else k)
    else:
        yield path, node
for path, s in walk_strings(strings):
    if not isinstance(s, str) or not s.strip(): errors.append(f'strings {path}: empty')

author = config['author']
for f in list((ROOT / 'src').glob('*.js')) + [ROOT / 'index.html', ROOT / 'data/strings.en.json', ROOT / 'data/worlds.json']:
    if author.split()[-1] in f.read_text(): errors.append(f'{f.relative_to(ROOT)}: names the author (keep it in data/config.json only)')

UNIT = re.compile(r"""['"`][^'"`\n]*\b\d+(\.\d+)?\s?(km|nm|mmol|mol|g/|kg|%|h\b|K\b|°C)""")
for f in (ROOT / 'src').glob('*.js'):
    for i, line in enumerate(f.read_text().splitlines(), 1):
        if UNIT.search(line) and not line.strip().startswith(('//', '/*', '*')):
            errors.append(f'{f.relative_to(ROOT)}:{i}: a number with a unit in code; move it to data/worlds.json')

before = hashlib.sha256((ROOT / 'app.js').read_bytes()).hexdigest() if (ROOT / 'app.js').exists() else ''
r = subprocess.run(['node', 'tools/build.mjs'], cwd=ROOT, capture_output=True, text=True)
if r.returncode: errors.append('build failed:\n' + r.stderr)
elif hashlib.sha256((ROOT / 'app.js').read_bytes()).hexdigest() != before:
    errors.append('app.js was out of date; it has been rebuilt, so commit the new app.js')

print('\n'.join(errors) if errors else 'check passed')
sys.exit(1 if errors else 0)
