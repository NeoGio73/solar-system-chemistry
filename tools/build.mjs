// Builds the landing page, the four lessons and their pre-labs: each one classic script with three.js, the code and the data files inside it, so the tool opens
// straight from a folder (index.html double-clicked) as well as from a web server. Run with: npm run build
//
// The formulas of the "About this value" boxes (data/strings.en.json, explain section; keys f1, f2 … and
// pf1, pf2 …) are made into HTML here with KaTeX, as in the owner's Star to Black Hole tool, so the page
// needs only KaTeX's style sheet and fonts (katex/). A [[path]] in a formula is filled with that value from
// data/worlds.json; [[path|n]] gives it n significant figures, otherwise the value's own "sig" is used.
import * as esbuild from 'esbuild';
import katex from 'katex';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(readFileSync(`${ROOT}/${f}`, 'utf8'));

function texNumber(x, sig) {
  // very small numbers in scientific notation (5 × 10⁻⁵, not 0.00005), as a student would write them
  const small = x !== 0 && Math.abs(x) < 1e-3;
  const s = small ? Number(x).toExponential(sig ? sig - 1 : undefined) : sig ? Number(x).toPrecision(sig) : String(x);
  if (!/e/i.test(s)) return s;
  const [m, e] = s.split(/e/i);
  return `${m}\\times10^{${parseInt(e, 10)}}`;
}

function fill(tex, worlds, where) {
  return tex.replace(/\[\[([a-z_0-9.]+)(?:\|(\d+))?\]\]/g, (_, path, n) => {
    const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), worlds);
    if (!v || typeof v.value !== 'number') throw new Error(`${where}: [[${path}]] is not a number in data/worlds.json`);
    return texNumber(v.value, n ? Number(n) : v.sig);
  });
}

// Each page gets only the formulas it shows: a lesson page the "About this value" boxes (explain); a pre-lab its own
// section plus the few boxes it quotes (found in its source as 'explain.…' keys); the landing page none.
function formulas(scope) {
  return {
    name: 'formulas',
    setup(b) {
      b.onResolve({ filter: /^virtual:formulas$/ }, (a) => ({ path: a.path, namespace: 'formulas' }));
      b.onLoad({ filter: /.*/, namespace: 'formulas' }, () => {
        const strings = read('data/strings.en.json'), worlds = read('data/worlds.json');
        const out = {};
        const keep = scope.explainKeys ? (p) => scope.explainKeys.some((k) => p === k || p.startsWith(k + '.')) : () => true;
        const walk = (node, path) => {
          for (const [k, v] of Object.entries(node)) {
            const p = `${path}.${k}`;
            if (v && typeof v === 'object') walk(v, p);
            else if (/^p?f\d+$/.test(k) && (!path.startsWith('explain') || keep(p))) {
              out[p] = katex.renderToString(fill(v, worlds, p), { throwOnError: true, displayMode: true, strict: 'ignore' });
              // boxes whose working uses a number chosen for the example get a note saying so
              if (/\[\[examples\./.test(v)) out[`${path}.uses_examples`] = true;
            }
          }
        };
        const at = (path) => path.split('.').reduce((o, k) => o[k], strings);
        for (const sec of scope.sections) walk(at(sec), sec);
        return { contents: JSON.stringify(out), loader: 'json', watchFiles: [`${ROOT}/data/strings.en.json`, `${ROOT}/data/worlds.json`] };
      });
    },
  };
}

// The landing page needs only its own words: it gets a slice of the strings file and none of the science data.
function slicedData(keep) {
  return {
    name: 'sliced-data',
    setup(b) {
      b.onResolve({ filter: /data\/(strings\.en|worlds)\.json$/ }, (a) => ({ path: resolve(a.resolveDir, a.path), namespace: 'sliced' }));
      b.onLoad({ filter: /.*/, namespace: 'sliced' }, (a) => {
        const all = JSON.parse(readFileSync(a.path, 'utf8'));
        const out = /worlds\.json$/.test(a.path) ? {} : Object.fromEntries(keep.map((k) => [k, all[k]]));
        return { contents: JSON.stringify(out), loader: 'json', watchFiles: [a.path] };
      });
    },
  };
}

// the 'explain.…' keys a pre-lab's source quotes
const quoted = (entry) => [...new Set([...readFileSync(`${ROOT}/${entry}`, 'utf8').matchAll(/'(explain\.[a-z_0-9.]+?)\.p?f\d+'/g)].map((m) => m[1]))];

// lesson 1 (salt/app.js), lesson 2 (acids/acids.js), lesson 3 (redox/redox.js), lesson 4 (light/light.js), their
// pre-labs and the landing page (home.js), each one classic script with the data inside
const LESSON = { sections: ['explain'] };
const prelab = (entry, section) => ({ sections: [section, 'explain'], explainKeys: quoted(entry) });
const PAGES = [
  ['src/main.js', 'salt/app.js', LESSON],
  ['src/home.js', 'home.js', null, ['home', 'about']],
  ['src/acids.js', 'acids/acids.js', LESSON],
  ['src/prelab.js', 'acids/prelab/prelab.js', prelab('src/prelab.js', 'acids.prelab')],
  ['src/prelab-ocean.js', 'salt/prelab/prelab.js', prelab('src/prelab-ocean.js', 'prelab')],
  ['src/redox.js', 'redox/redox.js', LESSON],
  ['src/prelab-redox.js', 'redox/prelab/prelab.js', prelab('src/prelab-redox.js', 'redox.prelab')],
  ['src/light.js', 'light/light.js', LESSON],
  ['src/prelab-light.js', 'light/prelab/prelab.js', prelab('src/prelab-light.js', 'light.prelab')],
];
for (const [entry, outfile, scope, strings] of PAGES) {
  await esbuild.build({
    entryPoints: [`${ROOT}/${entry}`],
    bundle: true,
    minify: true,
    format: 'iife',
    target: 'es2020',
    outfile: `${ROOT}/${outfile}`,
    legalComments: 'eof',
    logLevel: 'info',
    plugins: [formulas(scope || { sections: [] }), ...(strings ? [slicedData(strings)] : [])],
  });
}
