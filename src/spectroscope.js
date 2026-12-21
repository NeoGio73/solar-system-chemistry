// The spectroscope of lesson 4, Fingerprints in the Light: one panel tab with three linked parts.
//   The atom: pick an element; its orbital diagram shows the ground-state configuration, the electron that moves
//     picked out by an outline (not by colour alone).
//   The energy levels (hydrogen, from the Bohr model; sodium, from NIST's measured levels): pick a higher level to
//     lift the electron, a lower one to drop it. A drop gives a line; sodium's drops follow the measured lines
//     (data: spectra.na_drops), so a drop that gives no strong line is refused with a reason.
//   The spectrum: a strip from ultraviolet through visible to infrared with the element's lines, each labeled with
//     its wavelength in nm, shown as emission (bright on black) or absorption (dark in a rainbow).
// Below them, "match the fingerprint": an unknown set of lines to name.
// Every number comes from data/worlds.json and every word from data/strings.en.json (light.spectro).
import { t, val, esc, qsub } from './text.js';

const S = (k, v) => t('light.spectro.' + k, v);
const C = { ink: '#ECE8DF', ink2: '#A7AFB6', line: '#5B6672', hair: '#2A323A', accent: '#8CC8E8', made: '#FFD27A' };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n) => String(n).replace(/\d/g, (c) => SUP[c]);
const unsup = (s) => Number(s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP.indexOf(c)));
const minus = (s) => String(s).replace(/-/g, '−');

/** x in scientific notation with n significant figures: "3.37 × 10⁻¹⁹". */
const expo = (x, n = 3) => { const [m, e] = x.toExponential(n - 1).split('e'); return `${minus(m)} × 10${String(parseInt(e, 10)).replace(/-/g, '⁻').replace(/\d/g, (c) => SUP[c])}`; };
/** x with n significant figures, as plain digits when it is neither very large nor very small ("589", "1140", "0.511"). */
export function sig(x, n = 3) {
  const a = Math.abs(x);
  if (a < 1e-3 || a >= 1e5) return expo(x, n);
  const p = x.toPrecision(n);   // keeps a trailing zero that counts ("589.0")
  return minus(/e/.test(p) ? String(Math.round(Number(p))) : p);
}
const num = sig;

// ---------------------------------------------------------------- physics from the data
const H = () => val('constants.planck').value, CC = () => val('constants.light_speed').value;
const NA = () => val('constants.avogadro').value, QE = () => val('constants.elementary_charge').value;
const K = () => val('chemistry.bohr_k').value;
/** Energy of one photon, in J, from its wavelength in nm. */
const photonJ = (nm) => H() * CC() / (nm * 1e-9);
/** Wavelength in nm from an energy gap in J. */
const nmFromJ = (J) => H() * CC() / J * 1e9;
/** A sodium level's energy above 3s, in J, from its level in 1/cm. */
const naJ = (cm) => H() * CC() * cm * 100;

function elements() { return val('spectra.elements').value; }
function element(key) { return elements().find((e) => e.key === key); }

/** The levels of the atom's ladder (hydrogen and sodium only), lowest first: { id, label, J (energy in J), l }. */
function levels(key) {
  if (key === 'h') return [1, 2, 3, 4, 5, 6].map((n) => ({ id: 'n' + n, n, label: `n = ${n}`, J: -K() / (n * n) }));
  if (key === 'na') return val('spectra.na_levels').value.map((v) => ({ id: v.label, n: Number(v.label[0]), l: v.l, label: v.label, J: naJ(v.cm) }));
  return null;
}
/** The energy at which the atom loses its electron, on the same scale as levels(). */
function limitJ(key) { return key === 'h' ? 0 : naJ(val('spectra.na_limit').value); }

/** Whether a drop gives a line: any drop for the Bohr atom; for sodium, only the drops in the data. */
function dropAllowed(key, from, to) {
  if (key !== 'na') return true;
  return val('spectra.na_drops').value.some((d) => d.from === from && d.to === to);
}

