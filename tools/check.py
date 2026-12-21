"""Checks the repository before a commit. Standard library only. Run: python3 tools/check.py
- every science value in data/worlds.json has a unit, a source (or a note, for settings) and a known status
- every calculated value with a formula comes out the same when worked out again from the values it uses
- every {placeholder} in the strings file is filled somewhere in the code, and no string is empty
- the author's name appears only in data/config.json (so a review copy can hide it)
- no number with a unit is typed into src/ (science belongs in data/)
- app.js and acids/acids.js are up to date with src/ and data/ (rebuilds and compares)
"""
import json, re, subprocess, sys, pathlib, hashlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors = []

# every file is read and written as UTF-8 (the data holds ⁻, ₂, ½ …), whatever the computer's own default is
read = lambda f: pathlib.Path(f).read_text(encoding='utf-8')
worlds = json.loads(read(ROOT / 'data/worlds.json'))
strings = json.loads(read(ROOT / 'data/strings.en.json'))
config = json.loads(read(ROOT / 'data/config.json'))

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
        if not v.get('url') and not v.get('formula'): errors.append(f'{path}: no link to the source')
    if not ('value' in v or ('low' in v and 'high' in v)): errors.append(f'{path}: no value')

# calculated values: work each one out again from the values its formula names, and compare at its precision
import math
def lookup(path):
    node = worlds
    for k in path.split('.'): node = node[k]
    return node['value']
# the only functions a formula may use
MATH = {k: getattr(math, k) for k in ('sin', 'asin', 'radians', 'degrees', 'log10', 'sqrt', 'pi')}
def sig_round(x, n):
    return 0 if x == 0 else round(x, -int(math.floor(math.log10(abs(x)))) + n - 1)
for path, v in walk_values(worlds):
    f = v.get('formula')
    if not f: continue
    try:
        expr = re.sub(r'\b([a-z_]+\.[a-z_0-9]+)\b', lambda m: repr(lookup(m.group(1))), f)
        got = eval(expr, {'__builtins__': {}}, MATH)
    except Exception as e:
        errors.append(f'{path}: formula fails ({e})'); continue
    n = v.get('sig', 3)
    if sig_round(got, n) != sig_round(v['value'], n):
        errors.append(f'{path}: stored {v["value"]}, but the formula gives {sig_round(got, n)} (to {n} significant figures)')

def walk_strings(node, path=''):
    if isinstance(node, dict):
        for k, v in node.items():
            if not k.startswith('_'): yield from walk_strings(v, f'{path}.{k}' if path else k)
    else:
        yield path, node
for path, s in walk_strings(strings):
    if not isinstance(s, str) or not s.strip(): errors.append(f'strings {path}: empty')

# every {placeholder} is filled somewhere in the code: its name appears there as a key (name: … or { name }) or is
# set on an object (V.name = …)
code = '\n'.join(read(f) for f in (ROOT / 'src').glob('*.js'))
filled = {}
for path, s in walk_strings(strings):
    if not isinstance(s, str) or re.fullmatch(r'p?f\d+', path.split('.')[-1]): continue   # formulas are TeX
    for name in re.findall(r'\{([a-z_][a-z0-9_]*)\}', s):
        if name not in filled: filled[name] = re.search(r'\b' + name + r'\b\s*[:,}]|\.' + name + r'\s*=[^=]', code) is not None
        if not filled[name]: errors.append(f'strings {path}: {{{name}}} is never filled in src/')

author = config['author']
for f in list((ROOT / 'src').glob('*.js')) + [ROOT / 'index.html', ROOT / 'salt/index.html', ROOT / 'acids/index.html', ROOT / 'acids/prelab/index.html', ROOT / 'salt/prelab/index.html', ROOT / 'redox/index.html', ROOT / 'redox/prelab/index.html', ROOT / 'light/index.html', ROOT / 'light/prelab/index.html', ROOT / 'data/strings.en.json', ROOT / 'data/worlds.json']:
    if author.split()[-1].lower() in read(f).lower(): errors.append(f'{f.relative_to(ROOT)}: names the author (keep it in data/config.json only)')

UNIT = re.compile(r"""['"`][^'"`\n]*\b\d+(\.\d+)?\s?(km|nm|mmol|mol|g/|kg|%|h\b|K\b|°C|eV\b|kJ\b|J\b|mL\b|L\b|M\b|mM\b|Hz\b|Pa\b|atm\b|bar\b)""")
for f in (ROOT / 'src').glob('*.js'):
    for i, line in enumerate(read(f).splitlines(), 1):
        if UNIT.search(line) and not line.strip().startswith(('//', '/*', '*')):
            errors.append(f'{f.relative_to(ROOT)}:{i}: a number with a unit in code; move it to data/worlds.json')

BUNDLES = ['salt/app.js', 'home.js', 'acids/acids.js', 'acids/prelab/prelab.js', 'salt/prelab/prelab.js', 'redox/redox.js', 'redox/prelab/prelab.js', 'light/light.js', 'light/prelab/prelab.js']
digest = lambda f: hashlib.sha256((ROOT / f).read_bytes()).hexdigest() if (ROOT / f).exists() else ''
before = {f: digest(f) for f in BUNDLES}
r = subprocess.run(['node', 'tools/build.mjs'], cwd=ROOT, capture_output=True, text=True)
if r.returncode: errors.append('build failed:\n' + r.stderr)
else:
    for f in BUNDLES:
        if digest(f) != before[f]: errors.append(f'{f} was out of date; it has been rebuilt, so commit the new {f}')

print('\n'.join(errors) if errors else 'check passed')
sys.exit(1 if errors else 0)
