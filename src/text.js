// Interface text and science values. Words come from data/strings.en.json, numbers from data/worlds.json;
// nothing scientific is written in src/.
import STRINGS from '../data/strings.en.json';
import WORLDS from '../data/worlds.json';
import CONFIG from '../data/config.json';

export { WORLDS, CONFIG };

/** t('a.b.c', { name: 'x' }) → the string at that path, with {name} filled in. */
export function t(path, vars) {
  let s = path.split('.').reduce((o, k) => (o == null ? o : o[k]), STRINGS);
  if (s == null) { console.warn('Missing text:', path); return path; }
  if (typeof s !== 'string') return s;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return s;
}

/** A value from worlds.json by path, e.g. val('enceladus.salt_rich_grain_salt'). */
export function val(path) {
  const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), WORLDS);
  if (!v) throw new Error('Missing value: ' + path);
  return v;
}

const num = (x) => (typeof x === 'number' ? String(x) : x);
// an item of a list value: a plain value as it is; a line ({ nm }) by its wavelength; an element by its symbol
const listItem = (x) => (x && typeof x === 'object' ? (x.nm != null ? (x.name ? `${x.name} ${x.nm}` : x.nm) : x.sym || x.label || x.species || '') : x);

/** The value with its unit, as shown: "0.5–2 % by mass", "more than 99 % of the ejected ice mass". */
export function fmt(v) {
  // as numText does: a number of a million or more, or under a thousandth, is written with × 10ⁿ, never as
  // 666000000000000 or 0.000001707; its significant figures come from the value's sig when it has one
  const plain = (x) => {
    if (typeof x !== 'number') return x;
    const a = Math.abs(x);
    if (x === 0 || (a >= 1e-3 && a < 1e6)) return num(x);
    return supExp(v.sig ? x.toExponential(v.sig - 1) : x.toExponential());
  };
  let s = 'low' in v ? `${plain(v.low)}–${plain(v.high)}` : Array.isArray(v.value) ? v.value.map(listItem).join(', ') : plain(v.value);
  if (v.unit) s += ' ' + v.unit;
  if (v.qualifier) s = v.qualifier + ' ' + s;
  return s;
}

/** Whether the tool runs as the anonymous copy for double-blind review. */
export function reviewMode() {
  try { return CONFIG.review || new URLSearchParams(location.search).get('review') === '1'; } catch (e) { return !!CONFIG.review; }
}

/** A link to another page of the tool that keeps ?review=1, so a review copy stays anonymous page after page. */
export function keepReview(href) {
  let on = false;
  try { on = new URLSearchParams(location.search).get('review') === '1'; } catch (e) { /* no address: nothing to keep */ }
  return on ? href + (href.includes('?') ? '&' : '?') + 'review=1' : href;
}

/** Escaped text with the quantum numbers m_l and m_s written with their letters as subscripts. */
export const qsub = (html) => html.replace(/\bm_([ls])\b/g, 'm<sub>$1</sub>');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export { esc };

/** Whether a string exists at this path (no warning when it does not). */
export function has(path) {
  return typeof path.split('.').reduce((o, k) => (o == null ? o : o[k]), STRINGS) === 'string';
}

/** A number from worlds.json written with its own significant figures ("sig"), for text and pictures. */
export function numText(v, sig) {
  const n = sig || v.sig;
  const x = Number(v.value), small = x !== 0 && Math.abs(x) < 1e-3;
  const s = small ? x.toExponential(n ? n - 1 : undefined) : n ? x.toPrecision(n) : String(v.value);
  return supExp(s);
}

/** "6.66e+14" as "6.66 × 10¹⁴"; a string with no exponent comes back as it is. */
function supExp(s) {
  if (!/e/i.test(s)) return s;
  const [m, e] = s.split(/e/i);
  return `${m} × 10${String(parseInt(e, 10)).replace(/-/g, '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`;
}