// ---------------------------------------------------------------- configurations
/** "1s² 2s² 2p⁶ 3s¹" → [{ sub: '1s', l: 's', n: 2 }, …] */
function parseConfig(cfg) {
  return cfg.split(/\s+/).map((tok) => {
    const m = tok.match(/^(\d)([spdf])(.*)$/);
    return { sub: m[1] + m[2], l: m[2], n: unsup(m[3]) };
  });
}
const BOXES = { s: 1, p: 3, d: 5, f: 7 };
// an empty subshell is left out, as textbooks write it: excited sodium is 1s² 2s² 2p⁶ 3p¹
const configText = (subs) => subs.filter((s) => s.n > 0).map((s) => `${s.sub}${sup(s.n)}`).join(' ');

/** The configuration with the outer electron moved to the subshell `to` (sodium's levels are subshells). */
function excited(subs, to) {
  const out = subs.map((s) => ({ ...s }));
  out[out.length - 1].n -= 1;
  const hit = out.find((s) => s.sub === to);
  if (hit) hit.n += 1; else out.push({ sub: to, l: to[1], n: 1, moved: true });
  return out;
}

// ---------------------------------------------------------------- colour of a wavelength (for the picture only)
function rgb(nm) {
  const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value;
  if (nm < lo || nm > hi) return null;
  const f = (nm - lo) / (hi - lo); // 0 violet … 1 red
  const stops = [[0, [130, 0, 200]], [0.17, [40, 60, 255]], [0.32, [0, 190, 255]], [0.45, [0, 220, 90]], [0.6, [200, 235, 0]], [0.67, [255, 210, 0]], [0.76, [255, 130, 0]], [1, [230, 0, 0]]];
  let i = 0; while (i < stops.length - 2 && f > stops[i + 1][0]) i++;
  const [a, ca] = stops[i], [b, cb] = stops[i + 1], u = Math.min(1, Math.max(0, (f - a) / (b - a)));
  return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * u)).join(',')})`;
}
function region(nm) {
  if (nm < val('examples.visible_low').value) return 'uv';
  if (nm > val('examples.visible_high').value) return 'ir';
  return 'vis';
}

// ---------------------------------------------------------------- the strip
const STRIP = { min: 100, max: 2000, W: 420, padL: 10, padR: 10 };
/** Piecewise axis: ultraviolet and infrared squeezed, visible wide. */
function xOf(nm) {
  const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value;
  const W = STRIP.W - STRIP.padL - STRIP.padR, a = 0.2, b = 0.7; // visible from 20 % to 70 % of the width
  let f;
  if (nm < lo) f = a * (nm - STRIP.min) / (lo - STRIP.min);
  else if (nm <= hi) f = a + (b - a) * (nm - lo) / (hi - lo);
  else f = b + (1 - b) * (nm - hi) / (STRIP.max - hi);
  return STRIP.padL + Math.max(0, Math.min(1, f)) * W;
}

let stripN = 0;   // each strip gets its own pattern id, since two strips can share a page
function stripSVG(lines, o = {}) {
  const hid = `hatch-${++stripN}`;
  const { W } = STRIP, top = 18, h = 58, absorb = o.mode === 'absorption';
  const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value;
  let b = '';
  // background: black for emission; for absorption a rainbow in the visible and grey beyond it
  if (absorb) {
    b += `<rect x="${STRIP.padL}" y="${top}" width="${W - STRIP.padL - STRIP.padR}" height="${h}" fill="#3a4048"/>`;
    for (let nm = lo; nm < hi; nm += 4) b += `<rect x="${xOf(nm)}" y="${top}" width="${xOf(nm + 4) - xOf(nm) + 0.6}" height="${h}" fill="${rgb(nm + 2)}"/>`;
  } else b += `<rect x="${STRIP.padL}" y="${top}" width="${W - STRIP.padL - STRIP.padR}" height="${h}" fill="#000"/>`;
  // region names and edges
  for (const nm of [lo, hi]) b += `<line x1="${xOf(nm)}" y1="${top - 4}" x2="${xOf(nm)}" y2="${top + h + 4}" stroke="${C.ink2}" stroke-dasharray="3 3"/>`;
  b += `<text x="${(xOf(STRIP.min) + xOf(lo)) / 2}" y="${top - 6}" fill="${C.ink2}" font-size="12.5" text-anchor="middle">${esc(S('uv'))}</text>`
    + `<text x="${(xOf(lo) + xOf(hi)) / 2}" y="${top - 6}" fill="${C.ink2}" font-size="12.5" text-anchor="middle">${esc(S('visible'))}</text>`
    + `<text x="${(xOf(hi) + xOf(STRIP.max)) / 2}" y="${top - 6}" fill="${C.ink2}" font-size="12.5" text-anchor="middle">${esc(S('ir'))}</text>`;
  // tick labels in nm
  for (const nm of [STRIP.min, lo, 500, 600, hi, 1000, 1500, STRIP.max]) b += `<text x="${xOf(nm)}" y="${top + h + 14}" fill="${C.ink2}" font-size="11.5" text-anchor="${nm === STRIP.min ? 'start' : nm === STRIP.max ? 'end' : 'middle'}">${nm}</text>`;
  // the lines; their wavelengths in rows below so that no two labels overlap
  const maxRel = Math.max(1, ...lines.map((l) => l.rel || 1));
  const rows = [];
  [...lines].sort((p, q) => p.nm - q.nm).forEach((l) => {
    const x = xOf(l.nm), col = rgb(l.nm);
    const strength = 0.45 + 0.55 * Math.sqrt((l.rel || maxRel) / maxRel);
    if (absorb) b += `<rect x="${x - 1.4}" y="${top}" width="2.8" height="${h}" fill="#000" opacity="${(0.55 + 0.45 * strength).toFixed(2)}"/>`;
    else if (col) b += `<rect x="${x - 1.4}" y="${top}" width="2.8" height="${h}" fill="${col}" opacity="${strength.toFixed(2)}"/>`;
    else b += `<rect x="${x - 1.2}" y="${top}" width="2.4" height="${h}" fill="#fff" opacity="${(0.35 + 0.5 * strength).toFixed(2)}"/><rect x="${x - 1.2}" y="${top}" width="2.4" height="${h}" fill="url(#${hid})"/>`;
    let r = 0; while (rows[r] != null && x - rows[r] < 38) r++; rows[r] = x;
    const ly = top + h + 32 + r * 14;
    b += `<line x1="${x}" y1="${top + h}" x2="${x}" y2="${ly - 9}" stroke="${C.line}" stroke-width="0.8"/>`
      + `<text x="${x}" y="${ly}" fill="${C.ink}" font-size="11.5" text-anchor="middle">${esc(l.text || num(l.nm, 4))}</text>`;
  });
  // the line just made, marked by a triangle above it and its own label
  if (o.made) {
    const x = xOf(Math.min(Math.max(o.made, STRIP.min), STRIP.max)), off = o.made > STRIP.max || o.made < STRIP.min;
    b += `<path d="M${x - 6} ${top - 16} L${x + 6} ${top - 16} L${x} ${top - 7} Z" fill="${C.made}" stroke="#000" stroke-width="0.6"/>`;
    if (!off) b += `<rect x="${x - 2}" y="${top}" width="4" height="${h}" fill="${absorb ? '#000' : rgb(o.made) || '#fff'}" stroke="${C.made}" stroke-width="1"/>`;
  }
  const rowsH = Math.max(1, rows.length) * 14;
  b += `<text x="${W / 2}" y="${top + h + 32 + rowsH + 8}" fill="${C.ink2}" font-size="12" text-anchor="middle">${esc(S('axis_nm'))}</text>`;
  const H2 = top + h + 32 + rowsH + 14;
  return `<svg class="strip" viewBox="0 0 ${W} ${H2}" role="img" aria-label="${esc(o.alt || '')}" xmlns="http://www.w3.org/2000/svg">`
    + `<defs><pattern id="${hid}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 L4 0" stroke="#000" stroke-width="1"/></pattern></defs>${b}</svg>`;
}

// ---------------------------------------------------------------- orbital diagram
function orbitalSVG(subs, movedSub) {
  const box = 22, gap = 10;
  let x = 6, b = '';
  const W = subs.reduce((w, s) => w + BOXES[s.l] * box + gap, 12);
  subs.forEach((s) => {
    const nb = BOXES[s.l], isMoved = s.sub === movedSub;
    // fill: one arrow up in each box first, then the downs (Hund's rule)
    const ups = Math.min(s.n, nb), downs = Math.max(0, s.n - nb);
    for (let i = 0; i < nb; i++) {
      const bx = x + i * box;
      b += `<rect x="${bx}" y="8" width="${box}" height="${box}" fill="none" stroke="${C.ink2}"/>`;
      const up = i < ups, down = i < downs, mover = isMoved && i === (downs > 0 ? downs - 1 : ups - 1);
      if (up) b += `<text x="${bx + (down ? 7 : 11)}" y="25" fill="${mover && !down ? C.made : C.ink}" font-size="17" text-anchor="middle" font-weight="700">↑</text>`;
      if (down) b += `<text x="${bx + 15}" y="25" fill="${mover ? C.made : C.ink}" font-size="17" text-anchor="middle" font-weight="700">↓</text>`;
      if (mover) b += `<rect x="${bx - 3}" y="5" width="${box + 6}" height="${box + 6}" fill="none" stroke="${C.made}" stroke-width="2" stroke-dasharray="4 2"/>`;
    }
    b += `<text x="${x + nb * box / 2}" y="${8 + box + 14}" fill="${C.ink2}" font-size="13" text-anchor="middle">${s.sub}</text>`;
    x += nb * box + gap;
  });
  return `<svg class="orbitals" viewBox="0 0 ${Math.max(W, 120)} ${box + 30}" width="${Math.round(Math.max(W, 120) * 1.5)}" role="img" aria-label="${esc(S('orbital_alt', { config: configText(subs) }))}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

