// The "About this value" box: a picture, why the value matters, a worked calculation with units cancelled,
// and the physics where it helps. Words are in data/strings.en.json (explain section); every number comes
// from data/worlds.json; the formulas were made into HTML with KaTeX when app.js was built.
// Pictures are drawn as SVG from the data. Shapes carry meaning as well as colour: salt-rich grains are
// diamonds, salt-poor grains are round.
import FORMULAS from 'virtual:formulas';
import { t, has, val, fmt, numText, esc } from './text.js';

const C = { ink: '#ECE8DF', ink2: '#A7AFB6', hair: '#2A323A', line: '#5B6672', accent: '#8CC8E8', amber: '#E3A535',
  ice: '#DDE8F0', water: '#2f78b8', rock: '#8a7462', grey: '#5B6672' };
const W = 480;
const P = (k, vars) => esc(t('explain.pic.' + k, vars));
const withUnit = (path) => { const v = val(path); return `${numText(v)} ${v.unit}`; };
// a share written short, for a label: "more than 90 %" (the unit's first word only)
const shortShare = (path) => { const v = val(path); return `${v.qualifier ? v.qualifier + ' ' : ''}${numText(v)} ${v.unit.split(' ')[0]}`; };

const svg = (h, body, alt) => `<svg class="pic" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill || C.ink}" font-size="${o.size || 13}" text-anchor="${o.anchor || 'start'}"${o.weight ? ` font-weight="${o.weight}"` : ''}>${s}</text>`;
const diamond = (x, y, r, fill) => `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" fill="${fill}"/>`;
const circle = (x, y, r, fill, stroke) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}/>`;
const arrow = (x1, y1, x2, y2, col, w = 2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`
    + `<path d="M${x2} ${y2}L${x2 - h * Math.cos(a - 0.4)} ${y2 - h * Math.sin(a - 0.4)}L${x2 - h * Math.cos(a + 0.4)} ${y2 - h * Math.sin(a + 0.4)}Z" fill="${col}"/>`;
};
const ion = (x, y, r, fill, label, dark) => circle(x, y, r, fill) + text(x, y + 4.5, label, { anchor: 'middle', size: 12, fill: dark ? '#0B0E11' : C.ink, weight: 600 });

