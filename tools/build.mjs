// Builds app.js: one classic script with three.js, the code and the data files inside it, so the tool opens
// straight from a folder (index.html double-clicked) as well as from a web server. Run with: npm run build
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

await esbuild.build({
  entryPoints: [`${ROOT}/src/main.js`],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  outfile: `${ROOT}/app.js`,
  legalComments: 'eof',
  logLevel: 'info',
});