// ---------------------------------------------------------------- energy ladder
function ladderSVG(key, at, lastDrop, level) {
  const lv = levels(key), lim = limitJ(key), gen = level === 'general';
  const W = 420, top = 28, bot = 300, X1 = 120, X2 = 250;
  const lo = lv[0].J, hi = gen ? lim : lv[lv.length - 1].J + (lv[lv.length - 1].J - lo) * 0.06;
  const y = (J) => bot - (J - lo) / (hi - lo) * (bot - top);
  let b = `<text x="${W - 8}" y="14" fill="${C.ink2}" font-size="12.5" text-anchor="end">↑ ${esc(S('higher_energy'))}</text>`;
  // labels pushed apart where levels crowd (hydrogen's upper levels), joined to their line by a thin leader
  let prev = -1e9;
  const labY = {};
  [...lv].reverse().forEach((v) => { const yy = y(v.J); const ly = Math.max(yy, prev + 17); labY[v.id] = ly; prev = ly; });
  // ionization limit
  if (gen) b += `<line x1="${X1}" y1="${y(lim)}" x2="${X2}" y2="${y(lim)}" stroke="${C.ink2}" stroke-dasharray="5 4"/>`
    + `<text x="${X2 + 8}" y="${y(lim) + 4}" fill="${C.ink2}" font-size="12.5">${esc(S(key === 'h' ? 'h_limit' : 'na_limit'))}</text>`;
  lv.forEach((v) => {
    const yy = y(v.J), here = v.id === at;
    b += `<g class="lvl" data-act="level" data-id="${v.id}" tabindex="-1" role="presentation"><line x1="${X1}" y1="${yy}" x2="${X2}" y2="${yy}" stroke="${here ? C.made : C.ink}" stroke-width="${here ? 3 : 2}"/>`
      + `<rect x="${X1}" y="${yy - 6}" width="${X2 - X1}" height="12" fill="transparent"/></g>`;
    const ly = labY[v.id];
    if (Math.abs(ly - yy) > 1) b += `<line x1="${X1 - 2}" y1="${yy}" x2="${X1 - 14}" y2="${ly}" stroke="${C.line}" stroke-width="0.8"/>`;
    b += `<text x="${X1 - 18}" y="${ly + 4}" fill="${C.ink}" font-size="13.5" text-anchor="end" font-weight="${here ? 700 : 400}">${esc(v.label)}</text>`;
    if (gen && key === 'h') b += `<text x="${X1 - 60}" y="${ly + 4}" fill="${C.ink2}" font-size="11.5" text-anchor="end">${esc(sig(v.J * 1e19, 3))}</text>`;
  });
  if (gen && key === 'h') b += `<text x="${X1 - 60}" y="${top - 12}" fill="${C.ink2}" font-size="11.5" text-anchor="end">${esc(S('h_energy_head'))}</text>`;
  // the electron where it is now: a filled dot with a ring
  const cur = lv.find((v) => v.id === at);
  b += `<circle cx="${(X1 + X2) / 2}" cy="${y(cur.J) - 7}" r="5.5" fill="${C.made}" stroke="#000"/><circle cx="${(X1 + X2) / 2}" cy="${y(cur.J) - 7}" r="8.5" fill="none" stroke="${C.made}" stroke-dasharray="2 2"/>`;
  // the last move, as an arrow: up for a lift, down (with a wavy photon) for a drop
  if (lastDrop) {
    const a = lv.find((v) => v.id === lastDrop.from), z = lv.find((v) => v.id === lastDrop.to), x = X2 - 26;
    const y1 = y(a.J), y2 = y(z.J), down = z.J < a.J;
    b += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 + (down ? -6 : 6)}" stroke="${C.accent}" stroke-width="2"/>`
      + `<path d="M${x - 5} ${y2 + (down ? -8 : 8)} L${x + 5} ${y2 + (down ? -8 : 8)} L${x} ${y2} Z" fill="${C.accent}"/>`;
    if (down) {
      const ym = (y1 + y2) / 2; let w = `M${x + 4} ${ym}`;
      for (let i = 0; i < 6; i++) w += ` q 5 ${i % 2 ? 5 : -5} 10 0`;
      b += `<path d="${w}" fill="none" stroke="${C.made}" stroke-width="1.6"/><text x="${x + 66}" y="${ym + 4}" fill="${C.made}" font-size="12.5">${esc(S('photon'))}</text>`;
    }
  }
  return `<svg class="eladder" viewBox="0 0 ${W} ${bot + 14}" role="img" aria-label="${esc(S('ladder_alt', { name: S('el.' + key) }))}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
}

// ---------------------------------------------------------------- the tab
/**
 * createSpectroscope(el, { level, onEvent }) → { render(level), describe(), state }
 * onEvent(name): 'na_line' when sodium's yellow line is made; 'fingerprint' with the count of unknowns named.
 */
export function createSpectroscope(el, o = {}) {
  const st = { key: 'na', at: null, last: null, mode: 'emission', msg: null, level: o.level || 'intro', unknown: null, guess: null, named: 0, seen: [] };
  st.at = levels('na')[0].id;

  function pickUnknown() {
    const pool = elements().map((e) => e.key).filter((k) => k !== st.unknown);
    st.unknown = pool[Math.floor(Math.random() * pool.length)];
    st.guess = null;
  }
  pickUnknown();

  function setElement(k) {
    st.key = k; st.last = null; st.msg = null;
    const lv = levels(k); st.at = lv ? lv[0].id : null;
  }

  function moveTo(id) {
    const lv = levels(st.key), from = lv.find((v) => v.id === st.at), to = lv.find((v) => v.id === id);
    if (!to || to === from) return;
    if (to.J > from.J) { st.last = { from: from.id, to: to.id, lift: true }; st.at = to.id; st.msg = null; return; }
    if (!dropAllowed(st.key, from.id, to.id)) { st.msg = S('no_drop', { from: from.label, to: to.label }); return; }
    const nm = nmFromJ(from.J - to.J);
    st.last = { from: from.id, to: to.id, nm }; st.at = to.id; st.msg = null;
    if (st.key === 'na' && from.id === '3p' && to.id === '3s' && o.onEvent) o.onEvent('na_line');
  }

  /** The configuration now: ground state, or with the electron lifted (sodium) */
  function subsNow() {
    const e = element(st.key), g = parseConfig(e.config);
    if (st.key === 'na' && st.at !== '3s') return { subs: excited(g, st.at), moved: st.at };
    return { subs: g, moved: g[g.length - 1].sub };
  }

  function quantum() {
    // quantum numbers of the electron that moves (General chemistry level)
    if (st.key === 'h') { const n = Number(st.at.slice(1)); return S('qn_bohr', { n }); }
    if (st.key !== 'na') { const g = parseConfig(element(st.key).config), s = g[g.length - 1]; return qnText(Number(s.sub[0]), 'spdf'.indexOf(s.l)); }
    const v = levels('na').find((x) => x.id === st.at);
    return qnText(v.n, v.l);
  }
  function qnText(n, l) {
    return S('qn', { n, l, sub: `${n}${'spdf'[l]}`, ml: S('ml_' + l) });
  }

  function readout() {
    const L = st.last, gen = st.level === 'general';
    if (st.msg) return `<p class="note" role="status">${esc(st.msg)}</p>`;
    if (!L) return `<p class="muted small">${esc(S(levels(st.key) ? 'start_hint' : 'no_ladder', { name: S('el.' + st.key) }))}</p>`;
    const lv = levels(st.key), a = lv.find((v) => v.id === L.from), z = lv.find((v) => v.id === L.to);
    if (L.lift) return `<p>${esc(S('lifted', { from: a.label, to: z.label }))}</p>`;
    const nm = L.nm, reg = region(nm), J = photonJ(nm);
    let s = `<p>${esc(S('dropped', { from: a.label, to: z.label, nm: sig(nm, 3), region: S('region_' + reg) }))}</p>`;
    s += `<p class="work">${esc(S('energy_line', { h: expo(H(), 4), c: expo(CC(), 4), lam: expo(nm * 1e-9, 3), E: expo(J, 3) }))}</p>`;
    if (gen) s += `<p class="work">${esc(S('mole_line', { E: expo(J, 3), NA: expo(NA(), 4), kj: sig(J * NA() / 1000, 3) }))}</p>`;
    if (nm > STRIP.max) s += `<p class="muted small">${esc(S('off_strip'))}</p>`;
    else if (nm < STRIP.min) s += `<p class="muted small">${esc(S('off_strip_uv'))}</p>`;
    return s;
  }

  function linesOf(key) { return val('spectra.' + key).value.map((l) => ({ nm: l.nm, rel: l.rel })); }

  function render(level) {
    if (level) st.level = level;
    const focusKey = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.focus : null;
    const gen = st.level === 'general', e = element(st.key), lv = levels(st.key);
    const { subs, moved } = subsNow();
    let h = `<p class="intro">${esc(S('intro'))}</p>`;
    // 1 the atom
    h += `<h3 class="sp-head">${esc(S('head_atom'))}</h3><div class="chips" role="group" aria-label="${esc(S('pick_element'))}">`;
    for (const x of elements()) h += `<button type="button" class="chip" data-act="el" data-key="${x.key}" data-focus="el-${x.key}" aria-pressed="${x.key === st.key}">${esc(x.sym)} <span class="muted small">${esc(S('el.' + x.key))}</span></button>`;
    h += `</div>`;
    const cfgNow = st.key === 'h' ? (st.at === 'n1' ? e.config : S('h_excited', { n: st.at.slice(1) })) : configText(subs);
    h += `<p class="sp-config"><span class="muted small">${esc(S((st.key === 'na' && st.at !== '3s') || (st.key === 'h' && st.at !== 'n1') ? 'config_excited' : 'config_ground'))}</span><br><strong>${esc(cfgNow)}</strong></p>`;
    if (st.key !== 'h') h += `<div class="sp-orbitals">${orbitalSVG(subs, moved)}</div><p class="muted small">${esc(S('mover_key'))}</p>`;
    if (gen) {
      h += `<p class="small">${esc(S('qn_head'))} ${qsub(esc(quantum()))}</p>`;
      const ie = e.ie, kj = ie * QE() * NA() / 1000;
      h += `<p class="small">${esc(S('ie_line', { name: S('el.' + st.key), ev: sig(ie, 4), kj: sig(kj, 4) }))}</p>`;
    }
    // 2 the energy levels
    h += `<h3 class="sp-head">${esc(S('head_levels'))}</h3>`;
    if (lv) {
      h += `<p class="muted small">${esc(S(st.key === 'h' ? (gen ? 'ladder_h_gen' : 'ladder_h') : 'ladder_na', { k: expo(K(), 4) }))}</p>`;
      h += `<div class="sp-ladder">${ladderSVG(st.key, st.at, st.last, st.level)}</div>`;
      h += `<div class="chips" role="group" aria-label="${esc(S('move_to'))}"><span class="grp-label small muted">${esc(S('move_to'))}</span>`;
      for (const v of lv) h += `<button type="button" class="chip" data-act="level" data-id="${v.id}" data-focus="lv-${v.id}" aria-pressed="${v.id === st.at}">${esc(v.label)}</button>`;
      h += `</div>`;
    }
    h += `<div class="sp-readout" aria-live="polite">${readout()}</div>`;
    // 3 the spectrum
    h += `<h3 class="sp-head">${esc(S('head_spectrum'))}</h3><div class="chips" role="group" aria-label="${esc(S('mode'))}">`;
    for (const m of ['emission', 'absorption']) h += `<button type="button" class="chip" data-act="mode" data-mode="${m}" data-focus="mode-${m}" aria-pressed="${m === st.mode}">${esc(S('mode_' + m))}</button>`;
    h += `</div>`;
    const made = st.last && !st.last.lift ? st.last.nm : null;
    h += `<div class="sp-strip">${stripSVG(linesOf(st.key), { mode: st.mode, made, alt: S('strip_alt', { name: S('el.' + st.key), mode: S('mode_' + st.mode), list: linesOf(st.key).map((l) => num(l.nm, 4)).join(', ') }) })}</div>`;
    h += `<p class="muted small">${esc(S(st.mode === 'emission' ? 'about_emission' : 'about_absorption'))}${made ? ' ' + esc(S('made_key')) : ''}</p>`;
    h += `<p class="muted small">${esc(S('strip_source'))}</p>`;
    // match the fingerprint
    h += `<h3 class="sp-head">${esc(S('head_match'))}</h3><p class="small">${esc(S('match_intro'))}</p>`;
    h += `<div class="sp-strip">${stripSVG(linesOf(st.unknown), { mode: 'emission', alt: S('unknown_alt', { list: linesOf(st.unknown).map((l) => num(l.nm, 4)).join(', ') }) })}</div>`;
    h += `<div class="chips" role="group" aria-label="${esc(S('match_pick'))}">`;
    for (const x of elements()) h += `<button type="button" class="chip" data-act="guess" data-key="${x.key}" data-focus="g-${x.key}" aria-pressed="${st.guess === x.key}">${esc(x.sym)}</button>`;
    h += `</div><div aria-live="polite">`;
    if (st.guess) h += st.guess === st.unknown
      ? `<p class="ok">✓ ${esc(S('match_yes', { name: S('el.' + st.unknown) }))}</p><button type="button" class="btn" data-act="next" data-focus="next">${esc(S('match_next'))}</button>`
      : `<p class="note">✗ ${esc(S('match_no', { name: S('el.' + st.guess) }))}</p>`;
    h += `<p class="muted small">${esc(S('match_count', { n: st.named }))}</p></div>`;
    el.innerHTML = h;
    if (focusKey) { const f = el.querySelector(`[data-focus="${focusKey}"]`); if (f) f.focus(); }
  }

  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-act]'); if (!b || !el.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'el') setElement(b.dataset.key);
    else if (act === 'level') moveTo(b.dataset.id);
    else if (act === 'mode') st.mode = b.dataset.mode;
    else if (act === 'guess') {
      if (st.guess === st.unknown) return;
      st.guess = b.dataset.key;
      if (st.guess === st.unknown) { st.named++; if (o.onEvent) o.onEvent('fingerprint', st.named); }
    } else if (act === 'next') { pickUnknown(); render(); const f = el.querySelector('[data-focus^="g-"]'); if (f) f.focus(); return; }
    render();
  });

  /** One paragraph for the Text view. */
  function describe() {
    const e = element(st.key), { subs } = subsNow();
    const cfg = st.key === 'h' ? (st.at === 'n1' ? e.config : S('h_excited', { n: st.at.slice(1) })) : configText(subs);
    let s = S('describe', { name: S('el.' + st.key), config: cfg, mode: S('mode_' + st.mode), list: linesOf(st.key).map((l) => num(l.nm, 4) + ' nm').join(', ') });
    if (st.last && !st.last.lift) {
      const lv = levels(st.key);
      s += ' ' + S('dropped', { from: lv.find((v) => v.id === st.last.from).label, to: lv.find((v) => v.id === st.last.to).label, nm: sig(st.last.nm, 3), region: S('region_' + region(st.last.nm)) });
    }
    return s;
  }

  return { render, describe, state: st, setElement: (k) => { setElement(k); render(); }, moveTo: (id) => { moveTo(id); render(); } };
}
