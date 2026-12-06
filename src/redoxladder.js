// The redox ladders of lesson 3, drawn as SVG from data/worlds.json. Intro level: one ladder per element, each rung
// an oxidation number with the form of the element found there and its world (named in words, not by colour alone).
// Organic level: the lesson's half-reactions placed on one scale of standard reduction potential, E°, in volts.
import { t, val, numText, esc } from './text.js';

const C = { ink: '#ECE8DF', ink2: '#A7AFB6', line: '#5B6672', mars: '#D9825B', europa: '#9fd3ee', io: '#E8C64A', titan: '#E39B4B' };
const R = (k, v) => esc(t('redox.ladder.' + k, v));
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill || C.ink}" font-size="${o.size || 12}" text-anchor="${o.anchor || 'start'}"${o.weight ? ` font-weight="${o.weight}"` : ''}>${s}</text>`;
const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const ELEMENTS = ['sulfur', 'carbon', 'iron', 'oxygen', 'chlorine'];
const HALVES = ['e_h2o2', 'e_o2', 'e_clo4', 'e_fe3', 'e_o2_h2o2', 'e_cu', 'e_s', 'e_h2', 'e_fe2'];

function intro() {
  const W = 440, top = 30, bot = 520, lo = -4, hi = 7;
  const y = (n) => bot - (n - lo) / (hi - lo) * (bot - top);
  const colW = (W - 30) / ELEMENTS.length;
  let b = txt(6, top - 12, '↑ ' + R('more_oxidized'), { fill: C.ink2, size: 11 }) + txt(6, bot + 22, '↓ ' + R('more_reduced'), { fill: C.ink2, size: 11 });
  ELEMENTS.forEach((el, i) => {
    const x = 22 + colW * i + 14, rungs = val('redox_ladder.' + el).value;
    b += `<line x1="${x}" y1="${y(hi)}" x2="${x}" y2="${y(lo)}" stroke="${C.line}" stroke-width="2"/>`;
    b += txt(x, bot + 40, R('element.' + el), { anchor: 'start', weight: 600 });
    rungs.forEach((r) => {
      const yy = y(r.ox), col = C[r.world], side = 1;
      b += `<line x1="${x - 10}" y1="${yy}" x2="${x + 10}" y2="${yy}" stroke="${col}" stroke-width="3"/>`
        + txt(x + side * 13, yy - 2, sign(r.ox), { anchor: side > 0 ? 'start' : 'end', weight: 700, size: 12 })
        + txt(x + side * 13, yy + 11, esc(r.species), { anchor: side > 0 ? 'start' : 'end', size: 10.5, fill: col })
        + txt(x + side * 13, yy + 22, esc(t(`redox.worlds.${r.world}.name`)), { anchor: side > 0 ? 'start' : 'end', size: 9.5, fill: C.ink2 });
    });
  });
  return `<svg class="ladder" viewBox="0 0 ${W} ${bot + 52}" role="img" aria-label="${R('alt_intro')}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

function organic() {
  const W = 400, top = 34, bot = 420, lo = -0.6, hi = 1.9, X = 70;
  const y = (e) => bot - (e - lo) / (hi - lo) * (bot - top);
  let b = `<line x1="${X}" y1="${y(hi)}" x2="${X}" y2="${y(lo)}" stroke="${C.line}" stroke-width="2"/>`;
  for (let e = -0.5; e <= 1.85; e += 0.5) b += `<line x1="${X - 5}" y1="${y(e)}" x2="${X}" y2="${y(e)}" stroke="${C.line}"/>` + txt(X - 8, y(e) + 4, e.toFixed(1).replace('-', '−'), { anchor: 'end', fill: C.ink2, size: 11 });
  b += txt(X, top - 16, R('axis_e'), { anchor: 'middle', fill: C.ink2, size: 11 });
  b += txt(W - 6, top - 16, '↑ ' + R('stronger_ox'), { anchor: 'end', fill: C.ink2, size: 11 }) + txt(W - 6, bot + 22, '↓ ' + R('stronger_red'), { anchor: 'end', fill: C.ink2, size: 11 });
  // labels pushed apart where two potentials are close
  let last = -1e9;
  HALVES.map((k) => val('chemistry.' + k)).sort((a, b2) => b2.value - a.value).forEach((v) => {
    const yy = y(v.value), ly = Math.max(yy, last + 26); last = ly;
    b += `<circle cx="${X}" cy="${yy}" r="4" fill="${C.ink}"/>` + `<line x1="${X}" y1="${yy}" x2="${X + 22}" y2="${ly}" stroke="${C.line}"/>`
      + txt(X + 26, ly + 4, `${esc(v.half)}`, { size: 11.5 }) + txt(X + 26, ly + 17, `${numText(v).replace('-', '−')} ${v.unit}`, { size: 10.5, fill: C.ink2 });
  });
  return `<svg class="ladder" viewBox="0 0 ${W} ${Math.max(bot, last + 20) + 34}" role="img" aria-label="${R('alt_organic')}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

export function redoxLadderSVG(level) { return level === 'organic' ? organic() : intro(); }
