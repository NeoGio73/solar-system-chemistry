// The "About this value" box: a picture, why the value matters, a worked calculation with units cancelled,
// and the physics where it helps. Words are in data/strings.en.json (explain section); every number comes
// from data/worlds.json; the formulas were made into HTML with KaTeX when app.js was built.
// Pictures are drawn as SVG from the data. Shapes carry meaning as well as color: salt-rich grains are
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
// Lessons 1–3's pictures were drawn with 11–13-unit lettering; they get 3 units more (bump), as lesson 4's were
// drawn from the start. explainHTML sets bump for each picture it draws.
let bump = 0;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill || C.ink}" font-size="${(o.size || 13) + bump}" text-anchor="${o.anchor || 'start'}"${o.weight ? ` font-weight="${o.weight}"` : ''}>${s}</text>`;
const diamond = (x, y, r, fill) => `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" fill="${fill}"/>`;
const circle = (x, y, r, fill, stroke) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}/>`;
const arrow = (x1, y1, x2, y2, col, w = 2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`
    + `<path d="M${x2} ${y2}L${x2 - h * Math.cos(a - 0.4)} ${y2 - h * Math.sin(a - 0.4)}L${x2 - h * Math.cos(a + 0.4)} ${y2 - h * Math.sin(a + 0.4)}Z" fill="${col}"/>`;
};
const ion = (x, y, r, fill, label, dark) => circle(x, y, r, fill) + text(x, y + 4.5, label, { anchor: 'middle', size: 12, fill: dark ? '#0B0E11' : C.ink, weight: 600 });

// a pH axis across the box: acidic left, basic right, neutral marked; bands [lo, hi, label] and marks [pH, label]
const phAxis = (h, from, to, bands, marks) => {
  const x = (v) => 30 + (v - from) / (to - from) * (W - 60), y = 50;
  let out = `<line x1="${x(from)}" y1="${y}" x2="${x(to)}" y2="${y}" stroke="${C.ink2}" stroke-width="2"/>`;
  for (let v = Math.ceil(from); v <= to; v++) out += `<line x1="${x(v)}" y1="${y - 4}" x2="${x(v)}" y2="${y + 4}" stroke="${C.ink2}"/>` + text(x(v), y + 18, String(v), { anchor: 'middle', fill: C.ink2, size: 11 });
  if (from <= 7 && to >= 7) out += `<line x1="${x(7)}" y1="${y - 8}" x2="${x(7)}" y2="${y + 8}" stroke="${C.ink}" stroke-width="2"/>` + text(x(7), y + 37, P('neutral7'), { anchor: 'middle', fill: C.ink, size: 11 });
  out += text(30, 16, P('acidic'), { fill: C.amber, size: 11 }) + text(W - 30, 16, P('basic'), { anchor: 'end', fill: C.accent, size: 11 });
  bands.forEach(([lo, hi, label], k) => {
    out += `<rect x="${x(lo)}" y="${y - 7}" width="${Math.max(2, x(hi) - x(lo))}" height="14" fill="${C.accent}" opacity="${0.25 + 0.2 * k}"/>`;
    if (label) out += text((x(lo) + x(hi)) / 2, y + 56 + k * 17, label, { anchor: 'middle', fill: C.accent, size: 11 });
  });
  marks.forEach(([v, label, col], k) => {
    out += diamond(x(v), y, 7, col || C.ink) + text(x(v), y - 14, label, { anchor: 'middle', fill: col || C.ink, size: 12 });
  });
  return out;
};
// a split bar: two parts of one whole, each drawn to its share, with a label under each end
const splitBar = (y, share, colA, colB, labelA, labelB) => {
  const x0 = 20, bw = W - 40, aw = Math.max(2, Math.min(bw - 2, bw * share));
  return `<rect x="${x0}" y="${y}" width="${aw}" height="24" fill="${colA}"/><rect x="${x0 + aw}" y="${y}" width="${bw - aw}" height="24" fill="${colB}"/>`
    + text(x0, y + 42, labelA, { fill: colA === '#15181b' ? C.ink : colA, size: 12 }) + text(x0 + bw, y + 42, labelB, { anchor: 'end', fill: colB, size: 12 });
};
// the ocean's pH at three sourced dates, as points on a line
const oceanLine = (alt) => {
  const pts = ['ocean_ph_preindustrial', 'ocean_ph_1985', 'ocean_ph_2024'].map((k) => val('earth.' + k));
  const yr = (v) => Number(v.date), lo = 8.0, hi = 8.25;
  const x = (v) => 50 + (yr(v) - yr(pts[0])) / (yr(pts[2]) - yr(pts[0])) * (W - 110), y = (v) => 20 + (hi - v.value) / (hi - lo) * 100;
  return svg(150, `<polyline points="${pts.map((v) => `${x(v)},${y(v)}`).join(' ')}" fill="none" stroke="${C.accent}" stroke-width="2"/>`
    + pts.map((v) => circle(x(v), y(v), 5, C.accent) + text(x(v), y(v) - 10, numText(v), { anchor: 'middle', size: 12 })
      + text(x(v), 142, v.date, { anchor: 'middle', fill: C.ink2, size: 12 })).join('')
    + text(14, 20, P('ph'), { fill: C.ink2, size: 12 }), alt);
};
const pct = (f) => `${Number((f * 100).toPrecision(3))} %`;
// glycine's amino groups at a world's pH: the share still −NH₃⁺
const glycineBar = (path, alt) => {
  const f = val(path).value;
  return svg(80, splitBar(14, f, C.amber, C.accent, `${P('nh3plus')}: ${pct(f)}`, `${P('nh2')}: ${pct(1 - f)}`), alt);
};

// a vertical scale of standard reduction potentials with two half-reactions marked and the gap between them
const eScale = (topPath, lowPath, cellPath, alt) => {
  const a = val(topPath), b = val(lowPath), lo = -0.2, hi = 2.0;
  const y = (e) => 282 - (e - lo) / (hi - lo) * 248, x = 90;
  let o = `<line x1="${x}" y1="${y(lo)}" x2="${x}" y2="${y(hi)}" stroke="${C.ink2}" stroke-width="2"/>`;
  for (let e = 0; e <= 2; e += 0.5) o += `<line x1="${x - 5}" y1="${y(e)}" x2="${x + 5}" y2="${y(e)}" stroke="${C.ink2}"/>` + text(x - 10, y(e) + 4, `${e.toFixed(1)} V`, { anchor: 'end', fill: C.ink2, size: 11 });
  o += text(x, 17, P('e_scale'), { anchor: 'middle', fill: C.ink2, size: 11 });
  for (const [v, col] of [[a, C.amber], [b, C.accent]]) o += diamond(x, y(v.value), 7, col) + text(x + 16, y(v.value) + 4, esc(v.half), { fill: col, size: 12 });
  const bx = 362;
  o += `<path d="M${bx - 6} ${y(a.value)}H${bx}V${y(b.value)}H${bx - 6}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`
    + text(bx + 8, (y(a.value) + y(b.value)) / 2 + 4, P('cell', { e: withUnit(cellPath) }), { size: 12 });
  return svg(292, o, alt);
};
// a block of small dots for molecules, one of them marked
const dotGrid = (cols, rows, label, alt) => {
  let o = '';
  const s = Math.min(8, (W - 40) / cols), x0 = (W - cols * s) / 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o += circle(x0 + c * s + s / 2, 10 + r * s + s / 2, s * 0.3, C.line);
  const mx = x0 + Math.floor(cols * 0.62) * s + s / 2, my = 10 + Math.floor(rows / 2) * s + s / 2;
  o += diamond(mx, my, 6, C.amber) + `<circle cx="${mx}" cy="${my}" r="12" fill="none" stroke="${C.amber}"/>`;
  const h = 10 + rows * s;
  return svg(h + 30, o + text(W / 2, h + 22, label, { anchor: 'middle', fill: C.amber, size: 12 }), alt);
};
// how the evidence on Titan's missing gases stands: each line tagged in words, not color alone
const titanEvidence = (alt) => {
  const rows = [['measured_h2', P('measured_h2'), C.accent, 'm'], ['missing_c2h2', P('missing_c2h2'), C.ink2, 'm'], ['later_c2h2', P('later_c2h2'), C.amber, 'u'], ['life', P('life'), C.grey, 'i']];
  let o = text(20, 16, P('evidence'), { fill: C.ink2, size: 12 });
  rows.forEach(([, label, col, kind], k) => {
    const y = 40 + k * 30;
    o += (kind === 'm' ? circle(32, y, 7, col) : kind === 'u' ? diamond(32, y, 8, col) : `<rect x="25" y="${y - 7}" width="14" height="14" fill="none" stroke="${col}" stroke-width="2"/>`)
      + text(50, y + 5, label, { fill: col === C.grey ? C.ink2 : col, size: 13 });
  });
  return svg(160, o, alt);
};