const PICTURES = {
  // a bar for the melted grain: the salt's slice drawn to its share
  'enceladus.salt_rich_grain_salt'(alt) {
    const pct = val('examples.salt_percent').value / 100;
    const x0 = 20, bw = W - 40, sw = Math.max(3, bw * pct);
    return svg(96, text(x0, 18, P('melt') + ' · ' + esc(withUnit('examples.basis_mass')), { fill: C.ink2 })
      + `<rect x="${x0}" y="28" width="${bw}" height="30" rx="3" fill="${C.water}"/>`
      + `<rect x="${x0}" y="28" width="${sw}" height="30" fill="${C.amber}"/>`
      + diamond(x0 + sw / 2, 72, 6, C.amber) + text(x0 + 12, 76, esc(withUnit('worked.salt_mass')), { fill: C.amber })
      + text(x0 + bw, 76, esc(`${numText(val('worked.water_mass'))} g ${t('explain.pic.water')}`), { anchor: 'end' }), alt);
  },
  // Venus from centre to cloud tops, twice: as the cutaway draws it, and to scale (the air a sliver at the end)
  'worked.venus_air_height_pct'(alt) {
    const x0 = 20, bw = W - 40;
    const g = val('examples.venus_drawn_ground').value;
    const R = val('venus.radius').value, top = val('venus.cloud_top').value;
    const bar = (y, rock, label) => {
      const rw = bw * rock, aw = Math.max(2, bw - rw);
      return text(x0, y - 8, label, { fill: C.ink2 })
        + `<rect x="${x0}" y="${y}" width="${rw}" height="24" fill="${C.rock}"/>`
        + `<rect x="${x0 + bw - aw}" y="${y}" width="${aw}" height="24" fill="${C.amber}"/>`
        + text(x0 + 8, y + 17, P('rock'), { fill: '#0B0E11' });
    };
    const yT = 116;
    return svg(196, bar(30, g, P('as_drawn'))
      + text(x0 + bw * (1 + g) / 2, 71, P('air_clouds'), { anchor: 'middle', fill: C.amber })
      + bar(yT, R / (R + top), P('to_scale'))
      + arrow(x0 + bw - 70, yT + 42, x0 + bw - 3, yT + 27, C.amber, 1.5)
      + text(x0 + bw - 76, yT + 47, P('air_clouds'), { anchor: 'end', fill: C.amber })
      + text(x0, 188, P('centre'), { fill: C.ink2, size: 12 }) + text(x0 + bw, 188, P('cloud_tops'), { anchor: 'end', fill: C.ink2, size: 12 }), alt);
  },
  // the three salts and the ions each gives
  'enceladus.salts_found'(alt) {
    const groups = [
      ['NaCl', [['Na⁺', C.amber, 1], ['Cl⁻', '#7fb27f', 0]]],
      ['NaHCO₃', [['Na⁺', C.amber, 1], ['HCO₃⁻', C.accent, 1]]],
      ['Na₂CO₃', [['Na⁺', C.amber, 1], ['Na⁺', C.amber, 1], ['CO₃²⁻', C.accent, 1]]],
    ];
    let b = '';
    groups.forEach(([name, ions], g) => {
      const cx = 80 + g * 160;
      b += text(cx, 20, name, { anchor: 'middle', weight: 600 }) + arrow(cx, 28, cx, 46, C.line, 1.5);
      ions.forEach(([l, col, dark], i) => { b += ion(cx + (i - (ions.length - 1) / 2) * 46, 72, 20, col, l, dark); });
    });
    return svg(102, b, alt);
  },
  // 100 grains: shares from the data, shapes by kind
  'enceladus.e_ring_salt_rich_share'(alt) {
    const rich = Math.round(val('enceladus.e_ring_salt_rich_share').value), poor = Math.round(val('enceladus.e_ring_salt_poor_share').value);
    let b = '', i = 0;
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++, i++) {
      const x = 24 + c * 22, y = 18 + r * 22;
      b += i < poor ? circle(x, y, 7, C.ice) : i < poor + rich ? diamond(x, y, 8, C.amber) : `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${C.grey}"/>`;
    }
    const lx = 262;
    b += circle(lx, 40, 7, C.ice) + text(lx + 16, 45, P('poor') + ' · ' + esc(shortShare('enceladus.e_ring_salt_poor_share')))
      + diamond(lx, 76, 8, C.amber) + text(lx + 16, 81, P('rich') + ' · ' + esc(shortShare('enceladus.e_ring_salt_rich_share')), { fill: C.amber })
      + `<rect x="${lx - 6}" y="106" width="12" height="12" fill="${C.grey}"/>` + text(lx + 16, 117, P('other'), { fill: C.ink2 });
    return svg(232, b, alt);
  },
  // grains leaving the surface: a small fast one escapes, a big slow one falls back
  'enceladus.near_vent_salt_rich_mass_share'(alt) {
    let b = `<path d="M0 190 Q240 150 480 190 L480 210 L0 210Z" fill="#3a434c"/>`;
    b += `<path d="M150 168 Q210 20 300 -10" fill="none" stroke="${C.ice}" stroke-width="2" stroke-dasharray="5 4"/>` + circle(150, 166, 5, C.ice)
      + text(262, 34, P('escapes'));
    b += `<path d="M170 166 Q215 90 262 164" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="5 4"/>` + diamond(170, 160, 10, C.amber) + diamond(262, 160, 10, C.amber)
      + text(300, 140, P('falls'), { fill: C.amber });
    b += text(20, 24, P('escape_speed', { v: withUnit('enceladus.escape_speed') }), { fill: C.ink2 });
    return svg(210, b, alt);
  },
  // one square for Earth's ocean, a hundred for Enceladus's
  'enceladus.phosphate'(alt) {
    let b = `<rect x="40" y="60" width="12" height="12" fill="${C.accent}"/>` + text(46, 100, P('earth_ocean'), { anchor: 'middle', fill: C.ink2 });
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) b += `<rect x="${200 + c * 14}" y="${8 + r * 14}" width="12" height="12" fill="${C.accent}"/>`;
    b += text(270, 162, P('enceladus_ocean'), { anchor: 'middle', fill: C.ink2 });
    return svg(172, b, alt);
  },
  // calcium taken by carbonate as a solid; phosphate left free
  'enceladus.phosphate_reason'(alt) {
    let b = `<rect x="20" y="20" width="200" height="88" rx="6" fill="#3a434c"/>` + text(120, 124, P('solid') + ': CaCO₃', { anchor: 'middle', fill: C.ink2 });
    for (let i = 0; i < 3; i++) b += ion(52 + i * 68, 44, 18, '#d9d2c4', 'Ca²⁺', 1) + ion(52 + i * 68, 84, 18, C.accent, 'CO₃²⁻', 1);
    for (let i = 0; i < 3; i++) b += ion(300 + i * 52, 40 + (i % 2) * 44, 20, C.amber, 'PO₄³⁻', 1);
    b += text(352, 124, P('dissolved'), { anchor: 'middle', fill: C.amber });
    return svg(136, b, alt);
  },
  // the salt in a kilogram of seawater, split by ion
  'earth.seawater_salinity'(alt) {
    const tot = val('earth.seawater_salinity').value, na = val('worked.seawater_na_g').value, cl = val('worked.seawater_cl_g').value;
    const x0 = 20, bw = W - 40, s = bw / tot;
    const parts = [[cl, '#7fb27f', P('chloride')], [na, C.amber, P('sodium')], [tot - na - cl, C.grey, P('other_ions')]];
    let b = text(x0, 18, P('per_kg', { total: withUnit('earth.seawater_salinity') }), { fill: C.ink2 }), x = x0;
    for (const [g, col, l] of parts) {
      b += `<rect x="${x}" y="28" width="${g * s}" height="30" fill="${col}"/>` + text(x + 4, 78, l, { size: 12 });
      x += g * s;
    }
    return svg(90, b, alt);
  },
  // a temperature scale: pure water, the example grain, and seawater estimated and measured
  'earth.seawater_freezing'(alt) {
    const marks = [[val('earth.fresh_freezing').value, 'fresh', C.ice, 'earth.fresh_freezing'], [val('worked.grain_fp').value, 'grain_fp', C.amber, 'worked.grain_fp'],
      [val('worked.sea_fp').value, 'sea_est', C.accent, 'worked.sea_fp'], [val('earth.seawater_freezing').value, 'sea_meas', '#7fb27f', 'earth.seawater_freezing']];
    const lo = Math.min(...marks.map((m) => m[0])) * 1.25, X = (v) => 440 - (v / lo) * 400;
    let b = `<line x1="30" y1="60" x2="450" y2="60" stroke="${C.line}" stroke-width="2"/>`;
    marks.forEach(([v, k, col, path], i) => {
      const x = X(v), up = i % 2 === 0;
      b += `<line x1="${x}" y1="52" x2="${x}" y2="68" stroke="${col}" stroke-width="3"/>`
        + text(x, up ? 40 : 90, P(k), { anchor: 'middle', fill: col, size: 12 })
        + text(x, up ? 24 : 106, esc(withUnit(path)), { anchor: 'middle', fill: col, size: 12 });
    });
    return svg(116, b, alt);
  },
  // the swinging part of Jupiter's field at Europa, reversing every half cycle
  'europa.field_reversal'(alt) {
    let d = '';
    for (let i = 0; i <= 200; i++) { const x = 30 + i * 2.1, y = 70 - 42 * Math.sin(i / 200 * Math.PI * 4); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    let b = `<line x1="30" y1="70" x2="460" y2="70" stroke="${C.line}"/>` + `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.5"/>`;
    for (let k = 1; k <= 3; k++) b += circle(30 + k * 105, 70, 4, C.amber);
    b += text(30, 14, P('field'), { fill: C.ink2 }) + text(460, 134, P('time') + ' →', { anchor: 'end', fill: C.ink2 })
      + text(135, 134, P('reversal', { p: withUnit('europa.field_reversal') }), { fill: C.amber });
    return svg(142, b, alt);
  },
  // (R/r)^3 against height, with Galileo's flyby marked
  'europa.flyby_altitude'(alt) {
    const R = val('europa.radius').value, h0 = val('europa.flyby_altitude').value, hMax = R;   // out to one radius up
    const X = (h) => 50 + h / hMax * 400, Y = (f) => 150 - f * 120;
    let d = '';
    for (let i = 0; i <= 100; i++) { const h = hMax * i / 100, f = Math.pow(R / (R + h), 3); d += (i ? 'L' : 'M') + X(h).toFixed(1) + ' ' + Y(f).toFixed(1); }
    const f0 = Math.pow(R / (R + h0), 3);
    let b = `<line x1="50" y1="150" x2="455" y2="150" stroke="${C.line}"/><line x1="50" y1="150" x2="50" y2="22" stroke="${C.line}"/>`
      + `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.5"/>`
      + `<line x1="${X(h0)}" y1="150" x2="${X(h0)}" y2="${Y(f0)}" stroke="${C.amber}" stroke-dasharray="4 3"/>` + circle(X(h0), Y(f0), 5, C.amber)
      + text(X(h0) + 10, Y(f0) - 8, P('flyby', { h: withUnit('europa.flyby_altitude') }) + ' · ' + esc(shortShare('worked.flyby_field_share')), { fill: C.amber })
      + text(455, 170, P('height') + ' →', { anchor: 'end', fill: C.ink2 }) + text(54, 16, P('strength'), { fill: C.ink2 });
    return svg(178, b, alt);
  },
  // a changing field, currents in the ocean, and the ocean's answering field
  'europa.conducting_layer'(alt) {
    const cx = 170, cy = 100;
    let b = circle(cx, cy, 70, C.water) + circle(cx, cy, 54, '#7a6656') + `<circle cx="${cx}" cy="${cy}" r="70" fill="none" stroke="${C.ice}" stroke-width="5"/>`;
    b += `<ellipse cx="${cx}" cy="${cy}" rx="62" ry="18" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="6 4"/>` + arrow(cx + 4, cy + 18, cx + 22, cy + 17, C.amber);
    b += arrow(20, 186, 20, 20, C.accent, 3) + text(30, 26, P('jupiter_field'), { fill: C.accent });
    b += arrow(cx, cy + 4, cx, cy + 60, C.amber, 3);
    b += text(262, 98, P('currents'), { fill: C.amber }) + text(262, 156, P('ocean_field'), { fill: C.amber });
    return svg(200, b, alt);
  },
  // the visible spectrum, with the absorbed band in the blue marked
  'europa.nacl_band'(alt) {
    const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value, nm = val('europa.nacl_band').value;
    const x0 = 20, bw = W - 40, x = x0 + (nm - lo) / (hi - lo) * bw;
    const stops = ['#7a3cff', '#3355ff', '#00a8ff', '#00d26a', '#e8e800', '#ff9a00', '#ff2a1a'].map((c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join('');
    const b = `<defs><linearGradient id="spec">${stops}</linearGradient></defs>`
      + `<rect x="${x0}" y="26" width="${bw}" height="34" rx="3" fill="url(#spec)"/>`
      + `<rect x="${x - 10}" y="20" width="20" height="46" fill="#0B0E11" opacity="0.75"/>` + arrow(x, 92, x, 68, C.ink)
      + text(x, 108, P('absorbed', { nm: withUnit('europa.nacl_band') }), { anchor: 'middle' })
      + text(x0, 16, P('violet'), { fill: C.ink2 }) + text(x0 + bw, 16, P('red'), { anchor: 'end', fill: C.ink2 });
    return svg(116, b, alt);
  },
};

const section = (head, html, tag) => `<h3 class="ex-head">${esc(head)}${tag ? ` <span class="ex-tag">${esc(tag)}</span>` : ''}</h3>${html}`;

function steps(base, sKey, fKey, vars) {
  let html = '';
  for (let i = 1; has(`${base}.${sKey}${i}`) || FORMULAS[`${base}.${fKey}${i}`]; i++) {
    if (has(`${base}.${sKey}${i}`)) html += `<p>${esc(t(`${base}.${sKey}${i}`, vars))}</p>`;
    const f = FORMULAS[`${base}.${fKey}${i}`];
    if (f) html += `<div class="formula">${f}</div>`;
  }
  return html;
}

// all the words of a box, to find which glossary entries it needs
function boxText(base, v) {
  const parts = [v.what || '', typeof v.value === 'string' ? v.value : ''];
  for (const k of ['why']) if (has(`${base}.${k}`)) parts.push(t(`${base}.${k}`));
  for (const p of ['s', 'p']) for (let i = 1; i < 20; i++) if (has(`${base}.${p}${i}`)) parts.push(t(`${base}.${p}${i}`));
  return parts.join(' ').toLowerCase();
}

function words(base, v) {
  const text = boxText(base, v);
  const G = t('explain.glossary');
  const found = Object.values(G).filter((e) => typeof e === 'object' && e.match.split(',').some((m) => {
    const w = m.trim().toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(text);
  }));
  if (!found.length) return '';
  return `<dl class="ex-words">${found.map((e) => `<dt>${esc(e.term)}</dt><dd>${esc(e.define)}</dd>`).join('')}</dl>`;
}

/** The body of the "About this value" box for the value at this path in worlds.json. */
export function explainHTML(path, v, vars) {
  const base = `explain.${path}`;
  const rows = [];
  // the value and where it comes from
  let head = `<p>${esc(v.what || '')}</p><p class="ex-val">${esc(fmt(v))}${v.date ? ' (' + esc(v.date) + ')' : ''}</p>`
    + `<p class="small muted">${esc(t('panel.status.' + v.status))}</p>`;
  if (v.note) head += `<p class="small">${esc(v.note)}</p>`;
  if (v.source) head += `<p class="small">${esc(t('panel.source'))}: ${v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.source)}</a>` : esc(v.source)}</p>`;
  rows.push(head);
  if (PICTURES[path] && has(`${base}.alt`)) rows.push(section(t('explain.head_picture'), PICTURES[path](t(`${base}.alt`))));
  if (has(`${base}.why`)) rows.push(section(t('explain.head_why'), `<p>${esc(t(`${base}.why`, vars))}</p>`));
  // the working every student is expected to follow
  const work = steps(base, 's', 'f', vars);
  if (work) {
    let w = work;
    if (has(`${base}.assume`)) w += `<p class="small muted">${esc(t('explain.assumes'))}: ${esc(t(`${base}.assume`))}</p>`;
    rows.push(section(t('explain.head_work'), w, t('explain.core')));
  }
  // physics for older students, folded until opened
  const phys = steps(base, 'p', 'pf', vars);
  if (phys) {
    rows.push(`<details class="ex-further"><summary><span class="ex-head-in">${esc(t('explain.head_further'))}</span> <span class="ex-tag">${esc(has(`${base}.further_note`) ? t(`${base}.further_note`) : t('explain.further_note'))}</span></summary>${phys}</details>`);
  }
  if (FORMULAS[`${base}.uses_examples`]) rows.push(`<p class="small muted">${esc(t('explain.example_note'))}</p>`);
  const wd = words(base, v);
  if (wd) rows.push(section(t('explain.head_words'), wd));
  return rows.join('');
}
