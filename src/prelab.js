// The lesson 2 pre-lab (acids/prelab/index.html), laid out like the pre-labs of the owner's CHM1020 virtual labs:
// a masthead with the way into the simulation, numbered sections, a scale explorer, the numbered procedure, and
// self-check questions that are not graded and save nothing. Words come from data/strings.en.json (acids.prelab),
// numbers from data/worlds.json; the formulas were made into HTML with KaTeX when the page was built.
//   ?level=organic   adds Hammett acidity and charge states (never stored)
import FORMULAS from 'virtual:formulas';
import { t, val, esc, numText, keepReview } from './text.js';
import { $, section, para, quizHTML, wireQuiz, sourcesHTML } from './prelabkit.js';

const params = new URLSearchParams(location.search);
const level = params.get('level') === 'organic' ? 'organic' : 'intro';
const org = level === 'organic';
const P = (k, v) => t('acids.prelab.' + k, v);
const E = (k, v) => esc(P(k, v));
const F = (k) => FORMULAS['acids.prelab.' + k] || '';
const num = (path) => { const v = val(path); return `${numText(v)}${v.unit ? ' ' + v.unit : ''}`; };
const pct = (path, n = 2) => `${Number((val(path).value * 100).toPrecision(n))} %`;
const temp = num('chemistry.reference_temperature');
const kw = val('chemistry.kw_25c').value;
const pctOf = (path) => `${val(path).mass_percent} %`;
const minus = (s) => String(s).replace(/^-/, '−');   // a true minus sign, as in print

// values used in more than one place
const V = {
  earth: numText(val('earth.ocean_ph')), then: numText(val('earth.ocean_ph_preindustrial')), now: numText(val('earth.ocean_ph')),
  year: val('earth.ocean_ph_preindustrial').date, enc: numText(val('enceladus.ocean_ph_2025_best')),
  ratio: String(Math.round(val('worked.earth_over_enceladus').value)), acid_ratio: numText(val('worked.acidification_ratio')),
  pct: num('worked.acidification_percent'), m: num('worked.venus_molality'),
  droplet: `${val('examples.venus_acid_g').value / val('examples.droplet_basis_g').value * 100} %`,
  h75: minus(numText(val('chemistry.h0_75'))), h98: minus(numText(val('chemistry.h0_98'))), h100: minus(numText(val('chemistry.h0_100'))),
  p75: pctOf('chemistry.h0_75'), p98: pctOf('chemistry.h0_98'),
  pk2: numText(val('chemistry.glycine_pk2')), fenc: pct('worked.glycine_nh3_enceladus'), fe: pct('worked.glycine_nh3_earth'),
};
V.diff = (val('enceladus.ocean_ph_2025_best').value - val('earth.ocean_ph').value).toFixed(1);

const math = (k) => `<div class="math-block">${F(k)}</div>`;

// ---- masthead
document.title = P('title');
const simHref = keepReview(`../index.html${org ? '?level=organic' : ''}`);
$('eyebrow').textContent = P('eyebrow');
$('hook').textContent = P('hook');
$('dek').textContent = P(org ? 'dek_organic' : 'dek');
for (const id of ['open-top', 'open-bottom']) { $(id).textContent = P('open'); $(id).href = simHref; }
$('level-note').innerHTML = `${E('level_note', { level: t('acids.level.' + level) })} <a href="${keepReview('?' + (org ? '' : 'level=organic'))}">${E(org ? 'switch_intro' : 'switch_organic')}</a>`;

// ---- sections
let n = 0;
const out = [];
out.push(section('what', ++n, P('what.head'),
  para(E('what.p1')) + math('what.f1') + para(E('what.p2', { t: temp, kw: numText(val('chemistry.kw_25c')) + ' ' + val('chemistry.kw_25c').unit })) + math('what.f2')));
out.push(section('ten', ++n, P('ten.head'),
  para(E('ten.p1', { then: V.then, year: V.year, now: V.now })) + math('ten.f1') + para(E('ten.p2', { pct: V.pct }))));
out.push(section('explore', ++n, P('explore.head'),
  `<div class="explorer"><p class="explorer-help">${E('explore.help', { t: temp })}</p>`
  + `<label class="slider-row"><span>${E('explore.slider')}</span><input type="range" id="ph" min="0" max="14" step="0.1" value="7"></label>`
  + `<div class="scale-bar" aria-hidden="true"><span id="ph-mark"></span></div>`
  + `<p class="readout" id="readout" aria-live="polite"></p>`
  + `<div class="jumps" role="group" aria-label="${E('explore.head')}">`
  + [['mars', 'mars.soil_ph'], ['earth', 'earth.ocean_ph'], ['enceladus', 'enceladus.ocean_ph_2025_best']]
    .map(([k, path]) => `<button type="button" class="jump" data-ph="${val(path).value}">${E('explore.' + k)} · ${esc(numText(val(path)))}</button>`).join('')
  + `</div></div>`));
