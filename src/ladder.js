// The pH ladder of lesson 2: the four worlds on one pH scale, drawn as SVG from data/worlds.json. Shapes carry the
// meaning, not colour alone: a filled circle is a measurement, an open circle a past value, a bar a range of model
// estimates, a diamond a best estimate. Venus's droplets sit off the scale, with an arrow and a note.
import { t, val, numText, esc } from './text.js';

const C = { ink: '#ECE8DF', ink2: '#A7AFB6', hair: '#2A323A', line: '#5B6672', accent: '#8CC8E8', amber: '#E3A535', venus: '#E8D49A', mars: '#D9825B', earth: '#6FA8DC', enc: '#9FE0D0' };
const W = 400, X0 = 120, X1 = 388, PH0 = 0, PH1 = 14;
const x = (ph) => X0 + (ph - PH0) / (PH1 - PH0) * (X1 - X0);
const A = (k, v) => esc(t('acids.ladder.' + k, v));
const txt = (xx, y, s, o = {}) => `<text x="${xx}" y="${y}" fill="${o.fill || C.ink}" font-size="${o.size || 12}" text-anchor="${o.anchor || 'start'}">${s}</text>`;
const diamond = (cx, cy, r, f) => `<path d="M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z" fill="${f}" stroke="#0B0E11"/>`;

export function ladderSVG(level) {
  const mars = val('mars.soil_ph'), now = val('earth.ocean_ph_2024'), then = val('earth.ocean_ph_preindustrial');
  const enc = val('enceladus.ocean_ph_range'), enc25 = val('enceladus.ocean_ph_2025'), best = val('enceladus.ocean_ph_2025_best');
  const neutral = -0.5 * Math.log10(val('chemistry.kw_25c').value);
  const rows = { venus: 44, mars: 84, earth: 122, enc: 166 };
  let b = '';
  // axis, ticks and the neutral line
  b += `<line x1="${X0}" y1="196" x2="${X1}" y2="196" stroke="${C.line}"/>`;
  for (let p = PH0; p <= PH1; p += 2) b += `<line x1="${x(p)}" y1="196" x2="${x(p)}" y2="201" stroke="${C.line}"/>` + txt(x(p), 214, String(p), { anchor: 'middle', fill: C.ink2, size: 11 });
  b += txt((X0 + X1) / 2, 232, A('axis'), { anchor: 'middle', fill: C.ink2 });
  b += txt(X0, 248, '← ' + A('acidic'), { fill: C.ink2, size: 11 }) + txt(X1, 248, A('basic') + ' →', { anchor: 'end', fill: C.ink2, size: 11 });
  b += `<line x1="${x(neutral)}" y1="18" x2="${x(neutral)}" y2="196" stroke="${C.line}" stroke-dasharray="3 3"/>`
    + txt(x(neutral), 14, A('neutral', { t: `${numText(val('chemistry.reference_temperature'))} ${val('chemistry.reference_temperature').unit}` }), { anchor: 'middle', fill: C.ink2, size: 10.5 });
  // Venus: off the bottom of the scale
  const vNote = level === 'organic'
    ? A('venus_off_organic', { h75: numText(val('chemistry.h0_75')).replace('-', '−'), h98: numText(val('chemistry.h0_98')).replace('-', '−') })
    : A('venus_off');
  b += txt(8, rows.venus + 4, esc(t('acids.worlds.venus.name')));
  b += `<line x1="${x(1.6)}" y1="${rows.venus}" x2="${X0 - 2}" y2="${rows.venus}" stroke="${C.venus}" stroke-width="3"/>`
    + `<path d="M${X0 - 8} ${rows.venus}L${X0 + 2} ${rows.venus - 6}L${X0 + 2} ${rows.venus + 6}Z" fill="${C.venus}"/>`;
  b += txt(x(1.2), rows.venus - 8, vNote, { size: 10.5, fill: C.venus });
  // Mars: a measurement with its uncertainty
  b += txt(8, rows.mars + 4, A('mars'));
  b += `<line x1="${x(mars.value - mars.uncertainty)}" y1="${rows.mars}" x2="${x(mars.value + mars.uncertainty)}" y2="${rows.mars}" stroke="${C.mars}" stroke-width="2"/>`
    + `<circle cx="${x(mars.value)}" cy="${rows.mars}" r="5.5" fill="${C.mars}" stroke="#0B0E11"/>`
    + txt(x(mars.value), rows.mars - 9, `${numText(mars)} ± ${mars.uncertainty}`, { anchor: 'middle', size: 10.5, fill: C.mars });
  // Earth: today (measured) and 1860 (past value)
  b += txt(8, rows.earth + 4, A('earth'));
  b += `<circle cx="${x(then.value)}" cy="${rows.earth}" r="5" fill="none" stroke="${C.earth}" stroke-width="2"/>`
    + `<circle cx="${x(now.value)}" cy="${rows.earth}" r="5.5" fill="${C.earth}" stroke="#0B0E11"/>`
    + txt(x(now.value) - 2, rows.earth - 9, numText(now), { anchor: 'end', size: 10.5, fill: C.earth })
    + txt(x(then.value) + 2, rows.earth + 18, `${numText(then)} (${then.date})`, { size: 10.5, fill: C.earth });
  // Enceladus: the range of estimates, the 2025 range, and the best estimate
  b += txt(8, rows.enc + 4, A('enceladus'));
  b += `<line x1="${x(enc.low)}" y1="${rows.enc}" x2="${x(enc.high)}" y2="${rows.enc}" stroke="${C.enc}" stroke-width="2" opacity="0.55"/>`
    + `<rect x="${x(enc25.low)}" y="${rows.enc - 4}" width="${x(enc25.high) - x(enc25.low)}" height="8" fill="${C.enc}" opacity="0.8"/>`
    + diamond(x(best.value), rows.enc, 7, C.enc)
    + txt(x(best.value), rows.enc - 11, numText(best), { anchor: 'middle', size: 10.5, fill: C.enc })
    + txt(x(enc.low), rows.enc + 17, `${enc.low}–${enc.high}`, { size: 10, fill: C.ink2 });
  const alt = t('acids.ladder.alt', { mars: numText(mars), earth: numText(now), earth1860: numText(then), enc_low: enc.low, enc_high: enc.high, enc_best: numText(best) });
  const legend = `<ul class="ladder-legend small">`
    + `<li><svg width="16" height="12" aria-hidden="true"><circle cx="8" cy="6" r="5" fill="${C.ink2}"/></svg>${A('legend_measured')}</li>`
    + `<li><svg width="16" height="12" aria-hidden="true"><circle cx="8" cy="6" r="4.5" fill="none" stroke="${C.ink2}" stroke-width="2"/></svg>${A('legend_past')}</li>`
    + `<li><svg width="22" height="12" aria-hidden="true"><rect x="1" y="3" width="20" height="6" fill="${C.ink2}"/></svg>${A('legend_range')}</li>`
    + `<li><svg width="16" height="14" aria-hidden="true"><path d="M8 1L14 7L8 13L2 7Z" fill="${C.ink2}"/></svg>${A('legend_best')}</li></ul>`;
  return `<svg class="pic ladder" viewBox="0 0 ${W} 256" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg">${b}</svg>${legend}`;
}
