// The lesson 1 pre-lab (salt/prelab/index.html): the chemistry and physics behind Salty Oceans Under Ice, laid out like
// the lesson 2 pre-lab and the owner's CHM1020 pre-labs. Words come from data/strings.en.json (prelab), numbers
// from data/worlds.json; the formulas were made into HTML with KaTeX when the page was built. Some formulas are the
// same ones the lesson's "About this value" boxes show (explain.*). The landing page links to it; the lesson 1 page
// itself has no pre-lab button.
import FORMULAS from 'virtual:formulas';
import { t, val, fmt, esc, numText, keepReview } from './text.js';
import { $, section, para, mathBlock, quizHTML, wireQuiz, sourcesHTML } from './prelabkit.js';

const P = (k, v) => t('prelab.' + k, v);
const E = (k, v) => esc(P(k, v));
const math = (key) => mathBlock(FORMULAS[key.includes('.') && key.startsWith('explain.') ? key : 'prelab.' + key] || '');
const num = (path, sig) => { const v = val(path); return `${numText(v, sig)}${v.unit ? ' ' + v.unit : ''}`; };
const deg = (path) => `${numText(val(path))}${val(path).unit}`;   // 9.4° rather than 9.4 °

// ---- masthead
document.title = P('title');
$('eyebrow').textContent = P('eyebrow');
$('hook').textContent = P('hook');
$('dek').textContent = P('dek');
for (const id of ['open-top', 'open-bottom']) { $(id).textContent = P('open'); $(id).href = keepReview('../index.html'); }

let n = 0;
const out = [];

// 1. what is measured and what is inferred
const tag = (kind) => `<span class="tag ${kind}">${E('under.' + kind)}</span>`;
out.push(section('under', ++n, P('under.head'), para(E('under.p1')) + '<ul class="known">'
  + [['spray', 'measured', { salt: fmt(val('enceladus.salt_rich_grain_salt')) }], ['field', 'measured'], ['ocean', 'inferred'], ['salt', 'measured']]
    .map(([k, kind, v]) => `<li>${tag(kind)} ${E('under.' + k, v)}</li>`).join('') + '</ul>'));

// 2. percent by mass to molarity
out.push(section('conc', ++n, P('conc.head'),
  para(E('conc.p1', { mass: num('examples.basis_mass'), pct: num('examples.salt_percent', 2) }))
  + math('explain.enceladus.salt_rich_grain_salt.f1')
  + para(E('conc.p2')) + math('conc.f1')
  + para(E('conc.p3', { d: num('examples.dilute_density') })) + math('conc.f2')
  + para(E('conc.p4')) + math('conc.f3')));

// 3. ions, with a conductivity tester
const samples = ['water', 'ice', 'salt'];
out.push(section('ions', ++n, P('ions.head'),
  para(E('ions.p1')) + math('explain.europa.conducting_layer.f1')
  + para(E('ions.p2', { ions: num('worked.grain_ion_molarity') }))
  + `<div class="explorer"><p class="explorer-help">${E('ions.help')}</p>`
  + `<div class="jumps" role="group" aria-label="${E('ions.help')}">`
  + samples.map((k) => `<button type="button" class="jump sample" data-sample="${k}" aria-pressed="false">${E('ions.' + k)}</button>`).join('')
  + `</div><div class="tester"><span class="bulb" id="bulb" aria-hidden="true"></span><p class="readout" id="tester-readout" aria-live="polite"></p></div></div>`));

// 4. induction: the field Europa makes
out.push(section('field', ++n, P('field.head'),
  para(E('field.p1', { tilt: deg('jupiter.dipole_tilt'), rot: num('jupiter.rotation_period'), orb: num('worked.europa_period_h'), syn: num('worked.synodic') }))
  + math('field.f1')
  + para(E('field.p2', { half: num('worked.half_synodic') })) + para(E('field.p3'))
  + para(E('field.p4', { alt: num('europa.flyby_altitude'), r: num('europa.radius') })) + math('field.f2')));

// 5. escape speed sorts the grains
out.push(section('escape', ++n, P('escape.head'),
  para(E('escape.p1')) + math('escape.f1')
  + para(E('escape.p2', { vent: fmt(val('enceladus.near_vent_salt_rich_mass_share')), poor: fmt(val('enceladus.e_ring_salt_poor_share')) }))));

// 6. light: the colour of salt on Europa
out.push(section('light', ++n, P('light.head'),
  para(E('light.p1', { band: num('europa.nacl_band') })) + math('explain.europa.nacl_band.f2')
  + para(E('light.p2', { kjmol: num('worked.photon_kj_mol') }))));

// 7. freezing point and tidal heat
out.push(section('heat', ++n, P('heat.head'),
  para(E('heat.p1', { m: num('worked.grain_molality') })) + math('heat.f1') + para(E('heat.p2'))
  + `<ul class="known"><li>${E('heat.europa', { text: val('europa.ocean_heat').value })}</li><li>${E('heat.enceladus', { text: val('enceladus.ocean_heat').value })}</li></ul>`));

// 8. solubility: phosphate
out.push(section('precip', ++n, P('precip.head'),
  para(E('precip.p1', { phos: fmt(val('enceladus.phosphate')) })) + math('explain.enceladus.phosphate_reason.f4')
  + para(E('precip.p2')) + math('explain.enceladus.phosphate_reason.f3')));

// 9. what happens in the simulation
out.push(section('sim', ++n, P('sim.head'), para(E('sim.p1'))
  + `<ol class="procedure-list">${['a', 'b', 'c', 'd'].map((k) => `<li>${E('sim.' + k)}</li>`).join('')}</ol>`));

// 10. self-check: the right answer (a1) is shown in a fixed, mixed position
const QS = [['q1', [2, 1, 3, 4]], ['q2', [3, 1, 2, 4]], ['q3', [2, 3, 1, 4]], ['q4', [3, 2, 1, 4]], ['q5', [2, 3, 1, 4]], ['q6', [2, 1, 4, 3]]];
const QV = { v: num('enceladus.escape_speed') };
const qText = (k, v) => E(k, { ...QV, ...v });
out.push(section('check', ++n, P('check.head'), quizHTML(QS, qText) + `<p class="prose">${E('check.ready')}</p>`));

// sources: every value the page uses, linked
out.push(sourcesHTML(['enceladus.salt_rich_grain_salt', 'chemistry.atomic_weight_na', 'europa.conducting_layer', 'jupiter.rotation_period', 'jupiter.dipole_tilt',
  'europa.orbital_period', 'europa.radius', 'europa.flyby_altitude', 'enceladus.gm', 'enceladus.near_vent_salt_rich_mass_share', 'enceladus.e_ring_salt_poor_share',
  'europa.nacl_band', 'constants.planck', 'chemistry.kf_water', 'europa.ocean_heat', 'enceladus.ocean_heat', 'enceladus.phosphate', 'enceladus.phosphate_reason'], P('sources.head')));
$('sections').innerHTML = out.join('');

// ---- the conductivity tester: the words say lit or dark, so colour is not the only signal
const bulb = $('bulb'), tread = $('tester-readout');
document.querySelectorAll('.sample').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.sample, lit = k === 'salt';
  document.querySelectorAll('.sample').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  bulb.classList.toggle('lit', lit);
  tread.textContent = P('ions.readout', { sample: P('ions.' + k), state: P(lit ? 'ions.lit' : 'ions.dark'), why: P(`ions.${k}_why`) });
}));

wireQuiz(QS.length, qText, (q) => E(`check.${q}.why`, QV));
window.__prelab = { ready: true, lesson: 1 };