const R = val('enceladus.ocean_ph_range');
out.push(section('known', ++n, P('known.head'),
  para(E('known.p1')) + '<ul class="known">'
  + [['venus', 'inferred'], ['mars', 'measured'], ['earth', 'measured'], ['enceladus', 'inferred']]
    .map(([k, kind]) => `<li><span class="tag ${kind}">${E('known.' + kind)}</span> ${E('known.' + k, { low: R.low, high: R.high })}</li>`).join('') + '</ul>'));
let limits = para(E('limits.p1', { pct: V.droplet, m: V.m })) + math('limits.f1') + math('limits.f2') + para(E('limits.p2'));
if (org) limits += `<h3>${E('limits.organic_head')}</h3>` + para(E('limits.o1')) + math('limits.pf1') + para(E('limits.o2', V));
out.push(section('limits', ++n, P('limits.head'), limits));
if (org) {
  out.push(section('charge', ++n, P('charge.head'),
    para(E('charge.p1')) + math('charge.f1')
    + para(E('charge.p2', { pk2: V.pk2, earth: V.earth, fe: V.fe, enc: V.enc, fenc: V.fenc })) + math('charge.f2')
    + para(E('charge.p3', { pka: (-Math.log10(val('chemistry.ka_acetic').value)).toFixed(2) }))));
}
const steps = ['s1', 's2', 's3', 's4', 's5', 's6'].map((k) => `<li>${esc(t('acids.procedure.' + k, { link: t('panel.show_source'), year: V.year, button: t('acids.true_scale.button') }))}</li>`).join('');
out.push(section('metals', ++n, P('metals.head'), para(E('metals.p1')) + math('metals.f1') + para(E('metals.p2'))));
out.push(section('sim', ++n, P('sim.head'), para(E('sim.p1')) + `<ol class="procedure-list">${steps}</ol>`));

// ---- self-check: not graded, nothing saved. The order of the options is fixed and mixed, so the right one (a1)
// is not always first.
const QS = [['q1', [2, 1, 3, 4]], ['q2', [1, 3, 2, 4]], ['q3', [3, 2, 1, 4]], ['q4', [2, 4, 1, 3]]];
if (org) QS.push(['q5', [2, 1, 3, 4]], ['q6', [2, 1, 4, 3]]);
const QV = { ...V, ratio: V.ratio, f: V.fenc };
const qText = (k, v) => E(k, { ...QV, ...(k.startsWith('check.q2.') ? { pct: V.pct } : {}), ...v });
out.push(section('check', ++n, P('check.head'), quizHTML(QS, qText) + `<p class="prose">${E('check.ready')}</p>`));

// ---- sources: every value the page uses, linked
out.push(sourcesHTML(['chemistry.kw_25c', 'earth.ocean_ph', 'earth.ocean_ph_preindustrial', 'mars.soil_ph', 'enceladus.ocean_ph_2025_best',
  'enceladus.ocean_ph_range', 'venus.cloud_acid', 'chemistry.atomic_weight_s', 'chemistry.activity_series', 'chemistry.iron_conc_acid', 'chemistry.copper_conc_acid', ...(org ? ['chemistry.h0_98', 'chemistry.glycine_pk2', 'chemistry.ka_acetic'] : [])], P('sources.head')));
$('sections').innerHTML = out.join('');

// ---- the scale explorer
const slider = $('ph'), mark = $('ph-mark'), readout = $('readout');
const sci = (x) => numText({ value: Number(x.toPrecision(2)) }, 2);
function showPH(ph) {
  const h = 10 ** -ph, oh = kw / h;
  const neutral = -0.5 * Math.log10(kw);
  const kind = Math.abs(ph - neutral) < 0.05 ? 'neutral' : ph < neutral ? 'acidic' : 'basic';
  mark.style.left = `${ph / 14 * 100}%`;
  readout.textContent = P('explore.readout', { ph: ph.toFixed(1), h: sci(h), oh: sci(oh), kind: P('explore.' + kind) });
}
slider.addEventListener('input', () => showPH(Number(slider.value)));
document.querySelectorAll('.jump').forEach((b) => b.addEventListener('click', () => { slider.value = b.dataset.ph; showPH(Number(b.dataset.ph)); }));
showPH(Number(slider.value));

// ---- the questions
wireQuiz(QS.length, qText, (q) => E(`check.${q}.why`, { ...QV, ratio: q === 'q2' ? V.acid_ratio : V.ratio }));
window.__prelab = { ready: true, level };
