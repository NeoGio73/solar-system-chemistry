// Builds app.js (lesson 1) and acids/acids.js (lesson 2): each one classic script with three.js, the code and the data files inside it, so the tool opens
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

const formulas = {
  name: 'formulas',
  setup(b) {
    b.onResolve({ filter: /^virtual:formulas$/ }, (a) => ({ path: a.path, namespace: 'formulas' }));
    b.onLoad({ filter: /.*/, namespace: 'formulas' }, () => {
      const strings = read('data/strings.en.json'), worlds = read('data/worlds.json');
      const out = {};
      const walk = (node, path) => {
        for (const [k, v] of Object.entries(node)) {
          const p = `${path}.${k}`;
          if (v && typeof v === 'object') walk(v, p);
          else if (/^p?f\d+$/.test(k)) {
            out[p] = katex.renderToString(fill(v, worlds, p), { throwOnError: true, displayMode: true, strict: 'ignore' });
            // boxes whose working uses a number chosen for the example get a note saying so
            if (/\[\[examples\./.test(v)) out[`${path}.uses_examples`] = true;
          }
        }
      };
      walk(strings.explain, 'explain');
      walk(strings.acids.prelab, 'acids.prelab');   // the lesson 2 pre-lab
      walk(strings.prelab, 'prelab');               // the lesson 1 pre-lab
      walk(strings.redox.prelab, 'redox.prelab');   // the lesson 3 pre-lab
      walk(strings.light.prelab, 'light.prelab');   // the lesson 4 pre-lab
      return { contents: JSON.stringify(out), loader: 'json', watchFiles: [`${ROOT}/data/strings.en.json`, `${ROOT}/data/worlds.json`] };
    });
  },
};

// lesson 1 (app.js), lesson 2 (acids/acids.js), lesson 3 (redox/redox.js) and lesson 4 (light/light.js), each one classic script with the data inside
for (const [entry, outfile] of [['src/main.js', 'salt/app.js'], ['src/home.js', 'home.js'], ['src/acids.js', 'acids/acids.js'], ['src/prelab.js', 'acids/prelab/prelab.js'], ['src/prelab-ocean.js', 'salt/prelab/prelab.js'], ['src/redox.js', 'redox/redox.js'], ['src/prelab-redox.js', 'redox/prelab/prelab.js'], ['src/light.js', 'light/light.js'], ['src/prelab-light.js', 'light/prelab/prelab.js']]) {
  await esbuild.build({
    entryPoints: [`${ROOT}/${entry}`],
    bundle: true,
    minify: true,
    format: 'iife',
    target: 'es2020',
    outfile: `${ROOT}/${outfile}`,
    legalComments: 'eof',
    logLevel: 'info',
    plugins: [formulas],
  });
}