// ---- lesson 4 helpers
// a rainbow from the violet end to the red end of the picture's range (data: examples.visible_low/high)
const RAINBOW = ['#7a3cff', '#3355ff', '#00a8ff', '#00d26a', '#e8e800', '#ff9a00', '#ff2a1a'];
const rainbowDefs = (id) => `<defs><linearGradient id="${id}">${RAINBOW.map((c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
// an energy ladder drawn to scale: levels [{ label, J }], the top line (ionized) at `top` J, and an arrow from → to.
// The lines sit at their true energies; a label too close to the one below is lifted (16 units apart, enough for
// its 15-unit lettering), since hydrogen's n = 3 and n = 4 lie close together near the top.
const eLadder = (levels, top, from, to, opts, alt) => {
  const lo = levels[0].J, y = (J) => 170 - (J - lo) / (top - lo) * 130, x1 = 150, x2 = 330;
  let o = text(10, 14, P('l4_scale_e'), { fill: C.ink2, size: 14 });
  // "electron removed (ionized)" sits just above its dashed line, ending at the line's right end, inside the picture
  if (opts.limit) o += `<line x1="${x1}" y1="${y(top)}" x2="${x2}" y2="${y(top)}" stroke="${C.ink2}" stroke-dasharray="5 4"/>` + text(x2, y(top) - 7, P('l4_ionized'), { anchor: 'end', fill: C.ink2, size: 14 });
  let prev = 1e9;
  levels.forEach((v) => {
    const yy = y(v.J), ly = Math.min(yy, prev - 16); prev = ly;
    o += `<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="${C.ink}" stroke-width="2"/>` + text(x1 - 10, ly + 4, esc(v.label), { anchor: 'end', size: 15 });
  });
  const a = from === 'top' ? top : levels.find((v) => v.label === from).J, b = to === 'top' ? top : levels.find((v) => v.label === to).J;
  o += arrow(250, y(a), 250, y(b) + (b < a ? -2 : 2), opts.col || C.amber, 2.5);
  if (b < a) {
    const ym = (y(a) + y(b)) / 2; let w = `M258 ${ym}`;
    for (let i = 0; i < 6; i++) w += ` q 5 ${i % 2 ? 5 : -5} 10 0`;
    o += `<path d="${w}" fill="none" stroke="${C.amber}" stroke-width="1.6"/>` + text(324, ym + 4, P('l4_photon'), { fill: C.amber, size: 14 });
  }
  return svg(186, o, alt);
};
const bohrLevels = (n) => Array.from({ length: n }, (_, i) => ({ label: `n = ${i + 1}`, J: -val('chemistry.bohr_k').value / ((i + 1) * (i + 1)) }));
const hJ = (cm) => val('constants.planck').value * val('constants.light_speed').value * cm * 100;
const naLevels = () => val('spectra.na_levels').value.filter((v) => v.label === '3s' || v.label === '3p').map((v) => ({ label: v.label, J: hJ(v.cm) }));
// a narrow stretch of the spectrum near sodium's D lines: D2 and D1 dark, helium's line bright
const heliumZoom = (alt) => {
  const lo = 586.5, hi = 590.5, x = (nm) => 20 + (nm - lo) / (hi - lo) * (W - 40);
  const D = val('spectra.na').value.filter((l) => l.nm > 580 && l.nm < 600), he = val('sun.helium_line').value;
  let o = `<rect x="20" y="24" width="${W - 40}" height="40" fill="#f0b400"/>`;
  D.forEach((l, i) => { o += `<rect x="${x(l.nm) - 2.5}" y="24" width="5" height="40" fill="#111"/>` + text(x(l.nm), 82 + i * 18, `${l.nm} ${val('spectra.na').unit}`, { anchor: 'middle', size: 14 }); });
  o += `<rect x="${x(he) - 2.5}" y="18" width="5" height="52" fill="#fffbe0" stroke="#000" stroke-width="0.6"/>` + text(x(he), 80, withUnit('sun.helium_line'), { anchor: 'middle', size: 14 });
  o += text(x(he), 14, P('l4_he_bright'), { anchor: 'middle', size: 14 }) + text((x(D[0].nm) + x(D[1].nm)) / 2, 124, P('l4_d_dark'), { anchor: 'middle', fill: C.ink2, size: 14 });
  return svg(134, o, alt);
};
// Io in its sodium cloud, sunlight in and yellow light out
const sodiumCloud = (alt) => {
  const cx = 200, cy = 78, rx = 150, ry = 54;
  let o = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e8c64a" opacity="0.18"/><ellipse cx="${cx}" cy="${cy}" rx="95" ry="34" fill="#e8c64a" opacity="0.22"/>`
    + circle(cx, cy, 16, '#d8b04a') + text(cx, cy + 4, P('l4_io'), { anchor: 'middle', size: 14, fill: '#0B0E11', weight: 600 });
  o += arrow(W - 10, cy, cx + rx + 6, cy, C.ink, 2) + text(W - 10, cy - 10, P('l4_sun_in'), { anchor: 'end', fill: C.ink2, size: 14 });
  // yellow light leaving the cloud in every direction but the Sun's
  for (const a of [100, 140, 180, 220, 260]) {
    const r = (a * Math.PI) / 180, x0 = cx + rx * Math.cos(r), y0 = cy - ry * Math.sin(r);
    o += arrow(x0, y0, x0 + 26 * Math.cos(r), y0 - 18 * Math.sin(r), '#e8c64a', 1.6);
  }
  return svg(170, o + text(cx, 164, P('l4_sodium_cloud'), { anchor: 'middle', fill: '#e8c64a', size: 15 }) + text(10, 14, P('l4_yellow_out'), { fill: '#e8c64a', size: 14 }), alt);
};
// Bohr-model pictures need the ionization limit (0 J) only when it is the subject
const PICTURES4 = {
  'sun.fraunhofer'(alt) {
    const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value, x = (nm) => 20 + (nm - lo) / (hi - lo) * (W - 40);
    let o = rainbowDefs('l4rb') + `<rect x="20" y="20" width="${W - 40}" height="40" fill="url(#l4rb)"/>`;
    const rows = [];
    val('sun.fraunhofer').value.filter((l) => l.nm >= lo && l.nm <= hi).forEach((l) => {
      const xx = x(l.nm); let r = 0; while (rows[r] != null && xx - rows[r] < 96) r++; rows[r] = xx;
      o += `<rect x="${xx - 1.5}" y="20" width="3" height="40" fill="#000"/>` + `<line x1="${xx}" y1="60" x2="${xx}" y2="${72 + r * 36}" stroke="${C.line}"/>`
        + text(xx, 86 + r * 36, `${l.name} ${l.nm.toFixed(1)} ${val('sun.fraunhofer').unit}`, { anchor: 'middle', size: 14 }) + text(xx, 102 + r * 36, P('l4_' + l.by), { anchor: 'middle', fill: C.ink2, size: 13 });
    });
    o += text(20, 14, P('l4_beyond'), { fill: C.ink2, size: 14 });
    return svg(108 + rows.length * 36, o, alt);
  },
  'sun.helium_1868': heliumZoom,
  'sun.helium_line': heliumZoom,
  'sun.helium_earth'(alt) {
    // three dates on one line: the line in the Sun, the line on Earth, the gas collected
    const a = val('sun.helium_sun_year').value, b = val('sun.helium_earth').value, c = val('sun.helium_isolated').value;
    const x = (yr) => 70 + (yr - a) / (c - a) * (W - 140);
    const dot = (yr, col, key) => circle(x(yr), 40, 7, col) + text(x(yr), 24, String(yr), { anchor: 'middle', weight: 600 }) + text(x(yr), 66, P(key), { anchor: 'middle', fill: col, size: 15 });
    return svg(90, `<line x1="${x(a)}" y1="40" x2="${x(c)}" y2="40" stroke="${C.ink2}" stroke-width="2"/>`
      + dot(a, '#f0b400', 'l4_seen_sun') + dot(b, C.accent, 'l4_found_earth') + dot(c, '#ECE8DF', 'l4_gas_collected'), alt);
  },
  'io.sodium_cloud': sodiumCloud,
  'io.sodium_excitation': sodiumCloud,
  'worked.na_photon_j'(alt) { return eLadder(naLevels(), naLevels()[1].J * 1.15, '3p', '3s', {}, alt); },
  'worked.na_photon_kjmol'(alt) { return eLadder(naLevels(), naLevels()[1].J * 1.15, '3p', '3s', {}, alt); },
  'worked.so_photon_j'(alt) {
    const a = val('worked.na_photon_j').value, b = val('worked.so_photon_j').value, s = (W - 40) / a;
    return svg(110, text(20, 18, P('l4_photon_na'), { fill: '#e8c64a', size: 15 }) + `<rect x="20" y="26" width="${a * s}" height="22" fill="#e8c64a"/>`
      + text(20, 74, P('l4_photon_so'), { fill: '#c0504d', size: 15 }) + `<rect x="20" y="82" width="${b * s}" height="22" fill="#c0504d"/>`, alt);
  },
  'worked.nacl_freq'(alt) {
    const wave = (y, len, col) => { let d = `M20 ${y}`; for (let x = 20; x < W - 20; x += 2) d += ` L${x} ${y - 14 * Math.sin((x - 20) / len * 2 * Math.PI)}`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2"/>`; };
    return svg(140, wave(36, 48, '#5577ff') + text(20, 68, P('l4_short'), { fill: '#5577ff', size: 15 }) + wave(98, 96, '#ff5533') + text(20, 132, P('l4_long'), { fill: '#ff5533', size: 15 }), alt);
  },
  'worked.h_alpha_bohr'(alt) { return eLadder(bohrLevels(4), 0, 'n = 3', 'n = 2', { limit: true }, alt); },
  'worked.lyman_alpha_bohr'(alt) { return eLadder(bohrLevels(4), 0, 'n = 2', 'n = 1', { limit: true }, alt); },
  'worked.h_ie_kjmol'(alt) { return eLadder(bohrLevels(4), 0, 'n = 1', 'top', { limit: true, col: C.accent }, alt); },
  'worked.na_ie_kjmol'(alt) {
    const lv = val('spectra.na_levels').value.map((v) => ({ label: v.label, J: hJ(v.cm) })).filter((v, i) => i < 3);
    return eLadder(lv, hJ(val('spectra.na_limit').value), '3s', 'top', { limit: true, col: C.accent }, alt);
  },
  'europa.co2_tara'(alt) {
    const y = 56, at = (x, s, col) => circle(x, y, 20, col) + text(x, y + 6, s, { anchor: 'middle', size: 16, weight: 700, fill: '#0B0E11' });
    const dbl = (x1, x2) => [-5, 5].map((d) => `<line x1="${x1}" y1="${y + d}" x2="${x2}" y2="${y + d}" stroke="${C.ink}" stroke-width="2.5"/>`).join('');
    return svg(100, dbl(150, 220) + dbl(260, 330) + at(140, 'O', '#e06c62') + at(240, 'C', '#9aa8b2') + at(340, 'O', '#e06c62'), alt);
  },
  'jupiter.aurora_lya'(alt) {
    const lo = 100, hi = val('examples.visible_high').value, vis = val('examples.visible_low').value, x = (nm) => 20 + (nm - lo) / (hi - lo) * (W - 40), nm = val('jupiter.aurora_lya').value;
    return svg(112, rainbowDefs('l4rb2') + `<rect x="${x(lo)}" y="26" width="${x(vis) - x(lo)}" height="30" fill="#2c2346"/><rect x="${x(vis)}" y="26" width="${x(hi) - x(vis)}" height="30" fill="url(#l4rb2)"/>`
      + text(x(lo), 18, P('l4_uv'), { fill: C.ink2, size: 15 }) + text(x(hi), 18, P('l4_visible'), { anchor: 'end', fill: C.ink2, size: 15 })
      + `<line x1="${x(nm)}" y1="22" x2="${x(nm)}" y2="60" stroke="#c9a0ff" stroke-width="3"/>` + arrow(x(nm), 92, x(nm), 64, '#c9a0ff')
      + text(x(nm) + 10, 104, `${P('l4_lya')}: ${withUnit('jupiter.aurora_lya')}`, { fill: '#c9a0ff', size: 15 }), alt);
  },
  'jupiter.aurora_io'(alt) {
    const cx = 130, cy = 90, R = 46;
    let o = circle(cx, cy, R, '#b98c62');
    for (const s of [1, -1]) o += `<path d="M${cx} ${cy - s * R} C ${cx + 90} ${cy - s * 140}, ${cx + 260} ${cy - s * 40}, ${cx + 270} ${cy}" fill="none" stroke="${C.accent}" stroke-dasharray="5 4"/>`
      + `<ellipse cx="${cx}" cy="${cy - s * (R - 3)}" rx="16" ry="4" fill="none" stroke="#c9a0ff" stroke-width="3"/>`;
    o += circle(cx + 270, cy, 8, '#d8b04a') + text(cx + 270, cy + 26, P('l4_io'), { anchor: 'middle', size: 14 }) + text(cx, cy + R + 20, P('l4_jupiter'), { anchor: 'middle', size: 14 })
      + text(cx + 190, 22, P('l4_field'), { anchor: 'middle', fill: C.accent, size: 14 });
    return svg(180, o, alt);
  },
  'jupiter.aurora_space'(alt) {
    return svg(170, `<rect x="20" y="70" width="${W - 40}" height="60" fill="#3a6a9a" opacity="0.35"/><rect x="20" y="130" width="${W - 40}" height="16" fill="${C.rock}"/>`
      + arrow(120, 10, 120, 96, '#c9a0ff', 2.5) + `<line x1="108" y1="100" x2="132" y2="100" stroke="#c9a0ff" stroke-width="3"/>`
      + text(132, 24, P('l4_uv_in'), { fill: '#c9a0ff', size: 15 }) + text(W - 24, 104, P('l4_air'), { anchor: 'end', fill: C.ink2, size: 15 }) + text(W - 24, 163, P('l4_ground'), { anchor: 'end', fill: C.ink2, size: 14 })
      + `<rect x="300" y="26" width="46" height="18" rx="3" fill="${C.ink2}"/><rect x="340" y="22" width="10" height="26" fill="${C.ink2}"/>` + arrow(260, 10, 296, 30, '#c9a0ff', 2)
      + text(323, 60, P('l4_telescope'), { anchor: 'middle', size: 14 }), alt);
  },
  'titan.window_938'(alt) {
    let o = `<rect x="20" y="40" width="${W - 40}" height="56" fill="#c98a3a" opacity="0.35"/><rect x="20" y="130" width="${W - 40}" height="14" fill="${C.rock}"/>`;
    for (const xx of [50, 100, 150, 340, 400]) o += arrow(xx, 8, xx, 62, C.ink2, 1.5) + `<line x1="${xx - 8}" y1="66" x2="${xx + 8}" y2="66" stroke="${C.ink2}" stroke-width="2"/>`;
    o += arrow(240, 8, 240, 126, C.amber, 2.5) + arrow(256, 126, 256, 8, C.amber, 2.5);
    return svg(176, o + text(268, 30, P('l4_window'), { fill: C.amber, size: 15 }) + text(W - 24, 90, P('l4_haze'), { anchor: 'end', size: 14 })
      + text(30, 112, P('l4_blocked'), { fill: C.ink2, size: 14 }) + text(W - 24, 160, P('l4_surface'), { anchor: 'end', fill: C.ink2, size: 14 }) + text(20, 172, P('l4_sketch'), { fill: C.ink2, size: 13 }), alt);
  },
};

const PICTURES = {
  ...PICTURES4,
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
  // ---- lesson 2, Venus. Acid is amber with diamonds, water blue; every number comes from the data
  // the example droplet at each end of the measured range, split by mass into acid and water
  'venus.cloud_acid'(alt) {
    const v = val('venus.cloud_acid'), g = val('examples.droplet_basis_g').value;
    const x0 = 20, bw = W - 40;
    const bar = (y, pct) => {
      const aw = bw * pct / 100, acid = `${g * pct / 100} g`, water = `${g - g * pct / 100} g`;
      return text(x0, y - 8, P(pct === v.low ? 'drop75' : 'drop98', { p: `${pct} %` }), { fill: C.ink2 })
        + `<rect x="${x0}" y="${y}" width="${aw}" height="26" fill="${C.amber}"/>`
        + `<rect x="${x0 + aw}" y="${y}" width="${bw - aw}" height="26" fill="${C.water}"/>`
        + diamond(x0 + 14, y + 13, 6, '#0B0E11') + text(x0 + 26, y + 18, P('acid_mass', { g: acid }), { fill: '#0B0E11' })
        + text(x0 + bw, y + 44, P('water_mass', { g: water }), { anchor: 'end', fill: C.accent });
    };
    return svg(150, bar(26, v.low) + bar(98, v.high), alt);
  },
  // Venus's air from the ground up: the deck shaded, the VEGA balloons' height inside it
  'venus.cloud_altitude'(alt) {
    const top = val('venus.cloud_top').value, base = val('venus.cloud_base').value, vg = val('venus.vega_altitude');
    const y = (km) => 230 - km * 2.6, x0 = 120, cw = 90;
    const mid = (vg.low + vg.high) / 2;
    return svg(244, `<rect x="${x0}" y="${y(top + 8)}" width="${cw}" height="${y(0) - y(top + 8)}" fill="#1b232b"/>`
      + `<rect x="${x0}" y="${y(top)}" width="${cw}" height="${y(base) - y(top)}" fill="${C.amber}" opacity="0.75"/>`
      + `<rect x="${x0}" y="${y(0)}" width="${cw}" height="8" fill="${C.rock}"/>`
      + [0, base, top].map((km) => `<line x1="${x0 - 6}" y1="${y(km)}" x2="${x0}" y2="${y(km)}" stroke="${C.ink2}"/>`
        + text(x0 - 10, y(km) + 4, `${km} km`, { anchor: 'end', fill: C.ink2, size: 12 })).join('')
      + circle(x0 + cw / 2, y(mid) - 7, 7, C.ink) + `<line x1="${x0 + cw / 2}" y1="${y(mid)}" x2="${x0 + cw / 2}" y2="${y(mid) + 8}" stroke="${C.ink}"/>`
      + text(x0 + cw + 14, y((base + top) / 2) - 18, P('deck'), { fill: C.amber })
      + arrow(x0 + cw + 70, y(mid) + 4, x0 + cw / 2 + 12, y(mid) - 5, C.ink, 1.5)
      + text(x0 + cw + 74, y(mid) + 8, P('vega', { h: fmt(vg) }))
      + text(x0 + cw + 14, y(0) + 6, P('ground'), { fill: C.rock }), alt);
  },
  // the same ray entering water and a Venus droplet, bent by the angles worked out from the refractive indices
  'venus.acid_how_known'(alt) {
    const i = val('examples.ray_angle').value * Math.PI / 180;
    const panel = (cx, path, label, fill) => {
      const r = val(path).value * Math.PI / 180, L = 86, sy = 96;
      return `<rect x="${cx - 100}" y="${sy}" width="200" height="90" fill="${fill}" opacity="0.55"/>`
        + `<line x1="${cx}" y1="${sy - 80}" x2="${cx}" y2="${sy + 88}" stroke="${C.line}" stroke-dasharray="4 4"/>`
        + arrow(cx - L * Math.sin(i), sy - L * Math.cos(i), cx, sy, C.ink, 2)
        + arrow(cx, sy, cx + L * Math.sin(r), sy + L * Math.cos(r), C.ink, 2)
        + text(cx + L * Math.sin(r) + 6, sy + L * Math.cos(r) - 2, `${numText(val(path))}°`, { size: 12 })
        + text(cx, 214, label, { anchor: 'middle', fill: C.ink2, size: 12 });
    };
    return svg(224, text(20, 16, P('ray') + ` · ${val('examples.ray_angle').value}°`, { fill: C.ink2, size: 12 })
      + panel(125, 'worked.ray_water_deg', P('in_water', { n: numText(val('chemistry.n_water')) }), C.water)
      + panel(355, 'worked.ray_venus_deg', P('in_venus', { n: numText(val('venus.droplet_n')) }), C.amber), alt);
  },
  // two droplets: acid as measured, and the proposal in which ammonia has turned it into ammonium hydrogen sulfate
  'venus.acid_debate'(alt) {
    const pts = [[-34, -30], [6, -40], [38, -18], [-46, 6], [-10, -4], [28, 14], [-30, 34], [10, 36], [46, 34], [-8, 58], [44, -44], [-50, -38]];
    const drop = (cx, mixed) => circle(cx, 100, 74, '#1b232b', C.line) + pts.map(([dx, dy], k) => {
      const x = cx + dx * 0.95, y = 100 + dy * 0.95;
      if (!mixed) return diamond(x, y, 8, C.amber);
      return k % 2 ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="${C.accent}"/>`
        : diamond(x, y, 8, C.amber) + `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" stroke="#0B0E11" stroke-width="2"/>`;
    }).join('');
    const key = (x, shape, label) => shape + text(x + 14, 222, label, { size: 12 });
    return svg(232, drop(120, false) + drop(360, true)
      + text(120, 196, P('plain'), { anchor: 'middle', fill: C.ink2, size: 12 }) + text(360, 196, P('neutral'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + key(30, diamond(30, 218, 6, C.amber), P('h2so4')) + key(170, `<rect x="164" y="212" width="12" height="12" fill="${C.accent}"/>`, P('nh4'))
      + key(300, diamond(300, 218, 6, C.amber) + `<line x1="297" y1="218" x2="303" y2="218" stroke="#0B0E11" stroke-width="2"/>`, P('hso4')), alt);
  },
  // glycine after it gains H⁺ in the acid: the formal charge circled, the backbone bracketed
  'venus.amino_acids_in_acid'(alt) {
    const y = 70, xs = [110, 190, 270];
    const atom = (x, s) => text(x, y + 6, s, { anchor: 'middle', size: 20, weight: 600 });
    return svg(150, text(xs[0] - 12, y + 6, 'H₃', { anchor: 'end', size: 20, weight: 600 }) + atom(xs[0], 'N') + atom(xs[1], 'C') + atom(xs[2], 'C')
      + `<line x1="${xs[0] + 14}" y1="${y}" x2="${xs[1] - 14}" y2="${y}" stroke="${C.ink}" stroke-width="2"/>`
      + `<line x1="${xs[1] + 14}" y1="${y}" x2="${xs[2] - 14}" y2="${y}" stroke="${C.ink}" stroke-width="2"/>`
      + text(xs[1], y - 22, 'H₂', { anchor: 'middle', size: 14 })
      + `<line x1="${xs[2] + 12}" y1="${y - 8}" x2="${xs[2] + 34}" y2="${y - 26}" stroke="${C.ink}" stroke-width="2"/>`
      + `<line x1="${xs[2] + 16}" y1="${y - 4}" x2="${xs[2] + 38}" y2="${y - 22}" stroke="${C.ink}" stroke-width="2"/>`
      + text(xs[2] + 46, y - 26, 'O', { size: 18, weight: 600 })
      + `<line x1="${xs[2] + 14}" y1="${y + 6}" x2="${xs[2] + 36}" y2="${y + 22}" stroke="${C.ink}" stroke-width="2"/>`
      + text(xs[2] + 40, y + 34, 'OH', { size: 18, weight: 600 })
      + `<circle cx="${xs[0] + 14}" cy="${y - 18}" r="8" fill="none" stroke="${C.amber}" stroke-width="1.5"/>`
      + text(xs[0] + 14, y - 13.5, '+', { anchor: 'middle', fill: C.amber, size: 14, weight: 700 })
      + text(xs[0] + 14, y - 34, P('amine_gains'), { anchor: 'middle', fill: C.amber, size: 12 })
      + `<path d="M${xs[0] - 8} ${y + 26}V${y + 34}H${xs[2] + 8}V${y + 26}" fill="none" stroke="${C.accent}"/>`
      + text((xs[0] + xs[2]) / 2, y + 52, P('backbone'), { anchor: 'middle', fill: C.accent, size: 12 }), alt);
  },
  // a VEGA balloon in the deck: the envelope's size and the deck's base and top from the data
  'venus.vega_balloons'(alt) {
    const top = val('venus.cloud_top').value, base = val('venus.cloud_base').value, vg = val('venus.vega_altitude');
    const y = (km) => 220 - (km - base + 4) * 6.4, mid = (vg.low + vg.high) / 2, cx = 200;
    return svg(232, `<rect x="40" y="${y(top)}" width="400" height="${y(base) - y(top)}" fill="${C.amber}" opacity="0.25"/>`
      + [base, top].map((km) => `<line x1="40" y1="${y(km)}" x2="440" y2="${y(km)}" stroke="${C.amber}" stroke-dasharray="5 4"/>`
        + text(446, y(km) + 4, `${km} km`, { fill: C.ink2, size: 12 })).join('')
      + text(46, y(top) + 16, P('deck'), { fill: C.amber, size: 12 })
      + circle(cx, y(mid) - 30, 24, C.ice) + `<line x1="${cx}" y1="${y(mid) - 6}" x2="${cx}" y2="${y(mid) + 22}" stroke="${C.ink}"/>`
      + `<rect x="${cx - 7}" y="${y(mid) + 22}" width="14" height="22" fill="${C.line}"/>`
      + text(cx + 34, y(mid) - 34, P('envelope', { d: withUnit('venus.vega_diameter') }), { size: 12 })
      + text(cx + 16, y(mid) + 38, P('gondola'), { fill: C.ink2, size: 12 })
      + text(cx - 34, y(mid) - 26, fmt(vg), { anchor: 'end', fill: C.ink2, size: 12 }), alt);
  },
  // the example droplet split into acid and water, and the same acid per kilogram of water
  'worked.venus_molality'(alt) {
    const g = val('examples.droplet_basis_g').value, a = val('examples.venus_acid_g').value;
    const x0 = 20, bw = W - 40, aw = bw * a / g;
    return svg(112, text(x0, 18, P('droplet_100', { g: withUnit('examples.droplet_basis_g') }), { fill: C.ink2 })
      + `<rect x="${x0}" y="28" width="${aw}" height="28" fill="${C.amber}"/>`
      + `<rect x="${x0 + aw}" y="28" width="${bw - aw}" height="28" fill="${C.water}"/>`
      + diamond(x0 + 14, 42, 6, '#0B0E11') + text(x0 + 26, 47, esc(withUnit('worked.venus_acid_mol')), { fill: '#0B0E11' })
      + text(x0 + aw + 8, 47, P('water_mass', { g: withUnit('worked.venus_water_g') }), { fill: C.ink })
      + text(x0, 86, P('per_kg_water', { m: withUnit('worked.venus_molality') }), { fill: C.amber }), alt);
  },
  // pH 7 down past 0 into negative H₀, with three strengths of sulfuric acid marked
  'chemistry.h0_98'(alt) {
    const x = (v) => 40 + (7 - v) * 21, yl = 60;
    const marks = ['h0_75', 'h0_98', 'h0_100'].map((k) => val('chemistry.' + k));
    const minus = (s) => String(s).replace('-', '−');
    return svg(140, `<line x1="${x(7)}" y1="${yl}" x2="${x(-12.5)}" y2="${yl}" stroke="${C.ink2}" stroke-width="2"/>`
      + `<rect x="${x(7)}" y="${yl - 6}" width="${x(0) - x(7)}" height="12" fill="${C.accent}" opacity="0.4"/>`
      + `<rect x="${x(0)}" y="${yl - 6}" width="${x(-12.5) - x(0)}" height="12" fill="${C.amber}" opacity="0.4"/>`
      + text(x(3.5), yl - 14, P('ph_scale'), { anchor: 'middle', fill: C.accent, size: 12 })
      + text(x(-6), yl - 14, P('h0_scale'), { anchor: 'middle', fill: C.amber, size: 12 })
      + [7, 0].map((v) => `<line x1="${x(v)}" y1="${yl - 10}" x2="${x(v)}" y2="${yl + 10}" stroke="${C.ink}"/>` + text(x(v), yl + 26, String(v), { anchor: 'middle', size: 12 })).join('')
      + text(x(7), yl + 42, P('neutral_water'), { anchor: 'middle', fill: C.ink2, size: 11 })
      + marks.map((m, k) => diamond(x(m.value), yl, 7, C.amber)
        + text(x(m.value), yl + 26 + (k % 2) * 30, `${m.mass_percent} %: ${minus(numText(m))}`, { anchor: 'middle', size: 12 })).join(''), alt);
  },
  // the activity series as a row, cut at hydrogen; the symbols are read from the data's own sentence
  'chemistry.activity_series'(alt) {
    const sentence = val('chemistry.activity_series').value.split('. ')[0];
    const [up, down] = sentence.split(/below hydrogen/);
    const sym = (s) => (s.match(/\b[A-Z][a-z]?\b/g) || []);
    const above = sym(up), below = sym(down);
    const step = (W - 60) / (above.length + below.length + 1);
    const chip = (k, s, col) => `<rect x="${30 + k * step}" y="40" width="${step - 6}" height="30" rx="3" fill="${col}"/>`
      + text(30 + k * step + (step - 6) / 2, 60, s, { anchor: 'middle', fill: '#0B0E11', weight: 600 });
    const hx = 30 + above.length * step + (step - 6) / 2;
    return svg(108, above.map((s, k) => chip(k, s, C.amber)).join('')
      + `<line x1="${hx}" y1="28" x2="${hx}" y2="84" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 3"/>` + text(hx, 100, P('hydrogen'), { anchor: 'middle', weight: 600 })
      + below.map((s, k) => chip(above.length + 1 + k, s, C.rock)).join('')
      + text(30, 24, P('above_h'), { fill: C.amber, size: 12 }) + text(W - 30, 24, P('below_h'), { anchor: 'end', fill: C.ink2, size: 12 }), alt);
  },
  // steel under a skin of iron(II) sulfate, with the acid above
  'chemistry.iron_conc_acid'(alt) {
    // the bars end at x = 370, leaving room on the right for the layer's label
    return svg(150, `<rect x="40" y="20" width="330" height="56" fill="${C.amber}" opacity="0.45"/>`
      + text(50, 40, P('conc_acid'), { fill: C.amber, size: 12 })
      + `<rect x="40" y="76" width="330" height="12" fill="${C.ink2}"/>`
      + `<rect x="40" y="88" width="330" height="44" fill="${C.line}"/>`
      + text(50, 116, P('steel'), { size: 13 })
      + arrow(80, 50, 80, 74, C.ink, 1.5) + arrow(350, 50, 350, 74, C.ink, 1.5)
      + text(215, 64, P('shields'), { anchor: 'middle', fill: C.ink, size: 12 })
      + text(378, 86, P('layer'), { fill: C.ink2, size: 12 }), alt);
  },
  // copper gives two electrons to the sulfur of the acid, which leaves as SO₂
  'chemistry.copper_conc_acid'(alt) {
    return svg(150, ion(70, 70, 22, '#c07a4a', 'Cu') + arrow(98, 70, 150, 70, C.ink, 1.5) + ion(180, 70, 22, '#3fa0b8', 'Cu²⁺')
      + text(125, 110, P('loses'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + arrow(210, 50, 300, 50, C.amber, 1.5) + text(255, 40, P('two_e'), { anchor: 'middle', fill: C.amber, size: 12 })
      + diamond(330, 70, 18, C.amber) + text(330, 112, P('h2so4'), { anchor: 'middle', size: 12 })
      + arrow(352, 70, 392, 70, C.ink, 1.5) + circle(420, 70, 20, 'none', C.ink) + text(420, 75, 'SO₂', { anchor: 'middle', size: 12 })
      + text(375, 134, P('gains'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + text(420, 40, P('so2_gas'), { anchor: 'middle', fill: C.ink2, size: 11 }), alt);
  },
  // the example sugar: the carbon left drawn to its share, the rest taken by the acid as water
  'chemistry.sugar_dehydration'(alt) {
    const g = val('examples.sugar_g').value, c = val('worked.char_c_g').value;
    const x0 = 20, bw = W - 40, cw = bw * c / g;
    return svg(104, text(x0, 18, P('sugar', { g: withUnit('examples.sugar_g') }), { fill: C.ink2 })
      + `<rect x="${x0}" y="28" width="${cw}" height="28" fill="#15181b" stroke="${C.ink2}"/>`
      + `<rect x="${x0 + cw}" y="28" width="${bw - cw}" height="28" fill="${C.water}" opacity="0.6"/>`
      + text(x0 + 8, 47, 'C', { weight: 700 })
      + text(x0, 78, P('carbon', { g: withUnit('worked.char_c_g') }), { size: 12 })
      + text(x0 + bw, 78, P('water_out'), { anchor: 'end', fill: C.accent, size: 12 }), alt);
  },
  // ---- lesson 2, Mars
  'mars.soil_ph'(alt) {
    const v = val('mars.soil_ph');
    return svg(114, phAxis(100, 0, 14, [[v.value - v.uncertainty, v.value + v.uncertainty, P('uncert')]], [[v.value, P('phoenix', { ph: numText(v) }), C.rock]]), alt);
  },
  // the beaker drawn to its two volumes
  'mars.soil_ratio'(alt) {
    const sol = val('mars.wcl_solution_ml').value, soil = val('mars.wcl_soil_cm3').value;
    const bw = 160, h = 150, sh = h * soil / sol, x0 = 160, yb = 170;
    return svg(190, `<path d="M${x0} ${yb - h - 10}V${yb}H${x0 + bw}V${yb - h - 10}" fill="none" stroke="${C.ink2}" stroke-width="2"/>`
      + `<rect x="${x0 + 2}" y="${yb - h}" width="${bw - 4}" height="${h - sh}" fill="${C.water}" opacity="0.7"/>`
      + `<rect x="${x0 + 2}" y="${yb - sh}" width="${bw - 4}" height="${sh}" fill="${C.rock}"/>`
      + text(x0 + bw + 14, yb - h / 2, P('beaker', { v: withUnit('mars.wcl_solution_ml') }), { fill: C.accent, size: 12 })
      + arrow(x0 + bw + 70, yb - 4, x0 + bw - 6, yb - sh / 2, C.rock, 1.5)
      + text(x0 + bw + 74, yb, P('soil', { v: withUnit('mars.wcl_soil_cm3') }), { fill: C.rock, size: 12 }), alt);
  },
  // the carbonate buffer: how many bicarbonate ions there are for each carbonate ion at the soil's pH
  'mars.soil_ph_buffer'(alt) {
    const r = val('worked.carbonate_ratio_mars').value;
    return svg(150, `<path d="M90 110L390 70" stroke="${C.ink2}" stroke-width="4"/><path d="M240 90l-14 34h28z" fill="${C.line}"/>`
      + diamond(118, 86, 14, C.accent) + text(118, 60, P('co3'), { anchor: 'middle', fill: C.accent })
      + Array.from({ length: 6 }, (_, k) => circle(310 + (k % 3) * 24, 30 + Math.floor(k / 3) * 22, 10, C.amber)).join('')
      + text(334, 90, P('hco3'), { anchor: 'middle', fill: C.amber }), alt).replace('</svg>',
      text(W / 2, 144, P('per_co3', { n: Math.round(1 / r) }), { anchor: 'middle', fill: C.ink2, size: 12 }) + '</svg>');
  },
  // the perchlorate ion: Cl in the middle, four O around it, the charge circled
  'mars.perchlorate'(alt) {
    const cx = 200, cy = 80, d = 46;
    const os = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    return svg(170, os.map(([dx, dy]) => `<line x1="${cx}" y1="${cy}" x2="${cx + dx * d}" y2="${cy + dy * d}" stroke="${C.ink2}" stroke-width="2"/>`).join('')
      + os.map(([dx, dy]) => ion(cx + dx * d, cy + dy * d, 15, '#c0504d', 'O')).join('')
      + ion(cx, cy, 19, '#5ab552', 'Cl', true)
      + `<circle cx="${cx + 78}" cy="${cy - 40}" r="10" fill="none" stroke="${C.amber}" stroke-width="1.5"/>` + text(cx + 78, cy - 35, '−', { anchor: 'middle', fill: C.amber, weight: 700 })
      + text(300, 80, P('clo4_cl'), { fill: C.ink, size: 12 }) + text(300, 100, P('ox'), { fill: C.ink2, size: 12 }), alt);
  },
  // decane as a zigzag of ten carbons
  'mars.organics'(alt) {
    const n = 10, x0 = 60, dx = 38;
    const pts = Array.from({ length: n }, (_, k) => [x0 + k * dx, k % 2 ? 50 : 80]);
    return svg(120, `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="2"/>`
      + pts.map(([x, y]) => circle(x, y, 5, C.ink2)).join('')
      + text(W / 2, 112, P('carbons', { n }), { anchor: 'middle', fill: C.ink2, size: 12 }), alt);
  },
  'worked.acetate_fraction_mars'(alt) {
    const f = val('worked.acetate_fraction_mars').value;
    return svg(80, splitBar(14, f, C.accent, C.amber, `${P('acetate')}: ${pct(f)}`, `${P('acetic')}: ${pct(1 - f)}`), alt);
  },
  // ---- lesson 2, Earth
  'earth.ocean_ph'(alt) {
    const v = val('earth.ocean_ph');
    return svg(100, phAxis(100, 0, 14, [], [[v.value, P('ocean_now', { ph: numText(v) }), C.accent]]), alt);
  },
  // the ocean's pH from 1860 to 2024, three sourced points
  'earth.ocean_ph_preindustrial'(alt) { return oceanLine(alt); },
  'earth.ocean_ph_2024'(alt) { return oceanLine(alt); },
  // H₃O⁺ in 1860 and today, bars drawn to their concentrations
  'worked.acidification_percent'(alt) {
    const a = val('worked.earth_h3o_1860'), b = val('worked.earth_h3o');
    const s = (W - 200) / b.value;
    return svg(96, text(20, 30, P('h3o_1860', { c: withUnit('worked.earth_h3o_1860') }), { fill: C.ink2, size: 12 }) + `<rect x="190" y="18" width="${a.value * s}" height="18" fill="${C.amber}" opacity="0.6"/>`
      + text(20, 70, P('h3o_now', { c: withUnit('worked.earth_h3o') }), { fill: C.ink2, size: 12 }) + `<rect x="190" y="58" width="${b.value * s}" height="18" fill="${C.amber}"/>`, alt);
  },
  'worked.glycine_nh3_earth'(alt) { return glycineBar('worked.glycine_nh3_earth', alt); },
  // 20 squares for the protein amino acids, the found ones filled; 5 for the nucleobases
  'bennu.amino_acids'(alt) {
    const found = val('bennu.protein_amino_acids').value, bases = val('bennu.nucleobases').value;
    const sq = (x, y, on) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2" fill="${on ? C.accent : 'none'}" stroke="${C.accent}"/>`;
    return svg(110, text(20, 18, P('protein_aa'), { fill: C.ink2, size: 12 }) + Array.from({ length: 20 }, (_, k) => sq(20 + k * 22, 26, k < found)).join('')
      + text(20, 70, P('bases'), { fill: C.ink2, size: 12 }) + Array.from({ length: 5 }, (_, k) => sq(20 + k * 22, 78, k < bases)).join('')
      + `<rect x="200" y="80" width="12" height="12" fill="${C.accent}"/>` + text(218, 91, P('found'), { size: 12 })
      + `<rect x="350" y="80" width="12" height="12" fill="none" stroke="${C.accent}"/>` + text(368, 91, P('not_found'), { size: 12 }), alt);
  },
  // ---- lesson 2, Enceladus
  'enceladus.ocean_ph_2025_best'(alt) {
    const e = val('enceladus.ocean_ph_2025_best'), o = val('earth.ocean_ph');
    return svg(100, phAxis(100, 0, 14, [], [[o.value, P('earth', { ph: numText(o) }), C.accent], [e.value, P('enceladus', { ph: numText(e) }), C.ice]]), alt);
  },
  'enceladus.ocean_ph_2025'(alt) {
    const r = val('enceladus.ocean_ph_2025'), b = val('enceladus.ocean_ph_2025_best'), q = val('worked.phosphate_ratio_enceladus').value;
    return svg(170, phAxis(100, 6, 14, [[r.low, r.high, P('est2025')]], [[b.value, numText(b), C.ice]])
      + splitBar(112, q / (q + 1), C.accent, C.amber, P('hpo4'), P('po4'))
      + text(W / 2, 168, P('per_po4', { n: numText(val('worked.phosphate_ratio_enceladus')) }), { anchor: 'middle', fill: C.ink2, size: 12 }), alt);
  },
  'enceladus.ocean_ph_2015'(alt) {
    const r = val('enceladus.ocean_ph_2015'), q = val('worked.carbonate_ratio_ph11').value;
    return svg(170, phAxis(100, 6, 14, [[r.low, r.high, P('est2015')]], [])
      + splitBar(112, q / (q + 1), C.accent, C.amber, P('co3'), P('hco3')), alt);
  },
  'enceladus.ocean_ph_range'(alt) {
    const all = val('enceladus.ocean_ph_range'), a = val('enceladus.ocean_ph_2015'), b = val('enceladus.ocean_ph_2025');
    return svg(150, phAxis(140, 6, 14, [[all.low, all.high, P('all_est')], [b.low, b.high, P('est2025')], [a.low, a.high, P('est2015')]], []), alt);
  },
  // carbonate against bicarbonate, Earth beside Enceladus
  'worked.carbonate_ratio_enceladus'(alt) {
    const e = val('worked.carbonate_ratio_enceladus').value, o = val('worked.carbonate_ratio_earth').value;
    return svg(150, text(20, 16, P('earth', { ph: numText(val('earth.ocean_ph')) }), { fill: C.ink2, size: 12 }) + splitBar(24, o / (o + 1), C.accent, C.amber, P('co3'), P('hco3'))
      + text(20, 92, P('enceladus', { ph: numText(val('enceladus.ocean_ph_2025_best')) }), { fill: C.ink2, size: 12 }) + splitBar(100, e / (e + 1), C.accent, C.amber, P('co3'), P('hco3')), alt);
  },
  'worked.glycine_nh3_enceladus'(alt) { return glycineBar('worked.glycine_nh3_enceladus', alt); },
  // the two functional groups in the fresh grains
  'enceladus.organics_fresh'(alt) {
    const at = (x, y, s, col) => text(x, y + 6, s, { anchor: 'middle', size: 18, weight: 600, fill: col || C.ink });
    const bond = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="2"/>`;
    return svg(140, at(40, 80, 'R') + bond(52, 80, 80, 80) + at(92, 80, 'C') + bond(104, 80, 132, 80) + at(144, 80, 'O', '#e06c62') + bond(156, 80, 184, 80) + at(198, 80, 'R′')
      + bond(89, 66, 89, 40) + bond(95, 66, 95, 40) + at(92, 30, 'O', '#e06c62') + text(120, 124, P('ester'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + at(300, 80, 'R') + bond(312, 80, 340, 80) + at(352, 80, 'O', '#e06c62') + bond(364, 80, 392, 80) + at(406, 80, 'R′')
      + text(352, 124, P('ether'), { anchor: 'middle', fill: C.ink2, size: 12 }), alt);
  },
  // Venus from center to cloud tops, twice: as the cutaway draws it, and to scale (the air a sliver at the end)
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
      + text(x0, 188, P('center'), { fill: C.ink2, size: 12 }) + text(x0 + bw, 188, P('cloud_tops'), { anchor: 'end', fill: C.ink2, size: 12 }), alt);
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
        + text(x, up ? 22 : 108, esc(withUnit(path)), { anchor: 'middle', fill: col, size: 12 });
    });
    return svg(118, b, alt);
  },
  // the swinging part of Jupiter's field at Europa, reversing every half cycle
  'europa.field_reversal'(alt) {
    let d = '';
    for (let i = 0; i <= 200; i++) { const x = 30 + i * 2.1, y = 70 - 42 * Math.sin(i / 200 * Math.PI * 4); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    let b = `<line x1="30" y1="70" x2="460" y2="70" stroke="${C.line}"/>` + `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.5"/>`;
    for (let k = 1; k <= 3; k++) b += circle(30 + k * 105, 70, 4, C.amber);
    b += text(30, 18, P('field'), { fill: C.ink2 }) + text(460, 134, P('time') + ' →', { anchor: 'end', fill: C.ink2 })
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
  // ---- lesson 3, Mars
  // one iron ion giving up an electron: Fe²⁺ in rock, Fe³⁺ in rust
  'mars.red_dust'(alt) {
    return svg(130, ion(90, 60, 26, '#6b7f8c', 'Fe²⁺') + arrow(124, 60, 330, 60, C.ink, 2) + ion(370, 60, 26, '#b5532d', 'Fe³⁺')
      + text(90, 106, P('fe2'), { anchor: 'middle', fill: C.ink2, size: 12 }) + text(370, 106, P('fe3'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + circle(228, 30, 9, 'none', C.amber) + text(228, 34.5, 'e⁻', { anchor: 'middle', fill: C.amber, size: 11 }) + arrow(236, 26, 270, 8, C.amber, 1.5)
      + text(228, 84, P('loses_e') + ' · ' + P('oxidized'), { anchor: 'middle', fill: C.amber, size: 12 }), alt);
  },
  'mars.hematite'(alt) {
    const f = val('worked.fe2o3_fe_pct').value / 100;
    return svg(80, splitBar(14, f, '#b5532d', '#e06c62', P('fe_share', { p: withUnit('worked.fe2o3_fe_pct') }), P('o_share')), alt);
  },
  // iron plus the oxygen it takes is the rust: three bars drawn to their masses
  'worked.rust_o2_g'(alt) {
    const fe = val('examples.metal_part_g').value, o = val('worked.rust_o2_g').value, x0 = 150, s = (W - x0 - 20) / (fe + o);
    const row = (y, label, parts) => text(x0 - 10, y + 17, label, { anchor: 'end', size: 12 })
      + parts.map(([x, w, col]) => `<rect x="${x0 + x * s}" y="${y}" width="${w * s}" height="24" fill="${col}"/>`).join('');
    return svg(124, row(8, P('fe_g', { g: withUnit('examples.metal_part_g') }), [[0, fe, '#6b7f8c']])
      + row(48, P('o2_g', { g: withUnit('worked.rust_o2_g') }), [[fe, o, '#e06c62']])
      + row(88, P('rust_g', { g: withUnit('worked.rust_fe2o3_g') }), [[0, fe, '#b5532d'], [fe, o, '#e06c62']]), alt);
  },
  'chemistry.e_clo4'(alt) { return eScale('chemistry.e_clo4', 'chemistry.e_fe3', 'worked.clo4_fe_cell', alt); },
  // ---- lesson 3, Europa and Ganymede
  'worked.ice_h2o2_g'(alt) {
    const n = Math.round(100 / val('europa.h2o2_abundance').value);
    return dotGrid(80, n / 80, P('one_in', { n }), alt);
  },
  // the two hemispheres, peroxide drawn as diamonds: many on the leading side, few on the trailing
  'europa.h2o2_where'(alt) {
    const spots = (cx, n) => Array.from({ length: n }, (_, k) => {
      const a = k * 2.4, r = 14 + (k * 37) % 46;
      return diamond(cx + r * Math.cos(a), 78 + r * Math.sin(a) * 0.9, 5, C.amber);
    }).join('');
    return svg(176, circle(130, 78, 66, C.ice) + spots(130, 22) + circle(350, 78, 66, '#c9b79a') + spots(350, 4)
      + text(130, 166, P('leading'), { anchor: 'middle', fill: C.amber, size: 12 }) + text(350, 166, P('trailing'), { anchor: 'middle', fill: C.ink2, size: 12 }), alt);
  },
  'europa.h2o2_co2_r'(alt) {
    const r = val('europa.h2o2_co2_r').value, x = (v) => 40 + v * (W - 80);
    return svg(96, `<line x1="${x(0)}" y1="40" x2="${x(1)}" y2="40" stroke="${C.ink2}" stroke-width="2"/>`
      + [0, 1].map((v) => `<line x1="${x(v)}" y1="32" x2="${x(v)}" y2="48" stroke="${C.ink2}"/>`).join('')
      + text(x(0), 70, P('r0'), { fill: C.ink2, size: 12 }) + text(x(1), 70, P('r1'), { anchor: 'end', fill: C.ink2, size: 12 })
      + diamond(x(r), 40, 8, C.amber) + text(x(r), 22, P('r_here', { r: numText(val('europa.h2o2_co2_r')) }), { anchor: 'middle', fill: C.amber, size: 12 }), alt);
  },
  // a fast particle splits water; two OH join as hydrogen peroxide
  'europa.radiolysis'(alt) {
    return svg(150, arrow(14, 20, 62, 60, C.amber, 2) + text(14, 14, P('hit'), { fill: C.amber, size: 12 })
      + ion(86, 74, 22, C.ice, P('h2o'), true) + arrow(114, 74, 160, 74, C.ink, 1.5)
      + ion(190, 58, 18, '#e06c62', 'OH') + ion(214, 98, 12, C.ink2, 'H', true)
      + text(204, 132, P('oh_h'), { anchor: 'middle', fill: C.ink2, size: 12 })
      + ion(292, 58, 18, '#e06c62', 'OH') + text(252, 62, '+', { anchor: 'middle', size: 16 }) + arrow(318, 58, 362, 58, C.ink, 1.5)
      + `<rect x="372" y="38" width="84" height="40" rx="6" fill="${C.amber}"/>` + text(414, 63, P('h2o2'), { anchor: 'middle', fill: '#0B0E11', weight: 600 }), alt);
  },
  // sulfur from Io lands on Europa's ice and ends as sulfuric acid
  'europa.sulfuric_acid'(alt) {
    return svg(150, circle(60, 60, 34, '#d8c24a') + text(60, 112, 'Io', { anchor: 'middle', fill: C.ink2, size: 12 })
      + `<path d="M100 54 Q240 0 360 70" fill="none" stroke="#d8c24a" stroke-width="2" stroke-dasharray="5 4"/>` + arrow(352, 64, 362, 74, '#d8c24a', 2)
      + text(230, 20, P('io_to_europa'), { anchor: 'middle', fill: '#d8c24a', size: 12 })
      + `<rect x="250" y="80" width="210" height="40" fill="${C.ice}"/>` + [280, 330, 380, 430].map((x) => diamond(x, 94, 7, C.amber)).join('')
      + text(355, 140, P('europa_ice') + ' · ' + P('h2so4'), { anchor: 'middle', fill: C.amber, size: 12 }), alt);
  },
  // the ice shell, the ocean and the seafloor: oxidants from the top, fuels from the bottom
  'europa.oxidant_delivery'(alt) {
    return svg(210, `<rect x="20" y="20" width="440" height="50" fill="${C.ice}"/><rect x="20" y="70" width="440" height="96" fill="${C.water}"/><rect x="20" y="166" width="440" height="30" fill="${C.rock}"/>`
      + text(30, 38, P('surface_ox'), { fill: '#0B0E11', size: 12 })
      + arrow(150, 46, 150, 118, C.amber, 3) + text(162, 104, P('carried_down'), { fill: C.amber, size: 12, weight: 600 })
      + arrow(340, 166, 340, 98, C.ink, 3) + text(330, 188, P('seafloor_fuel'), { anchor: 'end', fill: '#0B0E11', size: 12 }), alt);
  },
  // Ganymede with the land poleward of the peroxide boundary shaded
  'ganymede.h2o2_why_poles'(alt) {
    const cx = 170, cy = 104, R = 86, lat = val('ganymede.h2o2_latitude').value * Math.PI / 180, dy = R * Math.sin(lat), dx = R * Math.cos(lat);
    const cap = (s) => `<path d="M${cx - dx} ${cy - s * dy}A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${cx + dx} ${cy - s * dy}Z" fill="${C.amber}" opacity="0.7"/>`;
    return svg(206, circle(cx, cy, R, '#8f8676') + cap(1) + cap(-1)
      + [1, -1].map((s) => `<line x1="${cx - dx}" y1="${cy - s * dy}" x2="${cx + dx + 40}" y2="${cy - s * dy}" stroke="${C.amber}" stroke-dasharray="4 3"/>`).join('')
      + `<line x1="${cx - R}" y1="${cy}" x2="${cx + R + 40}" y2="${cy}" stroke="${C.ink2}" stroke-dasharray="2 3"/>`
      + text(cx + dx + 46, cy - dy + 4, P('polar', { lat: withUnit('ganymede.h2o2_latitude') }), { fill: C.amber, size: 12 })
      + text(cx + R + 46, cy + 4, P('equator'), { fill: C.ink2, size: 12 }), alt);
  },
  // hot rock and water deep inside, hydrogen rising into the spray
  'enceladus.hydrogen'(alt) {
    let o = `<rect x="20" y="20" width="440" height="30" fill="${C.ice}"/><rect x="20" y="50" width="440" height="100" fill="${C.water}"/><rect x="20" y="150" width="440" height="36" fill="${C.rock}"/>`;
    for (let k = 0; k < 4; k++) o += circle(220 + (k % 2) * 24, 132 - k * 24, 11, C.ink) + text(220 + (k % 2) * 24, 136 - k * 24, 'H₂', { anchor: 'middle', fill: '#0B0E11', size: 10, weight: 600 });
    o += `<path d="M220 50 L210 4 M228 50 L240 4" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="3 3"/>`
      + text(260, 16, P('h2_spray'), { size: 12 }) + text(240, 174, P('rock_water'), { anchor: 'middle', fill: '#0B0E11', size: 12, weight: 600 });
    return svg(196, o, alt);
  },
  'worked.h2o2_fe_dg'(alt) { return eScale('chemistry.e_h2o2', 'chemistry.e_fe3', 'worked.h2o2_fe_cell', alt); },
  // ---- lesson 3, Io
  'io.so2_share'(alt) {
    const v = val('io.so2_share');
    return svg(80, splitBar(14, v.value / 100, '#d8c24a', C.grey, P('so2_share', { p: shortShare('io.so2_share') }), P('other_gas')), alt);
  },
  // sulfur's oxidation numbers on a line, the species read from the redox ladder in the data
  'io.sulfur_states'(alt) {
    const rungs = val('redox_ladder.sulfur').value, x = (n) => 40 + (n + 2) / 8 * (W - 80);
    let o = `<line x1="${x(-2)}" y1="60" x2="${x(6)}" y2="60" stroke="${C.ink2}" stroke-width="2"/>` + text(W / 2, 16, P('sulfur_line'), { anchor: 'middle', fill: C.ink2, size: 12 });
    for (let n = -2; n <= 6; n++) o += `<line x1="${x(n)}" y1="55" x2="${x(n)}" y2="65" stroke="${C.ink2}"/>` + text(x(n), 44, n > 0 ? `+${n}` : String(n).replace('-', '−'), { anchor: 'middle', fill: C.ink2, size: 11 });
    rungs.forEach((r, k) => { o += diamond(x(r.ox), 60, 7, '#d8c24a') + text(x(r.ox), 88 + (k % 2) * 18, esc(r.species), { anchor: 'middle', size: 12 }); });
    return svg(116, o, alt);
  },
  // from the end of the visible into the infrared, the SO glow marked
  'io.so_volcano'(alt) {
    const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value, nm = val('worked.so_nm').value, top = 2000;
    const x = (v) => 20 + (v - lo) / (top - lo) * (W - 40);
    const stops = ['#7a3cff', '#3355ff', '#00a8ff', '#00d26a', '#e8e800', '#ff9a00', '#ff2a1a'].map((c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join('');
    return svg(118, `<defs><linearGradient id="spec3">${stops}</linearGradient></defs>`
      + `<rect x="${x(lo)}" y="26" width="${x(hi) - x(lo)}" height="30" fill="url(#spec3)"/><rect x="${x(hi)}" y="26" width="${x(top) - x(hi)}" height="30" fill="#3a1d1d"/>`
      + text(x(lo), 18, P('visible'), { fill: C.ink2, size: 12 }) + text(x(top), 18, P('infrared'), { anchor: 'end', fill: C.ink2, size: 12 })
      + `<line x1="${x(nm)}" y1="22" x2="${x(nm)}" y2="60" stroke="${C.amber}" stroke-width="3"/>` + arrow(x(nm), 96, x(nm), 64, C.amber)
      + text(x(nm) - 8, 110, P('so_line', { nm: withUnit('worked.so_nm') }), { anchor: 'end', fill: C.amber, size: 12 }), alt);
  },
  // S₂ pairs in the plume joining into longer chains that fall as red deposits
  'io.s2_plume'(alt) {
    const S = (x, y, col) => circle(x, y, 9, col);
    let o = '';
    for (const [x, y] of [[60, 40], [110, 76], [70, 112]]) o += S(x, y, '#d8c24a') + S(x + 17, y, '#d8c24a');
    o += arrow(160, 76, 240, 76, C.ink, 1.5);
    o += [0, 1, 2, 3].map((k) => S(280 + k * 17, 58, '#c0504d')).join('') + [0, 1, 2].map((k) => S(300 + k * 17, 98, '#c0504d')).join('');
    o += `<rect x="260" y="140" width="200" height="10" fill="#c0504d"/>`;
    return svg(176, o + text(80, 160, P('s2'), { anchor: 'middle', fill: '#d8c24a', size: 12 }) + text(360, 170, P('s4'), { anchor: 'middle', fill: '#c0504d', size: 12 }), alt);
  },
  // Io and its core drawn to their radii
  'worked.io_core_volume_pct'(alt) {
    const R = 86, r = R * val('io.core_fraction').value, cx = 140, cy = 100;
    return svg(200, circle(cx, cy, R, '#d8c24a') + circle(cx, cy, r, '#7a6656')
      + `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${C.ink}" stroke-width="1.5"/>`
      + text(cx + R + 30, cy - 10, P('core_r', { km: withUnit('worked.io_core_km') }), { size: 12 })
      + text(cx + R + 30, cy + 12, P('core_vol', { p: withUnit('worked.io_core_volume_pct') }), { fill: C.ink2, size: 12 }), alt);
  },
  // ---- lesson 3, Titan
  'titan.methane_surface'(alt) {
    const f = val('titan.methane_surface').value / 100;
    return svg(80, splitBar(14, f, C.amber, '#4b6a86', P('ch4_share', { p: withUnit('titan.methane_surface') }), P('n2')), alt);
  },
  'titan.h2_mole_fraction'(alt) { return dotGrid(50, Math.round(1 / val('titan.h2_mole_fraction').value / 50), P('h2_one_in'), alt); },
  // hydrogen flowing down through the air and stopping at the ground
  'titan.h2_down'(alt) {
    return svg(176, `<rect x="40" y="10" width="200" height="130" fill="#c98a3a" opacity="0.35"/><rect x="40" y="140" width="200" height="14" fill="${C.rock}"/>`
      + [70, 140, 210].map((x) => arrow(x, 20, x, 132, C.ink, 2)).join('')
      + text(252, 60, P('h2_flow', { kg: withUnit('worked.h2_down_kg') }), { size: 12 }) + text(252, 151, P('vanishes'), { fill: C.amber, size: 12 }), alt);
  },
  // H–C≡C–H
  'titan.acetylene_missing'(alt) {
    const y = 60, at = (x, s) => text(x, y + 7, s, { anchor: 'middle', size: 20, weight: 600 });
    const triple = [-5, 0, 5].map((d) => `<line x1="${222}" y1="${y + d}" x2="${258}" y2="${y + d}" stroke="${C.ink}" stroke-width="2"/>`).join('');
    return svg(120, at(140, 'H') + `<line x1="152" y1="${y}" x2="188" y2="${y}" stroke="${C.ink}" stroke-width="2"/>` + at(205, 'C') + triple + at(275, 'C')
      + `<line x1="292" y1="${y}" x2="328" y2="${y}" stroke="${C.ink}" stroke-width="2"/>` + at(340, 'H')
      + text(W / 2, 104, P('c2h2_bonds'), { anchor: 'middle', fill: C.ink2, size: 12 }), alt);
  },
  'titan.acetylene_later'(alt) { return titanEvidence(alt); },
  'titan.life_caution'(alt) { return titanEvidence(alt); },
  // energy released per mole, acetylene beside ethane
  'worked.titan_kj'(alt) {
    const a = val('titan.life_energy').value, b = val('titan.life_energy_ethane').value, s = (W - 40) / a;
    return svg(110, text(20, 18, P('kj_c2h2', { e: withUnit('titan.life_energy') }), { fill: C.amber, size: 12 }) + `<rect x="20" y="26" width="${a * s}" height="22" fill="${C.amber}"/>`
      + text(20, 74, P('kj_c2h6', { e: withUnit('titan.life_energy_ethane') }), { fill: C.accent, size: 12 }) + `<rect x="20" y="82" width="${b * s}" height="22" fill="${C.accent}"/>`, alt);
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
// Boxes whose words also use other values: those values fill the words' {placeholders}, and their sources are
// listed under the box's own source.
const ALSO = {
  'sun.helium_earth': { isolated: 'sun.helium_isolated' },
};

export function explainHTML(path, v, vars) {
  const base = `explain.${path}`;
  const rows = [];
  const also = ALSO[path] || {};
  vars = { ...Object.fromEntries(Object.entries(also).map(([k, p]) => [k, val(p).value])), ...vars };
  // the value and where it comes from
  let head = `<p>${esc(v.what || '')}</p><p class="ex-val">${esc(fmt(v))}${v.date ? ' (' + esc(v.date) + ')' : ''}</p>`
    + `<p class="small muted">${esc(t('panel.status.' + v.status))}</p>`;
  if (v.note) head += `<p class="small">${esc(v.note)}</p>`;
  const srcLine = (x, label) => `<p class="small">${esc(label)}: ${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.source)}</a>` : esc(x.source)}</p>`;
  if (v.source) head += srcLine(v, t('panel.source'));
  for (const p of Object.values(also)) { const x = val(p); head += srcLine(x, `${t('panel.source')} (${x.value})`); }
  rows.push(head);
  if (PICTURES[path] && has(`${base}.alt`)) {
    bump = path in PICTURES4 ? 0 : 3;
    try { rows.push(section(t('explain.head_picture'), PICTURES[path](t(`${base}.alt`)))); } finally { bump = 0; }
  }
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
